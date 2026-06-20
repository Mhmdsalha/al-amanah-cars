"use client";

import { useEffect, useRef, useState } from "react";

type CountUpOptions = {
  durationMs?: number;
  start?: number;
  threshold?: number;
};

export function useCountUp<TElement extends HTMLElement>(
  end: number,
  { durationMs = 1200, start = 0, threshold = 0.35 }: CountUpOptions = {},
) {
  const ref = useRef<TElement | null>(null);
  const [value, setValue] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  useEffect(() => {
    if (!hasStarted) {
      return undefined;
    }

    if (prefersReducedMotion) {
      setValue(end);
      return undefined;
    }

    let animationFrame = 0;
    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(start + (end - start) * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrame);
  }, [durationMs, end, hasStarted, prefersReducedMotion, start]);

  return {
    ref,
    value,
  };
}
