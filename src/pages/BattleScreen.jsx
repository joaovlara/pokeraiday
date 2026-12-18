import { BossCard } from "../components/BossCard";
import { ActivePokemonCard } from "../components/ActivePokemonCard";
import { TeamMemberCircle } from "../components/TeamMemberCircle";
import { TypeIcon } from "../components/TypeIcon";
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
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-4 px-4 py-4 sm:px-5">
      {/* Cabeçalho */}
      <header className="flex items-center justify-between px-1">
        <span className="text-sm font-semibold text-neutral-400">
          Rodada <strong className="text-white">{round}</strong>
        </span>
        <span
          className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
            isBossTurn
              ? "bg-[#dc1f1f]/20 text-[#ff6b6b]"
              : "bg-[#18b848]/20 text-[#4ade80]"
          }`}
        >
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      {/* Boss no topo */}
      <BossCard boss={boss} variant="battle" isHit={bossHit} />

      {/* Card do Pokémon Escolhido */}
      <ActivePokemonCard
        pokemon={activePokemon}
        isHit={activePokemon?.uid === hitPokemonUid}
      />

      {/* Golpes 2x2 */}
      <div className="grid grid-cols-2 gap-3">
        {(activePokemon?.moves || []).map((move, idx) => (
          <button
            key={`${move.name}-${idx}`}
            type="button"
            disabled={isBossTurn || !activePokemon}
            onClick={() => onAttack(activePokemon.uid, move)}
            className="solid-card flex min-h-18 items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#1e1e1e] active:scale-[0.98] disabled:opacity-40"
          >
            <div className="min-w-0">
              <span className="block truncate text-sm font-bold capitalize text-white sm:text-base">
                {move.name.replace(/-/g, " ")}
              </span>
              <span className="text-xs text-neutral-400">
                Power: {move.power}
              </span>
            </div>
            <TypeIcon type={move.type} size="md" />
          </button>
        ))}
      </div>

      {/* 5 Pokémon redondos com anel de vida na borda */}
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

      {/* Registro da Batalha */}
      <BattleLog entries={battleLog} />
    </div>
  );
}