export function HealthBar({
  current,
  max,
  variant = "player", // 'boss' | 'player'
  showLabel = true,
  isHit = false,
}) {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));

  return (
    <div className={`health-bar ${isHit ? "animate-shake" : ""}`}>
      {showLabel && (
        <div className="health-bar-label">
          HP: {current}/{max}
        </div>
      )}
      <div className="health-bar-track">
        <div
          className={`health-bar-fill ${
            variant === "boss"
              ? "health-bar-fill--boss"
              : "health-bar-fill--player"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}