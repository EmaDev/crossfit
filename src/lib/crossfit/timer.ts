export type TimerMode = "amrap" | "emom" | "fortime" | "tabata";

export interface TimerConfig {
  amrapMin: number;
  emomMin: number;
  emomRounds: number;
  tabataWork: number;
  tabataRest: number;
  tabataRounds: number;
}

export const DEFAULT_TIMER_CONFIG: TimerConfig = {
  amrapMin: 12,
  emomMin: 1,
  emomRounds: 10,
  tabataWork: 20,
  tabataRest: 10,
  tabataRounds: 8,
};

export const TIMER_MODES: { id: TimerMode; label: string }[] = [
  { id: "amrap", label: "AMRAP" },
  { id: "emom", label: "EMOM" },
  { id: "fortime", label: "For Time" },
  { id: "tabata", label: "Tabata" },
];

export interface TimerState {
  display: string;
  sub: string;
  phase: "work" | "rest" | null;
  progressPct: number;
  isFinished: boolean;
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function computeTimerState(
  mode: TimerMode,
  config: TimerConfig,
  elapsed: number
): TimerState {
  if (mode === "amrap") {
    const total = config.amrapMin * 60;
    const remaining = total - elapsed;
    return {
      display: formatClock(remaining),
      sub: "tiempo restante",
      phase: null,
      progressPct: Math.min(100, (elapsed / total) * 100),
      isFinished: remaining <= 0,
    };
  }

  if (mode === "emom") {
    const roundLen = config.emomMin * 60;
    const total = roundLen * config.emomRounds;
    const round = Math.min(config.emomRounds, Math.floor(elapsed / roundLen) + 1);
    const inRound = elapsed % roundLen;
    return {
      display: formatClock(roundLen - inRound),
      sub: `ronda ${round} / ${config.emomRounds}`,
      phase: "work",
      progressPct: (inRound / roundLen) * 100,
      isFinished: elapsed >= total,
    };
  }

  if (mode === "tabata") {
    const cycle = config.tabataWork + config.tabataRest;
    const total = cycle * config.tabataRounds;
    const round = Math.min(config.tabataRounds, Math.floor(elapsed / cycle) + 1);
    const inCycle = elapsed % cycle;
    const isWork = inCycle < config.tabataWork;
    const remaining = isWork ? config.tabataWork - inCycle : cycle - inCycle;
    return {
      display: formatClock(remaining),
      sub: `${isWork ? "trabajo" : "descanso"} · ronda ${round} / ${config.tabataRounds}`,
      phase: isWork ? "work" : "rest",
      progressPct: (inCycle / cycle) * 100,
      isFinished: elapsed >= total,
    };
  }

  // fortime
  return {
    display: formatClock(elapsed),
    sub: "tiempo transcurrido",
    phase: null,
    progressPct: 0,
    isFinished: false,
  };
}
