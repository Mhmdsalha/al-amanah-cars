"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  premiumMotionEasing,
  premiumRevealDistancePx,
  premiumRevealDurationMs,
} from "@/lib/design/motion";

type ScrollRevealOptions = {
  delayMs?: number;
  distancePx?: number;
  durationMs?: number;
  easing?: string;
  threshold?: number;
};

export function useScrollReveal<TElement extends HTMLElement>({
  delayMs = 0,
  distancePx = premiumRevealDistancePx,
  durationMs = premiumRevealDurationMs,
  easing = premiumMotionEasing,
  threshold = 0.18,
}: ScrollRevealOptions = {}) {
  const ref = useRef<TElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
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
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  const style: CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: prefersReducedMotion || isVisible ? "translateY(0)" : `translateY(${distancePx}px)`,
    transitionProperty: "opacity, transform",
    transitionDuration: prefersReducedMotion ? "180ms" : `${durationMs}ms`,
    transitionTimingFunction: easing,
    transitionDelay: prefersReducedMotion ? "0ms" : `${delayMs}ms`,
  };

  return {
    ref,
    isVisible,
    style,
  };
}
