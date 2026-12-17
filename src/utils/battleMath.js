import { GAME_CONFIG } from "./constants";
import { getTypeMultiplier, getEffectivenessLabel } from "./typeChart";

/**
 * Gera um número inteiro aleatório entre min e max (inclusive).
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Calcula os status finais do Pokémon multiplicados pelo nível.
 * @param {Object} baseStats - { hp, attack, defense, spAttack, spDefense, speed }
 * @param {number} level - Nível do Pokémon (100 para Boss, 35-70 para jogador)
 * @param {boolean} isBoss - Se true, aplica o multiplicador de HP de Raid Boss
 */
export function calculateStats(baseStats, level, isBoss = false) {
  const rawHp = Math.floor((baseStats.hp * 2 * level) / 100) + level + 10;
  const maxHp = isBoss
    ? Math.floor(rawHp * GAME_CONFIG.BOSS_HP_MULTIPLIER)
    : rawHp;

  const scaleStat = (base) => Math.floor((base * 2 * level) / 100) + 5;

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
  // Verifica se o golpe errou pela precisão (accuracy)
  const accuracy = move.accuracy ?? 100;
  if (Math.random() * 100 > accuracy) {
    return {
      damage: 0,
      missed: true,
      isCrit: false,
      multiplier: 1,
      effectivenessText: "",
    };
  }

  const multiplier = getTypeMultiplier(move.type, defender.types);

  // Se o alvo for imune (0x), encerra o cálculo
  if (multiplier === 0) {
    return {
      damage: 0,
      missed: false,
      isCrit: false,
      multiplier: 0,
      effectivenessText: getEffectivenessLabel(0),
    };
  }

  // Usa Ataque Especial vs Defesa Especial se o golpe for 'special'
  const isSpecial = move.damageClass === "special";
  const attackStat = isSpecial ? attacker.spAttack : attacker.attack;
  const defenseStat = isSpecial ? defender.spDefense : defender.defense;

  // Fórmula oficial simplificada baseada em Nível e Poder do golpe
  const baseDamage =
    (((2 * attacker.level) / 5 + 2) * move.power * (attackStat / defenseStat)) /
      50 +
    2;

  // STAB: bônus de 1.5x se o tipo do golpe for igual a um dos tipos do atacante
  const stab = attacker.types.includes(move.type) ? 1.5 : 1;

  // Chance de acerto crítico (6.25% -> 1.5x de dano)
  const isCrit = Math.random() < 0.0625;
  const critMultiplier = isCrit ? 1.5 : 1;

  // Variação aleatória entre 0.85 e 1.0
  const randomFactor = 0.85 + Math.random() * 0.15;

  const finalDamage = Math.max(
    1,
    Math.floor(baseDamage * multiplier * stab * critMultiplier * randomFactor),
  );

  return {
    damage: finalDamage,
    missed: false,
    isCrit,
    multiplier,
    effectivenessText: getEffectivenessLabel(multiplier),
  };
}
