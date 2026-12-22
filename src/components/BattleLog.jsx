export function BattleLog({ entries }) {
  return (
    <div>
      <h4>Registro da Batalha</h4>

      <ul>
        {entries.length === 0 ? (
          <li>Nenhuma ação registrada ainda...</li>
        ) : (
          entries.map((entry) => <li key={entry.id}>{entry.message}</li>)
        )}
      </ul>
    </div>
  );
}
