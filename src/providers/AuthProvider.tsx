"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { createContext, useEffect, useState, type ReactNode } from "react";
import { auth, FirebaseNotConfiguredError } from "@/lib/firebase";
import { createUserProfileDoc } from "@/lib/firestore-users";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Sin Firebase configurado no hay nada que esperar: arranca sin loading.
  const [loading, setLoading] = useState(() => Boolean(auth));

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function signUp(name: string, email: string, password: string) {
    if (!auth) throw new FirebaseNotConfiguredError();
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    await createUserProfileDoc(credential.user.uid, name, email);
  }

  async function signIn(email: string, password: string) {
    if (!auth) throw new FirebaseNotConfiguredError();
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function signOutUser() {
    if (!auth) return;
    await firebaseSignOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
}
