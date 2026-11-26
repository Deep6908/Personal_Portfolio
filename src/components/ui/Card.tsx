import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement>;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("surface-card", className)} {...props}>{children}</div>
  )
);
Card.displayName = "Card";

export { Card };
