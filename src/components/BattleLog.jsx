const LOG_CLASSES = {
  player: "battle-log-item--player",
  boss: "battle-log-item--boss",
  faint: "battle-log-item--faint",
  victory: "battle-log-item--victory",
  miss: "battle-log-item--miss",
  round: "battle-log-item--round",
  info: "battle-log-item--info",
};

export function BattleLog({ entries }) {
  return (
    <div className="battle-log">
      <h4 className="battle-log-title">Registro da Batalha</h4>

      <ul className="battle-log-list">
        {entries.length === 0 ? (
          <li className="battle-log-empty">Nenhuma ação registrada ainda...</li>
        ) : (
          entries.map((entry) => (
            <li
              key={entry.id}
              className={LOG_CLASSES[entry.type] || LOG_CLASSES.info}
            >
              {entry.message}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}