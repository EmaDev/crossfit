import type { Timestamp, FieldValue } from "firebase/firestore";
import type { WorkoutMode } from "@/types/crossfit";

/** Documento en `routineReviews/{date}/entries/{uid}` — como se guarda en Firestore. */
export interface ReviewDoc {
  uid: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  resultValue: string | null;
  resultMode: WorkoutMode | null;
  likedBy: string[];
  createdAt: Timestamp | FieldValue | null;
}

/** Como se consume en la UI — createdAt ya resuelto a Date (o null si el write todavía no confirmó). */
export interface Review extends Omit<ReviewDoc, "createdAt"> {
  id: string;
  createdAt: Date | null;
}
