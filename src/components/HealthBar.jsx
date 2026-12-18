export function HealthBar({
  current,
  max,
  variant = "player", // 'boss' | 'player'
  showLabel = true,
}) {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));

  let barColor = variant === "boss" ? "bg-[#dc1f1f]" : "bg-[#18b848]";
  if (variant === "player" && percentage <= 25) {
    barColor = "bg-[#dc1f1f]";
  } else if (variant === "player" && percentage <= 50) {
    barColor = "bg-[#eab308]";
  }

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1.5 text-xs font-medium tabular-nums text-neutral-300">
          HP: {current}/{max}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}