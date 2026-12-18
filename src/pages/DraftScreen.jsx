import { Swords } from "lucide-react";
import { BossCard } from "../components/BossCard";
import { PokemonCard } from "../components/PokemonCard";
import { GAME_CONFIG } from "../utils/constants";

export function DraftScreen({
  boss,
  pool,
  selectedUids,
  canConfirmTeam,
  onToggleSelection,
  onConfirmTeam,
}) {
  return (
    <div className="page-shell max-w-5xl px-4 pb-28 pt-6 sm:px-6 lg:max-w-7xl lg:justify-center lg:px-8 lg:pb-28 lg:pt-8">
      <header className="mb-6 lg:mb-8">
        <span className="section-badge px-2.5 py-0.5 text-[10px] lg:px-3.5 lg:py-1 lg:text-xs">
          Preparação
        </span>
        <h1 className="font-display mt-1.5 text-xl font-black uppercase tracking-tight text-white sm:text-2xl lg:mt-2 lg:text-4xl">
          Monte sua Equipe
        </h1>
        <p className="mt-0.5 text-xs text-text-secondary sm:text-sm lg:mt-1 lg:text-base">
          Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon
          para enfrentar o Boss
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        <aside className="lg:col-span-4 lg:flex lg:flex-col">
          <div className="lg:flex-1 [&>*]:lg:h-full">
            <BossCard boss={boss} variant="draft" />
          </div>
        </aside>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-span-8 lg:min-h-[540px] lg:grid-rows-2 lg:gap-5">
          {pool.map((pokemon) => {
            const isSelected = selectedUids.includes(pokemon.uid);
            const isLimitReached =
              selectedUids.length >= GAME_CONFIG.TEAM_SIZE && !isSelected;

            return (
              <PokemonCard
                key={pokemon.uid}
                pokemon={pokemon}
                isSelected={isSelected}
                disabled={isLimitReached}
                onClick={() => onToggleSelection(pokemon.uid)}
              />
            );
          })}
        </section>
      </div>

      <footer className="page-footer-bar px-4 py-3.5 sm:px-6 lg:px-8 lg:py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 lg:max-w-7xl">
          <div className="text-xs font-medium text-text-secondary sm:text-sm lg:text-base">
            Selecionados:{" "}
            <strong className="font-bold text-text-primary tabular-nums">
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </strong>
          </div>

          <button
            type="button"
            disabled={!canConfirmTeam}
            onClick={onConfirmTeam}
            className="solid-btn solid-btn-danger flex items-center gap-2 px-6 py-3 text-sm lg:px-8 lg:py-3.5 lg:text-base"
          >
            <Swords className="h-4 w-4 lg:h-5 lg:w-5" />
            INICIAR BATALHA
          </button>
        </div>
      </footer>
    </div>
  );
}
