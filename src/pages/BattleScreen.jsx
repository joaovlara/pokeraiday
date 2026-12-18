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
    <div className="page-shell max-w-3xl gap-3 px-4 py-3 sm:px-6 lg:h-dvh lg:max-w-5xl lg:overflow-hidden lg:px-8 lg:py-4">
      <header className="flex shrink-0 items-center justify-between px-1">
        <span className="text-sm font-semibold text-text-secondary">
          Rodada
          <strong className="font-bold text-text-primary tabular-nums">
            {round}
          </strong>
        </span>
        <span
          className={`turn-badge ${
            isBossTurn ? "turn-badge-boss" : "turn-badge-player"
          }`}
        >
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-[1fr_auto] lg:items-stretch lg:gap-5">
        {/* Coluna Principal: Boss, Pokémon Ativo, Golpes e Log */}
        <div className="flex min-h-0 flex-col gap-3">
          <div className="shrink-0">
            <BossCard boss={boss} variant="battle" isHit={bossHit} />
          </div>

          <div className="shrink-0">
            <ActivePokemonCard
              pokemon={activePokemon}
              isHit={activePokemon?.uid === hitPokemonUid}
            />
          </div>

          <div className="shrink-0">
            <MovesGrid
              moves={activePokemon?.moves}
              disabled={isBossTurn || !activePokemon}
              onAttack={(move) => onAttack(activePokemon.uid, move)}
            />
          </div>

          {/* No desktop o log ocupa só o espaço que sobra, com scroll interno */}
          <div className="hidden min-h-0 flex-1 overflow-y-auto lg:block">
            <BattleLog entries={battleLog} />
          </div>
        </div>

        {/* Coluna Direita (desktop): Equipe em coluna */}
        <aside className="flex items-center justify-between gap-2 py-1 sm:justify-center sm:gap-4 lg:flex-col lg:justify-center lg:gap-3 lg:py-0">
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
        <div className="lg:hidden">
          <BattleLog entries={battleLog} />
        </div>
      </div>
    </div>
  );
}
