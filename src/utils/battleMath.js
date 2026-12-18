import { GAME_CONFIG } from "./constants";
import { getTypeMultiplier, getEffectivenessLabel } from "./typeChart";

/**
 * Gera um número inteiro aleatório entre min e max (inclusive).
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Calcula os status finais com IV 31 e EV 0.
 * @param {Object} baseStats - { hp, attack, defense, spAttack, spDefense, speed }
 * @param {number} level - Nível do Pokémon (100 para Boss, 35-70 para jogador)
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
    spAttack: scaleStat(baseStats.spAttack),
    spDefense: scaleStat(baseStats.spDefense),
    speed: scaleStat(baseStats.speed),
  };
}

/**
 * Calcula o dano de um golpe e retorna os detalhes para o BattleLog.
 * @param {Object} attacker - Objeto do Pokémon atacante
 * @param {Object} defender - Objeto do Pokémon defensor
 * @param {Object} move - { name, type, power, accuracy, damageClass }
 */
export function calculateDamage(attacker, defender, move) {
  if (!attacker || !defender || attacker.currentHp <= 0 || defender.currentHp <= 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      isStatus: false,
      multiplier: 1,
      effectivenessText: "",
    };
  }

  if (!move || move.damageClass === "status" || !Number.isFinite(move.power) || move.power <= 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      isStatus: true,
      multiplier: 1,
      effectivenessText: "",
    };
  }

  const accuracy = move.accuracy ?? 100;
  if (Math.random() * 100 > accuracy) {
    return {
      damage: 0,
      missed: true,
      isCrit: false,
      isStatus: false,
      multiplier: 1,
      effectivenessText: "",
    };
  }

  const multiplier = getTypeMultiplier(move.type, defender.types);
  if (multiplier === 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      isStatus: false,
      multiplier: 0,
      effectivenessText: getEffectivenessLabel(0),
    };
  }

  const isSpecial = move.damageClass === "special";
  const attackStat = isSpecial ? attacker.spAttack : attacker.attack;
  const defenseStat = isSpecial ? defender.spDefense : defender.defense;

  if (!Number.isFinite(attackStat) || !Number.isFinite(defenseStat) || defenseStat <= 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      isStatus: false,
      multiplier,
      effectivenessText: getEffectivenessLabel(multiplier),
    };
  }

  if (!Number.isFinite(attacker.level) || attacker.level <= 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      isStatus: false,
      multiplier,
      effectivenessText: getEffectivenessLabel(multiplier),
    };
  }

  const attackerTypes = Array.isArray(attacker.types) ? attacker.types : [];
  const stab = attackerTypes.includes(move.type) ? 1.5 : 1;
  const isCrit = Math.random() < 0.0625;
  const critMultiplier = isCrit ? 1.5 : 1;
  const randomFactor = 0.85 + Math.random() * 0.15;

  const baseDamage =
    (((2 * attacker.level) / 5 + 2) * move.power * (attackStat / defenseStat)) /
      50 +
    2;

  const finalDamage = Math.max(
    1,
    Math.floor(baseDamage * randomFactor * stab * multiplier * critMultiplier),
  );

  return {
    damage: finalDamage,
    missed: false,
    isCrit,
    isStatus: false,
    multiplier,
    effectivenessText: getEffectivenessLabel(multiplier),
  };
}
