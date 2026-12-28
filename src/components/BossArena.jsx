import { PokemonSprite } from "./PokemonSprite";
import {
  ARENA_SIZES,
  BACK_PARTICLES,
  FRONT_PARTICLES,
  PARTICLE_SCALE,
} from "@/utils/bossArena.constants";

export function BossArena({
  boss,
  size = "home",
  className = "",
  isHit = false,
  isAttacking = false,
}) {
  const spriteSrc = boss?.sprite || boss?.officialArtwork;
  const s = ARENA_SIZES[size] || ARENA_SIZES.home;
  const particleScaleStyle = PARTICLE_SCALE[size];
  const spriteMaskStyle = {
    WebkitMaskImage: `url(${spriteSrc})`,
    maskImage: `url(${spriteSrc})`,
  };

  return (
    <div
      className={`relative isolate flex flex-col items-center justify-end shrink-0 ${s.container} ${className}`}
    >
      {/* Anéis finos concêntricos atrás do boss */}
      <div aria-hidden="true" className={`boss-ring ${s.ringOuter}`} />
      <div
        aria-hidden="true"
        className={`boss-ring border-vermelho-500/30 ${s.ringInner}`}
      />

      {/* Partículas atrás do sprite */}
      <div
        aria-hidden="true"
        className="boss-particles boss-particles--back"
        style={particleScaleStyle}
      >
        {BACK_PARTICLES.map((style, index) => (
          <span key={index} className="boss-particle" style={style} />
        ))}
      </div>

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

          {/* Filtro vermelho fixo recortado no formato do sprite */}
          <div
            aria-hidden="true"
            className={`boss-sprite-tint ${
              isHit || isAttacking ? "opacity-0" : ""
            }`}
            style={spriteMaskStyle}
          />

          {/* Camada de luz vermelha recortada exatamente no formato do sprite */}
          <div
            aria-hidden="true"
            className="boss-sprite-shine"
            style={spriteMaskStyle}
          />
        </div>
      </div>

      {/* Partículas na frente do sprite para dar profundidade */}
      <div
        aria-hidden="true"
        className="boss-particles boss-particles--front"
        style={particleScaleStyle}
      >
        {FRONT_PARTICLES.map((style, index) => (
          <span key={index} className="boss-particle" style={style} />
        ))}
      </div>
    </div>
  );
}
