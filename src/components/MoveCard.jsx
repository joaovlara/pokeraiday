import { TypeIcon } from "./TypeIcon";
import { typeMap } from "../utils/typeMap";

export function MoveCard({ move, disabled = false, onAttack }) {
  const typeInfo = typeMap[move.type?.toLowerCase()];
  const accentColor = typeInfo?.color ?? "var(--color-fallback-type)";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onAttack(move)}
      className="move-card"
      style={{ "--move-color": accentColor }}
    >
      <div className="move-card-info">
        <span className="move-card-name">
          {move.name.replace(/-/g, " ")}
        </span>
        <span className="move-card-power">Power: {move.power}</span>
      </div>

      <div className="move-card-right">
        <TypeIcon type={move.type} size="sm" />
      </div>
    </button>
  );
}