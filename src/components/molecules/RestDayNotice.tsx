import { Icon } from "@/components/atoms/Icon";

export function RestDayNotice() {
  return (
    <div className="rounded-3xl bg-surface-alt border border-border p-6 text-center">
      <div className="w-12 h-12 mx-auto rounded-2xl bg-primary/15 flex items-center justify-center text-primary mb-3">
        <Icon name="flame" size={22} />
      </div>
      <p className="font-display text-xl font-bold text-foreground mb-1">Día de descanso</p>
      <p className="text-sm text-muted">
        Todavía no hay rutina cargada para hoy. Volvé el lunes para arrancar la semana.
      </p>
    </div>
  );
}
