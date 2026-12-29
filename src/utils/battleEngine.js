import { calculateDamage, randomInt } from "./battleMath";
import { buildAttackLog, formatName } from "./battleLog";

export function resolvePlayerAttack(attacker, boss, team, move) {
  const result = calculateDamage(attacker, boss, move);
  const appliedDamage = result.isStatus
    ? 0
    : Math.min(result.damage, boss.currentHp);
  const newBossHp = Math.max(0, boss.currentHp - appliedDamage);

  const updatedBoss = { ...boss, currentHp: newBossHp };
  const updatedTeam = team.map((p) =>
    p.uid === attacker.uid ? { ...p, hasActed: true } : p,
  );

  const logs = [
    buildAttackLog({
      attackerName: attacker.name,
      moveName: move.name,
      result,
      appliedDamage,
      isBoss: false,
    }),
  ];

  const isVictory = newBossHp === 0;
  const nextReady = !isVictory
    ? updatedTeam.find((p) => p.currentHp > 0 && !p.hasActed) || null
    : null;

  return {
    updatedBoss,
    updatedTeam,
    appliedDamage,
    didHit: appliedDamage > 0,
    isVictory,
    nextReady,
    logs,
  };
}

export function pickBossTarget(team) {
  const aliveTargets = team.filter((p) => p.currentHp > 0);
  if (aliveTargets.length === 0) return null;
  return aliveTargets[randomInt(0, aliveTargets.length - 1)];
}

export function resolveBossAttack(boss, target, team) {
  const bossMoves = Array.isArray(boss.moves) ? boss.moves : [];
  const logs = [];
  let appliedDamage = 0;
  let didHit = false;

  if (bossMoves.length === 0) {
    logs.push({
      message: `${formatName(boss.name)} não possui golpe ofensivo!`,
      type: "miss",
    });
  } else {
    const move = bossMoves[randomInt(0, bossMoves.length - 1)];
    const result = calculateDamage(boss, target, move);

    if (!result.isStatus && result.multiplier !== 0 && result.damage > 0) {
      appliedDamage = Math.min(result.damage, target.currentHp);
      didHit = true;
    }

    logs.push(
      buildAttackLog({
        attackerName: boss.name,
        moveName: move.name,
        result,
        appliedDamage,
        isBoss: true,
        targetName: target.name,
      }),
    );
  }

  const updatedTeam = team.map((p) => {
    if (p.uid !== target.uid) {
      return { ...p, hasActed: p.currentHp <= 0 };
    }
    const newHp = Math.max(0, p.currentHp - appliedDamage);
    if (newHp === 0 && p.currentHp > 0) {
      logs.push({
        message: `${formatName(p.name)} foi derrotado!`,
        type: "faint",
      });
    }
    return { ...p, currentHp: newHp, hasActed: newHp === 0 };
  });

  const remainingAlive = updatedTeam.filter((p) => p.currentHp > 0);
  const isDefeat = remainingAlive.length === 0;

  return {
    updatedTeam,
    remainingAlive,
    didHit,
    isDefeat,
    logs,
  };
}
