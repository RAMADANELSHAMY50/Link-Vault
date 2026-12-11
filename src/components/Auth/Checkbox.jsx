
import { Field, useFormikContext } from "formik";

export default function Checkbox({ name, children, className = "" }) {

    const { touched, errors } = useFormikContext();

    const hasError = touched[name] && errors[name];

    return (
        <div className="w-full">

            <label className="flex items-start gap-2 text-xs text-text-secondary cursor-pointer my-3">

                <Field
                    type="checkbox"
                    name={name}
                    className={`
                        mt-0.5 w-4 h-4 shrink-0
                        accent-blue-500 cursor-pointer
                        ${className}
                    `}
                />

                <span>
                    {children}
                </span>

            </label>

            {hasError && (
                <p className="text-red-500 text-xs mt-1.5">
                    {errors[name]}
                </p>
            )}

        </div>
    );
}
