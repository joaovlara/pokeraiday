import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { GameHeader } from "../components/GameHeader";
import { BossHomeCard } from "../components/BossHomeCard";
import { RulesModal } from "../components/RulesModal";
import { Button } from "../components/Button";
import { AboutButton } from "../components/AboutButton";
import { TypeChartButton } from "../components/TypeChartButton";

export function HomeScreen({
  boss,
  onChallenge,
  onOpenAbout,
  onOpenTypeChart,
}) {
  const [showRules, setShowRules] = useState(false);

  return (
    <main className="page-shell items-center justify-between max-w-md mx-auto">
      <GameHeader />
      <AboutButton onClick={onOpenAbout} />
      <TypeChartButton onClick={onOpenTypeChart} />
      <div className="flex-1 flex items-center justify-center w-full">
        <BossHomeCard boss={boss} />
      </div>

      <div className="w-full space-y-6 lg:space-y-3">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-3">
          <Button
            icon={Swords}
            OnClick={onChallenge}
            Text="DESAFIAR"
            Class="button-primary"
          />
          <Button
            icon={HelpCircle}
            OnClick={() => setShowRules(true)}
            Text="Como Jogar?"
            Class="button-secondary"
          />
        </div>

        <p className="pt-2 lg:pt-0 text-center text-xs text-cinza-100/70">
          Dica: Escolha bem seus Pokémon, cada rodada conta!
        </p>
      </div>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </main>
  );
}
