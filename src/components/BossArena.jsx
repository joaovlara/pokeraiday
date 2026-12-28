import { PokemonSprite } from "./PokemonSprite";

const ARENA_SIZES = {
  home: {
    container: "w-full h-80 sm:h-96",
    ringOuter: "w-72 h-72 sm:w-80 sm:h-80 -translate-y-6",
    ringInner: "w-56 h-56 sm:w-64 sm:h-64 -translate-y-6",
    pedestal: "w-[92%] max-w-[360px] h-20 border-b-[6px]",
    spriteWrapper: "bottom-6",
    sprite: "w-72 h-72 sm:w-80 sm:h-80",
  },
  draft: {
    container: "w-40 h-44 sm:w-56 sm:h-52",
    ringOuter: "w-40 h-40 sm:w-48 sm:h-48 -translate-y-2",
    ringInner: "w-32 h-32 sm:w-36 sm:h-36 -translate-y-2",
    pedestal: "w-40 sm:w-52 h-12 border-b-4",
    spriteWrapper: "bottom-2",
    sprite: "w-36 h-36 sm:w-44 sm:h-44",
  },
  battle: {
    container: "w-full h-64 sm:h-80",
    ringOuter: "w-64 h-64 sm:w-72 sm:h-72 -translate-y-4",
    ringInner: "w-48 h-48 sm:w-56 sm:h-56 -translate-y-4",
    pedestal: "w-[85%] max-w-[320px] h-16 border-b-[5px]",
    spriteWrapper: "bottom-4",
    sprite: "w-56 h-56 sm:w-72 sm:h-72",
  },
};

export function BossArena({
  boss,
  size = "home",
  className = "",
  isHit = false,
  isAttacking = false,
}) {
  const spriteSrc = boss?.sprite || boss?.officialArtwork;
  const s = ARENA_SIZES[size] || ARENA_SIZES.home;

  return (
    <div
      className={`relative flex flex-col items-center justify-end shrink-0 ${s.container} ${className}`}
    >
      {/* Anéis finos concêntricos atrás do boss */}
      <div aria-hidden="true" className={`boss-ring ${s.ringOuter}`} />
      <div
        aria-hidden="true"
        className={`boss-ring border-vermelho-500/30 ${s.ringInner}`}
      />

      {/* Pedestal 3D com borda neon vermelha */}
      <div aria-hidden="true" className={`boss-pedestal ${s.pedestal}`}>
        <div className="boss-pedestal-ring" />
      </div>

      {/* Sprite do Pokémon posicionado sobre o pedestal */}
      <div
        className={`boss-sprite-wrapper animate-boss-float ${s.spriteWrapper}`}
      >
        <div className={`relative -scale-x-100 ${s.sprite}`}>
          <PokemonSprite
            pokemon={boss}
            pixelated
            className={`w-full h-full object-contain ${
              isHit
                ? "boss-sprite-hit"
                : isAttacking
                  ? "boss-sprite-attacking"
                  : "boss-sprite-pulse"
            }`}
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
  );
}
