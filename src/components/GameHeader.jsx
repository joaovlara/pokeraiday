
export function GameHeader() {
  return (
    <header className="flex flex-col justify-center items-center space-y-3">
      <h1 className="game-title">
        POKÉ<span className="highlight">RAIDAY</span>
      </h1>

      <div className="badge-container">
        <span className=""></span>
        <div className="badge">DESAFIO DO DIA</div>
        <span className=""></span>
      </div>
    </header>
  );
}