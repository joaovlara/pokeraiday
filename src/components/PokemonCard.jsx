import { Check } from "lucide-react";
import { TypeIcon } from "./TypeIcon";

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
      className={`solid-card relative flex flex-col items-center p-3 text-center transition ${
        isSelected
          ? "border-[#18b848] bg-[#1a241d] ring-2 ring-[#18b848]/40"
          : "hover:bg-[#1e1e1e]"
      } ${disabled && !isSelected ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`}
    >
      {/* Badge de selecionado */}
      {isSelected && (
        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#18b848] text-black">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
      )}

      {/* Nível */}
      <span className="self-start rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-300">
        Nv. {pokemon.level}
      </span>

      {/* Sprite em GIF animado */}
      <div className="my-2 flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
        <img
          src={pokemon.sprite || pokemon.officialArtwork}
          alt={pokemon.name}
          className="pixelated h-full w-full object-contain"
        />
      </div>

      {/* Nome */}
      <h3 className="font-display w-full truncate text-sm font-bold capitalize text-white">
        {pokemon.name.replace(/-/g, " ")}
      </h3>

      {/* Ícones de tipo sem fundo colorido */}
      <div className="mt-2 flex items-center justify-center gap-1.5">
        {pokemon.types.map((type) => (
          <TypeIcon key={type} type={type} size="sm" />
        ))}
      </div>
    </button>
  );
}