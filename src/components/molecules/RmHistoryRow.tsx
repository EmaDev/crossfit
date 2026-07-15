"use client";

import { motion } from "framer-motion";
import { estimateOneRm } from "@/lib/crossfit/rm-math";
import type { RmEntry } from "@/types/crossfit";

interface RmHistoryRowProps {
  entry: RmEntry;
  maxHistoryRm: number;
  index: number;
}

export function RmHistoryRow({ entry, maxHistoryRm, index }: RmHistoryRowProps) {
  const rm = estimateOneRm(entry.weight, entry.reps, "epley");
  const pct = Math.max(8, (rm / maxHistoryRm) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl bg-surface-alt border border-border p-3.5"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted">
          {new Date(entry.date).toLocaleDateString("es-AR", { day: "2-digit", month: "short" })} ·{" "}
          {entry.weight}kg x {entry.reps}
        </span>
        <span className="font-display text-base font-bold text-primary">{Math.round(rm)}kg</span>
      </div>
      <div className="h-1.5 rounded-full bg-surface overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: index * 0.05 + 0.1, duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
