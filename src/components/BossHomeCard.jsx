import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function BossHomeCard({ boss }) {
  return (
    <section className="boss-card">
      <div className="boss-arena">
        <div aria-hidden="true" className="boss-glow" />
        <div aria-hidden="true" className="boss-ring boss-ring-outer" />
        <div aria-hidden="true" className="boss-ring boss-ring-inner" />

        <div aria-hidden="true" className="boss-pedestal">
          <div className="boss-pedestal-ring" />
        </div>
        <div className="boss-sprite-wrapper">
          <PokemonSprite
            pokemon={boss}
            className="w-72 h-72 sm:w-80 sm:h-80 object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]"
          />
        </div>
      </div>

      <div className="boss-info">
        <h2 className="boss-name">{boss.name.replace(/-/g, " ")}</h2>
        <div className="flex items-center gap-2">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="lg" />
          ))}
        </div>
      </div>
      <span className="boss-level">Nv. {boss.level}</span>
    </section>
  );
}
