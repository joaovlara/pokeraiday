import { Routes, Route, useNavigate } from "react-router-dom";
import { useRaidGame } from "./hooks/useRaidGame";
import { LoadingScreen } from "./pages/LoadingScreen";
import { ErrorScreen } from "./pages/ErrorScreen";
import { HomeScreen } from "./pages/HomeScreen";
import { DraftScreen } from "./pages/DraftScreen";
import { BattleScreen } from "./pages/BattleScreen";
import { ResultScreen } from "./pages/ResultScreen";
import { AboutScreen } from "./pages/AboutScreen";
import { TypeChartScreen } from "./pages/TypeChartScreen";
import ShapeGrid from "./components/ShapeGrid.jsx";

export default function App() {
  const game = useRaidGame();
  const navigate = useNavigate();

  const screen = (() => {
    switch (game.phase) {
      case "loading":
        return <LoadingScreen />;

      case "error":
        return <ErrorScreen message={game.error} onRetry={game.startNewRaid} />;

      case "home":
        return (
          <HomeScreen
            boss={game.boss}
            onChallenge={game.goToDraft}
            onOpenAbout={() => navigate("/sobre")}
            onOpenTypeChart={() => navigate("/tipos")}
          />
        );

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
  })();

  return (
    <div className="relative isolate min-h-dvh">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <ShapeGrid
          shape="hexagon"
          cellSize={52}
          direction="diagonal"
          speed={0.18}
          lineColor="rgba(160, 145, 170, 0.11)"
          hoverColor="rgba(175, 218, 247, 0.3)"
          fillOpacity={0.05}
          radius={1.4}
          trail={1}
          glow={0.2}
          fade={0.6}
          dpr={1}
        />
      </div>

      <div className="relative z-10">
        <Routes>
          <Route path="/" element={screen} />
          <Route
            path="/sobre"
            element={<AboutScreen onBack={() => navigate("/")} />}
          />
          <Route
            path="/tipos"
            element={<TypeChartScreen onBack={() => navigate("/")} />}
          />
        </Routes>
      </div>
    </div>
  );
}
