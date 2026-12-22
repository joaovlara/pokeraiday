import { Skull, Clock } from "lucide-react";
import { PokemonSprite } from "./PokemonSprite";

export function TeamMemberCircle({
  pokemon,
  isSelected = false,
  disabled = false,
  isHit = false,
  onClick,
}) {
  const isDead = pokemon.currentHp <= 0;
  const hasActed = pokemon.hasActed && !isDead;

  const hpPercent = Math.max(
    0,
    Math.min(100, (pokemon.currentHp / Math.max(1, pokemon.maxHp)) * 100),
  );

  let ringColor = "#18b848";
  if (isDead || hpPercent <= 25) {
    ringColor = "#dc1f1f";
  } else if (hpPercent <= 50) {
    ringColor = "#eab308";
  }

  const ringStyle = {
    background: isDead
      ? "#2b2b2b"
      : `conic-gradient(${ringColor} ${hpPercent}%, #2b2b2b ${hpPercent}% 100%)`,
  };

  return (
    <button
      type="button"
      disabled={disabled || isDead || hasActed}
      onClick={onClick}
      title={`${pokemon.name.replace(/-/g, " ")} (Nv. ${pokemon.level}) - HP: ${pokemon.currentHp}/${pokemon.maxHp}`}
    >
      <div style={isHit ? { background: "#dc1f1f" } : ringStyle}>
        <div
          style={{
            backgroundColor: isHit
              ? "rgba(220, 31, 31, 0.45)"
              : isSelected
                ? "rgba(59, 130, 246, 0.35)"
                : "#141414",
          }}
        >
          <PokemonSprite pokemon={pokemon} />

          {isDead && (
            <div>
              <Skull />
            </div>
          )}

          {hasActed && (
            <div>
              <Clock />
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
