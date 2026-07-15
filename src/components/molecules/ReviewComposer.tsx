"use client";

import { clsx } from "clsx";
import { useState } from "react";
import { StarRating } from "@/components/atoms/StarRating";
import { Icon } from "@/components/atoms/Icon";
import type { WorkoutMode } from "@/types/crossfit";

interface ReviewComposerPayload {
  rating: number;
  text: string;
  mode: WorkoutMode;
  resultValue: string;
}

interface ReviewComposerProps {
  onSubmit: (payload: ReviewComposerPayload) => Promise<void> | void;
}

export function ReviewComposer({ onSubmit }: ReviewComposerProps) {
  const [rating, setRating] = useState(0);
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<WorkoutMode>("Rx");
  const [resultValue, setResultValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function post() {
    if (rating < 1 || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit({ rating, text: draft.trim(), mode, resultValue: resultValue.trim() });
      setRating(0);
      setDraft("");
      setResultValue("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t border-border px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between mb-2">
        <StarRating value={rating} onChange={setRating} size={22} />
        <span className="text-xs text-muted">{rating > 0 ? `${rating}/5` : "Elegí una calificación"}</span>
      </div>

      <div className="flex gap-2 mb-2">
        <button
          type="button"
          onClick={() => setMode("Rx")}
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-bold",
            mode === "Rx" ? "bg-primary text-black" : "bg-surface-alt text-muted"
          )}
        >
          Rx
        </button>
        <button
          type="button"
          onClick={() => setMode("Scaled")}
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-bold",
            mode === "Scaled" ? "bg-primary text-black" : "bg-surface-alt text-muted"
          )}
        >
          Scaled
        </button>
        <input
          value={resultValue}
          onChange={(e) => setResultValue(e.target.value)}
          placeholder="Tu resultado (ej. 11:20)"
          className="flex-1 min-w-0 rounded-full bg-surface-alt px-3 py-1 text-xs text-foreground placeholder-muted outline-none"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && post()}
          placeholder="Escribí tu reseña (opcional)..."
          className="flex-1 rounded-2xl bg-surface-alt border border-border px-4 py-3 text-[15px] text-foreground placeholder-muted outline-none"
        />
        <button
          type="button"
          onClick={post}
          disabled={rating < 1 || submitting}
          className="w-12 h-12 shrink-0 rounded-2xl bg-primary flex items-center justify-center text-black active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
        >
          <Icon name="send" size={19} />
        </button>
      </div>
    </div>
  );
}
