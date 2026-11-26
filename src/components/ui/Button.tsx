import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "action-link disabled:opacity-50 disabled:pointer-events-none",
          {
            "action-primary": variant === "primary",
            "action-secondary": variant === "secondary" || variant === "outline",
            "action-ghost": variant === "ghost",
            "min-h-11 px-4 text-sm": size === "sm",
            "min-h-12 px-6 text-base": size === "md",
            "min-h-12 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
