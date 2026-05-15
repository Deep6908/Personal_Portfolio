import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface SectionHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  title: string;
  subtitle?: string;
}

const SectionHeading = forwardRef<HTMLHeadingElement, SectionHeadingProps>(
  ({ className, title, subtitle, ...props }, ref) => {
    return (
      <div className={cn("mb-12 md:mb-20", className)}>
        <h2
          ref={ref}
          className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          {...props}
        >
          {title}
          <span className="text-cyan">.</span>
        </h2>
        {subtitle && (
          <p className="text-text-muted max-w-2xl text-lg">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);
SectionHeading.displayName = "SectionHeading";

export { SectionHeading };
