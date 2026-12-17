import { Check, Skull, Clock } from "lucide-react";
import { TypeBadge } from "./TypeBadge";
import { HealthBar } from "./HealthBar";

export function PokemonCard({
  pokemon,
  variant = "battle", // 'draft' | 'battle'
  isSelected = false,
  isHit = false,
  disabled = false,
  onClick,
}) {
  const isFainted = pokemon.currentHp <= 0;
  const hasActed = variant === "battle" && pokemon.hasActed && !isFainted;

  // Define o estilo de acordo com o estado
  let stateClasses =
    "border-slate-700 bg-slate-800/90 hover:bg-slate-700/80 active:scale-95";

  if (isFainted) {
    stateClasses =
      "border-red-900/50 bg-slate-900/60 opacity-40 grayscale cursor-not-allowed";
  } else if (hasActed) {
    stateClasses =
      "border-slate-700/50 bg-slate-800/40 opacity-55 grayscale cursor-not-allowed";
  } else if (isSelected) {
    stateClasses =
      "border-yellow-400 bg-slate-700/90 ring-2 ring-yellow-400/70 scale-[1.02]";
  } else if (disabled) {
    stateClasses =
      "border-slate-800 bg-slate-800/50 opacity-60 cursor-not-allowed";
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isFainted || hasActed}
      className={`relative flex w-full flex-col items-center rounded-xl border p-3 text-left transition-all duration-200 ${stateClasses} ${
        isHit ? "animate-shake animate-hit-flash" : ""
      }`}
    >
      {/* Badge de nível */}
      <span className="absolute left-2 top-2 rounded bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-mono font-bold tabular-nums text-slate-300">
        Nv.{pokemon.level}
      </span>

      {/* Indicador visual no canto superior direito */}
      {variant === "draft" && isSelected && (
        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-slate-950 shadow">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
      )}

      {variant === "battle" && isFainted && (
        <span
          className="absolute right-2 top-2 text-rose-500"
          title="Derrotado"
        >
          <Skull className="h-4 w-4" />
        </span>
      )}

      {variant === "battle" && hasActed && (
        <span
          className="absolute right-2 top-2 text-slate-400"
          title="Já atacou nesta rodada"
        >
          <Clock className="h-4 w-4" />
        </span>
      )}

      {/* Sprite */}
      <div className="mt-3 flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
        <img
          src={pokemon.sprite}
          alt={pokemon.name}
          className="pixelated max-h-full max-w-full object-contain drop-shadow-md"
        />
      </div>

      {/* Nome */}
      <h3 className="mt-1 w-full truncate text-center text-sm font-semibold capitalize text-slate-100">
        {pokemon.name.replace(/-/g, " ")}
      </h3>

      {/* Tipos */}
      <div className="mt-1.5 flex flex-wrap justify-center gap-1">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} size="xs" />
        ))}
      </div>

      {/* Barra de HP (exibida apenas na Batalha) */}
      {variant === "battle" && (
        <div className="mt-2.5 w-full">
          <HealthBar
            current={pokemon.currentHp}
            max={pokemon.maxHp}
            size="sm"
            showNumbers={true}
          />
        </div>
      )}
    </button>
  );
}
