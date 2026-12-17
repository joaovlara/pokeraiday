import { RefreshCw, Swords } from "lucide-react";
import { PokemonCard } from "../components/PokemonCard";
import { TypeBadge } from "../components/TypeBadge";
import { GAME_CONFIG } from "../utils/constants";

export function DraftScreen({
  boss,
  pool,
  selectedUids,
  canConfirmTeam,
  onToggleSelection,
  onConfirmTeam,
  onReroll,
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 pb-24 pt-4 md:px-6 md:pt-6">
      {/* Cabeçalho */}
      <header className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-100 md:text-2xl">
            Monte sua Equipe
          </h1>
          <p className="text-xs text-slate-400 md:text-sm">
            Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon
            para enfrentar o Boss
          </p>
        </div>

        <button
          type="button"
          onClick={onReroll}
          className="flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 active:scale-95"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sortear de novo</span>
        </button>
      </header>

      {/* Card compacto do Boss */}
      <section className="mb-5 flex items-center gap-4 rounded-2xl border border-red-500/40 bg-gradient-to-r from-red-950/60 via-slate-900 to-slate-800/90 p-3 shadow-lg md:p-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-950/50 p-1 md:h-24 md:w-24">
          <img
            src={boss.sprite}
            alt={boss.name}
            className="pixelated max-h-full max-w-full object-contain drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400 ring-1 ring-red-500/40">
              Raid Boss
            </span>
            <span className="font-mono text-xs font-bold tabular-nums text-slate-300">
              Nv.{boss.level}
            </span>
          </div>

          <h2 className="mt-1 truncate text-lg font-bold capitalize text-white md:text-xl">
            {boss.name.replace(/-/g, " ")}
          </h2>

          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {boss.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>

        <div className="hidden text-right sm:block">
          <span className="block text-[10px] uppercase tracking-wider text-slate-400">
            HP do Boss
          </span>
          <span className="font-mono text-lg font-bold tabular-nums text-red-400">
            {boss.maxHp}
          </span>
        </div>
      </section>

      {/* Grade dos 8 Pokémon sorteados */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {pool.map((pokemon) => {
          const isSelected = selectedUids.includes(pokemon.uid);
          const isLimitReached =
            selectedUids.length >= GAME_CONFIG.TEAM_SIZE && !isSelected;

          return (
            <PokemonCard
              key={pokemon.uid}
              pokemon={pokemon}
              variant="draft"
              isSelected={isSelected}
              disabled={isLimitReached}
              onClick={() => onToggleSelection(pokemon.uid)}
            />
          );
        })}
      </section>

      {/* Barra fixa inferior (Mobile First) */}
      <footer className="fixed inset-x-0 bottom-0 border-t border-slate-700/80 bg-slate-950/90 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <div className="text-sm font-medium text-slate-300">
            Selecionados:{" "}
            <strong className="font-mono text-base tabular-nums text-yellow-400">
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </strong>
          </div>

          <button
            type="button"
            disabled={!canConfirmTeam}
            onClick={onConfirmTeam}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-yellow-300 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            <Swords className="h-4 w-4" />
            Iniciar Raid
          </button>
        </div>
      </footer>
    </div>
  );
}