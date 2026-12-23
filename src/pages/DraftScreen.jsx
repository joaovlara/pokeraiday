import { Swords } from "lucide-react";
import { BossCard } from "../components/BossCard";
import { PokemonCard } from "../components/PokemonCard";
import { Button } from "../components/Button";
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
    <div className="draft-screen">
      <header className="draft-header">
        <span className="draft-badge">Preparação</span>
        <h1 className="draft-title">Monte sua Equipe</h1>
        <p className="draft-subtitle">
          Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon
          para enfrentar o Boss
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <BossCard boss={boss} variant="draft" />

        <section className="draft-grid">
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

      <footer>
        <div>
          Selecionados:
          <strong>
            {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
          </strong>
          <Button
            icon={Swords}
            onClick={onConfirmTeam}
            disabled={!canConfirmTeam}
            text="INICIAR BATALHA"
          />
        </div>
      </footer>
    </div>
  );
}
