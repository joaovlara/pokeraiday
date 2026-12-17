export const GAME_CONFIG = {
  POOL_SIZE: 8, // Quantidade sorteada para o jogador escolher
  TEAM_SIZE: 5, // Tamanho final da equipe
  BOSS_LEVEL: 100, // Nível fixo do Boss
  BOSS_HP_MULTIPLIER: 4, // Multiplicador para o Boss aguentar 5 ataques por rodada
  MIN_PLAYER_LEVEL: 35, // Nível mínimo dos sorteados
  MAX_PLAYER_LEVEL: 70, // Nível máximo dos sorteados
  MAX_POKEMON_ID: 649, // Até a 5ª geração (sprites animados garantidos)
};

// Cores por tipo para o componente TypeBadge.jsx
export const TYPE_COLORS = {
  normal: "bg-stone-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400 text-stone-900",
  grass: "bg-green-500",
  ice: "bg-cyan-300 text-stone-900",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-300 text-stone-900",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-yellow-700",
  ghost: "bg-violet-700",
  dragon: "bg-indigo-600",
  dark: "bg-stone-700",
  steel: "bg-slate-400",
  fairy: "bg-pink-300 text-stone-900",
};
