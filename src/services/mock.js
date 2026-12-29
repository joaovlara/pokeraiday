import { GAME_CONFIG } from "../utils/constants";
import { calculateStats } from "../utils/battleMath";

const SPRITE_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated";
const ARTWORK_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";
const ICON_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white";

/**
 * Helper para montar um Pokémon no mesmo formato de pokeApi.js
 */
function createMockPokemon({
  id,
  name,
  types,
  baseStats,
  level,
  moves,
  uidSuffix,
}) {
  const scaledStats = calculateStats(baseStats, level);

  return {
    uid: `${id}-${uidSuffix}`,
    id,
    name,
    sprite: `${SPRITE_BASE}/${id}.gif`,
    officialArtwork: `${ARTWORK_BASE}/${id}.png`,
    icon: `${ICON_BASE}/${id}.png`,
    types,
    level,
    isBoss: false,
    hasActed: false,
    ...scaledStats,
    moves,
  };
}

/**
 * Boss fixo para testes: Charizard (Fire/Flying) Nv. 100
 */
function createMockBoss() {
  const id = 6;
  const level = GAME_CONFIG.BOSS_LEVEL;
  const baseStats = { hp: 78, attack: 84, defense: 78 };
  const scaledStats = calculateStats(baseStats, level);
  const bossHp = scaledStats.maxHp * GAME_CONFIG.BOSS_HP_MULTIPLIER;

  return {
    uid: `${id}-boss`,
    id,
    name: "CHARIZARD",
    sprite: `${SPRITE_BASE}/${id}.gif`,
    officialArtwork: `${ARTWORK_BASE}/${id}.png`,
    icon: `${ICON_BASE}/${id}.png`,
    types: ["fire", "flying"],
    level,
    isBoss: true,
    hasActed: false,
    ...scaledStats,
    maxHp: bossHp,
    currentHp: bossHp,
    moves: [
      { name: "flamethrower", type: "fire", power: 90 },
      { name: "wing-attack", type: "flying", power: 60 },
      { name: "dragon-claw", type: "dragon", power: 80 },
    ],
  };
}

/**
 * Retorna um encontro fixo no mesmo formato de fetchRaidEncounter()
 */
export async function fetchMockRaidEncounter() {
  const boss = createMockBoss();

  const pool = [
    // 1. Nv. 70 - Testa 4x (Rock Slide) e 0x (Earthquake)
    createMockPokemon({
      id: 76,
      name: "golem",
      types: ["rock", "ground"],
      baseStats: { hp: 80, attack: 120, defense: 130 },
      level: 70,
      uidSuffix: "p0",
      moves: [
        { name: "rock-slide", type: "rock", power: 75 }, // 4x no Boss
        { name: "earthquake", type: "ground", power: 100 }, // 0x no Boss (Imune)
        { name: "tackle", type: "normal", power: 40 }, // 1x
        { name: "defense-curl", type: "normal", power: null }, // Status
      ],
    }),
    // 2. Nv. 60 - Testa 2x (Surf) e resistência defensiva a Fogo
    createMockPokemon({
      id: 9,
      name: "blastoise",
      types: ["water"],
      baseStats: { hp: 79, attack: 83, defense: 100 },
      level: 60,
      uidSuffix: "p1",
      moves: [
        { name: "surf", type: "water", power: 90 }, // 2x no Boss
        { name: "ice-beam", type: "ice", power: 90 }, // 1x
        { name: "bite", type: "dark", power: 60 }, // 1x
        { name: "rapid-spin", type: "normal", power: 50 }, // 1x
      ],
    }),
    // 3. Nv. 55 - Testa 2x (Thunderbolt) e 0.5x (Quick Attack / Iron Tail)
    createMockPokemon({
      id: 25,
      name: "pikachu",
      types: ["electric"],
      baseStats: { hp: 35, attack: 55, defense: 40 },
      level: 55,
      uidSuffix: "p2",
      moves: [
        { name: "thunderbolt", type: "electric", power: 90 }, // 2x no Boss
        { name: "iron-tail", type: "steel", power: 100 }, // 0.5x no Boss
        { name: "quick-attack", type: "normal", power: 40 }, // 1x
        { name: "slam", type: "normal", power: 80 }, // 1x
      ],
    }),
    // 4. Nv. 65 - Testa 0.25x (Razor Leaf / Solar Beam)
    createMockPokemon({
      id: 3,
      name: "venusaur",
      types: ["grass", "poison"],
      baseStats: { hp: 80, attack: 82, defense: 83 },
      level: 65,
      uidSuffix: "p3",
      moves: [
        { name: "razor-leaf", type: "grass", power: 55 }, // 0.25x no Boss
        { name: "sludge-bomb", type: "poison", power: 90 }, // 1x
        { name: "take-down", type: "normal", power: 90 }, // 1x
        { name: "earthquake", type: "ground", power: 100 }, // 0x no Boss
      ],
    }),
    // 5. Nv. 35 (Nível mínimo) - Para testar dano baixo e sobrevivência
    createMockPokemon({
      id: 143,
      name: "snorlax",
      types: ["normal"],
      baseStats: { hp: 160, attack: 110, defense: 65 },
      level: 35,
      uidSuffix: "p4",
      moves: [
        { name: "body-slam", type: "normal", power: 85 }, // 1x
        { name: "rock-tomb", type: "rock", power: 60 }, // 4x no Boss
        { name: "crunch", type: "dark", power: 80 }, // 1x
        { name: "heavy-slam", type: "steel", power: 60 }, // 0.5x no Boss
      ],
    }),
    // 6. Nv. 50 - Testa 0.25x com tipo Inseto
    createMockPokemon({
      id: 212,
      name: "scizor",
      types: ["bug", "steel"],
      baseStats: { hp: 70, attack: 130, defense: 100 },
      level: 50,
      uidSuffix: "p5",
      moves: [
        { name: "x-scissor", type: "bug", power: 80 }, // 0.25x no Boss
        { name: "bullet-punch", type: "steel", power: 40 }, // 0.5x no Boss
        { name: "wing-attack", type: "flying", power: 60 }, // 1x
        { name: "night-slash", type: "dark", power: 70 }, // 1x
      ],
    }),
    // 7. Nv. 68 - Ataque físico muito alto
    createMockPokemon({
      id: 68,
      name: "machamp",
      types: ["fighting"],
      baseStats: { hp: 90, attack: 130, defense: 80 },
      level: 68,
      uidSuffix: "p6",
      moves: [
        { name: "cross-chop", type: "fighting", power: 100 }, // 0.5x no Boss
        { name: "stone-edge", type: "rock", power: 100 }, // 4x no Boss
        { name: "dynamic-punch", type: "fighting", power: 100 },
        { name: "payback", type: "dark", power: 50 },
      ],
    }),
    // 8. Nv. 45 - Testa resistência/imunidade contra Dragão/Fantasma
    createMockPokemon({
      id: 94,
      name: "gengar",
      types: ["ghost", "poison"],
      baseStats: { hp: 60, attack: 65, defense: 60 },
      level: 45,
      uidSuffix: "p7",
      moves: [
        { name: "shadow-claw", type: "ghost", power: 70 }, // 1x
        { name: "thunder-punch", type: "electric", power: 75 }, // 2x no Boss
        { name: "poison-jab", type: "poison", power: 80 }, // 1x
        { name: "brick-break", type: "fighting", power: 75 }, // 0.5x no Boss
      ],
    }),
  ];

  return { boss, pool };
}
