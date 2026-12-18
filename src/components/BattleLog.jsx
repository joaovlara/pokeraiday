const LOG_COLORS = {
  player: "text-emerald-400",
  boss: "text-red-400",
  faint: "text-red-500 font-semibold",
  victory: "text-yellow-400 font-bold",
  miss: "text-neutral-500 italic",
  round: "text-neutral-300 font-semibold border-t border-neutral-800 pt-1.5 mt-1",
  info: "text-neutral-300",
};

export function BattleLog({ entries }) {
  return (
    <div className="solid-card p-4">
      <h4 className="mb-2 text-sm font-bold text-white">Registro da Batalha</h4>

      <ul className="max-h-28 space-y-1 overflow-y-auto text-xs text-neutral-400">
        {entries.length === 0 ? (
          <li>Nenhuma ação registrada ainda...</li>
        ) : (
          entries.map((entry) => (
            <li key={entry.id} className={LOG_COLORS[entry.type] || LOG_COLORS.info}>
              {entry.message}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}