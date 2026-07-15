import { clsx } from "clsx";
import { forwardRef, type InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, className, id, name, ...props },
  ref
) {
  const inputId = id ?? name;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-xs font-bold uppercase tracking-[0.14em] text-muted mb-2"
      >
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        name={name}
        className={clsx(
          "w-full rounded-2xl bg-surface-alt border px-4 py-3 text-[15px] text-foreground placeholder-muted outline-none transition-colors",
          error ? "border-danger" : "border-border focus:border-primary",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  );
});
