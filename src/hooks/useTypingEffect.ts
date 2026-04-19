"use client";
import { useState, useEffect, useCallback } from "react";

export function useTypingEffect(phrases: string[], typingSpeed = 70, deletingSpeed = 40, pauseMs = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      setDisplayed(current.slice(0, charIndex + 1));
      setCharIndex((c) => c + 1);
      if (charIndex + 1 === current.length) {
        setTimeout(() => setIsDeleting(true), pauseMs);
        return pauseMs + typingSpeed;
      }
    } else {
      setDisplayed(current.slice(0, charIndex - 1));
      setCharIndex((c) => c - 1);
      if (charIndex - 1 === 0) {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
        return 300;
      }
    }
    return isDeleting ? deletingSpeed : typingSpeed;
  }, [phrases, phraseIndex, charIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  useEffect(() => {
    const delay = isDeleting ? deletingSpeed : typingSpeed;
    const timeout = setTimeout(tick, delay);
    return () => clearTimeout(timeout);
  }, [tick, isDeleting, typingSpeed, deletingSpeed]);

  return displayed;
}
