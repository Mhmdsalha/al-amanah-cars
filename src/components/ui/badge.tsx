import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "new" | "featured" | "neutral";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const variantClasses: Record<BadgeVariant, string> = {
  new: "bg-red-600 text-white",
  featured: "bg-gold-400 text-navy-950",
  neutral: "bg-white/10 text-body-copy",
};

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold leading-none",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
