"use client";

import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Добавить ли hover-подъём со свечением */
  hover?: boolean;
  children: ReactNode;
}

/**
 * Карточка с liquid glass эффектом:
 * backdrop-filter blur + полупрозрачный фон + тонкая рамка.
 */
export function GlassCard({ hover = false, className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-card",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--glass-bg-hover)] hover:glow-neon-soft",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
