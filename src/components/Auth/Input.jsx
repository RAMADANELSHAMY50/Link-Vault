
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  label,
  link,
  type = "text",
  name,
  placeholder,
  icon: Icon,
  showToggle = false,
  showPassword,
  onToggleVisibility,
  value,
  onChange,
  className = "",
}) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <label
          htmlFor={name}
          className="block text-xs font-semibold uppercase tracking-wide text-slate-300"
        >
          {label}
        </label>

        {link && (
          <Link
            to={link}
            className="text-text-heading font-medium hover:underline text-xs"
          >
            Forgot password?
          </Link>
        )}
      </div>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        )}

        <input
          id={name}
          name={name}
          type={showToggle ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full h-[42px] bg-surface-secondary border border-border rounded-xl pl-9 pr-10 text-sm text-text-primary placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${className}`}
        />

        {showToggle && (
          <button
            type="button"
            onClick={onToggleVisibility}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
    </div>
  );
}
