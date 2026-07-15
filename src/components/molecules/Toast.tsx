"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ToastProps {
  text: string;
}

export function Toast({ text }: ToastProps) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          initial={{ opacity: 0, y: 10, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 10, x: "-50%" }}
          className="fixed left-1/2 bottom-24 z-40 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-surface shadow-lg"
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
