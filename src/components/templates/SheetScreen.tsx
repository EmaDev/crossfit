"use client";

import { clsx } from "clsx";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { IconButton } from "@/components/atoms/IconButton";

interface SheetScreenProps {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  contentClassName?: string;
}

export function SheetScreen({ title, eyebrow, children, contentClassName }: SheetScreenProps) {
  const router = useRouter();

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex items-center gap-3 px-4 pt-[max(20px,env(safe-area-inset-top))] pb-3 border-b border-border bg-surface sticky top-0 z-10">
        <IconButton icon="back" onClick={() => router.back()} aria-label="Volver" />
        <div>
          {eyebrow && (
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{eyebrow}</div>
          )}
          <div className="font-display text-lg font-bold text-foreground leading-none">{title}</div>
        </div>
      </div>

      <div className={clsx("flex-1 px-5 pt-4", contentClassName)}>{children}</div>
    </div>
  );
}
