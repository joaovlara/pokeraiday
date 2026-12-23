import { Swords } from "lucide-react";
import { PokemonSprite } from "./PokemonSprite";
import { Button } from "./Button";

export function DraftFooter({
  selectedTeam,
  teamSize,
  canConfirmTeam,
  onConfirmTeam,
}) {
  return (
    <footer className="draft-footer">
      <div className="draft-footer-left">
        <div className="draft-footer-count flex items-center gap-1.5">
          <span>Selecionados:</span>
          <strong>
            {selectedTeam.length}/{teamSize}
          </strong>
        </div>

        <div className="draft-footer-slots">
          {Array.from({ length: teamSize }).map((_, index) => {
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
        OnClick={onConfirmTeam}
        disabled={!canConfirmTeam}
        Text="INICIAR BATALHA"
        Class="draft-btn"
      />
    </footer>
  );
}
