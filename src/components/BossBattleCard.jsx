import { BossArena } from "./BossArena";
import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";

export function BossBattleCard({ boss, isHit = false }) {
  return (
    <section className={isHit ? "animate-hit-red" : ""}>
      {/* Topo: Nome + Nível + Etiqueta */}
      <div className="flex items-start justify-between">
        <div>
          <span className="boss-draft-label">Raid Boss</span>
          <h2 className="boss-name text-2xl sm:text-3xl">
            {boss.name.replace(/-/g, " ")}
          </h2>
        </div>

        <span className="boss-level">Nível {boss.level}</span>
      </div>

      {/* Arena reutilizável com o sprite do boss */}
      <BossArena boss={boss} size="battle" />

      {/* Barra de HP + Ícones de tipo na mesma linha */}
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <HealthBar current={boss.currentHp} max={boss.maxHp} variant="boss" />
        </div>

        <div className="flex items-center gap-2">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="md" />
          ))}
        </div>
      </div>
    </section>
  );
}