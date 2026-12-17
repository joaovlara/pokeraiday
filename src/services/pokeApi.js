import { GAME_CONFIG } from "../utils/constants";
import { calculateStats, randomInt } from "../utils/battleMath";
import { MOCK_POKEMON_DB } from "./mockPokemon";

// Troque para false quando estiver em uma rede com acesso à PokéAPI
const USE_MOCK = true;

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
 * Gera um avatar SVG local (não depende de internet) para o modo mock.
 */
function createFallbackSprite(name, primaryType) {
  const colors = {
    normal: "#78716c",
    fire: "#f97316",
    water: "#3b82f6",
    grass: "#22c55e",
    electric: "#eab308",
    ice: "#06b6d4",
    fighting: "#b91c1c",
    poison: "#a855f7",
    ground: "#d97706",
    flying: "#818cf8",
    psychic: "#ec4899",
    bug: "#84cc16",
    rock: "#a16207",
    ghost: "#7c3aed",
    dragon: "#4f46e5",
    dark: "#334155",
    steel: "#64748b",
    fairy: "#f472b6",
  };
  const bg = colors[primaryType] || "#475569";
  const initials = name.slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">
    <circle cx="48" cy="48" r="44" fill="${bg}" stroke="#f8fafc" stroke-width="4"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="30" font-weight="bold">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Formata um Pokémon do banco mockado no mesmo contrato da PokéAPI.
 */
function buildMockPokemon(raw, { level, isBoss = false, uidSuffix = "" }) {
  const scaledStats = calculateStats(raw.baseStats, level, isBoss);
  const sprite = createFallbackSprite(raw.name, raw.types[0]);

  return {
    uid: `${raw.id}${uidSuffix ? `-${uidSuffix}` : ""}`,
    id: raw.id,
    name: raw.name,
    sprite,
    officialArtwork: sprite,
    types: raw.types,
    level,
    isBoss,
    hasActed: false,
    ...scaledStats,
    moves: raw.moves,
  };
}

/**
 * Gera uma lista de IDs únicos aleatórios dentro do limite configurado.
 */
function getUniqueRandomIds(count, maxId = GAME_CONFIG.MAX_POKEMON_ID, exclude = []) {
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
      damageClass: data.damage_class?.name || "physical",
    };

    moveCache.set(moveUrl, formattedMove);
    return formattedMove;
  } catch {
    return null;
  }
}

/**
 * Seleciona até 4 golpes aleatórios que tenham power > 0.
 */
async function fetchFourAttackMoves(rawMoves) {
  const shuffled = shuffleArray(rawMoves);
  const selectedMoves = [];
  const batchSize = 8;

  for (let i = 0; i < shuffled.length && selectedMoves.length < 4; i += batchSize) {
    const batch = shuffled.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((entry) => fetchMoveDetails(entry.move.url))
    );

    for (const move of results) {
      if (move && selectedMoves.length < 4) {
        selectedMoves.push(move);
      }
    }
  }

  while (selectedMoves.length < 4) {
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
 * Busca um Pokémon completo na PokéAPI e formata para o jogo.
 */
export async function fetchPokemonById(id, { level, isBoss = false, uidSuffix = "" }) {
  const res = await fetch(`${BASE_URL}/pokemon/${id}`);
  if (!res.ok) {
    throw new Error(`Erro ao buscar Pokémon #${id} na PokéAPI`);
  }

  const data = await res.json();
  const baseStats = extractBaseStats(data.stats);
  const scaledStats = calculateStats(baseStats, level, isBoss);
  const moves = await fetchFourAttackMoves(data.moves);

  const animatedSprite =
    data.sprites?.versions?.["generation-v"]?.["black-white"]?.animated?.front_default;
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
    isBoss,
    hasActed: false,
    ...scaledStats,
    moves,
  };
}

/**
 * Sorteia 1 Boss nível 100 e 8 Pokémon para o pool do jogador (nível aleatório até 70).
 */
export async function fetchRaidEncounter() {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const shuffled = shuffleArray(MOCK_POKEMON_DB);
    const bossRaw = shuffled[0];
    const poolRaw = shuffled.slice(1, GAME_CONFIG.POOL_SIZE + 1);

    const boss = buildMockPokemon(bossRaw, {
      level: GAME_CONFIG.BOSS_LEVEL,
      isBoss: true,
      uidSuffix: "boss",
    });

    const pool = poolRaw.map((raw, index) => {
      const level = randomInt(
        GAME_CONFIG.MIN_PLAYER_LEVEL,
        GAME_CONFIG.MAX_PLAYER_LEVEL
      );
      return buildMockPokemon(raw, {
        level,
        isBoss: false,
        uidSuffix: `p${index}`,
      });
    });

    return { boss, pool };
  }

  const [bossId] = getUniqueRandomIds(1);
  const poolIds = getUniqueRandomIds(GAME_CONFIG.POOL_SIZE, GAME_CONFIG.MAX_POKEMON_ID, [
    bossId,
  ]);

  const bossPromise = fetchPokemonById(bossId, {
    level: GAME_CONFIG.BOSS_LEVEL,
    isBoss: true,
    uidSuffix: "boss",
  });

  const poolPromises = poolIds.map((id, index) => {
    const level = randomInt(GAME_CONFIG.MIN_PLAYER_LEVEL, GAME_CONFIG.MAX_PLAYER_LEVEL);
    return fetchPokemonById(id, {
      level,
      isBoss: false,
      uidSuffix: `p${index}`,
    });
  });

  const [boss, pool] = await Promise.all([bossPromise, Promise.all(poolPromises)]);

  return { boss, pool };
}