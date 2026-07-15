"use client";

import { useEffect, useState } from "react";
import { Chip } from "@/components/atoms/Chip";
import { Icon } from "@/components/atoms/Icon";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { TimerDisplay } from "@/components/molecules/TimerDisplay";
import { useCrossfitTimer } from "@/hooks/useCrossfitTimer";
import {
  DEFAULT_TIMER_CONFIG,
  TIMER_MODES,
  computeTimerState,
  type TimerConfig,
  type TimerMode,
} from "@/lib/crossfit/timer";

export function CrossfitTimer() {
  const [mode, setMode] = useState<TimerMode>("amrap");
  const [config, setConfig] = useState<TimerConfig>(DEFAULT_TIMER_CONFIG);
  const { running, elapsed, reset, toggle, setRunning } = useCrossfitTimer();

  useEffect(() => {
    reset();
  }, [mode, reset]);

  const state = computeTimerState(mode, config, elapsed);

  useEffect(() => {
    if (running && state.isFinished) setRunning(false);
  }, [running, state.isFinished, setRunning]);

  function updateConfig<K extends keyof TimerConfig>(key: K, value: TimerConfig[K]) {
    setConfig((c) => ({ ...c, [key]: value }));
  }

  return (
    <>
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-5">
        {TIMER_MODES.map((m) => (
          <Chip key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </Chip>
        ))}
      </div>

      {mode === "amrap" && (
        <div className="mb-5">
          <SectionLabel>Duración (min)</SectionLabel>
          <input
            type="number"
            value={config.amrapMin}
            onChange={(e) => updateConfig("amrapMin", Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-2xl bg-surface-alt border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
          />
        </div>
      )}

      {mode === "emom" && (
        <div className="mb-5 flex gap-3">
          <div className="flex-1">
            <SectionLabel>Minutos/ronda</SectionLabel>
            <input
              type="number"
              value={config.emomMin}
              onChange={(e) => updateConfig("emomMin", Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl bg-surface-alt border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
            />
          </div>
          <div className="flex-1">
            <SectionLabel>Rondas</SectionLabel>
            <input
              type="number"
              value={config.emomRounds}
              onChange={(e) => updateConfig("emomRounds", Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl bg-surface-alt border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
            />
          </div>
        </div>
      )}

      {mode === "tabata" && (
        <div className="mb-5 grid grid-cols-3 gap-2">
          <div>
            <SectionLabel>Trabajo (s)</SectionLabel>
            <input
              type="number"
              value={config.tabataWork}
              onChange={(e) => updateConfig("tabataWork", Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl bg-surface-alt border border-border px-3 py-3 text-lg font-display font-bold text-foreground outline-none"
            />
          </div>
          <div>
            <SectionLabel>Descanso (s)</SectionLabel>
            <input
              type="number"
              value={config.tabataRest}
              onChange={(e) => updateConfig("tabataRest", Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-2xl bg-surface-alt border border-border px-3 py-3 text-lg font-display font-bold text-foreground outline-none"
            />
          </div>
          <div>
            <SectionLabel>Rondas</SectionLabel>
            <input
              type="number"
              value={config.tabataRounds}
              onChange={(e) => updateConfig("tabataRounds", Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl bg-surface-alt border border-border px-3 py-3 text-lg font-display font-bold text-foreground outline-none"
            />
          </div>
        </div>
      )}

      <TimerDisplay mode={mode} state={state} />

      <div className="flex items-center gap-3 mt-6">
        <button
          type="button"
          onClick={reset}
          className="w-14 h-14 rounded-2xl bg-surface-alt border border-border flex items-center justify-center text-muted active:scale-95 transition-transform"
        >
          <Icon name="reset" size={22} />
        </button>
        <button
          type="button"
          onClick={toggle}
          className="flex-1 h-14 rounded-2xl bg-primary flex items-center justify-center gap-2 text-black font-display text-lg font-bold active:scale-[0.98] transition-transform"
        >
          <Icon name={running ? "pause" : "play"} size={20} />
          {running ? "Pausar" : elapsed > 0 ? "Reanudar" : "Empezar"}
        </button>
      </div>
    </>
  );
}
