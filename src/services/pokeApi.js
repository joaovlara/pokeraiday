import { GAME_CONFIG } from "../utils/constants";
import { calculateStats, randomInt } from "../utils/battleMath";

const BASE_URL = "https://pokeapi.co/api/v2";
const MOVE_BATCH_SIZE = 8;
const PLAYER_MOVE_COUNT = 4;
const BOSS_MOVE_COUNT = 3;

const STRUGGLE_MOVE = {
  name: "struggle",
  type: "normal",
  power: 50,
};

// Cache de Promises para evitar requisições duplicadas mesmo em paralelo
const moveCache = new Map();

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getUniqueRandomIds(
  count,
  maxId = GAME_CONFIG.MAX_POKEMON_ID,
  exclude = [],
) {
  const excludedSet = new Set(exclude);
  if (count > maxId - excludedSet.size) {
    throw new Error("Quantidade de IDs solicitada excede o limite disponível.");
  }

  const ids = new Set();
  while (ids.size < count) {
    const id = randomInt(1, maxId);
    if (!excludedSet.has(id)) {
      ids.add(id);
    }
  }

  return Array.from(ids);
}

async function fetchMoveDetails(moveUrl) {
  if (moveCache.has(moveUrl)) {
    return moveCache.get(moveUrl);
  }

  const request = (async () => {
    try {
      const res = await fetch(moveUrl);
      if (!res.ok) return null;

      const data = await res.json();
      if (
        !data.power ||
        data.power <= 0 ||
        data.damage_class?.name === "status"
      ) {
        return null;
      }

      return {
        name: data.name,
        type: data.type.name,
        power: data.power,
      };
    } catch {
      return null;
    }
  })();

  moveCache.set(moveUrl, request);
  const result = await request;

  // Não mantém falha temporária travada no cache para sempre
  if (result === null) {
    moveCache.delete(moveUrl);
  }

  return result;
}

async function fetchAttackMoves(rawMoves, moveCount) {
  const shuffled = shuffleArray(rawMoves);
  const selectedMoves = [];

  for (
    let i = 0;
    i < shuffled.length && selectedMoves.length < moveCount;
    i += MOVE_BATCH_SIZE
  ) {
    const batch = shuffled.slice(i, i + MOVE_BATCH_SIZE);
    const results = await Promise.all(
      batch.map((entry) => fetchMoveDetails(entry.move.url)),
    );

    for (const move of results) {
      if (move && selectedMoves.length < moveCount) {
        selectedMoves.push(move);
      }
    }
  }

  return selectedMoves.length > 0 ? selectedMoves : [{ ...STRUGGLE_MOVE }];
}

function extractBaseStats(statsArray) {
  const map = {};
  for (const s of statsArray) {
    if (["hp", "attack", "defense"].includes(s.stat.name)) {
      map[s.stat.name] = s.base_stat;
    }
  }

  return {
    hp: map.hp ?? 50,
    attack: map.attack ?? 50,
    defense: map.defense ?? 50,
  };
}

function extractSprites(sprites) {
  const animatedSprite =
    sprites?.versions?.["generation-v"]?.["black-white"]?.animated
      ?.front_default;
  const officialArtwork = sprites?.other?.["official-artwork"]?.front_default;
  const icon =
    sprites?.versions?.["generation-v"]?.["black-white"]?.front_default ||
    sprites?.front_default ||
    null;

  return {
    sprite: animatedSprite || officialArtwork || sprites?.front_default,
    officialArtwork: officialArtwork || sprites?.front_default,
    icon,
  };
}

function validatePokemonResponse(data) {
  if (
    !data ||
    typeof data.id !== "number" ||
    typeof data.name !== "string" ||
    !Array.isArray(data.stats) ||
    !Array.isArray(data.types) ||
    !Array.isArray(data.moves) ||
    !data.sprites
  ) {
    throw new Error("Resposta inválida da PokéAPI.");
  }
}

async function buildEntity(data, { level, isBoss, uidSuffix, moveCount }) {
  validatePokemonResponse(data);

  const baseStats = extractBaseStats(data.stats);
  const scaledStats = calculateStats(baseStats, level);
  const moves = await fetchAttackMoves(data.moves, moveCount);
  const { sprite, officialArtwork, icon } = extractSprites(data.sprites);

  const maxHp = isBoss
    ? scaledStats.maxHp * GAME_CONFIG.BOSS_HP_MULTIPLIER
    : scaledStats.maxHp;

  return {
    uid: `${data.id}${uidSuffix ? `-${uidSuffix}` : ""}`,
    id: data.id,
    name: isBoss ? data.name.toUpperCase() : data.name,
    sprite,
    officialArtwork,
    icon,
    types: data.types.map((t) => t.type.name),
    level,
    isBoss,
    hasActed: false,
    ...scaledStats,
    maxHp,
    currentHp: maxHp,
    moves,
  };
}

export async function toPokemonEntity(data, level, uidSuffix = "") {
  return buildEntity(data, {
    level,
    isBoss: false,
    uidSuffix,
    moveCount: PLAYER_MOVE_COUNT,
  });
}

export async function toBossEntity(data) {
  return buildEntity(data, {
    level: GAME_CONFIG.BOSS_LEVEL,
    isBoss: true,
    uidSuffix: "boss",
    moveCount: BOSS_MOVE_COUNT,
  });
}

export async function fetchPokemonById(
  id,
  { level, isBoss = false, uidSuffix = "" },
) {
  const res = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!res.ok) {
    throw new Error(`Erro ao buscar Pokémon #${id} na PokéAPI`);
  }

  const data = await res.json();
  return isBoss ? toBossEntity(data) : toPokemonEntity(data, level, uidSuffix);
}

export async function fetchRaidEncounter() {
  const [bossId] = getUniqueRandomIds(1);
  const poolIds = getUniqueRandomIds(
    GAME_CONFIG.POOL_SIZE,
    GAME_CONFIG.MAX_POKEMON_ID,
    [bossId],
  );

  const bossPromise = fetchPokemonById(bossId, {
    level: GAME_CONFIG.BOSS_LEVEL,
    isBoss: true,
    uidSuffix: "boss",
  });

  const poolPromises = poolIds.map((id, index) => {
    const level = randomInt(
      GAME_CONFIG.MIN_PLAYER_LEVEL,
      GAME_CONFIG.MAX_PLAYER_LEVEL,
    );
    return fetchPokemonById(id, {
      level,
      isBoss: false,
      uidSuffix: `p${index}`,
    });
  });

  const [boss, pool] = await Promise.all([
    bossPromise,
    Promise.all(poolPromises),
  ]);

  return { boss, pool };
}
