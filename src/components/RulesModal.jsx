import { X } from "lucide-react";
import { RULES_MODAL_TEXT } from "../utils/text";
import { Button } from "./Button";

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        <div>
          <h2>{RULES_MODAL_TEXT.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X />
          </button>
        </div>

        <ul>
          {RULES_MODAL_TEXT.rules.map((rule) => (
            <li key={rule.title}>
              <strong>{rule.title}</strong>
              {rule.description}
            </li>
          ))}
        </ul>

        <Button
          OnClick={onClose}
          Text={RULES_MODAL_TEXT.buttonLabel}
        />
      </div>
    </div>
  );
}