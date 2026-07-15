import type { PlateBreakdownItem } from "@/lib/crossfit/plates";

interface PlateStackProps {
  plates: PlateBreakdownItem[];
}

function widthForPlate(plate: number): number {
  return 44 + Math.min(plate, 25) * 1.6;
}

export function PlateStack({ plates }: PlateStackProps) {
  return (
    <div className="flex items-end gap-1 h-24">
      {plates.flatMap((pl, gi) =>
        Array.from({ length: pl.count }).map((_, i) => (
          <div
            key={`${gi}-${i}`}
            className="rounded-md bg-primary/80 border border-primary flex items-center justify-center text-[10px] font-bold text-black"
            style={{ width: 14, height: widthForPlate(pl.plate) }}
            title={`${pl.plate}kg`}
          />
        ))
      )}
      {plates.length === 0 && <div className="text-sm text-muted">Sin discos</div>}
    </div>
  );
}
