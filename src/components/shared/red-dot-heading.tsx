import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type RedDotHeadingProps = {
  badge?: ReactNode;
  badgeClassName?: string;
  className?: string;
  description?: ReactNode;
  descriptionClassName?: string;
  title: ReactNode;
  titleClassName?: string;
};

export function RedDotHeading({
  badge,
  badgeClassName,
  className,
  description,
  descriptionClassName,
  title,
  titleClassName,
}: RedDotHeadingProps) {
  return (
    <div className={cn("grid gap-3 text-start", className)}>
      {badge ? <div className={cn("text-sm font-bold text-red-600", badgeClassName)}>{badge}</div> : null}
      <div className="inline-flex items-center gap-3 self-start">
        <h2 className={cn("font-heading text-3xl font-bold text-white md:text-5xl", titleClassName)}>{title}</h2>
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-red-600" />
      </div>
      {description ? (
        <div className={cn("max-w-2xl text-base leading-8 text-body-copy/76", descriptionClassName)}>{description}</div>
      ) : null}
    </div>
  );
}
