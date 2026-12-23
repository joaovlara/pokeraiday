import { BossDraftCard } from "../components/BossDraftCard";
import { PokemonDraftCard } from "../components/PokemonDraftCard";
import { DraftFooter } from "../components/DraftFooter";
import { GAME_CONFIG } from "../utils/constants";

export function DraftScreen({
  boss,
  pool,
  selectedUids,
  canConfirmTeam,
  onToggleSelection,
  onConfirmTeam,
}) {
  const selectedTeam = selectedUids
    .map((uid) => pool.find((p) => p.uid === uid))
    .filter(Boolean);

  return (
    <div className="draft-screen">
      <header className="draft-header">
        <span className="draft-badge">Preparação</span>
        <h1 className="draft-title">Monte sua Equipe</h1>
        <p className="draft-subtitle">
          Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon
          para enfrentar o Boss
        </p>
      </header>

      <div className="flex flex-col gap-3 flex-1 min-h-0 min-w-0 w-full">
        <div className="shrink-0 w-full">
          <BossDraftCard boss={boss} />
        </div>

        <section className="draft-grid">
          {pool.map((pokemon) => {
            const isSelected = selectedUids.includes(pokemon.uid);
            const isLimitReached =
              selectedUids.length >= GAME_CONFIG.TEAM_SIZE && !isSelected;

            return (
              <PokemonDraftCard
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

      <DraftFooter
        selectedTeam={selectedTeam}
        teamSize={GAME_CONFIG.TEAM_SIZE}
        canConfirmTeam={canConfirmTeam}
        onConfirmTeam={onConfirmTeam}
      />
    </div>
  );
}
