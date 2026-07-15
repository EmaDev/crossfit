import {
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";
import { db, FirebaseNotConfiguredError } from "@/lib/firebase";
import { initialsFromName } from "@/lib/format";
import type { WorkoutMode } from "@/types/crossfit";
import type { Review, ReviewDoc } from "@/types/review";

function reviewsCollectionRef(date: string) {
  if (!db) return null;
  return collection(db, "routineReviews", date, "entries");
}

function toReview(id: string, data: ReviewDoc): Review {
  const createdAt =
    data.createdAt && typeof (data.createdAt as Timestamp).toDate === "function"
      ? (data.createdAt as Timestamp).toDate()
      : null;
  return { ...data, id, createdAt };
}

/** Se suscribe en vivo a las reseñas de una fecha (más recientes primero). */
export function watchReviews(date: string, onChange: (reviews: Review[]) => void): Unsubscribe {
  const ref = reviewsCollectionRef(date);
  if (!ref) {
    onChange([]);
    return () => {};
  }
  const q = query(ref, orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => onChange(snap.docs.map((d) => toReview(d.id, d.data() as ReviewDoc))),
    (err) => {
      console.error("[firestore] No se pudieron leer las reseñas:", err);
      onChange([]);
    }
  );
}

interface SubmitReviewPayload {
  name: string;
  rating: number;
  text: string;
  resultValue: string | null;
  resultMode: WorkoutMode | null;
}

/** Un usuario deja como máximo una reseña por rutina (doc id = su propio uid). */
export async function submitReview(date: string, uid: string, payload: SubmitReviewPayload): Promise<void> {
  if (!db) throw new FirebaseNotConfiguredError();
  const data: ReviewDoc = {
    uid,
    name: payload.name,
    initials: initialsFromName(payload.name, "VS"),
    rating: payload.rating,
    text: payload.text,
    resultValue: payload.resultValue,
    resultMode: payload.resultMode,
    likedBy: [],
    createdAt: serverTimestamp(),
  };
  await setDoc(doc(db, "routineReviews", date, "entries", uid), data);
}

export async function toggleReviewLike(
  date: string,
  reviewId: string,
  uid: string,
  currentlyLiked: boolean
): Promise<void> {
  if (!db) throw new FirebaseNotConfiguredError();
  await updateDoc(doc(db, "routineReviews", date, "entries", reviewId), {
    likedBy: currentlyLiked ? arrayRemove(uid) : arrayUnion(uid),
  });
}
