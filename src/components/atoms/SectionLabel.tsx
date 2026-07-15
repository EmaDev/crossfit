import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted mb-2">
      {children}
    </div>
  );
}
