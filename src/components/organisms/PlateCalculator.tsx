"use client";

import { useState } from "react";
import { Chip } from "@/components/atoms/Chip";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { PlateStack } from "@/components/molecules/PlateStack";
import { BAR_OPTIONS, platesFor } from "@/lib/crossfit/plates";

export function PlateCalculator() {
  const [target, setTarget] = useState(100);
  const [bar, setBar] = useState<number>(20);
  const perSide = Math.max(0, (target - bar) / 2);
  const { result, leftover } = platesFor(perSide);

  return (
    <>
      <div className="flex gap-3 mb-5">
        <div className="flex-1">
          <SectionLabel>Peso objetivo (kg)</SectionLabel>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-2xl bg-surface-alt border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
          />
        </div>
        <div className="flex-1">
          <SectionLabel>Barra (kg)</SectionLabel>
          <div className="flex gap-1.5">
            {BAR_OPTIONS.map((b) => (
              <Chip key={b} active={bar === b} onClick={() => setBar(b)} className="px-3 py-3 text-sm">
                {b}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-surface-alt border border-border p-6">
        <div className="text-center mb-5">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted mb-1">Por lado</div>
          <div className="font-display text-5xl font-bold text-foreground">{perSide}kg</div>
        </div>
        <div className="flex justify-center mb-5">
          <PlateStack plates={result} />
        </div>
        {result.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-2">
            {result.map((r) => (
              <span
                key={r.plate}
                className="rounded-full bg-surface border border-border px-3 py-1 text-sm font-semibold text-foreground"
              >
                {r.count} x {r.plate}kg
              </span>
            ))}
          </div>
        ) : (
          <div className="text-center text-sm text-muted">Solo la barra</div>
        )}
        {leftover > 0.01 && (
          <div className="text-center text-xs text-muted mt-3">
            No se puede completar exacto: sobran {leftover}kg por lado con el set estándar.
          </div>
        )}
      </div>
    </>
  );
}
