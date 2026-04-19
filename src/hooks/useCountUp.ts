"use client";
import { useState, useEffect, useRef } from "react";

export function useCountUp(target: number, duration = 1400, startOnMount = true) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  const start = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (startOnMount) start();
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, startOnMount]);

  return { count, start };
}
