import { typeMap } from "../utils/typeMap";

const SIZE_CLASSES = {
  sm: {
    container: "type-badge--sm",
    icon: "type-badge-icon--sm",
  },
  md: {
    container: "type-badge--md",
    icon: "type-badge-icon--md",
  },
  lg: {
    container: "type-badge--lg",
    icon: "type-badge-icon--lg",
  },
};

export function TypeBadge({ type, size = "sm", showLabel = true }) {
  const info = typeMap[type] || { icon: null, color: "var(--color-slate-500)" };
  const s = SIZE_CLASSES[size] || SIZE_CLASSES.sm;

  return (
    <span
      className={`type-badge ${s.container}`}
      style={{ backgroundColor: `color-mix(in srgb, ${info.color} 35%, transparent)` }}
    >
      {info.icon && (
        <img
          src={info.icon}
          alt={type}
          className={s.icon}
        />
      )}
      {showLabel && <span className="capitalize">{type}</span>}
    </span>
  );
}