import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function BossHomeCard({ boss }) {
  const spriteSrc = boss?.sprite || boss?.officialArtwork;

  return (
    <section className="boss-card">
      <div className="boss-info">
        <h2 className="boss-name">{boss.name.replace(/-/g, " ")}</h2>
        <div className="flex items-center gap-2">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="lg" />
          ))}
        </div>
      </div>
      <div className="boss-arena">
        {/* Anéis finos concêntricos atrás do boss */}
        <div aria-hidden="true" className="boss-ring boss-ring-outer" />
        <div aria-hidden="true" className="boss-ring boss-ring-inner" />

        {/* Pedestal 3D com borda neon vermelha */}
        <div aria-hidden="true" className="boss-pedestal">
          <div className="boss-pedestal-ring" />
        </div>

        {/* Sprite do Pokémon posicionado sobre o pedestal */}
        <div className="boss-sprite-wrapper animate-boss-float">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            <PokemonSprite
              pokemon={boss}
              pixelated
              className="w-full h-full object-contain boss-sprite-pulse"
            />

            {/* Camada de luz vermelha recortada exatamente no formato do sprite */}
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
      <span className="boss-level">Nv. {boss.level}</span>
    </section>
  );
}
