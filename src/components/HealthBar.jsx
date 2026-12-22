export function HealthBar({
  current,
  max,
  variant = "player", // 'boss' | 'player'
  showLabel = true,
}) {
  const safeMax = Math.max(1, max);
  const percentage = Math.max(0, Math.min(100, (current / safeMax) * 100));

  return (
    <div>
      {showLabel && (
        <div>
          HP: {current}/{max}
        </div>
      )}
      <div>
        <div
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}