import { BossBattleCard } from "../components/BossBattleCard";
import { ActivePokemonCard } from "../components/ActivePokemonCard";
import { TeamMemberCircle } from "../components/TeamMemberCircle";
import { MovesGrid } from "../components/MovesGrid";
import { BattleLog } from "../components/BattleLog";

export function BattleScreen({
  boss,
  team,
  activePokemon,
  activePokemonUid,
  round,
  turn,
  battleLog,
  bossHit,
  hitPokemonUid,
  onSelectPokemon,
  onAttack,
}) {
  const isBossTurn = turn === "boss";

  return (
    <div>
      <header>
        <span>
          Rodada
          <strong>
            {round}
          </strong>
        </span>
        <span>
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      <div>
        {/* Coluna Principal: Boss, Pokémon Ativo, Golpes e Log */}
        <div>
          <div>
            <BossBattleCard boss={boss} isHit={bossHit} />
          </div>

          <div>
            <ActivePokemonCard
              pokemon={activePokemon}
              isHit={activePokemon?.uid === hitPokemonUid}
            />
          </div>

          <div>
            <MovesGrid
              moves={activePokemon?.moves}
              disabled={isBossTurn || !activePokemon}
              onAttack={(move) => onAttack(activePokemon.uid, move)}
            />
          </div>

          {/* No desktop o log ocupa só o espaço que sobra, com scroll interno */}
          <div>
            <BattleLog entries={battleLog} />
          </div>
        </div>

        {/* Coluna Direita (desktop): Equipe em coluna */}
        <aside>
          {team.map((pokemon) => (
            <TeamMemberCircle
              key={pokemon.uid}
              pokemon={pokemon}
              isSelected={pokemon.uid === activePokemonUid && !isBossTurn}
              disabled={isBossTurn}
              isHit={pokemon.uid === hitPokemonUid}
              onClick={() => onSelectPokemon(pokemon.uid)}
            />
          ))}
        </aside>

        {/* No mobile o log continua abaixo da equipe */}
        <div>
          <BattleLog entries={battleLog} />
        </div>
      </div>
    </div>
  );
}
