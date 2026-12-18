import { RefreshCw, Swords } from "lucide-react";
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
  onReroll,
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-24 pt-6">
      {/* Cabeçalho */}
      <header className="mb-6 flex items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-full border border-[#2b2b2b] bg-[#141414] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#dc1f1f]">
            Preparação
          </span>
          <h1 className="font-display mt-1.5 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
            Monte sua Equipe
          </h1>
          <p className="mt-0.5 text-xs text-neutral-400 sm:text-sm">
            Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon para enfrentar o Boss
          </p>
        </div>

        <button
          type="button"
          onClick={onReroll}
          className="solid-btn solid-btn-neutral flex items-center gap-2 px-3.5 py-2.5 text-xs"
        >
          <RefreshCw className="h-4 w-4" />
          <span className="hidden sm:inline">Sortear de novo</span>
        </button>
      </header>

      {/* Conteúdo: Boss à esquerda + Grade dos 8 à direita */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <aside className="lg:sticky lg:top-6 lg:col-span-4 lg:self-start">
          <BossCard boss={boss} variant="draft" />
        </aside>

        {/* Grade dos 8 Pokémon */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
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

      {/* Rodapé fixo */}
      <footer className="fixed inset-x-0 bottom-0 border-t border-neutral-800 bg-[#0d0d0d]/95 px-4 py-3.5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="text-xs font-medium text-neutral-300 sm:text-sm">
            Selecionados:{" "}
            <strong className="text-white">
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </strong>
          </div>

          <button
            type="button"
            disabled={!canConfirmTeam}
            onClick={onConfirmTeam}
            className="solid-btn solid-btn-danger flex items-center gap-2 px-6 py-3 text-sm"
          >
            <Swords className="h-4 w-4" />
            INICIAR BATALHA
          </button>
        </div>
      </footer>
    </div>
  );
}