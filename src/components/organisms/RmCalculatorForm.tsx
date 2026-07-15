"use client";

import { clsx } from "clsx";
import { Chip } from "@/components/atoms/Chip";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { RmResultNumber } from "@/components/molecules/RmResultNumber";
import { estimateOneRm } from "@/lib/crossfit/rm-math";
import type { Exercise, ExerciseId, RmFormula } from "@/types/crossfit";

const PERCENTAGES = [95, 90, 85, 80, 75, 70];

interface RmCalculatorFormProps {
  exercises: Exercise[];
  exerciseId: ExerciseId;
  onExerciseChange: (id: ExerciseId) => void;
  weight: number;
  onWeightChange: (weight: number) => void;
  reps: number;
  onRepsChange: (reps: number) => void;
  formula: RmFormula;
  onFormulaChange: (formula: RmFormula) => void;
}

export function RmCalculatorForm({
  exercises,
  exerciseId,
  onExerciseChange,
  weight,
  onWeightChange,
  reps,
  onRepsChange,
  formula,
  onFormulaChange,
}: RmCalculatorFormProps) {
  const oneRm = estimateOneRm(weight, reps, formula);

  return (
    <>
      <div className="flex gap-2 overflow-x-auto pb-1 mb-5 -mx-5 px-5 no-scrollbar">
        {exercises.map((ex) => (
          <Chip key={ex.id} active={exerciseId === ex.id} onClick={() => onExerciseChange(ex.id)}>
            {ex.label}
          </Chip>
        ))}
      </div>

      <div className="rounded-3xl bg-surface-alt border border-border p-5 mb-5">
        <div className="flex gap-3 mb-5">
          <div className="flex-1">
            <SectionLabel>Peso (kg)</SectionLabel>
            <input
              type="number"
              value={weight}
              onChange={(e) => onWeightChange(Number(e.target.value) || 0)}
              className="w-full rounded-2xl bg-surface border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
            />
          </div>
          <div className="flex-1">
            <SectionLabel>Repeticiones</SectionLabel>
            <input
              type="number"
              value={reps}
              onChange={(e) => onRepsChange(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-2xl bg-surface border border-border px-4 py-3 text-xl font-display font-bold text-foreground outline-none"
            />
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => onFormulaChange("epley")}
            className={clsx(
              "flex-1 rounded-full py-2 text-sm font-bold",
              formula === "epley" ? "bg-primary text-black" : "bg-surface text-muted border border-border"
            )}
          >
            Epley
          </button>
          <button
            type="button"
            onClick={() => onFormulaChange("brzycki")}
            className={clsx(
              "flex-1 rounded-full py-2 text-sm font-bold",
              formula === "brzycki" ? "bg-primary text-black" : "bg-surface text-muted border border-border"
            )}
          >
            Brzycki
          </button>
        </div>

        <SectionLabel>1RM estimado</SectionLabel>
        <RmResultNumber value={oneRm} />

        <div className="grid grid-cols-3 gap-2 mt-5">
          {PERCENTAGES.map((p) => (
            <div key={p} className="rounded-xl bg-surface border border-border py-2.5 text-center">
              <div className="text-[11px] font-semibold text-muted">{p}%</div>
              <div className="font-display text-base font-bold text-foreground">
                {Math.round((oneRm * p) / 100)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
