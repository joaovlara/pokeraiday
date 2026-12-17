import { useState } from "react";
import { Swords, HelpCircle } from "lucide-react";
import { TypeBadge } from "../components/TypeBadge";
import { RulesModal } from "../components/RulesModal";

export function HomeScreen({ boss, onChallenge }) {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 px-4 py-8 text-center">
      {/* Título do Jogo */}
      <header>
        <span className="retro-badge inline-block bg-[#e3350d] px-3 py-1 text-[10px] text-white">
          EDIÇÃO RETRÔ
        </span>
        <h1 className="font-retro mt-3 text-2xl leading-snug text-[#ffcb05] drop-shadow-[4px_4px_0_#000] sm:text-4xl">
          POKÉMON RAID
        </h1>
      </header>

      {/* Boss em destaque */}
      <section className="retro-box-boss w-full max-w-sm p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="retro-badge bg-[#e3350d] px-2 py-1 text-[9px] text-white">
            RAID BOSS
          </span>
          <span className="retro-badge bg-[#ffcb05] px-2 py-1 text-[9px] text-zinc-950">
            NV.{boss.level}
          </span>
        </div>

        <div className="mx-auto my-3 flex h-32 w-32 items-center justify-center bg-slate-900 border-4 border-zinc-950">
          <img
            src={boss.sprite}
            alt={boss.name}
            className="pixelated max-h-full max-w-full object-contain"
          />
        </div>

        <h2 className="font-retro mt-3 text-base uppercase text-white sm:text-lg">
          {boss.name.replace(/-/g, " ")}
        </h2>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {boss.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>

        <div className="mt-4 border-t-2 border-zinc-700 pt-3 text-xs text-slate-300">
          HP MÁXIMO:{" "}
          <strong className="font-retro text-[#ffcb05]">{boss.maxHp}</strong>
        </div>
      </section>

      {/* Botões principais */}
      <div className="flex w-full max-w-sm flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setShowRules(true)}
          className="retro-btn retro-btn-secondary flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[10px]"
        >
          <HelpCircle className="h-4 w-4" />
          COMO JOGAR
        </button>

        <button
          type="button"
          onClick={onChallenge}
          className="retro-btn retro-btn-primary flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[10px]"
        >
          <Swords className="h-4 w-4" />
          DESAFIAR
        </button>
      </div>

      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </div>
  );
}