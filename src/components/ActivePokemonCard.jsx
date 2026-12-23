import { HealthBar } from "./HealthBar";
import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";
import { NextRoundPopup } from "./NextRoundPopup";

export function ActivePokemonCard({
  pokemon,
  isHit = false,
  isAttacking = false,
  onNextRound,
}) {
  return (
    <div className={isHit ? "animate-hit-red" : ""}>
      {pokemon ? (
        <div className="active-pokemon-card">
          {/* Caixa do Sprite em destaque com anel verde na base */}
          <div className="active-pokemon-sprite-wrap">
            <div className="active-pokemon-ring" />
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <PokemonSprite
                pokemon={pokemon}
                className={`w-full h-full ${isAttacking ? "pokemon-attack-grow" : ""}`}
              />
            </div>
          </div>

          {/* Info: Nome, Nível, Tipos e HP */}
          <div className="active-pokemon-info">
            <div className="active-pokemon-header">
              <div className="active-pokemon-title-group">
                <h3 className="active-pokemon-name capitalize">
                  {pokemon.name.replace(/-/g, " ")}
                </h3>
                <span className="active-pokemon-level">Nv. {pokemon.level}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {pokemon.types.map((type) => (
                  <TypeIcon key={type} type={type} size="md" />
                ))}
              </div>
            </div>

            <HealthBar
              current={pokemon.currentHp}
              max={pokemon.maxHp}
              variant="player"
            />
          </div>
        </div>
      ) : (
        <NextRoundPopup onNextRound={onNextRound} />
      )}
    </div>
  );
}