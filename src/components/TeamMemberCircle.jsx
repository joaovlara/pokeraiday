import { Clock, Sword } from "lucide-react";
import { PokemonSprite } from "./PokemonSprite";

export function TeamMemberCircle({
  pokemon,
  isSelected = false,
  disabled = false,
  isHit = false,
  isTargeted = false,
  onClick,
}) {
  const isDead = pokemon.currentHp <= 0;
  const hasActed = pokemon.hasActed && !isDead;

  const hpPercent = Math.max(
    0,
    Math.min(100, (pokemon.currentHp / Math.max(1, pokemon.maxHp)) * 100),
  );

  const hpStateClass =
    isDead || hpPercent <= 25
      ? "team-member-btn--hp-low"
      : hpPercent <= 50
        ? "team-member-btn--hp-mid"
        : "team-member-btn--hp-high";

  return (
    <button
      type="button"
      disabled={disabled || isDead || hasActed}
      onClick={onClick}
      style={{ "--hp-percent": `${hpPercent}%` }}
      className={[
        "team-member-btn lg:size-[4.5rem]",
        hpStateClass,
        isSelected && "team-member-btn--selected",
        isDead && "team-member-btn--dead",
        hasActed && "team-member-btn--acted",
        isTargeted && "team-member-btn--targeted",
        isHit && "team-member-btn--hit animate-hit-red",
      ]
        .filter(Boolean)
        .join(" ")}
      title={`${pokemon.name.replace(/-/g, " ")} (Nv. ${pokemon.level}) - HP: ${pokemon.currentHp}/${pokemon.maxHp}`}
    >
      <div className="team-member-ring lg:size-full">
        <div className="team-member-inner lg:size-full">
          <PokemonSprite
            pokemon={pokemon}
            variant="default"
            className="-scale-x-100 team-member-sprite lg:size-[85%]"
          />

          {isDead && (
            <div className="team-member-overlay team-member-overlay--dead">
              <span aria-hidden="true" className="team-member-sleep">
                Zzz
              </span>
            </div>
          )}

          {hasActed && (
            <div className="team-member-overlay team-member-overlay--acted">
              <Clock className="text-yellow-400 h-5 w-5 lg:h-4 lg:w-4" />
            </div>
          )}
        </div>
      </div>

      {isHit && (
        <span
          aria-hidden="true"
          className="team-member-status team-member-status--hit"
        >
          <Sword className="h-3.5 w-3.5 lg:h-3 lg:w-3" strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}