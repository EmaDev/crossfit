import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: "primary" | "ghost";
}

export function Button({
  loading,
  variant = "primary",
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        "w-full rounded-2xl py-4 text-center font-display text-lg font-bold transition-transform active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100",
        variant === "primary" && "bg-primary text-black",
        variant === "ghost" && "bg-surface-alt text-foreground border border-border",
        className
      )}
      {...props}
    >
      {loading ? "…" : children}
    </button>
  );
}
