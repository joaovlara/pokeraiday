export function PokemonSprite({
  pokemon,
  variant = "default",
  pixelated = true,
  className = "",
}) {
  if (!pokemon) return null;

  const src =
    variant === "icon"
      ? pokemon.icon || pokemon.sprite || pokemon.officialArtwork
      : pokemon.sprite || pokemon.officialArtwork;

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