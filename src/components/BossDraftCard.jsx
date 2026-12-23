import { BossArena } from "./BossArena";
import { TypeIcon } from "./TypeIcon";

export function BossDraftCard({ boss }) {
  return (
    <section className="boss-draft-card">
      <span className="boss-level boss-draft-level">Nível {boss.level}</span>

      {/* Coluna esquerda: informações */}
      <div className="boss-draft-info">
        <span className="boss-draft-label">Raid Boss</span>

        <h2 className="boss-name boss-draft-name">
          {boss.name.replace(/-/g, " ")}
        </h2>

        <div className="flex items-center flex-wrap gap-2">
          {boss.types.map((type) => (
            <div key={type} className="flex items-center gap-2">
              <TypeIcon type={type} size="md" />
              <span className="text-xs font-bold uppercase tracking-wider text-cinza-100">
                {type}
              </span>
            </div>
          ))}
        </div>

        <div className="boss-draft-stats">
          <div className="boss-draft-stat">
            <span className="boss-draft-stat-label">HP</span>
            <span className="boss-draft-stat-value">{boss.maxHp}</span>
          </div>

          <span aria-hidden="true" className="boss-draft-stat-dot" />

          <div className="boss-draft-stat">
            <span className="boss-draft-stat-label">Ataque</span>
            <span className="boss-draft-stat-value">{boss.attack}</span>
          </div>

          <span aria-hidden="true" className="boss-draft-stat-dot" />

          <div className="boss-draft-stat">
            <span className="boss-draft-stat-label">Defesa</span>
            <span className="boss-draft-stat-value">{boss.defense}</span>
          </div>
        </div>

        {boss.weaknesses?.length > 0 && (
          <div className="boss-draft-weaknesses">
            Fraquezas: {boss.weaknesses.join(", ")}
          </div>
        )}
      </div>

      {/* Coluna direita: arena reutilizável */}
      <BossArena boss={boss} size="draft" />
    </section>
  );
}