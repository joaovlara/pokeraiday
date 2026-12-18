import { TypeIcon } from "./TypeIcon";
import { HealthBar } from "./HealthBar";
import { PokemonSprite } from "./PokemonSprite";

export function BossBattleCard({ boss, isHit = false, className = "" }) {
  return (
    <section
      className={`solid-card flex w-full flex-col p-3.5 sm:p-4 ${
        isHit ? "animate-shake animate-hit-flash" : ""
      } ${className}`}
    >
      {/* Topo: Nome + Nível + Etiqueta */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent-boss sm:text-xs">
            Raid Boss
          </span>
          <h2 className="font-display truncate text-xl font-black uppercase leading-tight tracking-tight text-text-primary sm:text-2xl lg:text-3xl">
            {boss.name.replace(/-/g, " ")}
          </h2>
        </div>

        <span className="shrink-0 rounded-md bg-bg-card-hover px-2 py-0.5 text-xs font-bold text-text-secondary sm:px-2.5 sm:py-1">
          Nível {boss.level}
        </span>
      </div>

      {/* Sprite em GIF animado */}
      <div className="my-2 flex h-32 w-full items-center justify-center sm:h-40 lg:h-44">
        <PokemonSprite pokemon={boss} className="h-full w-auto scale-105" />
      </div>

      {/* Barra de HP + Ícones de tipo na mesma linha */}
      <div className="flex items-end justify-between gap-3">
        <div className="flex-1">
          <HealthBar current={boss.currentHp} max={boss.maxHp} variant="boss" />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 pb-0.5">
          {boss.types.map((type) => (
            <TypeIcon key={type} type={type} size="md" />
          ))}
        </div>
      </div>
    </section>
  );
}
