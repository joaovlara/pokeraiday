import { TypeIcon } from "./TypeIcon";

export function MovesGrid({ moves = [], disabled = false, onAttack }) {
  if (!Array.isArray(moves) || moves.length === 0) {
    return (
      <div className="rounded-lg border border-border-subtle bg-bg-card px-4 py-5 text-center text-sm text-text-secondary">
        Nenhum golpe ofensivo disponível
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {moves.map((move, idx) => (
        <button
          key={`${move.name}-${idx}`}
          type="button"
          disabled={disabled}
          onClick={() => onAttack(move)}
          className="move-btn flex min-h-16 items-center justify-between gap-3 px-4 py-2.5 text-left sm:min-h-18 sm:py-3"
        >
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold capitalize text-text-primary sm:text-base">
              {move.name.replace(/-/g, " ")}
            </span>
            <span className="text-xs text-text-secondary">
              Power: {move.power}
            </span>
          </div>
          <TypeIcon type={move.type} size="md" />
        </button>
      ))}
    </div>
  );
}