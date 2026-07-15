import { clsx } from "clsx";
import type { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ children, active, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "shrink-0 rounded-full px-4 py-2 text-sm font-semibold tracking-tight transition-colors",
        active
          ? "bg-primary text-black"
          : "bg-surface-alt text-muted border border-border",
        className
      )}
    >
      {children}
    </button>
  );
}
