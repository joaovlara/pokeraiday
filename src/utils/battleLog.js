export function formatName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, " ");
}

export function createLogEntry(message, type = "info") {
  return {
    id: `${Date.now()}-${Math.random()}`,
    message,
    type,
  };
}

export function buildAttackLog({
  attackerName,
  moveName,
  result,
  appliedDamage,
  isBoss,
  targetName = "",
}) {
  const actor = formatName(attackerName);
  const move = formatName(moveName);
  const targetSuffix = targetName ? ` em ${formatName(targetName)}` : "";

  if (result.multiplier === 0) {
    return {
      message: `${actor} usou ${move}, mas não teve efeito!`,
      type: "miss",
    };
  }

  if (result.isStatus) {
    return {
      message: `${actor} usou ${move}, um golpe de status!`,
      type: "info",
    };
  }

  const critText = result.isCrit ? " Crítico!" : "";
  const effText = result.effectivenessText
    ? ` ${result.effectivenessText}`
    : "";

  return {
    message: `${actor} usou ${move}${targetSuffix} (-${appliedDamage} HP).${critText}${effText}`,
    type: isBoss ? "boss" : "player",
  };
}
