import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface SectionHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  title: string;
  subtitle?: string;
  label?: string;
}

const SectionHeading = forwardRef<HTMLHeadingElement, SectionHeadingProps>(
  ({ className, title, subtitle, label, ...props }, ref) => {
    return (
      <div className={cn("section-heading", className)}>
        {label && <p className="eyebrow"><span className="registration-mark" aria-hidden="true" />{label}</p>}
        <h2
          ref={ref}
          className="section-title"
          {...props}
        >
          {title}
          {!/[.!?]$/.test(title) && <span className="accent-text">.</span>}
        </h2>
        {subtitle && (
          <p className="section-description">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);
SectionHeading.displayName = "SectionHeading";

export { SectionHeading };
