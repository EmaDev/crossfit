"use client";

import { useState } from "react";
import { Icon } from "@/components/atoms/Icon";
import { useAuth } from "@/hooks/useAuth";
import { useUserProfileDoc } from "@/hooks/useUserProfileDoc";
import { markAttendance } from "@/lib/firestore-users";
import { toIsoDate } from "@/lib/format";

interface AttendanceButtonProps {
  /** Fecha ISO ("YYYY-MM-DD") del día que se está marcando. */
  date: string;
}

export function AttendanceButton({ date }: AttendanceButtonProps) {
  const { user } = useAuth();
  const { profile } = useUserProfileDoc(user?.uid);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Solo se puede marcar asistencia del día de hoy, no de rutinas pasadas ni futuras.
  if (!user || date !== toIsoDate(new Date())) return null;

  const alreadyMarked = profile?.lastAttendanceDate === date;

  async function handleClick() {
    if (!user || alreadyMarked || pending) return;
    setPending(true);
    setError(null);
    try {
      await markAttendance(user.uid);
    } catch {
      setError("No se pudo marcar la asistencia. Intentá de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={handleClick}
        disabled={alreadyMarked || pending}
        className={
          "w-full rounded-2xl py-3.5 flex items-center justify-center gap-2 font-display text-lg font-bold transition-transform active:scale-[0.98] disabled:active:scale-100 " +
          (alreadyMarked
            ? "bg-primary/15 text-primary"
            : "bg-primary text-black disabled:opacity-60")
        }
      >
        <Icon name={alreadyMarked ? "check" : "flame"} size={20} />
        {alreadyMarked ? "Asistencia marcada" : pending ? "Marcando…" : "Marcar asistencia de hoy"}
      </button>
      {error && <p className="text-xs text-danger text-center mt-1.5">{error}</p>}
    </div>
  );
}
