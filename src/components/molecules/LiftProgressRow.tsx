"use client";

import { motion } from "framer-motion";
import type { ProfileLift } from "@/types/crossfit";

interface LiftProgressRowProps {
  lift: ProfileLift;
}

const MAX_REFERENCE_KG = 180;

export function LiftProgressRow({ lift }: LiftProgressRowProps) {
  const diff = lift.rm - lift.prevRm;
  const pct = Math.min(100, (lift.rm / MAX_REFERENCE_KG) * 100);

  return (
    <div className="rounded-2xl bg-surface-alt border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[15px] font-semibold text-foreground">{lift.label}</span>
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-xl font-bold text-foreground">{lift.rm}kg</span>
          {diff > 0 && <span className="text-xs font-bold text-primary">+{diff}</span>}
          {diff === 0 && <span className="text-xs font-semibold text-muted">=</span>}
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-surface overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
