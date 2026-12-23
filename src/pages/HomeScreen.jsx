import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { GameHeader } from "../components/GameHeader";
import { BossHomeCard } from "../components/BossHomeCard";
import { RulesModal } from "../components/RulesModal";
import { Button } from "../components/Button";

export function HomeScreen({ boss, onChallenge }) {
  const [showRules, setShowRules] = useState(false);

  return (
    <main className="page-shell">
      <GameHeader />
      <BossHomeCard boss={boss} />
      <div className="space-y-3">
        <Button 
          icon={Swords} 
          OnClick={onChallenge} 
          Text="DESAFIAR" />
        <Button
          icon={HelpCircle}
          OnClick={() => setShowRules(true)}
          Text="Como Jogar?"
        />
      </div>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </main>
  );
}
