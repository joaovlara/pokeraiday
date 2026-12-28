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
  attackingPokemonUid,
  onSelectPokemon,
  onAttack,
}) {
  const isBossTurn = turn === "boss";
  const targetedPokemonUid = hitPokemonUid || activePokemonUid;
  const isActiveFocused =
    Boolean(activePokemon) && activePokemon.uid === targetedPokemonUid;

  return (
    <div
      className={`battle-screen ${
        isBossTurn ? "battle-screen--boss-turn" : ""
      }`}
    >
      <header className="battle-header">
        <span className="battle-round">
          Rodada
          <strong>{round}</strong>
        </span>
        <span className="boss-draft-label">Raid Boss</span>

        <span
          className={`battle-turn-badge ${
            isBossTurn ? "battle-turn-badge--boss" : "battle-turn-badge--player"
          }`}
        >
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      <div className="battle-layout">
        {/* Coluna Principal: Boss, Pokémon Ativo, Golpes e Log */}
        <div className="battle-main">
          <div className="shrink-0">
            <BossBattleCard
              boss={boss}
              isHit={bossHit}
              isAttacking={isBossTurn}
            />
          </div>

          <div className="player-action-panel">
            <div
              className={`shrink-0 battle-active-slot ${
                isBossTurn && !isActiveFocused
                  ? "battle-active-slot--dimmed"
                  : ""
              }`}
            >
              <ActivePokemonCard
                pokemon={activePokemon}
                isHit={activePokemon?.uid === hitPokemonUid}
                isAttacking={activePokemon?.uid === attackingPokemonUid}
                isTargeted={isBossTurn && isActiveFocused}
              />
            </div>

            <div className="shrink-0 battle-moves-slot">
              <MovesGrid
                moves={activePokemon?.moves}
                disabled={isBossTurn || !activePokemon || !!attackingPokemonUid}
                onAttack={(move) => onAttack(activePokemon.uid, move)}
              />
            </div>
          </div>

          {/* No desktop o log ocupa só o espaço que sobra, com scroll interno */}
          <div className="battle-log-desktop">
            <BattleLog entries={battleLog} />
          </div>
        </div>

        {/* Coluna Direita (desktop) / Linha (mobile): Equipe */}
        <aside className="battle-team">
          {team.map((pokemon) => (
            <TeamMemberCircle
              key={pokemon.uid}
              pokemon={pokemon}
              isSelected={pokemon.uid === activePokemonUid && !isBossTurn}
              disabled={isBossTurn || !!attackingPokemonUid}
              isTargeted={isBossTurn && pokemon.uid === targetedPokemonUid}
              isHit={pokemon.uid === hitPokemonUid}
              onClick={() => onSelectPokemon(pokemon.uid)}
            />
          ))}
        </aside>

        {/* No mobile o log continua abaixo da equipe */}
        <div className="battle-log-mobile">
          <BattleLog entries={battleLog} />
        </div>
      </div>
    </div>
  );
}
