"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { fadeIn, slideUp, springGentle } from "@/styles/motion.config";

export default function OfflinePage() {
  const router = useRouter();

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="relative min-h-dvh flex flex-col items-center justify-center px-6 bg-surface"
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-safe-top mt-8"
      >
      </motion.div>

      {/* Ícono animado */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={springGentle}
        className="w-24 h-24 mb-8 rounded-3xl bg-surface-alt border border-border flex items-center justify-center"
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-muted"
        >
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      </motion.div>

      <motion.h1
        variants={slideUp}
        initial="hidden"
        animate="visible"
        className="text-2xl font-bold text-foreground mb-3 text-center"
      >
        Sin conexión
      </motion.h1>

      <motion.p
        variants={slideUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
        className="text-muted text-center max-w-xs"
      >
        Parece que no hay conexión a internet. Revisa tu red e intenta de nuevo.
      </motion.p>

      <motion.button
        variants={slideUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => router.push("/")}
        className="mt-8 px-6 py-3 rounded-xl bg-primary text-white font-medium shadow-sm hover:bg-primary-hover transition-colors"
      >
        Reintentar
      </motion.button>
    </motion.div>
  );
}