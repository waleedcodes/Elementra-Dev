"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * MetricGrid — Responsive strip of operational metrics.
 * Variants: default | cards | minimal | compact
 */
export function MetricGrid({
  items = [],
  columns = 4,
  variant = "default",
  className,
  ...props
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  };

  const isCompact = variant === "compact";
  const isCards = variant === "cards";
  const isMinimal = variant === "minimal";

  return (
    <div
      className={cn(
        "grid w-full",
        cols[columns] || cols[4],
        isCards && "gap-3",
        isMinimal && "gap-x-6 gap-y-4",
        (variant === "default" || isCompact) &&
          "overflow-hidden rounded-lg border-l border-t border-border bg-background",
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "space-y-1",
            variant === "default" && "border-b border-r border-border p-4",
            isCompact && "border-b border-r border-border p-2.5",
            isCards && "rounded-lg border border-border bg-card p-4",
            isMinimal && "border-b border-border pb-3"
          )}
        >
          <p className="text-xs text-muted-foreground">{item.label}</p>
          <p
            className={cn(
              "font-mono font-semibold tracking-tight text-foreground tabular-nums",
              isCompact ? "text-base" : "text-xl"
            )}
          >
            {item.value}
          </p>
          {item.hint && !isCompact && (
            <p className="text-[11px] text-muted-foreground">{item.hint}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default MetricGrid;
