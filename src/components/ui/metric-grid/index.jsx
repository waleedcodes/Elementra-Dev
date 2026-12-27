"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * MetricGrid — Hairline-bordered responsive strip of operational metrics.
 */
export function MetricGrid({ items = [], columns = 4, className, ...props }) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div
      className={cn(
        "grid w-full overflow-hidden rounded-lg border-l border-t border-border bg-background",
        cols[columns] || cols[4],
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="space-y-1 border-b border-r border-border p-4"
        >
          <p className="text-xs text-muted-foreground">{item.label}</p>
          <p className="font-mono text-xl font-semibold tracking-tight text-foreground tabular-nums">
            {item.value}
          </p>
          {item.hint && (
            <p className="text-[11px] text-muted-foreground">{item.hint}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default MetricGrid;
