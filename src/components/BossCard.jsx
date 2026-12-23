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
  const spriteSrc = boss?.sprite || boss?.officialArtwork;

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

  if (isDraft) {
    return (
      <section className="boss-draft-card">
        <span className="boss-draft-level">Nível {boss.level}</span>

        {/* Coluna esquerda: informações */}
        <div className="boss-draft-info">
          <span className="boss-draft-label">Raid Boss</span>

          <h2 className="boss-draft-name">{boss.name.replace(/-/g, " ")}</h2>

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

        {/* Coluna direita: mini arena + sprite animado */}
        <div className="boss-draft-arena">
          <div
            aria-hidden="true"
            className="boss-draft-ring boss-draft-ring-outer"
          />
          <div
            aria-hidden="true"
            className="boss-draft-ring boss-draft-ring-inner"
          />

          <div aria-hidden="true" className="boss-draft-pedestal">
            <div className="boss-draft-pedestal-ring" />
          </div>

          <div className="boss-draft-sprite-wrapper animate-boss-float">
            <div className="relative w-40 h-40 sm:w-44 sm:h-44">
              <PokemonSprite
                pokemon={boss}
                pixelated
                className="w-full h-full object-contain boss-sprite-pulse"
              />

              <div
                aria-hidden="true"
                className="boss-sprite-shine"
                style={{
                  WebkitMaskImage: `url(${spriteSrc})`,
                  maskImage: `url(${spriteSrc})`,
                }}
              />
            </div>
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
