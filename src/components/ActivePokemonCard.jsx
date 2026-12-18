import { HealthBar } from "./HealthBar";
import { TypeIcon } from "./TypeIcon";

export function ActivePokemonCard({ pokemon, isHit = false }) {
  return (
    <div className={`solid-card p-6 sm:p-7 ${isHit ? "animate-hit-red" : ""}`}>
      {pokemon ? (
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Caixa do Sprite em destaque */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-border-subtle bg-bg-card-hover p-2 sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            <img
              src={pokemon.sprite || pokemon.officialArtwork}
              alt={pokemon.name}
              className="pixelated h-full w-full scale-125 object-contain"
            />
          </div>

          {/* Info: Nome, Tipos, Nível e HP */}
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <h3 className="font-display truncate text-xl font-black capitalize text-text-primary sm:text-2xl lg:text-3xl">
                  {pokemon.name.replace(/-/g, " ")}
                </h3>
                <div className="flex shrink-0 items-center gap-1.5">
                  {pokemon.types.map((type) => (
                    <TypeIcon key={type} type={type} size="md" />
                  ))}
                </div>
              </div>
              <span className="shrink-0 rounded-lg bg-bg-card-hover px-2.5 py-1 text-xs font-bold text-text-secondary sm:px-3 sm:py-1.5 sm:text-sm">
                Nv. {pokemon.level}
              </span>
            </div>

            <HealthBar
              current={pokemon.currentHp}
              max={pokemon.maxHp}
              variant="player"
            />
          </div>
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-text-secondary">
          Aguardando contra-ataque do Boss...
        </p>
      )}
    </div>
  );
}