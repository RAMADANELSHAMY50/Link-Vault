
export default function Button({
  children,
  type = "button",
  className = "",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  );
}
