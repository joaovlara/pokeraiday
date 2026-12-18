import { Loader2, AlertTriangle, RotateCcw } from "lucide-react";
import { useRaidGame } from "./hooks/useRaidGame";
import { HomeScreen } from "./pages/HomeScreen";
import { DraftScreen } from "./pages/DraftScreen";
import { BattleScreen } from "./pages/BattleScreen";
import { ResultScreen } from "./pages/ResultScreen";

export default function App() {
  const game = useRaidGame();

  if (game.phase === "loading") {
    return (
      <div className="page-shell max-w-md items-center justify-center gap-3 px-4 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-hp-warn" />
        <p className="font-display text-xs font-bold uppercase tracking-widest text-text-secondary">
          Sorteando boss e equipe...
        </p>
      </div>
    );
  }

  if (game.phase === "error") {
    return (
      <div className="page-shell max-w-md items-center justify-center gap-4 px-4 text-center">
        <div className="solid-card flex w-full flex-col items-center gap-4 p-6">
          <div className="result-icon-defeat flex h-14 w-14 items-center justify-center rounded-full">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <p className="max-w-sm text-sm text-text-secondary">{game.error}</p>
          <button
            type="button"
            onClick={game.startNewRaid}
            className="solid-btn solid-btn-danger flex items-center gap-2 px-6 py-3 text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            TENTAR NOVAMENTE
          </button>
        </div>
      </div>
    );
  }

  if (game.phase === "home") {
    return <HomeScreen boss={game.boss} onChallenge={game.goToDraft} />;
  }

  if (game.phase === "draft") {
    return (
      <DraftScreen
        boss={game.boss}
        pool={game.pool}
        selectedUids={game.selectedUids}
        canConfirmTeam={game.canConfirmTeam}
        onToggleSelection={game.toggleDraftSelection}
        onConfirmTeam={game.confirmTeam}
        onReroll={game.startNewRaid}
      />
    );
  }

  if (game.phase === "battle") {
    return (
      <BattleScreen
        boss={game.boss}
        team={game.team}
        activePokemon={game.activePokemon}
        activePokemonUid={game.activePokemonUid}
        round={game.round}
        turn={game.turn}
        battleLog={game.battleLog}
        bossHit={game.bossHit}
        hitPokemonUid={game.hitPokemonUid}
        onSelectPokemon={game.selectActivePokemon}
        onAttack={game.attackBoss}
      />
    );
  }

  return (
    <ResultScreen
      phase={game.phase}
      boss={game.boss}
      round={game.round}
      aliveCount={game.aliveCount}
      onRestart={game.startNewRaid}
    />
  );
}