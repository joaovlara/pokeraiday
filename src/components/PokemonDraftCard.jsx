import { Check } from "lucide-react";
import { TypeBadge } from "./TypeBadge";
import { PokemonSprite } from "./PokemonSprite";
import { typeMap } from "../utils/typeMap";

export function PokemonDraftCard({
  pokemon,
  isSelected = false,
  disabled = false,
  onClick,
}) {
  const mainType = pokemon.types?.[0];
  const typeColor = typeMap[mainType]?.color || "var(--color-slate-500)";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={isSelected}
      style={{ "--card-type-color": typeColor }}
      className={`pokemon-draft-card ${
        isSelected ? "pokemon-draft-card--selected" : ""
      }`}
    >
      {/* Linha de cima: nome, nível e checkbox */}
      <div className="pokemon-draft-title-row">
        <h3 className="pokemon-draft-name">
          {pokemon.name.replace(/-/g, " ")}
        </h3>
        <span className="pokemon-draft-level">Nv. {pokemon.level}</span>
        <span
          aria-hidden="true"
          className={`pokemon-draft-check ${
            isSelected ? "pokemon-draft-check--selected" : ""
          }`}
        >
          {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
        </span>
      </div>

      {/* Linha de baixo: sprite à esquerda, tipos à direita */}
      <div className="pokemon-draft-body">
        <div className="pokemon-draft-sprite">
          <PokemonSprite
            pokemon={pokemon}
            pixelated
            className="w-full h-full object-contain"
          />
        </div>

        <div className="pokemon-draft-types">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} size="sm" />
          ))}
        </div>
      </div>
    </button>
  );
}
