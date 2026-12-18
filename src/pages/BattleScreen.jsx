import { BossCard } from "../components/BossCard";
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
    <div className="page-shell max-w-3xl gap-4 px-4 py-4 sm:px-5">
      <header className="flex items-center justify-between px-1">
        <span className="text-sm font-semibold text-neutral-400">
          Rodada <strong className="text-white">{round}</strong>
        </span>
        <span
          className={`turn-badge ${
            isBossTurn ? "turn-badge-boss" : "turn-badge-player"
          }`}
        >
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      <BossCard boss={boss} variant="battle" isHit={bossHit} />

      <ActivePokemonCard
        pokemon={activePokemon}
        isHit={activePokemon?.uid === hitPokemonUid}
      />

      <MovesGrid
        moves={activePokemon?.moves}
        disabled={isBossTurn || !activePokemon}
        onAttack={(move) => onAttack(activePokemon.uid, move)}
      />

      <div className="flex items-center justify-between gap-2 py-2 sm:justify-center sm:gap-5">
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
      </div>

      <BattleLog entries={battleLog} />
    </div>
  );
}
