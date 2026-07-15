import { clsx } from "clsx";
import type { ReactNode } from "react";

interface TabScreenProps {
  children: ReactNode;
  className?: string;
}

export function TabScreen({ children, className }: TabScreenProps) {
  return (
    <div className={clsx("min-h-full px-5 pt-[max(20px,env(safe-area-inset-top))] pb-28", className)}>
      {children}
    </div>
  );
}
