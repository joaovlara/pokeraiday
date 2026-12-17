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
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#ffcb05]" />
        <p className="font-retro text-[10px] text-slate-300">
          SORTEANDO BOSS E EQUIPA...
        </p>
      </div>
    );
  }

  if (game.phase === "error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <AlertTriangle className="h-10 w-10 text-[#e3350d]" />
        <p className="max-w-sm text-sm text-slate-300">{game.error}</p>
        <button
          type="button"
          onClick={game.startNewRaid}
          className="retro-btn retro-btn-primary flex min-h-11 items-center gap-2 px-5 py-3 text-[10px]"
        >
          <RotateCcw className="h-4 w-4" />
          TENTAR NOVAMENTE
        </button>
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