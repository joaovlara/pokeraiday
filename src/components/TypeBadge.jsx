import { typeMap } from "../utils/typeMap";

export function TypeBadge({ type, size = "sm", showLabel = true }) {
  const info = typeMap[type] || { icon: null, color: "#64748B" };

  return (
    <span style={{ backgroundColor: info.color }}>
      {info.icon && <img src={info.icon} alt={type} />}
      {showLabel && <span>{type}</span>}
    </span>
  );
}
