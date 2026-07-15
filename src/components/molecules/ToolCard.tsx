import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";
import type { IconName } from "@/types/crossfit";

interface ToolCardProps {
  icon: IconName;
  title: string;
  subtitle: string;
  href: string;
}

export function ToolCard({ icon, title, subtitle, href }: ToolCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-2xl bg-surface-alt border border-border p-4 text-left active:scale-[0.98] transition-transform w-full"
    >
      <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
        <Icon name={icon} size={24} />
      </div>
      <div className="min-w-0">
        <div className="font-display text-lg font-bold text-foreground leading-tight">{title}</div>
        <div className="text-sm text-muted truncate">{subtitle}</div>
      </div>
      <Icon name="chevron" size={18} className="ml-auto text-muted shrink-0" />
    </Link>
  );
}
