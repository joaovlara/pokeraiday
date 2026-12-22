import { TypeIcon } from "./TypeIcon";

export function MovesGrid({ moves = [], disabled = false, onAttack }) {
  if (!Array.isArray(moves) || moves.length === 0) {
    return <div>Nenhum golpe ofensivo disponível</div>;
  }

  return (
    <div>
      {moves.map((move, idx) => (
        <button
          key={`${move.name}-${idx}`}
          type="button"
          disabled={disabled}
          onClick={() => onAttack(move)}
        >
          <div>
            <span>
              {move.name.replace(/-/g, " ")}
            </span>
            <span>
              Power: {move.power}
            </span>
          </div>
          <TypeIcon type={move.type} size="md" />
        </button>
      ))}
    </div>
  );
}