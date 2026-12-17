export function HealthBar({ current, max, size = "md", showNumbers = true }) {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));

  let barColor = "bg-emerald-400";
  if (percentage <= 25) {
    barColor = "bg-rose-500";
  } else if (percentage <= 50) {
    barColor = "bg-amber-400";
  }

  const heightClass = size === "lg" ? "h-4" : size === "sm" ? "h-2" : "h-2.5";

  return (
    <div className="w-full">
      {showNumbers && (
        <div className="mb-1 flex items-center justify-between text-xs font-mono tabular-nums text-slate-300">
          <span className="font-semibold text-slate-400">HP</span>
          <span>
            {current} / {max}
          </span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-slate-700/80 ${heightClass}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
