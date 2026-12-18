export function PokemonSprite({ pokemon, pixelated = true, className = "" }) {
  if (!pokemon) return null;

  const src = pokemon.sprite || pokemon.officialArtwork;
  const alt = pokemon.name.replace(/-/g, " ");

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`object-contain ${pixelated ? "pixelated" : ""} ${className}`}
    />
  );
}
