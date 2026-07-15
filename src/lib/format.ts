export function initialsFromName(name: string, fallback = "?"): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase() || fallback;
}

/** "Martes 15 de julio" — sin coma y con el día capitalizado, a diferencia del formato por defecto de Intl. */
export function formatLongDateEs(date: Date): string {
  const weekday = new Intl.DateTimeFormat("es-AR", { weekday: "long" }).format(date);
  const dayMonth = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long" }).format(date);
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${dayMonth}`;
}

/** "YYYY-MM-DD" en fecha local (no UTC) — clave para agrupar asistencia/reseñas por día real. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isoDateDaysAgo(days: number, from: Date = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() - days);
  return toIsoDate(d);
}

/**
 * "YYYY-MM-DD" → Date a medianoche LOCAL. `new Date("YYYY-MM-DD")` nativo
 * parsea como UTC, lo que corre el día de la semana en cualquier huso
 * horario negativo (ej. Argentina) — por eso se arma a mano.
 */
export function parseIsoDateLocal(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date: Date, delta: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + delta);
  return d;
}

/** "hace 42 min" / "hace 3 h" / "hace 2 d" — null mientras el serverTimestamp() todavía no confirma. */
export function formatRelativeTime(date: Date | null): string {
  if (!date) return "justo ahora";
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return "justo ahora";
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  return `hace ${days} d`;
}
