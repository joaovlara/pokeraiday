import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function BossHomeCard({ boss, className = "" }) {
  return (
    <section
      className={`flex w-full flex-col items-center text-center ${className}`}
    >
      {/* Nome + Ícones de tipo na mesma linha e tamanho */}
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
          {boss.name.replace(/-/g, " ")}
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="lg" />
          ))}
        </div>
      </div>

      {/* Nível abaixo do nome */}
      <span className="mt-2 rounded-lg bg-bg-card-hover px-3 py-1 text-xs font-bold text-text-secondary sm:text-sm">
        Nv. {boss.level}
      </span>

      {/* Sprite grande com gradiente vermelho redondo atrás e flutuação suave */}
      <div className="relative my-6 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64 lg:my-8 lg:h-72 lg:w-72">
        {/* Glow vermelho circular */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220, 31, 31, 0.55) 0%, rgba(220, 31, 31, 0.18) 45%, transparent 72%)",
          }}
        />

        <PokemonSprite
          pokemon={boss}
          className="animate-boss-float relative z-10 h-full w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
        />
      </div>
    </section>
  );
}
