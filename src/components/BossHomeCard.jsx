import { BossArena } from "./BossArena";
import { TypeIcon } from "./TypeIcon";

export function BossHomeCard({ boss }) {
  return (
    <section className="boss-card">
      <div className="boss-info">
        <h2 className="boss-name boss-name--home">
          {boss.name.replace(/-/g, " ")}
        </h2>
        <div className="flex items-center gap-2">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="lg" />
          ))}
        </div>
      </div>

      <BossArena boss={boss} size="home" className="mb-5" />

      <span className="boss-level">Nv. {boss.level}</span>
    </section>
  );
}
