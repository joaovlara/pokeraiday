const LOG_COLORS = {
  player: "text-emerald-400",
  boss: "text-red-400",
  faint: "text-red-500 font-semibold",
  victory: "text-yellow-400 font-bold",
  miss: "text-text-muted italic",
  round: "mt-1 border-t border-border-subtle pt-1.5 font-semibold text-text-secondary",
  info: "text-text-secondary",
};

export function BattleLog({ entries }) {
  return (
    <div className="solid-card flex h-full flex-col p-4">
      <h4 className="mb-2 shrink-0 text-sm font-bold text-text-primary">
        Registro da Batalha
      </h4>

      <ul className="max-h-28 flex-1 space-y-1 overflow-y-auto text-xs text-text-secondary lg:max-h-none">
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