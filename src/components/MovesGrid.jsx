import { Pointer } from "lucide-react";
import { MoveCard } from "./MoveCard";

export function MovesGrid({ moves = [], disabled = false, onAttack }) {
  if (!Array.isArray(moves) || moves.length === 0) {
    return <div className="moves-empty">Nenhum golpe ofensivo disponível</div>;
  }

  return (
    <div className="moves-section">
      {/* Cabeçalho acima dos ataques */}
      <div className="moves-header">
        <span className="moves-header-title">
          <span className="moves-header-dot" aria-hidden="true" />
          Escolha um ataque
        </span>
        <span className="moves-header-hint">
          <Pointer className="w-3.5 h-3.5" aria-hidden="true" />
          Toque para usar
        </span>
      </div>

      {/* Grid 2x2 de ataques */}
      <div className="moves-grid">
        {moves.map((move, idx) => (
          <MoveCard
            key={`${move.name}-${idx}`}
            move={move}
            disabled={disabled}
            onAttack={onAttack}
          />
        ))}
      </div>
    </div>
  );
}
