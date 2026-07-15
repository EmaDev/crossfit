"use client";

import { clsx } from "clsx";
import { useState } from "react";
import { Icon } from "@/components/atoms/Icon";

interface LikeButtonProps {
  liked: boolean;
  likes: number;
  onToggle: () => void;
}

export function LikeButton({ liked, likes, onToggle }: LikeButtonProps) {
  const [pulse, setPulse] = useState(0);

  function handleClick() {
    onToggle();
    setPulse((n) => n + 1);
  }

  return (
    <button type="button" onClick={handleClick} className="flex items-center gap-1.5">
      <span
        key={pulse}
        className={clsx(liked ? "text-primary" : "text-muted", pulse && "like-pulse")}
      >
        <Icon name="heart" size={18} />
      </span>
      <span className={clsx("text-sm font-semibold", liked ? "text-primary" : "text-muted")}>
        {likes}
      </span>
    </button>
  );
}
