import { Icon } from "@/components/atoms/Icon";
import type { IconName } from "@/types/crossfit";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: IconName;
}

export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-surface-alt border border-border p-4 flex-1">
      <div className="flex items-center gap-1.5 text-muted mb-1.5">
        <Icon name={icon} size={14} />
        <span className="text-[11px] font-bold uppercase tracking-wide">{label}</span>
      </div>
      <div className="font-display text-2xl font-bold text-foreground">{value}</div>
    </div>
  );
}
