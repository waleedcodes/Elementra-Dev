"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const Progress = React.forwardRef(
  (
    {
      className,
      value = 0,
      max = 100,
      variant = "default",
      size = "md",
      showValue = false,
      animation = "none",
      striped = false,
      rounded = "default",
      ...props
    },
    ref
  ) => {
    const safeMax = Math.max(1, max);
    const percentage = Math.min(Math.max(0, (value / safeMax) * 100), 100);

    const trackVariants = {
      default: "bg-muted",
      primary: "bg-primary/15",
      secondary: "bg-muted",
      success: "bg-emerald-500/15",
      warning: "bg-amber-500/15",
      danger: "bg-destructive/15",
      info: "bg-sky-500/15",
    };

    const fillVariants = {
      default: "bg-primary",
      primary: "bg-primary",
      secondary: "bg-foreground/70",
      success: "bg-emerald-500",
      warning: "bg-amber-500",
      danger: "bg-destructive",
      info: "bg-sky-500",
    };

    const sizes = {
      xs: "h-1",
      sm: "h-1.5",
      md: "h-2",
      lg: "h-3",
      xl: "h-4",
    };

    const roundedVariants = {
      default: "rounded-full",
      full: "rounded-full",
      none: "rounded-none",
    };

    const animations = {
      none: "",
      pulse: "animate-pulse",
      shimmer: "animate-pulse",
      glow: "shadow-[0_0_10px_hsl(var(--primary)/0.45)]",
    };

    return (
      <div className={cn("w-full space-y-1.5", className)} {...props}>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={safeMax}
          aria-valuenow={Math.round(value)}
          className={cn(
            "w-full overflow-hidden",
            trackVariants[variant] || trackVariants.default,
            sizes[size] || sizes.md,
            roundedVariants[rounded] || roundedVariants.default
          )}
        >
          <div
            ref={ref}
            className={cn(
              "h-full transition-[width] duration-500 ease-out",
              fillVariants[variant] || fillVariants.default,
              animations[animation] || "",
              roundedVariants[rounded] || roundedVariants.default
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {showValue && (
          <div className="text-right font-mono text-[11px] font-medium text-muted-foreground">
            {Math.round(percentage)}%
          </div>
        )}
      </div>
    );
  }
);

Progress.displayName = "Progress";

export default Progress;
