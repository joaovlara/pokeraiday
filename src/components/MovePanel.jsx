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
    return (
      <div className="flex min-h-32 items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-800/40 p-4 text-center text-sm text-slate-400">
        Aguardando ação do Boss...
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/90 p-3 md:p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">
          Ataques de{" "}
          <strong className="capitalize text-yellow-400">
            {pokemon.name.replace(/-/g, " ")}
          </strong>
        </span>
        <span className="text-[11px] font-mono text-slate-400">
          Nv.{pokemon.level}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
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
              className="flex min-h-14 flex-col justify-between rounded-lg border border-slate-600/80 bg-slate-900/80 p-2.5 text-left transition-all hover:border-yellow-400/70 hover:bg-slate-700/80 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="flex items-start justify-between gap-1">
                <span className="text-xs font-bold capitalize leading-tight text-slate-100 md:text-sm">
                  {move.name.replace(/-/g, " ")}
                </span>
                {move.damageClass === "special" ? (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                ) : (
                  <Swords className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-1">
                <TypeBadge type={move.type} size="xs" />

                <div className="flex items-center gap-1.5 text-[10px] font-mono tabular-nums text-slate-300">
                  {isSuperEffective && (
                    <span className="font-bold text-emerald-400">
                      {multiplier}x
                    </span>
                  )}
                  {isNotEffective && (
                    <span className="font-bold text-amber-400">
                      {multiplier}x
                    </span>
                  )}
                  {isImmune && (
                    <span className="font-bold text-rose-400">0x</span>
                  )}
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