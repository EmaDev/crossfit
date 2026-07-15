"use client";

import { useEffect, useState } from "react";
import { RmCalculatorForm } from "@/components/organisms/RmCalculatorForm";
import { RmHistoryList } from "@/components/organisms/RmHistoryList";
import { TabScreen } from "@/components/templates/TabScreen";
import { EXERCISES, RM_HISTORY } from "@/data/crossfit";
import type { ExerciseId, RmEntry, RmFormula } from "@/types/crossfit";

/** Remonta con `key={exerciseId}` para que el loading se reinicie por ejercicio. */
function RmHistoryPanel({ history }: { history: RmEntry[] }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return <RmHistoryList history={history} loading={loading} />;
}

export default function RmPage() {
  const [exerciseId, setExerciseId] = useState<ExerciseId>("back-squat");
  const [weight, setWeight] = useState(100);
  const [reps, setReps] = useState(3);
  const [formula, setFormula] = useState<RmFormula>("epley");

  return (
    <TabScreen>
      <h1 className="font-display text-3xl font-bold text-foreground mb-1">Calculadora de RM</h1>
      <p className="text-sm text-muted mb-5">Estimá tu repetición máxima y compará tu progreso.</p>

      <RmCalculatorForm
        exercises={EXERCISES}
        exerciseId={exerciseId}
        onExerciseChange={setExerciseId}
        weight={weight}
        onWeightChange={setWeight}
        reps={reps}
        onRepsChange={setReps}
        formula={formula}
        onFormulaChange={setFormula}
      />

      <RmHistoryPanel key={exerciseId} history={RM_HISTORY[exerciseId] ?? []} />
    </TabScreen>
  );
}
