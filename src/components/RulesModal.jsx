import { X } from "lucide-react";

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="solid-card w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
          <h2 className="font-display text-lg font-extrabold text-white">
            Como Jogar
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="space-y-2.5 text-sm leading-relaxed text-neutral-300">
          <li>
            <strong className="text-white">1. Equipe:</strong> Escolha 5 dos 8
            Pokémon sorteados para enfrentar o Boss.
          </li>
          <li>
            <strong className="text-white">2. O Boss:</strong> Sempre nível 100
            com HP multiplicado.
          </li>
          <li>
            <strong className="text-white">3. Rodadas:</strong> Cada Pokémon vivo
            ataca 1 vez por rodada.
          </li>
          <li>
            <strong className="text-white">4. Contra-ataque:</strong> Depois que
            todos os vivos agirem, o Boss ataca 1 alvo aleatório.
          </li>
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="solid-btn solid-btn-danger mt-6 w-full py-3 text-sm"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}