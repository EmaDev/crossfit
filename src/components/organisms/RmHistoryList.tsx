import { SectionLabel } from "@/components/atoms/SectionLabel";
import { Skeleton } from "@/components/atoms/Skeleton";
import { RmHistoryRow } from "@/components/molecules/RmHistoryRow";
import { estimateOneRm } from "@/lib/crossfit/rm-math";
import type { RmEntry } from "@/types/crossfit";

interface RmHistoryListProps {
  history: RmEntry[];
  loading: boolean;
}

export function RmHistoryList({ history, loading }: RmHistoryListProps) {
  const orderedHistory = [...history].reverse();
  const maxHistoryRm = Math.max(
    1,
    ...orderedHistory.map((h) => estimateOneRm(h.weight, h.reps, "epley"))
  );

  return (
    <>
      <SectionLabel>Historial</SectionLabel>
      {loading ? (
        <div className="space-y-2">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : orderedHistory.length === 0 ? (
        <div className="text-sm text-muted rounded-2xl bg-surface-alt border border-border p-4">
          Todavía no cargaste registros para este ejercicio.
        </div>
      ) : (
        <div className="space-y-2">
          {orderedHistory.map((entry, i) => (
            <RmHistoryRow key={i} entry={entry} maxHistoryRm={maxHistoryRm} index={i} />
          ))}
        </div>
      )}
    </>
  );
}
