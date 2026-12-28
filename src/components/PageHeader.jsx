import { ArrowLeft } from "lucide-react";

export function PageHeader({
  onBack,
  backLabel = "Voltar",
  badge,
  title,
  subtitle,
}) {
  return (
    <div className="page-header">
      {onBack && (
        <button type="button" onClick={onBack} className="page-header-back-btn">
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>{backLabel}</span>
        </button>
      )}

      <header className="page-header-content">
        {badge && <span className="page-header-badge">{badge}</span>}
        <h1 className="page-header-title">{title}</h1>
        {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      </header>
    </div>
  );
}
