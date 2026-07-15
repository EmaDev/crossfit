"use client";

import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/atoms/Icon";
import { Skeleton } from "@/components/atoms/Skeleton";
import { ReviewComposer } from "@/components/molecules/ReviewComposer";
import { ReviewRow } from "@/components/molecules/ReviewRow";
import { useAuth } from "@/hooks/useAuth";
import { submitReview, toggleReviewLike, watchReviews } from "@/lib/firestore-reviews";
import type { WorkoutMode } from "@/types/crossfit";
import type { Review } from "@/types/review";

interface ReviewsSectionProps {
  /** Fecha ISO ("YYYY-MM-DD") de la rutina que se está reseñando. */
  date: string;
}

// Se asume que `date` no cambia mientras el componente sigue montado — si
// alguna vez se navega entre fechas, montar con `key={date}` en el padre.
export function ReviewsSection({ date }: ReviewsSectionProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    const unsubscribe = watchReviews(date, setReviews);
    return unsubscribe;
  }, [date]);

  async function handleToggleLike(review: Review) {
    if (!user) return;
    await toggleReviewLike(date, review.id, user.uid, review.likedBy.includes(user.uid));
  }

  async function handleSubmit(payload: { rating: number; text: string; mode: WorkoutMode; resultValue: string }) {
    if (!user) return;
    const name = user.displayName || user.email || "Vos";
    await submitReview(date, user.uid, {
      name,
      rating: payload.rating,
      text: payload.text,
      resultValue: payload.resultValue || null,
      resultMode: payload.resultValue ? payload.mode : null,
    });
  }

  const myReview = user ? reviews?.find((r) => r.uid === user.uid) : undefined;
  const average =
    reviews && reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;

  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-2">
          <Icon name="chat" size={18} className="text-muted" />
          <h2 className="font-display text-xl font-bold text-foreground">Reseñas y calificaciones</h2>
        </div>
        {average !== null && (
          <span className="flex items-center gap-1 text-sm font-semibold text-foreground shrink-0">
            <Icon name="star" size={14} className="text-primary" />
            {average.toFixed(1)} · {reviews!.length}
          </span>
        )}
      </div>

      {reviews === null ? (
        <div className="space-y-2 py-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-sm text-muted py-4">Todavía no hay reseñas para esta rutina. ¡Sé el primero!</p>
      ) : (
        <AnimatePresence initial={false}>
          {reviews.map((r) => (
            <ReviewRow key={r.id} review={r} currentUid={user?.uid} onToggleLike={handleToggleLike} />
          ))}
        </AnimatePresence>
      )}

      {user ? (
        myReview ? (
          <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t border-border px-4 py-4 text-center">
            <p className="text-sm text-muted">Ya dejaste tu reseña de hoy. ¡Gracias! 💪</p>
          </div>
        ) : (
          <ReviewComposer onSubmit={handleSubmit} />
        )
      ) : (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t border-border px-4 py-4 text-center">
          <p className="text-sm text-muted mb-2">Iniciá sesión para calificar y comentar la rutina.</p>
          <Link
            href="/login"
            className="inline-block rounded-full bg-primary text-black text-sm font-bold px-4 py-2"
          >
            Iniciar sesión
          </Link>
        </div>
      )}
    </>
  );
}
