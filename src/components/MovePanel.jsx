import { Swords, Sparkles } from "lucide-react";
import { TypeBadge } from "./TypeBadge";
import { getTypeMultiplier } from "../utils/typeChart";

export function MovePanel({
  pokemon,
  bossTypes = [],
  disabled = false,
  onSelectMove,
}) {
  if (!pokemon) {
    return <div>Aguardando ação do Boss...</div>;
  }

  return (
    <div>
      <div>
        <span>
          Ataques de <strong>{pokemon.name.replace(/-/g, " ")}</strong>
        </span>
        <span>Nv.{pokemon.level}</span>
      </div>

      <div>
        {pokemon.moves.map((move, index) => {
          const multiplier = getTypeMultiplier(move.type, bossTypes);
          const isSuperEffective = multiplier >= 2;
          const isNotEffective = multiplier > 0 && multiplier < 1;
          const isImmune = multiplier === 0;

          return (
            <button
              key={`${move.name}-${index}`}
              type="button"
              disabled={disabled}
              onClick={() => onSelectMove(pokemon.uid, move)}
            >
              <div>
                <span>{move.name.replace(/-/g, " ")}</span>
                {move.damageClass === "special" ? <Sparkles /> : <Swords />}
              </div>

              <div>
                <TypeBadge type={move.type} size="xs" />

                <div>
                  {isSuperEffective && <span>{multiplier}x</span>}
                  {isNotEffective && <span>{multiplier}x</span>}
                  {isImmune && <span>0x</span>}
                  <span>PWR {move.power}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
