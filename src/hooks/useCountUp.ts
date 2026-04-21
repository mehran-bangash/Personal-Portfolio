// src/hooks/useCountUp.ts — REPLACE THE ENTIRE FILE
"use client";
import { useState, useEffect, useRef } from "react";

export function useCountUp(target: number, duration = 1400, startOnMount = true) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!startOnMount || target === 0) return;

    // Cancel any previous animation
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    // Reset to 0 before starting
    setCount(0);

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startOnMount]); // ← re-runs properly on every mount

  return { count };
}