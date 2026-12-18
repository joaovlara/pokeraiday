import { Skull, Clock } from "lucide-react";
import { BossCard } from "../components/BossCard";
import { HealthBar } from "../components/HealthBar";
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
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col gap-3 px-3 py-3 sm:px-4">
      {/* Barra superior: Rodada + Turno */}
      <header className="flex items-center justify-between px-1">
        <span className="text-xs font-semibold text-neutral-400">
          Rodada <strong className="text-white">{round}</strong>
        </span>

        <span
          className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
            isBossTurn
              ? "bg-[#dc1f1f]/20 text-[#ff6b6b]"
              : "bg-[#18b848]/20 text-[#4ade80]"
          }`}
        >
          {isBossTurn ? "Vez do Boss" : "Sua vez"}
        </span>
      </header>

      {/* 1. Card do Boss (Topo mais compacto) */}
      <BossCard boss={boss} variant="battle" isHit={bossHit} />

      {/* 2. Área do Jogador (Esquerda e Direita alinhadas) */}
      <div className="flex items-stretch gap-3">
        {/* Coluna Esquerda: Ativo + Golpes */}
        <div className="flex flex-1 flex-col justify-between gap-2.5">
          {/* Card do Pokémon Ativo */}
          <div className="solid-card p-3.5">
            {activePokemon ? (
              <>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <h3 className="font-display truncate text-base font-extrabold capitalize text-white">
                      {activePokemon.name.replace(/-/g, " ")}
                    </h3>
                    <div className="flex shrink-0 items-center gap-1">
                      {activePokemon.types.map((type) => (
                        <TypeIcon key={type} type={type} size="sm" />
                      ))}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-neutral-400">
                    Nv. {activePokemon.level}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-xs font-medium tabular-nums text-neutral-300">
                    HP: {activePokemon.currentHp}/{activePokemon.maxHp}
                  </span>
                  <div className="flex-1">
                    <HealthBar
                      current={activePokemon.currentHp}
                      max={activePokemon.maxHp}
                      variant="player"
                      showLabel={false}
                    />
                  </div>
                </div>
              </>
            ) : (
              <p className="py-3 text-center text-xs text-neutral-400">
                Aguardando contra-ataque do Boss...
              </p>
            )}
          </div>

          {/* Grade 2x2 de Golpes */}
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {(activePokemon?.moves || []).map((move, idx) => (
              <button
                key={`${move.name}-${idx}`}
                type="button"
                disabled={isBossTurn || !activePokemon}
                onClick={() => onAttack(activePokemon.uid, move)}
                className="solid-card flex min-h-16 items-center justify-between gap-2 px-3 py-2.5 text-left transition hover:bg-[#1e1e1e] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold capitalize text-white sm:text-sm">
                    {move.name.replace(/-/g, " ")}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-neutral-400">
                    Power: {move.power}
                  </span>
                </div>

                <TypeIcon type={move.type} size="sm" />
              </button>
            ))}
          </div>
        </div>

        {/* Coluna Direita: 5 Pokémon em círculos (bem alinhados) */}
        <aside className="flex shrink-0 flex-col justify-between gap-2">
          {team.map((pokemon) => {
            const isDead = pokemon.currentHp <= 0;
            const hasActed = pokemon.hasActed && !isDead;
            const isSelected = pokemon.uid === activePokemonUid && !isBossTurn;
            const isHit = pokemon.uid === hitPokemonUid;

            let styleClass =
              "border-[#18b848]/60 bg-[#141414] hover:border-[#18b848]";
            if (isDead) {
              styleClass =
                "border-red-600/60 bg-[#141414] opacity-35 grayscale";
            } else if (hasActed) {
              styleClass =
                "border-neutral-600 bg-[#141414] opacity-45 grayscale";
            } else if (isSelected) {
              styleClass =
                "border-white bg-[#232323] ring-2 ring-white/30 scale-105";
            }

            return (
              <button
                key={pokemon.uid}
                type="button"
                disabled={isBossTurn || isDead || hasActed}
                onClick={() => onSelectPokemon(pokemon.uid)}
                title={`${pokemon.name} (Nv.${pokemon.level})`}
                className={`relative flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] p-1 transition sm:h-13 sm:w-13 ${styleClass} ${
                  isHit ? "animate-shake animate-hit-flash" : ""
                }`}
              >
                <img
                  src={pokemon.sprite || pokemon.officialArtwork}
                  alt={pokemon.name}
                  className="pixelated h-full w-full object-contain"
                />

                {isDead && (
                  <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/65 text-red-500">
                    <Skull className="h-4 w-4" />
                  </span>
                )}

                {hasActed && (
                  <span className="absolute -right-0.5 -top-0.5 rounded-full bg-neutral-700 p-0.5 text-white">
                    <Clock className="h-2.5 w-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </aside>
      </div>

      {/* 3. Registro da Batalha */}
      <BattleLog entries={battleLog} />
    </div>
  );
}
