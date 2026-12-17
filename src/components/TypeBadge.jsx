import { typeMap } from "../utils/typeMap";

export function TypeBadge({ type, size = "sm", showLabel = true }) {
  const info = typeMap[type] || { icon: null, color: "#64748B" };

  const sizeClass =
    size === "xs"
      ? "gap-1 px-1.5 py-0.5 text-[10px]"
      : "gap-1.5 px-2.5 py-1 text-[11px]";

  const iconSize = size === "xs" ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold uppercase tracking-wide text-white shadow-sm ${sizeClass}`}
      style={{ backgroundColor: info.color }}
    >
      {info.icon && (
        <img
          src={info.icon}
          alt={type}
          className={`${iconSize} object-contain`}
        />
      )}
      {showLabel && <span>{type}</span>}
    </span>
  );
}
