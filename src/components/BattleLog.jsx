const LOG_STYLES = {
  player: "text-emerald-300",
  boss: "text-rose-300",
  faint: "text-rose-500 font-semibold",
  victory: "text-yellow-400 font-bold",
  miss: "text-slate-400 italic",
  round: "text-sky-300 font-semibold border-t border-slate-700/70 pt-1.5 mt-1",
  info: "text-slate-300",
};

export function BattleLog({ entries }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3">
      <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
        Registro da Batalha
      </h4>

      <ul className="max-h-36 space-y-1.5 overflow-y-auto pr-1 text-xs md:max-h-48">
        {entries.length === 0 ? (
          <li className="text-slate-500">Nenhuma ação ainda...</li>
        ) : (
          entries.map((entry) => (
            <li
              key={entry.id}
              className={`leading-snug ${LOG_STYLES[entry.type] || LOG_STYLES.info}`}
            >
              {entry.message}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}