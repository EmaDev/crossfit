"use client";

import { useCallback, useEffect, useState } from "react";

export function useCrossfitTimer() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const reset = useCallback(() => {
    setRunning(false);
    setElapsed(0);
  }, []);

  const toggle = useCallback(() => setRunning((r) => !r), []);

  return { running, elapsed, reset, toggle, setRunning };
}
