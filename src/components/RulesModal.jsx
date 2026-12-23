import { X } from "lucide-react";
import { RULES_MODAL_TEXT } from "@data/text";
import { Button } from "./Button";

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="rules-overlay" onClick={onClose}>
      <div className="rules-card" onClick={(e) => e.stopPropagation()}>
        <div className="rules-header">
          <h2 className="rules-title">{RULES_MODAL_TEXT.title}</h2>
          <button
            type="button"
            className="rules-close-btn"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="rules-list">
          {RULES_MODAL_TEXT.rules.map((rule) => (
            <li key={rule.title} className="rules-item">
              <strong className="rules-item-title">{rule.title}</strong>
              <span>{rule.description}</span>
            </li>
          ))}
        </ul>

        <div className="rules-footer">
          <Button
            OnClick={onClose}
            Text={RULES_MODAL_TEXT.buttonLabel}
            Class="button-default button-primary"
          />
        </div>
      </div>
    </div>
  );
}
