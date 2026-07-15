import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";
import { ModeBadge } from "@/components/atoms/ModeBadge";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { buildMetconMetaLine, formatExerciseQty, formatMetconType } from "@/lib/crossfit/plan";
import type { PlanDay } from "@/types/crossfit";

interface WodCardProps {
  plan: PlanDay;
  variant: "home" | "detail";
  /** Requerido en variant="home": a dónde va "Ver rutina completa" (la fecha que se está mostrando). */
  detailHref?: string;
}

export function WodCard({ plan, variant, detailHref }: WodCardProps) {
  const { entrada_en_calor: warmup, skill_fuerza: skill, metcon_wod: metcon } = plan;
  const metaLine = buildMetconMetaLine(metcon);

  return (
    <div className="rounded-3xl bg-surface-alt border border-border p-5">
      <SectionLabel>Entrada en calor · {warmup.tipo}</SectionLabel>
      <ul className="mb-1.5 space-y-1.5">
        {warmup.ejercicios.map((w, i) => (
          <li key={i} className="text-[15px] text-foreground/90 leading-snug">
            {w}
          </li>
        ))}
      </ul>
      {warmup.nota && <p className="text-xs text-muted mb-5">{warmup.nota}</p>}
      {!warmup.nota && <div className="mb-5" />}

      <SectionLabel>Fuerza / Skill</SectionLabel>
      <div className="mb-5 rounded-2xl bg-surface px-4 py-3 border border-border">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <div className="font-display text-xl font-bold text-foreground">{skill.nombre}</div>
            {skill.detalle && <div className="text-sm text-muted">{skill.detalle}</div>}
          </div>
          {typeof skill.esquema === "string" && (
            <div className="font-display text-2xl font-bold text-primary whitespace-nowrap">
              {skill.esquema}
            </div>
          )}
        </div>
        {Array.isArray(skill.esquema) && (
          <ul className="mt-2 space-y-0.5">
            {skill.esquema.map((line, i) => (
              <li key={i} className="text-sm font-semibold text-primary">
                {line}
              </li>
            ))}
          </ul>
        )}
        {skill.calentamiento && (
          <div className="text-xs text-muted mt-2 border-t border-border pt-2">{skill.calentamiento}</div>
        )}
      </div>

      <SectionLabel>WOD</SectionLabel>
      <div className="rounded-2xl bg-surface border border-border p-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="font-display text-xl font-bold text-foreground">{metcon.nombre}</div>
          <ModeBadge mode={formatMetconType(metcon.tipo)} />
        </div>
        {(metaLine || metcon.estructura) && (
          <div className="flex items-center gap-1.5 text-sm text-muted mb-3">
            <Icon name="clock" size={15} />
            {metaLine}
            {metaLine && metcon.estructura && " · "}
            {metcon.estructura}
          </div>
        )}
        <ul className="space-y-2">
          {metcon.ejercicios.map((ex, i) => {
            const qty = formatExerciseQty(ex);
            return (
              <li key={i} className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="text-[15px] font-semibold text-foreground">{ex.movimiento}</span>
                  {ex.nota && <div className="text-xs text-muted mt-0.5">{ex.nota}</div>}
                </div>
                {qty && (
                  <span className="text-sm font-semibold text-muted whitespace-nowrap">{qty}</span>
                )}
              </li>
            );
          })}
        </ul>

        {variant === "detail" && (metcon.nota_extra || metcon.nota_coach || metcon.extra) && (
          <div className="space-y-2 border-t border-border pt-3 mt-3">
            {metcon.nota_extra &&
              (typeof metcon.nota_extra === "string" ? (
                <p className="text-sm text-muted">{metcon.nota_extra}</p>
              ) : (
                <p className="text-sm text-muted">
                  <span className="text-foreground font-semibold">{metcon.nota_extra.condicion}: </span>
                  {metcon.nota_extra.accion}
                </p>
              ))}
            {metcon.nota_coach && <p className="text-sm text-muted">{metcon.nota_coach}</p>}
            {metcon.extra && (
              <p className="text-sm text-muted">
                <span className="text-foreground font-semibold">{metcon.extra.nombre}: </span>
                {metcon.extra.detalle}
              </p>
            )}
          </div>
        )}
      </div>

      {variant === "home" && detailHref && (
        <Link
          href={detailHref}
          className="mt-5 w-full block rounded-2xl bg-primary py-4 text-center font-display text-lg font-bold text-black active:scale-[0.98] transition-transform"
        >
          Ver rutina completa
        </Link>
      )}
    </div>
  );
}
