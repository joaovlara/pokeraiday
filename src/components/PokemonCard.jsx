import { Check } from "lucide-react";
import { TypeIcon } from "./TypeIcon";
import { PokemonSprite } from "./PokemonSprite";

export function PokemonCard({
  pokemon,
  isSelected = false,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
    >
      {/* Badge de selecionado */}
      {isSelected && (
        <span>
          <Check />
        </span>
      )}

      {/* Nível */}
      <span>
        Nv. {pokemon.level}
      </span>

      {/* Sprite em GIF animado */}
      <div>
        <PokemonSprite pokemon={pokemon} />
      </div>

      <div>
        {/* Nome */}
        <h3>
          {pokemon.name.replace(/-/g, " ")}
        </h3>

        {/* Ícones de tipo */}
        <div>
          {pokemon.types.map((type) => (
            <TypeIcon key={type} type={type} size="sm" />
          ))}
        </div>
      </div>
    </button>
  );
}