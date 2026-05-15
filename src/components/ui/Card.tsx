"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef, MouseEvent, useState } from "react";
import { motion } from "framer-motion";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, glowColor = "rgba(255,255,255,0.1)", children, ...props }, ref) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
      <div
        ref={ref}
        className={cn("relative glass-card rounded-xl overflow-hidden group", className)}
        onMouseMove={handleMouseMove}
        {...props}
      >
        {/* Glow Effect — purely decorative, z-0 so it sits behind content */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition duration-300 group-hover:opacity-100 z-0"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 40%)`,
          }}
        />
        {/* All children sit above the glow, with relative+z-10 to escape stacking */}
        <div className="relative z-10 flex flex-col h-full">
          {children}
        </div>
      </div>
    );
  }
);
Card.displayName = "Card";

export { Card };
