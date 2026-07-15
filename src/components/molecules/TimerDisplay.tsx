import { clsx } from "clsx";
import type { TimerMode, TimerState } from "@/lib/crossfit/timer";

interface TimerDisplayProps {
  mode: TimerMode;
  state: TimerState;
}

export function TimerDisplay({ mode, state }: TimerDisplayProps) {
  const isRest = state.phase === "rest";

  return (
    <div className="rounded-3xl border border-border bg-surface-alt p-8 flex flex-col items-center transition-colors duration-300">
      <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted mb-2">
        {state.sub}
      </div>
      <div
        className={clsx(
          "font-display text-7xl font-bold leading-none tabular-nums",
          isRest ? "text-muted" : "text-foreground"
        )}
      >
        {state.display}
      </div>
      {mode !== "fortime" && (
        <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden mt-6">
          <div
            className={clsx(
              "h-full rounded-full transition-[width] duration-1000 linear",
              isRest ? "bg-muted" : "bg-primary"
            )}
            style={{ width: `${state.progressPct}%` }}
          />
        </div>
      )}
    </div>
  );
}
