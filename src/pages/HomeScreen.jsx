import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { BossCard } from "../components/BossCard";
import { RulesModal } from "../components/RulesModal";

export function HomeScreen({ boss, onChallenge }) {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="page-shell max-w-md items-center justify-center px-5 py-8 text-center">
      <header className="mb-6">
        <span className="section-badge px-3 py-1 text-[11px]">
          Desafio do Dia
        </span>
        <h1 className="font-display mt-2.5 text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
          Pokémon <span className="text-accent-boss">Raid</span>
        </h1>
      </header>

      <BossCard boss={boss} variant="home" />

      <div className="mt-6 flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={onChallenge}
          className="solid-btn solid-btn-danger flex w-full items-center justify-center gap-2 py-3.5 text-sm tracking-wide"
        >
          <Swords className="h-4 w-4" />
          DESAFIAR
        </button>

        <button
          type="button"
          onClick={() => setShowRules(true)}
          className="solid-btn solid-btn-neutral flex w-full items-center justify-center gap-2 py-3 text-sm"
        >
          <HelpCircle className="h-4 w-4" />
          Como Jogar?
        </button>
      </div>

      <p className="mt-6 text-xs text-neutral-500">
        Dica: Escolha bem seus Pokémon, cada rodada conta!
      </p>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </div>
  );
}