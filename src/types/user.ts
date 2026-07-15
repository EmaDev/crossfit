import type { Timestamp, FieldValue } from "firebase/firestore";

/** Documento en la colección `users` — el registro persistente del usuario, separado de la sesión de Firebase Auth. */
export interface UserProfileDoc {
  name: string;
  email: string;
  createdAt: Timestamp | FieldValue;
  /** Racha de días consecutivos con asistencia marcada (incluye hoy si ya se marcó). */
  currentStreak: number;
  /** Fecha ISO ("YYYY-MM-DD") de la última asistencia marcada. */
  lastAttendanceDate: string | null;
  /** Total histórico de clases marcadas como asistidas. */
  attendanceCount: number;
}
