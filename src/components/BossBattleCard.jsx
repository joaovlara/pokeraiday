import { BossArena } from "./BossArena";
import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";

export function BossBattleCard({ boss, isHit = false, isAttacking = false }) {
  return (
    <section className="boss-battle-card shadow-[0_10px_20px_-8px_rgba(0,0,0,0.5)]">
      {/* Topo flutuante: etiqueta, nome, tipos, barra de HP e nível */}
      <div className="boss-battle-info">
        <div>
          <span className="boss-draft-label">Raid Boss</span>

          <div className="boss-battle-name-row">
            <h2 className="boss-battle-name">{boss.name.replace(/-/g, " ")}</h2>

            <div className="flex items-center gap-1.5">
              {boss.types.map((type) => (
                <TypeIcon key={type} type={type} size="sm" />
              ))}
            </div>
          </div>
        </div>

        <div className="boss-battle-hp">
          <HealthBar
            current={boss.currentHp ?? boss.hp ?? boss.maxHp}
            max={boss.maxHp}
            variant="boss"
            isHit={isHit}
          />
        </div>

        <span className="boss-battle-level">Nv. {boss.level}</span>
      </div>

      {/* Arena centralizada (levemente à direita) */}
      <BossArena
        boss={boss}
        size="battle"
        isHit={isHit}
        isAttacking={isAttacking}
      />
    </section>
  );
}