import planSemanalJson from "@/data/plan-semanal.json";
import type { Exercise, ExerciseId, Profile, RmEntry, WeeklyPlan } from "@/types/crossfit";

export const EXERCISES: Exercise[] = [
  { id: "back-squat", label: "Sentadilla" },
  { id: "press-militar", label: "Press Militar" },
  { id: "peso-muerto", label: "Peso Muerto" },
  { id: "clean", label: "Clean" },
  { id: "snatch", label: "Snatch" },
  { id: "front-squat", label: "Front Squat" },
];

export const RM_HISTORY: Record<ExerciseId, RmEntry[]> = {
  "back-squat": [
    { date: "2026-06-02", weight: 100, reps: 3 },
    { date: "2026-06-20", weight: 105, reps: 3 },
    { date: "2026-07-05", weight: 110, reps: 2 },
  ],
  "press-militar": [
    { date: "2026-05-28", weight: 45, reps: 5 },
    { date: "2026-06-25", weight: 48, reps: 3 },
  ],
  "peso-muerto": [
    { date: "2026-06-10", weight: 140, reps: 2 },
    { date: "2026-07-01", weight: 150, reps: 1 },
  ],
  clean: [{ date: "2026-06-15", weight: 70, reps: 2 }],
  snatch: [{ date: "2026-06-18", weight: 55, reps: 1 }],
  "front-squat": [{ date: "2026-06-22", weight: 90, reps: 3 }],
};

export const WEEKLY_PLAN: WeeklyPlan = planSemanalJson as WeeklyPlan;

export const PROFILE: Profile = {
  name: "Martina Gómez",
  initials: "MG",
  box: "CrossFit Team 19:30",
  since: "Socia desde marzo 2024",
  streak: 12,
  attendanceMonth: 18,
  prsMonth: 3,
  history: [
    { date: "Lun 7 Jul", name: "AMRAP 20", score: "14 rondas + 6", mode: "Rx" },
    { date: "Sáb 5 Jul", name: "EMOM 30", score: "Completo", mode: "Rx" },
    { date: "Jue 3 Jul", name: "For Time 21-15-9", score: "12:03", mode: "Scaled" },
    { date: "Mar 1 Jul", name: "Fuerza + Metcon", score: "9:47", mode: "Rx" },
  ],
  lifts: [
    { id: "back-squat", label: "Sentadilla", rm: 122, prevRm: 116 },
    { id: "peso-muerto", label: "Peso Muerto", rm: 155, prevRm: 150 },
    { id: "clean", label: "Clean", rm: 74, prevRm: 74 },
    { id: "press-militar", label: "Press Militar", rm: 49, prevRm: 47 },
  ],
};
