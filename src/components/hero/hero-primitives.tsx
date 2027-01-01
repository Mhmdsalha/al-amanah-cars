import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import {
  premiumBreakoutDurationMs,
  premiumHeroFrameDurationMs,
  premiumMotionEasing,
  premiumRevealDurationMs,
} from "@/lib/design/motion";
import { cn } from "@/lib/utils/cn";

type HeroShellProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  innerClassName?: string;
};

type CurvedMediaFrameProps = {
  backgroundClassName?: string;
  breakout?: ReactNode;
  children: ReactNode;
  className?: string;
  overlay?: ReactNode;
};

type HeroStatProps = {
  caption: string;
  className?: string;
  label: string;
  value: ReactNode;
};

export function getHeroEnterStyle(
  delayMs = 0,
  durationMs = premiumRevealDurationMs,
): CSSProperties {
  return {
    animationDelay: `${delayMs}ms`,
    animationDuration: `${durationMs}ms`,
    animationTimingFunction: premiumMotionEasing,
  };
}

export function HeroShell({ children, className, id, innerClassName }: HeroShellProps) {
  return (
    <section className={cn("relative overflow-hidden", className)} id={id}>
      <div className="absolute inset-0 opacity-80">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute inset-y-0 left-[12%] w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
        <div className="absolute inset-y-0 right-[18%] w-px bg-gradient-to-b from-transparent via-red-600/15 to-transparent" />
      </div>
      <div className={cn("mx-auto max-w-7xl px-4 md:px-8", innerClassName)}>{children}</div>
    </section>
  );
}

export function CurvedMediaFrame({
  backgroundClassName,
  breakout,
  children,
  className,
  overlay,
}: CurvedMediaFrameProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[32rem]", className)}>
      <div className="hero-frame-enter relative overflow-hidden rounded-b-[calc(var(--radius)+0.375rem)] rounded-t-[12rem] border border-white/10 bg-white/5 p-4 shadow-glass-soft">
        <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
        <div
          className={cn(
            "relative aspect-[4/5] overflow-hidden rounded-b-[calc(var(--radius)-0.125rem)] rounded-t-[10.5rem] bg-navy-900",
            backgroundClassName,
          )}
        >
          {children}
        </div>
        {overlay}
      </div>
      {breakout ? (
        <div className="hero-breakout-enter pointer-events-none absolute inset-x-0 -bottom-10 z-20 flex justify-center">
          {breakout}
        </div>
      ) : null}
    </div>
  );
}

export function HeroStat({ caption, className, label, value }: HeroStatProps) {
  return (
    <div className={cn("grid gap-1 text-start", className)}>
      <p className="text-sm font-medium text-body-copy/70">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-sm text-body-copy/70">{caption}</p>
    </div>
  );
}

export function HeroScrollCue({ href }: { href: string }) {
  return (
    <Link
      aria-label="الانتقال إلى القسم التالي"
      className="absolute bottom-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/16 bg-white/5 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      href={href}
    >
      <ArrowDown aria-hidden="true" size={18} />
    </Link>
  );
}

export function heroFrameStyle(delayMs = 0) {
  return getHeroEnterStyle(delayMs, premiumHeroFrameDurationMs);
}

export function heroBreakoutStyle(delayMs = 0) {
  return getHeroEnterStyle(delayMs, premiumBreakoutDurationMs);
}
