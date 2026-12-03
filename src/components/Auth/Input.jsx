
import { Field } from "formik";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
    label,
    link,
    type,
    name,
    placeholder,
    icon: Icon,
    showToggle = false,
    showPassword,
    onToggleVisibility,
}) {
    return (
        <div className="w-full">

            <div className="flex justify-between">
                <label
                    htmlFor={name}
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-1.5"
                >
                    {label}
                </label>
                {link && (
                    <Link
                        to={link}
                        className="text-text-heading font-medium hover:underline inline-flex items-center gap-1"
                    >
                        Forgot password?
                    </Link>
                )}
            </div>

            <div className="relative">

                {/* Input Icon */}
                {Icon && (
                    <Icon
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                )}

                <Field
                    id={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    className="w-full h-[42px] bg-surface-secondary border border-border rounded-xl pl-9 pr-10 text-sm text-text-primary placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

                {/* Password Toggle */}
                {showToggle && (
                    <button
                        type="button"
                        onClick={onToggleVisibility}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                    >
                        {showPassword ? (
                            <EyeOff size={17} />
                        ) : (
                            <Eye size={17} />
                        )}
                    </button>
                )}

            </div>

        </div>
    );
}
