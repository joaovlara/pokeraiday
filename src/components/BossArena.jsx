import { PokemonSprite } from "./PokemonSprite";

export function BossArena({ boss, variant = "home", pixelated = true }) {
  const spriteSrc = boss?.sprite || boss?.officialArtwork;
  const isDraft = variant === "draft";

  return (
    <div className={`boss-arena boss-arena--${variant}`}>
      {isDraft && <div aria-hidden="true" className="boss-aura" />}

      <div aria-hidden="true" className="boss-ring boss-ring-outer" />
      <div aria-hidden="true" className="boss-ring boss-ring-inner" />

      <div aria-hidden="true" className="boss-pedestal">
        <div className="boss-pedestal-ring">
          {isDraft && <div className="boss-pedestal-inner" />}
        </div>
      </div>

      <div className="boss-sprite-wrapper animate-boss-float">
        <div className={isDraft ? "boss-sprite-size--draft" : "boss-sprite-size--home"}>
          <PokemonSprite
            pokemon={boss}
            pixelated={pixelated}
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
  );
}
