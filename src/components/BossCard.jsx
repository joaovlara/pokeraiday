import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";
import { PokemonSprite } from "./PokemonSprite";

export function BossCard({
  boss,
  variant = "home", // 'home' | 'draft' | 'battle'
  isHit = false,
}) {
  const isBattle = variant === "battle";
  const isDraft = variant === "draft";

  if (isBattle) {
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

        {/* Sprite em GIF animado BEM maior */}
        <div>
          <PokemonSprite pokemon={boss} />
        </div>

        {/* Barra de HP + Ícones de tipo na mesma linha */}
        <div>
          <div>
            <HealthBar
              current={boss.currentHp}
              max={boss.maxHp}
              variant="boss"
            />
          </div>

          <div>
            {boss.types.map((type) => (
              <TypeIcon key={type} type={type} size="lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div>
        <span>Raid Boss</span>
        <span>Nível {boss.level}</span>
      </div>

      <h2>{boss.name.replace(/-/g, " ")}</h2>

      <div>
        <PokemonSprite pokemon={boss} />
      </div>

      <div>
        {boss.types.map((type) => (
          <TypeIcon key={type} type={type} size="lg" showLabelBelow />
        ))}
      </div>

      <div>
        <div>
          <span>HP</span>
          <span>{boss.maxHp}</span>
        </div>
        <div>
          <span>Ataque</span>
          <span>{boss.attack}</span>
        </div>
        <div>
          <span>Defesa</span>
          <span>{boss.defense}</span>
        </div>
      </div>
    </section>
  );
}
