import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { BossCard } from "../components/BossCard";
import { RulesModal } from "../components/RulesModal";

export function HomeScreen({ boss, onChallenge }) {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="page-shell max-w-md items-center justify-center px-5 py-8 text-center sm:max-w-lg sm:py-10 lg:max-w-xl lg:py-12">
      <header className="mb-6 sm:mb-8">
        <span className="section-badge px-3.5 py-1 text-[11px] sm:text-xs">
          Desafio do Dia
        </span>
        <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
          Pokémon <span className="text-accent-boss">Raid</span>
        </h1>
      </header>

      <div className="w-full lg:scale-105 lg:transition-transform">
        <BossCard boss={boss} variant="home" />
      </div>

      <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
        <button
          type="button"
          onClick={onChallenge}
          className="solid-btn solid-btn-danger flex w-full items-center justify-center gap-2 py-3.5 text-sm tracking-wide sm:py-4 sm:text-base"
        >
          <Swords className="h-4 w-4 sm:h-5 sm:w-5" />
          DESAFIAR
        </button>

        <button
          type="button"
          onClick={() => setShowRules(true)}
          className="solid-btn solid-btn-neutral flex w-full items-center justify-center gap-2 py-3 text-sm sm:py-4 sm:text-base"
        >
          <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          Como Jogar?
        </button>
      </div>

      <p className="mt-6 text-xs text-text-muted sm:mt-8 sm:text-sm">
        Dica: Escolha bem seus Pokémon, cada rodada conta!
      </p>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </div>
  );
}
