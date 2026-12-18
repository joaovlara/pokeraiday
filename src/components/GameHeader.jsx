export function GameHeader({
  badge = "Desafio do Dia",
  className = "",
}) {
  return (
    <header className={`w-full shrink-0 pt-2 pb-4 text-center ${className}`}>
      {badge && (
        <span className="section-badge px-3.5 py-1 text-[11px] sm:text-xs">
          {badge}
        </span>
      )}
      <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
        Pokémon <span className="text-accent-boss">Raid</span>
      </h1>
    </header>
  );
}