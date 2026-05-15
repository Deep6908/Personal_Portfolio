import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "violet" | "outline";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors font-mono",
          {
            "bg-white/10 text-text hover:bg-white/20": variant === "default",
            "bg-cyan/10 text-cyan border border-cyan/20 hover:bg-cyan/20": variant === "cyan",
            "bg-violet/10 text-violet border border-violet/20 hover:bg-violet/20": variant === "violet",
            "border border-white/20 text-text": variant === "outline",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";

export { Badge };
