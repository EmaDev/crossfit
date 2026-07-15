export type ExerciseId =
  | "back-squat"
  | "press-militar"
  | "peso-muerto"
  | "clean"
  | "snatch"
  | "front-squat";

export interface Exercise {
  id: ExerciseId;
  label: string;
}

export interface RmEntry {
  date: string;
  weight: number;
  reps: number;
}

export type RmFormula = "epley" | "brzycki";

export type WorkoutMode = "Rx" | "Scaled";

// ─── Plan semanal (rutinas) ─────────────────────
// Modela el JSON tal como lo arma el planificador: los campos son en
// español porque así llega la fuente, y varios son deliberadamente
// flexibles (string | array, número | texto libre) porque no todos los
// días completan la rutina de la misma forma.

export type DayName = "LUNES" | "MARTES" | "MIERCOLES" | "JUEVES" | "VIERNES";

export interface Warmup {
  tipo: string;
  ejercicios: string[];
  nota?: string;
}

export interface StrengthSkill {
  nombre: string;
  detalle?: string;
  /** Casi siempre un esquema simple ("5-5-3-3-1-1"), a veces una serie de pasos por pierna/lado. */
  esquema?: string | string[];
  calentamiento?: string;
}

export interface MetconExercise {
  movimiento: string;
  /** Normalmente un número de reps; a veces texto libre ("50 DU / 100 SS / 130 JJ"). */
  reps?: number | string;
  carga?: string;
  nota?: string;
}

export interface MetconNotaExtra {
  condicion: string;
  accion: string;
  texto_original_incompleto?: boolean;
}

export interface MetconExtra {
  nombre: string;
  detalle: string;
}

export interface MetconWod {
  nombre: string;
  /** Abierto a valores futuros del planificador (rondas, amrap, for_time_cap, ...). */
  tipo: string;
  rondas?: number;
  duracion_min?: number;
  time_cap_min?: number;
  estructura?: string;
  ejercicios: MetconExercise[];
  nota_extra?: string | MetconNotaExtra;
  nota_coach?: string;
  extra?: MetconExtra;
}

export interface PlanDay {
  dia: DayName;
  entrada_en_calor: Warmup;
  skill_fuerza: StrengthSkill;
  metcon_wod: MetconWod;
}

export interface WeeklyPlan {
  programa: string;
  semana: PlanDay[];
}

export interface ProfileLift {
  id: ExerciseId;
  label: string;
  rm: number;
  prevRm: number;
}

export interface ProfileHistoryEntry {
  date: string;
  name: string;
  score: string;
  mode: WorkoutMode;
}

export interface Profile {
  name: string;
  initials: string;
  box: string;
  since: string;
  streak: number;
  attendanceMonth: number;
  prsMonth: number;
  history: ProfileHistoryEntry[];
  lifts: ProfileLift[];
}

export type IconName =
  | "home"
  | "dumbbell"
  | "user"
  | "back"
  | "heart"
  | "chat"
  | "calendar"
  | "clock"
  | "flame"
  | "chevron"
  | "send"
  | "grid"
  | "stopwatch"
  | "plate"
  | "play"
  | "pause"
  | "reset"
  | "star"
  | "check";
