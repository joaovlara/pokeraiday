import { Skull, Clock } from "lucide-react";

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

  // Cor do anel de vida
  let ringColor = "#18b848"; // verde (> 50%)
  if (isDead)
    ringColor = "#dc1f1f"; // vermelho (morto)
  else if (hpPercent <= 25)
    ringColor = "#dc1f1f"; // vermelho crítico
  else if (hpPercent <= 50) ringColor = "#eab308"; // amarelo atenção

  // Fundo conic-gradient que forma o anel de vida na borda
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
      className={`group relative flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none ${
        isSelected ? "z-10 scale-110" : "hover:scale-105"
      } ${isDead ? "opacity-35 grayscale" : hasActed ? "opacity-45 grayscale" : ""} ${
        isHit ? "z-20 scale-110 animate-hit-red" : ""
      } ${disabled && !isDead && !hasActed ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full p-[3.5px] sm:h-20 sm:w-20"
        style={isHit ? { background: "var(--hp-boss)" } : ringStyle}
      >
        <div
          className="relative flex h-full w-full items-center justify-center rounded-full p-2 transition-colors duration-200"
          style={{
            backgroundColor: isHit
              ? "rgba(220, 31, 31, 0.45)"
              : isSelected
                ? `${ringColor}33`
                : "var(--bg-card)",
          }}
        >
          <img
            src={pokemon.sprite || pokemon.officialArtwork}
            alt={pokemon.name}
            className={`h-full w-full object-contain transition-transform duration-200 ${
              isSelected || isHit ? "scale-125" : "scale-100"
            }`}
          />
          {/* ... overlays de Skull e Clock ... */}
        </div>
      </div>
    </button>
  );
}
