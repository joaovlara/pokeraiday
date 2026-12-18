import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { GameHeader } from "../components/GameHeader";
import { BossHomeCard } from "../components/BossHomeCard";
import { RulesModal } from "../components/RulesModal";
import { Button } from "../components/Button";

export function HomeScreen({ boss, onChallenge }) {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="page-shell min-h-dvh w-full max-w-md flex-col px-5 py-6 text-center sm:max-w-lg sm:py-8 lg:max-w-2xl lg:py-8">
      <GameHeader />

      {/* Conteúdo principal centralizado no espaço restante */}
      <main className="flex w-full flex-1 flex-col items-center justify-center">
        <div className="w-full lg:scale-105 lg:transition-transform">
          <BossHomeCard boss={boss} />
        </div>

        <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:max-w-lg sm:flex-row sm:gap-4">
          <Button
            icon={Swords}
            OnClick={onChallenge}
            Class="solid-btn-danger w-full py-3.5 text-sm tracking-wide sm:py-4 sm:text-base"
            Text="DESAFIAR"
          />

          <Button
            icon={HelpCircle}
            OnClick={() => setShowRules(true)}
            Class="solid-btn-neutral w-full py-3 text-sm sm:py-4 sm:text-base"
            Text="Como Jogar?"
          />
        </div>

        <p className="mt-6 text-xs text-text-muted sm:mt-8 sm:text-sm">
          Dica: Escolha bem seus Pokémon, cada rodada conta!
        </p>
      </main>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </div>
  );
}
