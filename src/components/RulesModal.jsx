import { X } from "lucide-react";

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="retro-box-light w-full max-w-md p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b-4 border-zinc-950 pb-3">
          <h2 className="font-retro text-xs text-zinc-950 sm:text-sm">
            COMO JOGAR
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="retro-btn retro-btn-danger p-1.5"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="space-y-3 text-xs leading-relaxed text-zinc-900 sm:text-sm">
          <li>
            <strong>1. Equipe:</strong> São sorteados 8 Pokémon (até Nv. 70).
            Escolhe <strong>5</strong> para enfrentar o Boss.
          </li>
          <li>
            <strong>2. O Boss:</strong> Está sempre no <strong>Nv. 100</strong>{" "}
            com HP multiplicado.
          </li>
          <li>
            <strong>3. Rodadas:</strong> Cada Pokémon vivo pode atacar{" "}
            <strong>1 vez</strong> por rodada.
          </li>
          <li>
            <strong>4. Contra-ataque:</strong> Depois de todos os teus Pokémon
            vivos atacarem, o Boss ataca 1 alvo aleatório.
          </li>
          <li>
            <strong>5. Tipos:</strong> Aproveita as vantagens de tipo (2x ou
            4x) para vencer antes que toda a equipa caia!
          </li>
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="retro-btn retro-btn-primary mt-5 w-full py-3 text-xs"
        >
          ENTENDI
        </button>
      </div>
    </div>
  );
}