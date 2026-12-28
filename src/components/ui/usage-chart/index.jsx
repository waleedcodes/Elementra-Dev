"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const CONTAINER_VARIANTS = {
  default: "rounded-lg border border-border bg-background p-4 space-y-4",
  flat: "rounded-lg bg-muted/40 p-4 space-y-4",
  minimal: "bg-transparent space-y-3",
  compact: "rounded-md border border-border bg-background p-3 space-y-2.5",
};

/**
 * UsageChart — Lightweight dependency-free bar chart card for AI token usage,
 * request counts, or latency across time periods.
 * Variants: default | flat | minimal | compact
 */
export function UsageChart({
  data = [],
  title = "Token usage",
  total,
  unit = "",
  variant = "default",
  className,
  ...props
}) {
  const [hovered, setHovered] = useState(null);
  const max = Math.max(1, ...data.map((d) => Number(d.value) || 0));
  const isCompact = variant === "compact";

  const displayTotal =
    total ?? data.reduce((sum, d) => sum + (Number(d.value) || 0), 0).toLocaleString();

  return (
    <div
      className={cn(
        "w-full",
        CONTAINER_VARIANTS[variant] || CONTAINER_VARIANTS.default,
        className
      )}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          {hovered !== null && data[hovered] ? data[hovered].label : title}
        </span>
        <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
          {hovered !== null && data[hovered]
            ? `${Number(data[hovered].value).toLocaleString()}${unit}`
            : `${displayTotal}${unit}`}
        </span>
      </div>

      <div className={cn("flex items-end gap-1.5", isCompact ? "h-16" : "h-32")}>
        {data.map((point, i) => {
          const pct = Math.max(4, Math.round(((Number(point.value) || 0) / max) * 100));
          const active = hovered === i;
          return (
            <div
              key={point.label || i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              <div
                className={cn(
                  "w-full rounded-sm transition-colors",
                  active ? "bg-primary" : "bg-foreground/20 hover:bg-primary/70"
                )}
                style={{ height: `${pct}%` }}
                aria-label={`${point.label}: ${point.value}${unit}`}
              />
              {!isCompact && (
                <span className="font-mono text-[10px] text-muted-foreground">
                  {point.shortLabel || point.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UsageChart;
