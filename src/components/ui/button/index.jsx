"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "md",
      children,
      isLoading,
      icon: Icon,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

    const variants = {
      default:
        "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
      primary:
        "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
      secondary:
        "bg-muted text-foreground border border-border hover:bg-muted/80",
      outline:
        "border border-border bg-transparent text-foreground hover:bg-muted/70 hover:border-foreground/20",
      ghost:
        "bg-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground",
      destructive:
        "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
      danger:
        "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
      subtle:
        "bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15",
      glass:
        "border border-border/70 bg-background/60 text-foreground backdrop-blur-md shadow-sm hover:bg-background/80",
      frosted:
        "border border-border/60 bg-muted/40 text-foreground backdrop-blur-md hover:bg-muted/60",
      gradient:
        "bg-gradient-to-b from-primary to-primary/85 text-primary-foreground shadow-sm hover:brightness-105",
      success:
        "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500",
      warning:
        "bg-amber-500 text-amber-950 shadow-sm hover:bg-amber-400",
      info:
        "bg-sky-600 text-white shadow-sm hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500",
      pill:
        "rounded-full bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
      shadow:
        "bg-foreground text-background shadow-md hover:bg-foreground/90",
      text:
        "bg-transparent text-primary underline-offset-4 hover:underline",
      link:
        "bg-transparent text-foreground underline-offset-4 hover:underline hover:text-primary",
      elevated:
        "border border-border bg-card text-card-foreground shadow-md hover:bg-muted/50 hover:shadow-lg",
      neon:
        "border border-primary/50 bg-primary/10 text-primary shadow-[0_0_16px_hsl(var(--primary)/0.25)] hover:bg-primary/15 hover:shadow-[0_0_24px_hsl(var(--primary)/0.4)]",
      toggle:
        "border border-border bg-muted text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary",
      emoji:
        "border border-border bg-muted/60 text-foreground hover:bg-muted",
      scale:
        "bg-primary text-primary-foreground shadow-sm hover:scale-[1.02] hover:bg-primary/90",
      ripple:
        "relative overflow-hidden bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
      bounce:
        "bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-primary/90",
      pulse:
        "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
      shake:
        "border border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground",
    };

    const sizes = {
      xs: "h-7 px-2.5 text-xs rounded-md",
      sm: "h-8 px-3 text-xs rounded-md",
      md: "h-9 px-4 text-sm",
      lg: "h-10 px-5 text-sm",
      xl: "h-11 px-6 text-base",
      icon: "h-9 w-9 p-0 gap-0",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          baseStyles,
          variants[variant] || variants.default,
          sizes[size] || sizes.md,
          isLoading &&
            "relative cursor-wait !text-transparent hover:!text-transparent",
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="absolute inset-0 flex items-center justify-center text-current">
            <Loader2 className="h-4 w-4 animate-spin" />
          </span>
        ) : Icon ? (
          <>
            <Icon className="h-4 w-4 shrink-0" />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export default Button;
