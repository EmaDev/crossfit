import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";
import type { IconName } from "@/types/crossfit";
import { Icon } from "@/components/atoms/Icon";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  size?: number;
  variant?: "ghost" | "surface";
}

export function IconButton({
  icon,
  size = 20,
  variant = "ghost",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        "flex items-center justify-center text-muted transition-transform active:scale-95 disabled:opacity-40 disabled:active:scale-100",
        variant === "surface" && "w-11 h-11 rounded-full bg-surface-alt",
        variant === "ghost" && "w-9 h-9 -ml-1",
        className
      )}
      {...props}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}
