export const PLATE_SET = [25, 20, 15, 10, 5, 2.5, 1.25] as const;
export const BAR_OPTIONS = [20, 15, 10] as const;

export interface PlateBreakdownItem {
  plate: number;
  count: number;
}

export interface PlateBreakdown {
  result: PlateBreakdownItem[];
  leftover: number;
}

export function platesFor(perSide: number): PlateBreakdown {
  let remaining = Math.round(perSide * 100) / 100;
  const result: PlateBreakdownItem[] = [];

  for (const plate of PLATE_SET) {
    const count = Math.floor((remaining + 1e-6) / plate);
    if (count > 0) {
      result.push({ plate, count });
      remaining = Math.round((remaining - count * plate) * 100) / 100;
    }
  }

  return { result, leftover: remaining };
}
