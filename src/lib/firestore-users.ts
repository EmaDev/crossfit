import { doc, increment, runTransaction, serverTimestamp, setDoc } from "firebase/firestore";
import { db, FirebaseNotConfiguredError } from "@/lib/firebase";
import { isoDateDaysAgo, toIsoDate } from "@/lib/format";
import type { UserProfileDoc } from "@/types/user";

/**
 * Crea el documento `users/{uid}` con los datos del registro. Es el registro
 * persistente del usuario en base de datos — Firebase Auth solo guarda la
 * identidad (uid/email/displayName), no un perfil consultable.
 *
 * No bloquea el signUp si falla: la cuenta de Auth ya quedó creada, que es
 * lo crítico para poder loguearse.
 */
export async function createUserProfileDoc(uid: string, name: string, email: string): Promise<void> {
  if (!db) return;
  try {
    const profile: UserProfileDoc = {
      name,
      email,
      createdAt: serverTimestamp(),
      currentStreak: 0,
      lastAttendanceDate: null,
      attendanceCount: 0,
    };
    await setDoc(doc(db, "users", uid), profile);
  } catch (err) {
    console.error("[firestore] No se pudo guardar el perfil del usuario:", err);
  }
}

export interface MarkAttendanceResult {
  streak: number;
  alreadyMarked: boolean;
}

/**
 * Marca la asistencia de hoy y recalcula la racha de forma atómica:
 * - si ya asistió ayer, suma 1 a la racha.
 * - si no, la racha arranca de nuevo en 1.
 * - si ya había marcado hoy, no hace nada (idempotente).
 *
 * Nota: al ser lógica de cliente (sin Cloud Functions), un usuario con
 * herramientas de desarrollador podría escribir directamente en su propio
 * documento y falsear la racha. Aceptable para una app demo; para un caso
 * real conviene mover este cálculo a una Cloud Function.
 */
export async function markAttendance(uid: string): Promise<MarkAttendanceResult> {
  if (!db) throw new FirebaseNotConfiguredError();
  const today = toIsoDate(new Date());
  const yesterday = isoDateDaysAgo(1);
  const userRef = doc(db, "users", uid);
  const attendanceRef = doc(db, "users", uid, "attendance", today);

  return runTransaction(db, async (tx) => {
    const [attendanceSnap, userSnap] = await Promise.all([tx.get(attendanceRef), tx.get(userRef)]);

    if (attendanceSnap.exists()) {
      const data = userSnap.data() as Partial<UserProfileDoc> | undefined;
      return { streak: data?.currentStreak ?? 1, alreadyMarked: true };
    }

    const data = userSnap.data() as Partial<UserProfileDoc> | undefined;
    const newStreak = data?.lastAttendanceDate === yesterday ? (data?.currentStreak ?? 0) + 1 : 1;

    tx.set(attendanceRef, { date: today, attendedAt: serverTimestamp() });
    tx.set(
      userRef,
      { currentStreak: newStreak, lastAttendanceDate: today, attendanceCount: increment(1) },
      { merge: true }
    );

    return { streak: newStreak, alreadyMarked: false };
  });
}
