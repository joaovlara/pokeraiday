import { GAME_CONFIG } from "./constants";
import { getTypeMultiplier, getEffectivenessLabel } from "./typeChart";

/**
 * Gera um número inteiro aleatório entre min e max (inclusive).
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Calcula HP, Attack e Defense com IV 31 e EV 0.
 * @param {Object} baseStats - { hp, attack, defense }
 * @param {number} level - Nível do Pokémon
 */
export function calculateStats(baseStats, level) {
  const hpWithIvEv = Math.floor(((2 * baseStats.hp + 31) * level) / 100);
  const maxHp = hpWithIvEv + level + 10;

  const scaleStat = (base) =>
    Math.floor(((2 * base + 31) * level) / 100) + 5;

  return {
    maxHp,
    currentHp: maxHp,
    attack: scaleStat(baseStats.attack),
    defense: scaleStat(baseStats.defense),
  };
}

/**
 * Calcula o dano usando Attack/Defense, efetividade de tipo e crítico.
 * @param {Object} attacker - Objeto do Pokémon atacante
 * @param {Object} defender - Objeto do Pokémon defensor
 * @param {Object} move - { name, type, power }
 */
export function calculateDamage(attacker, defender, move) {
  const emptyResult = {
    damage: 0,
    isCrit: false,
    isStatus: false,
    multiplier: 1,
    effectivenessText: "",
  };

  if (
    !attacker ||
    !defender ||
    attacker.currentHp <= 0 ||
    defender.currentHp <= 0
  ) {
    return {
      ...emptyResult,
    };
  }

  if (
    !move ||
    !Number.isFinite(move.power) ||
    move.power <= 0
  ) {
    return {
      ...emptyResult,
      isStatus: true,
    };
  }

  const attackStat = attacker.attack;
  const defenseStat = defender.defense;
  if (
    !Number.isFinite(attackStat) ||
    !Number.isFinite(defenseStat) ||
    defenseStat <= 0 ||
    !Number.isFinite(attacker.level) ||
    attacker.level <= 0
  ) {
    return {
      ...emptyResult,
    };
  }

  const critChance = attacker.isBoss
    ? GAME_CONFIG.BOSS_CRIT_CHANCE
    : GAME_CONFIG.PLAYER_CRIT_CHANCE;
  const isCrit = Math.random() < critChance;
  const critMultiplier = isCrit ? GAME_CONFIG.CRIT_MULTIPLIER : 1;
  const multiplier = getTypeMultiplier(move.type, defender.types);

  if (multiplier === 0) {
    return {
      damage: 0,
      isCrit,
      isStatus: false,
      multiplier,
      effectivenessText: getEffectivenessLabel(0),
    };
  }

  const baseDamage =
    (((2 * attacker.level) / 5 + 2) * move.power * (attackStat / defenseStat)) /
      50 +
    2;

  const finalDamage = Math.floor(baseDamage * multiplier * critMultiplier);

  return {
    damage: finalDamage,
    isCrit,
    isStatus: false,
    multiplier,
    effectivenessText: getEffectivenessLabel(multiplier),
  };
}
