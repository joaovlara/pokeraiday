import { ShieldAlert, Sparkles, Skull, Clock } from "lucide-react";
import { HealthBar } from "../components/HealthBar";
import { TypeBadge } from "../components/TypeBadge";
import { MovePanel } from "../components/MovePanel";
import { BattleLog } from "../components/BattleLog";

export function BattleScreen({
  boss,
  team,
  activePokemon,
  activePokemonUid,
  round,
  turn,
  battleLog,
  bossHit,
  hitPokemonUid,
  onSelectPokemon,
  onAttack,
}) {
  const isBossTurn = turn === "boss";

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 px-3 py-4 md:px-6">
      {/* Cabeçalho da rodada */}
      <header className="flex items-center justify-between">
        <span className="retro-badge bg-slate-800 px-2.5 py-1 text-[10px] text-white">
          RODADA {round}
        </span>

        <span
          className={`retro-badge flex items-center gap-1.5 px-2.5 py-1 text-[10px] ${
            isBossTurn
              ? "bg-[#e3350d] text-white"
              : "bg-[#22c55e] text-zinc-950"
          }`}
        >
          {isBossTurn ? (
            <>
              <ShieldAlert className="h-3.5 w-3.5" />
              VEZ DO BOSS
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              TUA VEZ
            </>
          )}
        </span>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Menu lateral no desktop / barra de 5 redondos SEM scroll no mobile */}
        <aside className="retro-box order-2 flex flex-col justify-center p-3 lg:order-1 lg:col-span-2">
          <span className="font-retro mb-2 text-center text-[8px] text-slate-300">
            EQUIPA
          </span>

          <div className="grid grid-cols-5 gap-2 lg:grid-cols-1 lg:gap-3">
            {team.map((pokemon) => {
              const isDead = pokemon.currentHp <= 0;
              const hasActed = pokemon.hasActed && !isDead;
              const isSelected = pokemon.uid === activePokemonUid && !isBossTurn;
              const isHit = pokemon.uid === hitPokemonUid;

              let ringColor = "border-white";
              if (isDead) ringColor = "border-red-600 grayscale opacity-40";
              else if (hasActed) ringColor = "border-slate-500 grayscale opacity-60";
              else if (isSelected) ringColor = "border-[#ffcb05] scale-110";

              return (
                <button
                  key={pokemon.uid}
                  type="button"
                  disabled={isBossTurn || isDead || hasActed}
                  onClick={() => onSelectPokemon(pokemon.uid)}
                  className="flex flex-col items-center gap-1 focus:outline-none"
                  title={`${pokemon.name} (Nv.${pokemon.level})`}
                >
                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border-4 bg-slate-900 transition-transform sm:h-14 sm:w-14 ${ringColor} ${
                      isHit ? "animate-shake animate-hit-flash" : ""
                    }`}
                  >
                    <img
                      src={pokemon.sprite}
                      alt={pokemon.name}
                      className="pixelated h-9 w-9 object-contain sm:h-11 sm:w-11"
                    />

                    {isDead && (
                      <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 text-red-500">
                        <Skull className="h-5 w-5" />
                      </span>
                    )}

                    {hasActed && (
                      <span className="absolute -right-1 -top-1 rounded-full border-2 border-zinc-950 bg-slate-600 p-0.5 text-white">
                        <Clock className="h-3 w-3" />
                      </span>
                    )}
                  </div>

                  {/* Mini barra de HP */}
                  <div className="w-full max-w-14">
                    <HealthBar
                      current={pokemon.currentHp}
                      max={pokemon.maxHp}
                      size="sm"
                      showNumbers={false}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Área principal: Boss maior no topo + ataques + log */}
        <main className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-10">
          {/* Boss em destaque central */}
          <section className="retro-box-boss flex flex-col items-center p-4 text-center">
            <div className="flex items-center gap-2">
              <h2 className="font-retro text-sm uppercase text-white sm:text-lg">
                {boss.name.replace(/-/g, " ")}
              </h2>
              <span className="retro-badge bg-[#ffcb05] px-2 py-0.5 text-[9px] text-zinc-950">
                NV.{boss.level}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {boss.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>

            <div
              className={`my-3 flex h-36 w-36 items-center justify-center border-4 border-zinc-950 bg-slate-900 sm:h-44 sm:w-44 ${
                bossHit ? "animate-shake animate-hit-flash" : ""
              }`}
            >
              <img
                src={boss.sprite}
                alt={boss.name}
                className="pixelated max-h-full max-w-full object-contain"
              />
            </div>

            <div className="w-full max-w-md">
              <HealthBar current={boss.currentHp} max={boss.maxHp} size="lg" />
            </div>
          </section>

          {/* Ataques e Log */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-5">
            <div className="md:col-span-3">
              <MovePanel
                pokemon={activePokemon}
                bossTypes={boss.types}
                disabled={isBossTurn}
                onSelectMove={onAttack}
              />
            </div>

            <div className="md:col-span-2">
              <BattleLog entries={battleLog} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}