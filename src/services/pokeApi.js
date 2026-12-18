import { GAME_CONFIG } from "../utils/constants";
import { calculateStats, randomInt } from "../utils/battleMath";
import { MOCK_POKEMON_DB } from "./mockPokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

// Cache simples em memória para evitar requisições repetidas na mesma sessão
const moveCache = new Map();

// Golpe de reserva caso um Pokémon sorteado (ex: Magikarp, Caterpie, Ditto)
// não tenha 4 golpes com power > 0 na API
const FALLBACK_MOVE = {
  name: "struggle",
  type: "normal",
  power: 50,
  accuracy: 100,
  damageClass: "physical",
};

/**
 * Embaralha um array (algoritmo Fisher-Yates).
 */
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Gera uma lista de IDs únicos aleatórios dentro do limite configurado.
 */
function getUniqueRandomIds(
  count,
  maxId = GAME_CONFIG.MAX_POKEMON_ID,
  exclude = [],
) {
  const excludedSet = new Set(exclude);
  const ids = new Set();

  while (ids.size < count) {
    const id = randomInt(1, maxId);
    if (!excludedSet.has(id)) {
      ids.add(id);
    }
  }

  return Array.from(ids);
}

/**
 * Busca os detalhes de um golpe específico (com cache).
 * Retorna null se o golpe for de status (power null/0).
 */
async function fetchMoveDetails(moveUrl) {
  if (moveCache.has(moveUrl)) {
    return moveCache.get(moveUrl);
  }

  try {
    const res = await fetch(moveUrl);
    if (!res.ok) return null;

    const data = await res.json();

    if (!data.power || data.power <= 0) {
      moveCache.set(moveUrl, null);
      return null;
    }

    const formattedMove = {
      name: data.name,
      type: data.type.name,
      power: data.power,
      accuracy: data.accuracy ?? 100,
      damageClass: data.damage_class?.name || "physical", // 'physical' | 'special'
    };

    moveCache.set(moveUrl, formattedMove);
    return formattedMove;
  } catch {
    return null;
  }
}

/**
 * Seleciona até 4 golpes aleatórios que tenham power > 0.
 * Faz buscas em pequenos lotes para não disparar 80 requisições de uma vez.
 */
async function fetchAttackMoves(rawMoves, moveCount) {
  const shuffled = shuffleArray(rawMoves);
  const selectedMoves = [];
  const batchSize = 8;

  for (
    let i = 0;
    i < shuffled.length && selectedMoves.length < moveCount;
    i += batchSize
  ) {
    const batch = shuffled.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((entry) => fetchMoveDetails(entry.move.url)),
    );

    for (const move of results) {
      if (move && selectedMoves.length < moveCount) {
        selectedMoves.push(move);
      }
    }
  }

  while (selectedMoves.length < moveCount) {
    selectedMoves.push({ ...FALLBACK_MOVE });
  }

  return selectedMoves;
}

/**
 * Extrai os base stats no formato esperado por calculateStats().
 */
function extractBaseStats(statsArray) {
  const map = {};
  for (const s of statsArray) {
    map[s.stat.name] = s.base_stat;
  }

  return {
    hp: map["hp"] ?? 50,
    attack: map["attack"] ?? 50,
    defense: map["defense"] ?? 50,
    spAttack: map["special-attack"] ?? 50,
    spDefense: map["special-defense"] ?? 50,
    speed: map["speed"] ?? 50,
  };
}

/**
 * Valida a resposta da PokéAPI para garantir que contém os dados esperados de um Pokémon.
 */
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

/**
 * Converte os dados brutos de um Pokémon em uma entidade utilizável no jogo.
 */
export async function toPokemonEntity(data, level, uidSuffix = "") {
  validatePokemonResponse(data);

  const baseStats = extractBaseStats(data.stats);
  const scaledStats = calculateStats(baseStats, level);
  const moves = await fetchAttackMoves(data.moves, 4);
  const animatedSprite =
    data.sprites?.versions?.["generation-v"]?.["black-white"]?.animated
      ?.front_default;
  const officialArtwork =
    data.sprites?.other?.["official-artwork"]?.front_default;

  return {
    uid: `${data.id}${uidSuffix ? `-${uidSuffix}` : ""}`,
    id: data.id,
    name: data.name,
    sprite: animatedSprite || officialArtwork || data.sprites?.front_default,
    officialArtwork: officialArtwork || data.sprites?.front_default,
    types: data.types.map((t) => t.type.name),
    level,
    isBoss: false,
    hasActed: false,
    ...scaledStats,
    moves,
  };
}

/**
 * Converte os dados de um Boss em uma entidade utilizável no jogo.
 */
export async function toBossEntity(data) {
  validatePokemonResponse(data);

  const level = GAME_CONFIG.BOSS_LEVEL;
  const baseStats = extractBaseStats(data.stats);
  const scaledStats = calculateStats(baseStats, level);
  const moves = await fetchAttackMoves(data.moves, 3);
  const animatedSprite =
    data.sprites?.versions?.["generation-v"]?.["black-white"]?.animated
      ?.front_default;
  const officialArtwork =
    data.sprites?.other?.["official-artwork"]?.front_default;

  return {
    uid: `${data.id}-boss`,
    id: data.id,
    name: data.name.toUpperCase(),
    sprite: animatedSprite || officialArtwork || data.sprites?.front_default,
    officialArtwork: officialArtwork || data.sprites?.front_default,
    types: data.types.map((t) => t.type.name),
    level,
    isBoss: true,
    hasActed: false,
    ...scaledStats,
    moves,
  };
}

/**
 * Busca um Pokémon completo na PokéAPI e formata para o jogo.
 */
export async function fetchPokemonById(
  id,
  { level, isBoss = false, uidSuffix = "" },
) {
  const res = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!res.ok) {
    throw new Error(`Erro ao buscar Pokémon #${id} na PokéAPI`);
  }

  const data = await res.json();
  return isBoss
    ? toBossEntity(data)
    : toPokemonEntity(data, level, uidSuffix);
}

/**
 * Sorteia 1 Boss nível 100 e 8 Pokémon para o pool do jogador (nível aleatório até 70).
 */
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
