"use client";

import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import type { UserProfileDoc } from "@/types/user";

/**
 * Suscripción en vivo a `users/{uid}`. Se asume que `uid` no cambia mientras
 * el componente que llama al hook sigue montado (login/logout ya remontan la
 * rama del árbol que lo usa) — si eso cambia, montar con `key={uid}`.
 */
export function useUserProfileDoc(uid: string | undefined) {
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [loading, setLoading] = useState(() => Boolean(uid && db));

  useEffect(() => {
    if (!uid || !db) return;
    const unsubscribe = onSnapshot(
      doc(db, "users", uid),
      (snap) => {
        setProfile(snap.exists() ? (snap.data() as UserProfileDoc) : null);
        setLoading(false);
      },
      (err) => {
        console.error("[firestore] No se pudo leer el perfil del usuario:", err);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [uid]);

  return { profile, loading };
}
