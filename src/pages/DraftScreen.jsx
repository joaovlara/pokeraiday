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
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-24 pt-5 md:px-6">
      <header className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-retro text-sm text-[#ffcb05] sm:text-lg">
            ESCOLHE A EQUIPA
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            Seleciona {GAME_CONFIG.TEAM_SIZE} de {GAME_CONFIG.POOL_SIZE} Pokémon
          </p>
        </div>

        <button
          type="button"
          onClick={onReroll}
          className="retro-btn retro-btn-secondary flex items-center gap-2 px-3 py-2 text-[10px]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">RE-SORTEAR</span>
        </button>
      </header>

      {/* Boss ao lado no desktop, topo no mobile */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <aside className="retro-box-boss flex flex-col items-center p-4 text-center lg:col-span-4 lg:sticky lg:top-5 lg:self-start">
          <div className="flex w-full items-center justify-between">
            <span className="retro-badge bg-[#e3350d] px-2 py-0.5 text-[9px] text-white">
              BOSS
            </span>
            <span className="retro-badge bg-[#ffcb05] px-2 py-0.5 text-[9px] text-zinc-950">
              NV.{boss.level}
            </span>
          </div>

          <div className="my-3 flex h-28 w-28 items-center justify-center border-4 border-zinc-950 bg-slate-900">
            <img
              src={boss.sprite}
              alt={boss.name}
              className="pixelated max-h-full max-w-full object-contain"
            />
          </div>

          <h2 className="font-retro text-sm uppercase text-white">
            {boss.name.replace(/-/g, " ")}
          </h2>

          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {boss.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>

          <div className="mt-3 w-full border-t-2 border-zinc-700 pt-2 text-xs text-slate-300">
            HP: <strong className="font-retro text-[#ffcb05]">{boss.maxHp}</strong>
          </div>
        </aside>

        {/* Grelha dos 8 Pokémon */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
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
      </div>

      {/* Botão fixo embaixo */}
      <footer className="fixed inset-x-0 bottom-0 border-t-4 border-zinc-950 bg-slate-900 px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="font-retro text-[10px] text-white sm:text-xs">
            EQUIPA:{" "}
            <span className="text-[#ffcb05]">
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </span>
          </div>

          <button
            type="button"
            disabled={!canConfirmTeam}
            onClick={onConfirmTeam}
            className="retro-btn retro-btn-primary flex items-center gap-2 px-5 py-3 text-[10px] sm:text-xs"
          >
            <Swords className="h-4 w-4" />
            INICIAR BATALHA
          </button>
        </div>
      </footer>
    </div>
  );
}