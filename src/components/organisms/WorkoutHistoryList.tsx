import { ModeBadge } from "@/components/atoms/ModeBadge";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import type { ProfileHistoryEntry } from "@/types/crossfit";

interface WorkoutHistoryListProps {
  history: ProfileHistoryEntry[];
}

export function WorkoutHistoryList({ history }: WorkoutHistoryListProps) {
  return (
    <>
      <SectionLabel>Historial de rutinas</SectionLabel>
      <div className="space-y-2">
        {history.map((h, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-2xl bg-surface-alt border border-border px-4 py-3"
          >
            <div>
              <div className="text-[15px] font-semibold text-foreground">{h.name}</div>
              <div className="text-xs text-muted">{h.date}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-foreground">{h.score}</span>
              <ModeBadge mode={h.mode} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
