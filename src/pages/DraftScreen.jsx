import { Swords } from "lucide-react";
import { BossDraftCard } from "../components/BossDraftCard";
import { PokemonDraftCard } from "../components/PokemonDraftCard";
import { PokemonSprite } from "../components/PokemonSprite";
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

      <div className="flex flex-col gap-5">

        {/* BOSS */}
        <BossDraftCard boss={boss} />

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

      <footer className="draft-footer">
        <div className="draft-footer-left">
          <div className="draft-footer-count">
            Selecionados:{" "}
            <strong>
              {selectedUids.length}/{GAME_CONFIG.TEAM_SIZE}
            </strong>
          </div>

          <div className="draft-footer-slots">
            {Array.from({ length: GAME_CONFIG.TEAM_SIZE }).map((_, index) => {
              const member = selectedTeam[index];
              return (
                <div
                  key={member ? member.uid : `empty-${index}`}
                  className={`draft-footer-slot ${
                    member ? "draft-footer-slot--filled" : ""
                  }`}
                >
                  {member && (
                    <PokemonSprite
                      pokemon={member}
                      pixelated
                      className="w-8 h-8 object-contain"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Button
          icon={Swords}
          onClick={onConfirmTeam}
          disabled={!canConfirmTeam}
          text="INICIAR BATALHA"
          className="button-primary w-auto px-6 sm:px-8 py-3 shrink-0"
        />
      </footer>
    </div>
  );
}