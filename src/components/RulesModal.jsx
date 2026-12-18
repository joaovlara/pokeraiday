import { X } from "lucide-react";
import { RULES_MODAL_TEXT } from "../utils/text";
import { Button } from "./Button";

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="solid-card flex min-h-[460px] w-full max-w-lg flex-col p-6 text-left sm:min-h-[520px] sm:max-w-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between border-b border-border-subtle pb-4">
          <h2 className="font-display text-2xl font-extrabold text-text-primary sm:text-3xl">
            {RULES_MODAL_TEXT.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="cursor-pointer rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-bg-card-hover hover:text-text-primary"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <ul className="flex-1 space-y-5 text-base leading-relaxed text-text-secondary sm:text-lg">
          {RULES_MODAL_TEXT.rules.map((rule) => (
            <li key={rule.title}>
              <strong className="text-text-primary">{rule.title}</strong>{" "}
              {rule.description}
            </li>
          ))}
        </ul>

        <Button
          OnClick={onClose}
          Class="solid-btn-danger mt-8 w-full py-3.5 text-base sm:py-4 sm:text-lg"
          Text={RULES_MODAL_TEXT.buttonLabel}
        />
      </div>
    </div>
  );
}