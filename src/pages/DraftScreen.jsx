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
    <div>
      <header>
        <span>
          Preparação
        </span>
        <h1>
          Monte sua Equipe
        </h1>
        <p>
          Escolha {GAME_CONFIG.TEAM_SIZE} dos {GAME_CONFIG.POOL_SIZE} Pokémon
          para enfrentar o Boss
        </p>
      </header>

      <div>
        <aside>
          <div>
            <BossCard boss={boss} variant="draft" />
          </div>
        </aside>

        <section>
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
          <div>
            Selecionados:{" "}
            <strong>
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </strong>
          </div>

          <Button
            icon={Swords}
            OnClick={onConfirmTeam}
            disabled={!canConfirmTeam}
            Text="INICIAR BATALHA"
          />
        </div>
      </footer>
    </div>
  );
}
