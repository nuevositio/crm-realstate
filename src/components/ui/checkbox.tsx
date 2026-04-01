import * as React from "react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, hint, className = "", id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex items-start gap-2">
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          className={[
            "mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600",
            "focus:ring-2 focus:ring-blue-500 focus:ring-offset-0",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        <div className="flex flex-col gap-0.5">
          <label htmlFor={inputId} className="text-sm text-gray-700 cursor-pointer select-none">
            {label}
          </label>
          {hint && <span className="text-xs text-gray-500">{hint}</span>}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
