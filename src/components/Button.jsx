export function Button({
  icon: Icon,
  OnClick,
  Class = "",
  Text,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={OnClick}
      disabled={disabled}
      className={`button-default ${Class}`}
    >
      {Icon && <Icon className="h-4 w-4 sm:h-5 sm:w-5" />}
      {Text}
    </button>
  );
}
