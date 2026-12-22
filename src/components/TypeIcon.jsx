import { typeMap } from "../utils/typeMap";

export function TypeIcon({ type, size = "md", showLabelBelow = false }) {
  const info = typeMap[type] || { icon: null, color: "#525252" };

  return (
    <div>
      <div title={type}>{info.icon && <img src={info.icon} alt={type} />}</div>

      {showLabelBelow && <span>{type}</span>}
    </div>
  );
}
