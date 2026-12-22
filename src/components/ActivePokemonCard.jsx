import { HealthBar } from "./HealthBar";
import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function ActivePokemonCard({ pokemon, isHit = false }) {
  return (
    <div>
      {pokemon ? (
        <div>
          {/* Caixa do Sprite em destaque */}
          <div>
            <PokemonSprite pokemon={pokemon} />
          </div>

          {/* Info: Nome, Tipos, Nível e HP */}
          <div>
            <div>
              <div>
                <h3>{pokemon.name.replace(/-/g, " ")}</h3>
                <div>
                  {pokemon.types.map((type) => (
                    <TypeIcon key={type} type={type} size="md" />
                  ))}
                </div>
              </div>
              <span>Nv. {pokemon.level}</span>
            </div>

            <HealthBar
              current={pokemon.currentHp}
              max={pokemon.maxHp}
              variant="player"
            />
          </div>
        </div>
      ) : (
        <p>Aguardando contra-ataque do Boss...</p>
      )}
    </div>
  );
}
