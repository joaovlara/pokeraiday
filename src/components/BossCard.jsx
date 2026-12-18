import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";

export function BossCard({
  boss,
  variant = "home", // 'home' | 'draft' | 'battle'
  isHit = false,
  className = "",
}) {
  const isBattle = variant === "battle";
  const isDraft = variant === "draft";
  
  if (isBattle) {
    return (
      <section
        className={`solid-card flex w-full flex-col p-5 sm:p-6 ${
          isHit ? "animate-shake animate-hit-flash" : ""
        } ${className}`}
      >
        {/* Topo: Nome + Nível + Etiqueta */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-boss">
              Raid Boss
            </span>
            <h2 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
              {boss.name.replace(/-/g, " ")}
            </h2>
          </div>

          <span className="shrink-0 rounded-lg bg-bg-card-hover px-2.5 py-1 text-xs font-bold text-text-secondary sm:px-3 sm:py-1.5 sm:text-sm">
            Nível {boss.level}
          </span>
        </div>

        {/* Sprite em GIF animado BEM maior */}
        <div className="my-4 flex h-48 w-full items-center justify-center sm:h-60">
          <img
            src={boss.sprite || boss.officialArtwork}
            alt={boss.name}
            className="pixelated h-full w-auto scale-110 object-contain"
          />
        </div>

        {/* Barra de HP + Ícones de tipo na mesma linha */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <HealthBar
              current={boss.currentHp}
              max={boss.maxHp}
              variant="boss"
            />
          </div>

          <div className="flex shrink-0 items-center gap-2 pb-0.5">
            {boss.types.map((type) => (
              <TypeIcon key={type} type={type} size="lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`solid-card flex w-full flex-col items-center p-5 text-center sm:p-6 ${
        isHit ? "animate-shake animate-hit-flash" : ""
      } ${className}`}
    >
      <div className="flex w-full items-center justify-between text-xs font-medium">
        <span className="font-bold uppercase tracking-wider text-accent-boss">
          Raid Boss
        </span>
        <span className="rounded-md bg-bg-card-hover px-2.5 py-1 font-semibold text-text-secondary">
          Nível {boss.level}
        </span>
      </div>

      <h2 className="font-display mt-3 text-2xl font-black uppercase tracking-tight text-text-primary sm:text-3xl">
        {boss.name.replace(/-/g, " ")}
      </h2>

      <div
        className={`my-4 flex items-center justify-center ${
          isDraft
            ? "h-36 w-36 sm:h-44 sm:w-44 lg:h-52 lg:w-52"
            : "h-44 w-44 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
        }`}
      >
        <img
          src={boss.sprite || boss.officialArtwork}
          alt={boss.name}
          className="pixelated h-full w-full object-contain"
        />
      </div>

      <div className="flex items-center justify-center gap-5">
        {boss.types.map((type) => (
          <TypeIcon key={type} type={type} size="lg" showLabelBelow />
        ))}
      </div>

      <div className="mt-5 grid w-full grid-cols-3 gap-2 border-t border-border-subtle pt-4 text-center">
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-text-muted sm:text-xs">
            HP
          </span>
          <span className="text-sm font-bold tabular-nums text-text-primary sm:text-base">
            {boss.maxHp}
          </span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-text-muted sm:text-xs">
            Ataque
          </span>
          <span className="text-sm font-bold tabular-nums text-text-primary sm:text-base">
            {boss.attack}
          </span>
        </div>
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-text-muted sm:text-xs">
            Defesa
          </span>
          <span className="text-sm font-bold tabular-nums text-text-primary sm:text-base">
            {boss.defense}
          </span>
        </div>
      </div>
    </section>
  );
}