export function Button({
  icon: Icon,
  OnClick,
  Text,
  type = "button",
  disabled = false,
}) {
  return (
    <button type={type} onClick={OnClick} disabled={disabled}>
      {Icon && <Icon />}
      {Text}
    </button>
  );
}
