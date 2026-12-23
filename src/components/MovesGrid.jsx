import { Pointer } from "lucide-react";
import { TypeIcon } from "./TypeIcon";
import { typeMap } from "../utils/typeMap";

export function MovesGrid({ moves = [], disabled = false, onAttack }) {
  if (!Array.isArray(moves) || moves.length === 0) {
    return (
      <div className="w-full py-6 text-center text-sm text-gray-400 rounded-xl border border-gray-700/40 bg-black/40">
        Nenhum golpe ofensivo disponível
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* Cabeçalho acima dos ataques */}
      <div className="flex items-center justify-between px-0.5">
        <span className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-white">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_color-mix(in_srgb,var(--color-green-500)_80%,transparent)]" />
          Escolha um ataque
        </span>
        <span className="flex items-center gap-1.5 text-xs text-gray-400">
          <Pointer className="w-3.5 h-3.5" />
          Toque para usar
        </span>
      </div>

      {/* Grid 2x2 de ataques */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
        {moves.map((move, idx) => {
          const typeInfo = typeMap[move.type?.toLowerCase()];
          const accentColor = typeInfo?.color ?? "var(--color-fallback-type)";

          return (
            <button
              key={`${move.name}-${idx}`}
              type="button"
              disabled={disabled}
              onClick={() => onAttack(move)}
              className="group relative flex items-center justify-between gap-3 min-h-[84px] sm:min-h-[96px] px-4 sm:px-5 py-4 sm:py-5 rounded-xl text-left overflow-hidden cursor-pointer transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: `linear-gradient(90deg, color-mix(in srgb, ${accentColor} 18%, var(--color-surface-900)) 0%, color-mix(in srgb, ${accentColor} 6%, var(--color-surface-950)) 100%)`,
                border: `1px solid color-mix(in srgb, ${accentColor} 28%, transparent)`,
                borderLeft: `4px solid ${accentColor}`,
              }}
            >
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm sm:text-base font-bold text-white capitalize truncate leading-tight">
                  {move.name.replace(/-/g, " ")}
                </span>
                <span className="text-sm text-gray-300/85 leading-tight">
                  Power: {move.power}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <TypeIcon type={move.type} size="md" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
