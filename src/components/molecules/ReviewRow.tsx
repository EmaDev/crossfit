"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/atoms/Avatar";
import { ModeBadge } from "@/components/atoms/ModeBadge";
import { StarRating } from "@/components/atoms/StarRating";
import { LikeButton } from "@/components/molecules/LikeButton";
import { formatRelativeTime } from "@/lib/format";
import type { Review } from "@/types/review";

interface ReviewRowProps {
  review: Review;
  currentUid?: string;
  onToggleLike: (review: Review) => void;
}

export function ReviewRow({ review, currentUid, onToggleLike }: ReviewRowProps) {
  const liked = currentUid ? review.likedBy.includes(currentUid) : false;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 py-4 border-b border-border"
    >
      <Avatar initials={review.initials} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-foreground text-[15px]">{review.name}</span>
          <StarRating value={review.rating} readOnly size={13} />
          {review.resultValue && (
            <span className="flex items-center gap-1 text-sm font-bold text-foreground/80">
              {review.resultValue}
              {review.resultMode && <ModeBadge mode={review.resultMode} />}
            </span>
          )}
        </div>
        {review.text && (
          <p className="text-[15px] text-foreground/90 mt-1 leading-snug">{review.text}</p>
        )}
        <div className="flex items-center gap-4 mt-2">
          <LikeButton
            liked={liked}
            likes={review.likedBy.length}
            onToggle={() => onToggleLike(review)}
          />
          <span className="text-xs text-muted">{formatRelativeTime(review.createdAt)}</span>
        </div>
      </div>
    </motion.div>
  );
}
