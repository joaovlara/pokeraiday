import { typeMap } from "../utils/typeMap";

export function TypeIcon({ type, size = "md", showLabelBelow = false }) {
  const info = typeMap[type] || { icon: null, color: "var(--color-neutral-600)" };

  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`flex items-center justify-center ${iconSizes[size]}`}
        title={type}
      >
        {info.icon && (
          <img
            src={info.icon}
            alt={type}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      {showLabelBelow && (
        <span className="text-xs font-semibold capitalize text-neutral-200">
          {type}
        </span>
      )}
    </div>
  );
}
