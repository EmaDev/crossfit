import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

/** true cuando .env.local tiene credenciales de Firebase cargadas (no garantiza que sean válidas). */
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app: FirebaseApp | undefined;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

if (isFirebaseConfigured) {
  try {
    // Singleton — evita reinicialización en hot reload
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
  } catch (err) {
    // Credenciales presentes pero inválidas (proyecto equivocado, API key
    // restringida, Authentication sin habilitar en la consola, etc.).
    // Degradamos a "sin backend" en vez de tirar abajo toda la app.
    console.error(
      "[firebase] No se pudo inicializar Firebase — revisá las credenciales y la configuración del proyecto en Firebase Console:",
      err
    );
    app = undefined;
    auth = null;
    db = null;
    storage = null;
  }
}

export { auth, db, storage };
export default app;

/** Se lanza al intentar usar Auth/Firestore sin credenciales válidas configuradas. */
export class FirebaseNotConfiguredError extends Error {
  code = "auth/invalid-api-key";

  constructor(
    message = "Firebase no está disponible: revisá las credenciales en .env.local y que Authentication/Firestore estén habilitados en Firebase Console."
  ) {
    super(message);
  }
}
