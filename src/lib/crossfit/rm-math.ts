import type { RmFormula } from "@/types/crossfit";

export function epley(weight: number, reps: number): number {
  return weight * (1 + reps / 30);
}

export function brzycki(weight: number, reps: number): number {
  return weight * (36 / (37 - reps));
}

export function estimateOneRm(weight: number, reps: number, formula: RmFormula): number {
  if (reps <= 1) return weight;
  return formula === "epley" ? epley(weight, reps) : brzycki(weight, reps);
}
