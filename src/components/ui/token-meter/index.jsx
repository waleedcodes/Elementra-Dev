"use client";

import React from "react";
import { cn } from "@/lib/utils";

const CONTAINER_VARIANTS = {
  default: "rounded-lg border border-border bg-background",
  flat: "rounded-lg bg-muted/45",
  minimal: "bg-transparent",
  compact: "bg-transparent",
};

const CONTAINER_SIZES = {
  sm: "p-3 space-y-2",
  md: "p-4 space-y-2.5",
  lg: "p-5 space-y-3",
};

const BAR_HEIGHTS = {
  sm: "h-1.5",
  md: "h-2",
  lg: "h-2.5",
};

/**
 * TokenMeter — Context window usage bar breaking down token segments
 * (system, context, messages, output) with optional cost readout.
 * Variants: default | compact | minimal | flat
 * Sizes: sm | md | lg
 */
export function TokenMeter({
  used,
  limit = 128000,
  segments = [],
  cost,
  label = "Context window",
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const computedUsed =
    used !== undefined
      ? used
      : segments.reduce((sum, s) => sum + (Number(s.value) || 0), 0);

  const pct = limit > 0 ? Math.min(100, Math.round((computedUsed / limit) * 100)) : 0;
  const nearLimit = pct >= 85;

  const formatNum = (n) =>
    n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : String(n);

  const defaultColors = [
    "bg-foreground",
    "bg-primary",
    "bg-muted-foreground/60",
    "bg-emerald-500",
  ];

  const bar = (
    <div
      className={cn(
        "flex w-full overflow-hidden rounded-full bg-muted",
        BAR_HEIGHTS[size] || BAR_HEIGHTS.md
      )}
    >
      {segments.length > 0 ? (
        segments.map((seg, i) => {
          const width = limit > 0 ? (seg.value / limit) * 100 : 0;
          return (
            <div
              key={seg.label}
              title={`${seg.label}: ${formatNum(seg.value)} tokens`}
              className={cn(
                "h-full transition-all duration-300",
                seg.color || defaultColors[i % defaultColors.length]
              )}
              style={{ width: `${width}%` }}
            />
          );
        })
      ) : (
        <div
          className={cn(
            "h-full transition-all duration-300",
            nearLimit ? "bg-destructive" : "bg-primary"
          )}
          style={{ width: `${pct}%` }}
        />
      )}
    </div>
  );

  if (variant === "compact") {
    return (
      <div
        className={cn("flex w-full items-center gap-3 text-xs", className)}
        {...props}
      >
        <span className="shrink-0 font-medium text-foreground">{label}</span>
        <div className="min-w-0 flex-1">{bar}</div>
        <span
          className={cn(
            "shrink-0 font-mono text-[11px]",
            nearLimit ? "text-destructive font-medium" : "text-muted-foreground"
          )}
        >
          {formatNum(computedUsed)} / {formatNum(limit)} ({pct}%)
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full",
        CONTAINER_VARIANTS[variant] || CONTAINER_VARIANTS.default,
        variant === "minimal" ? "space-y-2" : CONTAINER_SIZES[size] || CONTAINER_SIZES.md,
        className
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="font-medium text-foreground">{label}</span>
        <div className="flex items-center gap-2 font-mono">
          <span className={cn(nearLimit ? "text-destructive font-medium" : "text-foreground")}>
            {formatNum(computedUsed)}
          </span>
          <span className="text-muted-foreground">/ {formatNum(limit)}</span>
          <span className="text-muted-foreground">({pct}%)</span>
          {cost && (
            <span className="rounded border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-foreground">
              {cost}
            </span>
          )}
        </div>
      </div>

      {bar}

      {segments.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
          {segments.map((seg, i) => (
            <span key={seg.label} className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  seg.color || defaultColors[i % defaultColors.length]
                )}
              />
              <span>{seg.label}</span>
              <span className="font-mono text-foreground/80">
                {formatNum(seg.value)}
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default TokenMeter;
