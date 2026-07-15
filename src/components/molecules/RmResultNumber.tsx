"use client";

import { AnimatePresence, motion } from "framer-motion";

interface RmResultNumberProps {
  value: number;
}

export function RmResultNumber({ value }: RmResultNumberProps) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={Math.round(value)}
        initial={{ opacity: 0, y: 8, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="font-display text-6xl font-bold text-foreground leading-none"
      >
        {Math.round(value)}
        <span className="text-2xl text-muted font-semibold ml-1">kg</span>
      </motion.div>
    </AnimatePresence>
  );
}
