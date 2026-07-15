"use client";

import { useCallback, useRef, useState } from "react";

export function useToast(durationMs = 1800) {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (text: string) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setMessage(text);
      timeoutRef.current = setTimeout(() => setMessage(""), durationMs);
    },
    [durationMs]
  );

  return { message, showToast };
}
