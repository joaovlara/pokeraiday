import { HealthBar } from "./HealthBar";
import { TypeIcon } from "./TypeIcon";

export function ActivePokemonCard({ pokemon, isHit = false }) {
  return (
    <div
      className={`solid-card p-6 sm:p-7 ${
        isHit ? "animate-shake animate-hit-flash" : ""
      }`}
    >
      {pokemon ? (
        <div className="flex items-center gap-6">
          {/* Caixa do Sprite em destaque */}
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-[#2b2b2b] bg-neutral-900 p-2 sm:h-36 sm:w-36">
            <img
              src={pokemon.sprite || pokemon.officialArtwork}
              alt={pokemon.name}
              className="pixelated h-full w-full scale-125 object-contain"
            />
          </div>

          {/* Info: Nome, Tipos, Nível e HP */}
          <div className="min-w-0 flex-1">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 truncate">
                <h3 className="font-display truncate text-2xl font-black capitalize text-white sm:text-3xl">
                  {pokemon.name.replace(/-/g, " ")}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {pokemon.types.map((type) => (
                    <TypeIcon key={type} type={type} size="lg" />
                  ))}
                </div>
              </div>
              <span className="shrink-0 rounded-lg bg-neutral-800 px-3 py-1.5 text-sm font-bold text-neutral-200">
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
        <p className="py-10 text-center text-sm text-neutral-400">
          Aguardando contra-ataque do Boss...
        </p>
      )}
    </div>
  );
}