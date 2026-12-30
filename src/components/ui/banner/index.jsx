"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Info, Sparkles, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANT_STYLES = {
  default: {
    box: "border-border bg-card text-foreground",
    icon: Info,
    iconColor: "text-muted-foreground",
  },
  info: {
    box: "border-sky-500/30 bg-sky-500/10 text-sky-950 dark:text-sky-100",
    icon: Info,
    iconColor: "text-sky-500",
  },
  success: {
    box: "border-emerald-500/30 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  warning: {
    box: "border-amber-500/30 bg-amber-500/10 text-amber-950 dark:text-amber-100",
    icon: TriangleAlert,
    iconColor: "text-amber-500",
  },
  destructive: {
    box: "border-destructive/35 bg-destructive/10 text-destructive dark:text-red-200",
    icon: AlertCircle,
    iconColor: "text-destructive",
  },
  promo: {
    box: "border-primary/30 bg-primary/10 text-foreground",
    icon: Sparkles,
    iconColor: "text-primary",
  },
};

export function Banner({
  title,
  description,
  variant = "default",
  badge,
  action,
  dismissible = true,
  onDismiss,
  sticky = false,
  className,
  ...props
}) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const cfg = VARIANT_STYLES[variant] || VARIANT_STYLES.default;
  const Icon = cfg.icon;

  return (
    <div
      role="status"
      className={cn(
        "flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm",
        sticky && "sticky top-0 z-40 rounded-none border-x-0 border-t-0 backdrop-blur-md",
        cfg.box,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <Icon className={cn("h-4 w-4 shrink-0", cfg.iconColor)} />
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {badge && (
            <span className="rounded-full border border-primary/30 bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
              {badge}
            </span>
          )}
          {title && <span className="font-medium text-foreground">{title}</span>}
          {description && (
            <span className="text-xs text-muted-foreground sm:text-sm">
              {description}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {action}
        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss banner"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default Banner;
