"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { useScrollReveal } from "@/lib/utils/use-scroll-reveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const { ref, style } = useScrollReveal<HTMLDivElement>({ delayMs });

  return (
    <div ref={ref} className={cn(className)} data-reveal="" style={style}>
      {children}
    </div>
  );
}
