import { ShieldAlert, Sparkles } from "lucide-react";
import { HealthBar } from "../components/HealthBar";
import { TypeBadge } from "../components/TypeBadge";
import { PokemonCard } from "../components/PokemonCard";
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
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 px-4 py-4 md:px-6 md:py-6">
      {/* Barra de status da rodada */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-sky-300 ring-1 ring-slate-700">
            Rodada {round}
          </span>
        </div>

        <div
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
            isBossTurn
              ? "bg-red-500/20 text-red-400 ring-1 ring-red-500/40"
              : "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40"
          }`}
        >
          {isBossTurn ? (
            <>
              <ShieldAlert className="h-3.5 w-3.5" />
              Turno do Boss
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Seu turno
            </>
          )}
        </div>
      </header>

      {/* Zona 1: Arena do Boss */}
      <section className="rounded-2xl border border-red-500/30 bg-gradient-to-b from-red-950/50 via-slate-900 to-slate-800/80 p-4 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold capitalize tracking-tight text-white md:text-2xl">
              {boss.name.replace(/-/g, " ")}
            </h2>
            <span className="rounded bg-slate-900/90 px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-red-400">
              Nv.{boss.level}
            </span>
          </div>

          <div className="mt-1.5 flex justify-center gap-1.5">
            {boss.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>

          <div
            className={`my-3 flex h-28 w-28 items-center justify-center md:h-36 md:w-36 ${
              bossHit ? "animate-shake animate-hit-flash" : ""
            }`}
          >
            <img
              src={boss.sprite}
              alt={boss.name}
              className="pixelated max-h-full max-w-full object-contain drop-shadow-[0_0_16px_rgba(239,68,68,0.45)]"
            />
          </div>

          <div className="w-full max-w-md">
            <HealthBar current={boss.currentHp} max={boss.maxHp} size="lg" />
          </div>
        </div>
      </section>

      {/* Zona 2: Equipe do Jogador (5 Pokémon) */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Sua Equipe
          </h3>
          <span className="text-[11px] text-slate-500">
            Toque em um Pokémon disponível para atacar
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
          {team.map((pokemon) => (
            <div key={pokemon.uid} className="w-32 shrink-0 md:w-auto">
              <PokemonCard
                pokemon={pokemon}
                variant="battle"
                isSelected={pokemon.uid === activePokemonUid && !isBossTurn}
                isHit={pokemon.uid === hitPokemonUid}
                disabled={isBossTurn}
                onClick={() => onSelectPokemon(pokemon.uid)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Zona 3: Golpes (polegar) + Registro da Batalha */}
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
    </div>
  );
}