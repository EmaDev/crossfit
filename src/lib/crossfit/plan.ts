import type { DayName, MetconExercise, MetconWod, PlanDay, WeeklyPlan } from "@/types/crossfit";

export const DAY_ORDER: DayName[] = ["LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES"];

const JS_WEEKDAY_TO_DAY_NAME: Partial<Record<number, DayName>> = {
  1: "LUNES",
  2: "MARTES",
  3: "MIERCOLES",
  4: "JUEVES",
  5: "VIERNES",
};

/** Nombre del día (LUNES..VIERNES) para cualquier fecha — el plan es un template que se repite cada semana. */
export function getDayNameForDate(date: Date): DayName | undefined {
  return JS_WEEKDAY_TO_DAY_NAME[date.getDay()];
}

export function getPlanForDay(plan: WeeklyPlan, day: DayName): PlanDay | undefined {
  return plan.semana.find((d) => d.dia === day);
}

/** undefined en sábado/domingo — el plan solo cubre de lunes a viernes. */
export function getPlanForDate(plan: WeeklyPlan, date: Date): PlanDay | undefined {
  const dayName = getDayNameForDate(date);
  return dayName ? getPlanForDay(plan, dayName) : undefined;
}

export function formatDayLabel(day: DayName): string {
  return day.charAt(0) + day.slice(1).toLowerCase();
}

const METCON_TYPE_LABELS: Record<string, string> = {
  rondas: "Rondas",
  for_time_cap: "For Time",
  amrap: "AMRAP",
  amrap_parejas: "AMRAP en parejas",
};

export function formatMetconType(tipo: string): string {
  return METCON_TYPE_LABELS[tipo] ?? tipo;
}

/** Línea de metadata flexible: solo entran los campos que ese día realmente trae. */
export function buildMetconMetaLine(metcon: MetconWod): string {
  const parts: string[] = [];
  if (metcon.rondas) parts.push(`${metcon.rondas} rondas`);
  if (metcon.duracion_min) parts.push(`${metcon.duracion_min} min`);
  if (metcon.time_cap_min) parts.push(`Cap ${metcon.time_cap_min} min`);
  return parts.join(" · ");
}

/** "10 (50/35)" / "50 DU / 100 SS / 130 JJ" — según venga reps numérico o texto libre. */
export function formatExerciseQty(exercise: MetconExercise): string {
  const repsStr = exercise.reps === undefined ? "" : String(exercise.reps);
  if (!repsStr) return "";
  return exercise.carga ? `${repsStr} (${exercise.carga})` : repsStr;
}
