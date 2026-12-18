import { TypeIcon } from "./TypeIcon";

export function MovesGrid({ moves = [], disabled = false, onAttack }) {
  if (!Array.isArray(moves) || moves.length === 0) {
    return (
      <div className="rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-5 text-center text-sm text-neutral-400">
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
          className="move-btn flex min-h-18 items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold capitalize text-white sm:text-base">
              {move.name.replace(/-/g, " ")}
            </span>
            <span className="text-xs text-neutral-400">
              Power: {move.power}
            </span>
          </div>
          <TypeIcon type={move.type} size="md" />
        </button>
      ))}
    </div>
  );
}
