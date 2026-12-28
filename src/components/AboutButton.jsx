import { HelpCircle } from "lucide-react";

export function AboutButton({ onClick }) {
  return (
    <div className="fixed top-4 right-4 z-40 group">
      <button
        type="button"
        onClick={onClick}
        aria-label="Sobre o Projeto"
        className="flex items-center justify-center w-10 h-10 rounded-full bg-preto-900/90 border border-cinza-700 text-cinza-100 backdrop-blur-sm hover:bg-preto-800 hover:border-cinza-100/60 hover:text-color-texto active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-500 cursor-pointer"
      >
        <HelpCircle className="w-5 h-5" aria-hidden="true" />
      </button>

      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-preto-800 border border-cinza-700 px-2.5 py-1 text-xs font-semibold text-color-texto opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
      >
        Sobre o Projeto
      </span>
    </div>
  );
}
