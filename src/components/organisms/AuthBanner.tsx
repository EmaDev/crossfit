"use client";

import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";
import { useAuth } from "@/hooks/useAuth";

export function AuthBanner() {
  const { user, loading } = useAuth();

  if (loading || user) return null;

  return (
    <div className="mb-6 rounded-2xl bg-surface-alt border border-border p-4 flex items-center gap-3">
      <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
        <Icon name="user" size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground leading-snug">
          Iniciá sesión para comentar y ver tu progreso
        </p>
        <p className="text-xs text-muted mt-0.5 leading-snug">
          Podés usar la app sin cuenta, pero te perdés RM, historial y comentarios.
        </p>
      </div>
      <Link
        href="/login"
        className="shrink-0 h-9 px-4 rounded-lg bg-primary text-black text-xs font-bold flex items-center justify-center active:scale-95 transition-transform"
      >
        Entrar
      </Link>
    </div>
  );
}
