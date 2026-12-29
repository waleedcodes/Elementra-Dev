"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const Badge = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "md",
      animation = "none",
      rounded = "default",
      dot = false,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      default:
        "border-border bg-muted/80 text-foreground",
      primary:
        "border-primary/25 bg-primary/10 text-primary",
      secondary:
        "border-border bg-card text-muted-foreground",
      success:
        "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
      warning:
        "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
      danger:
        "border-destructive/25 bg-destructive/10 text-destructive dark:text-red-400",
      info:
        "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-400",
      outline:
        "border-border bg-transparent text-foreground",
    };

    const dotColors = {
      default: "bg-muted-foreground",
      primary: "bg-primary",
      secondary: "bg-muted-foreground",
      success: "bg-emerald-500",
      warning: "bg-amber-500",
      danger: "bg-destructive",
      info: "bg-sky-500",
      outline: "bg-foreground",
    };

    const sizes = {
      sm: "px-2 py-0.5 text-[11px]",
      md: "px-2.5 py-0.5 text-xs",
      lg: "px-3 py-1 text-sm",
    };

    const roundedVariants = {
      default: "rounded-md",
      full: "rounded-full",
      none: "rounded-none",
    };

    const animations = {
      none: "",
      pulse: "animate-pulse",
      bounce: "animate-bounce",
      fade: "animate-in fade-in duration-300",
      glow: "shadow-[0_0_12px_hsl(var(--primary)/0.28)]",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 border font-medium tracking-tight transition-colors",
          variants[variant] || variants.default,
          sizes[size] || sizes.md,
          roundedVariants[rounded] || roundedVariants.default,
          animations[animation] || "",
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              dotColors[variant] || dotColors.default
            )}
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
