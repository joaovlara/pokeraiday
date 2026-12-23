export function GameHeader() {
  return (
    <header className="game-header">
      <h1 className="game-title">
        POKÉ<span className="text-vermelho-500">RAIDAY</span>
      </h1>

      <div className="badge-container">
        <span className="badge-line" />
        <div className="badge">DESAFIO DO DIA</div>
        <span className="badge-line" />
      </div>
    </header>
  );
}