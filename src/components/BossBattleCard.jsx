import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";
import { PokemonSprite } from "./PokemonSprite";

export function BossBattleCard({ boss, isHit = false }) {
  return (
    <section>
      {/* Topo: Nome + Nível + Etiqueta */}
      <div>
        <div>
          <span>Raid Boss</span>
          <h2>{boss.name.replace(/-/g, " ")}</h2>
        </div>

        <span>Nível {boss.level}</span>
      </div>

      {/* Sprite em GIF animado */}
      <div>
        <PokemonSprite pokemon={boss} />
      </div>

      {/* Barra de HP + Ícones de tipo na mesma linha */}
      <div>
        <div>
          <HealthBar current={boss.currentHp} max={boss.maxHp} variant="boss" />
        </div>

        <div>
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="md" />
          ))}
        </div>
      </div>
    </section>
  );
}
