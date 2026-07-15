import { clsx } from "clsx";

interface ModeBadgeProps {
  mode: string;
}

export function ModeBadge({ mode }: ModeBadgeProps) {
  const isRx = mode === "Rx";
  return (
    <span
      className={clsx(
        "rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wide",
        isRx ? "bg-primary/15 text-primary" : "bg-surface-alt text-muted"
      )}
    >
      {mode}
    </span>
  );
}
