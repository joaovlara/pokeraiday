import { useRaidGame } from "./hooks/useRaidGame";
import { LoadingScreen } from "./pages/LoadingScreen";
import { ErrorScreen } from "./pages/ErrorScreen";
import { HomeScreen } from "./pages/HomeScreen";
import { DraftScreen } from "./pages/DraftScreen";
import { BattleScreen } from "./pages/BattleScreen";
import { ResultScreen } from "./pages/ResultScreen";

export default function App() {
  const game = useRaidGame();

  switch (game.phase) {
    case "loading":
      return <LoadingScreen />;

    case "error":
      return <ErrorScreen message={game.error} onRetry={game.startNewRaid} />;

    case "home":
      return <HomeScreen boss={game.boss} onChallenge={game.goToDraft} />;

    case "draft":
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

    case "battle":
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
          attackingPokemonUid={game.attackingPokemonUid}
          onSelectPokemon={game.selectActivePokemon}
          onAttack={game.attackBoss}
        />
      );

    default:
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
}