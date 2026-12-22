import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function BossHomeCard({ boss }) {
  return (
    <section>
      <div>
        <h2>{boss.name.replace(/-/g, " ")}</h2>
        {boss.types.map((type) => (
          <TypeIcon key={type} type={type} size="lg" />
        ))}
      </div>
      <div>
        <div aria-hidden="true" />
        <PokemonSprite pokemon={boss} />
        <span>Nv. {boss.level}</span>
      </div>
    </section>
  );
}
