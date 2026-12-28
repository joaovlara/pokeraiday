import { BarChart3 } from "lucide-react";

export function TypeChartButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Abrir tabela de tipos"
      title="Tabela de Tipos"
      className={`type-chart-btn ${className}`}
    >
      <BarChart3 className="size-5" aria-hidden="true" />
    </button>
  );
}
