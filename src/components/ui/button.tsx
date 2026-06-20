import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-bold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 motion-safe:hover:scale-[1.01] motion-safe:active:scale-[0.985] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "min-h-11 px-5 py-2.5",
        icon: "h-11 w-11",
        lg: "min-h-12 px-6 py-3",
        sm: "min-h-10 px-4 py-2",
      },
      variant: {
        default: "bg-primary text-primary-foreground shadow-red-soft hover:bg-red-700",
        ghost: "bg-transparent text-foreground hover:bg-white/10",
        outline: "border border-white/12 bg-white/5 text-foreground hover:bg-white/10",
        secondary: "bg-white text-navy-950 hover:bg-light-surface",
      },
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild = false, className, size, type = "button", variant, ...props }, ref) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={ref}
        {...(!asChild ? { type } : {})}
        className={cn(buttonVariants({ className, size, variant }))}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
export { buttonVariants };
