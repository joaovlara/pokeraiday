import { TYPE_COLORS } from "../utils/constants";

export function TypeBadge({ type, size = "sm" }) {
  const colorClass = TYPE_COLORS[type] || "bg-slate-600 text-white";
  const sizeClass =
    size === "xs"
      ? "px-1.5 py-0.5 text-[10px]"
      : "px-2 py-0.5 text-[11px]";

  return (
    <span
      className={`inline-block rounded-full font-semibold uppercase tracking-wide text-white shadow-sm ${colorClass} ${sizeClass}`}
    >
      {type}
    </span>
  );
}