"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-lg border border-border bg-card",
  flat: "rounded-lg bg-muted/45 border border-transparent",
  bordered: "rounded-lg border-2 border-border bg-background",
  accent: "rounded-lg border border-border border-l-2 border-l-primary bg-card",
};

const SIZES = {
  sm: { box: "p-3 space-y-2", value: "text-xl" },
  md: { box: "p-4 space-y-3", value: "text-2xl" },
  lg: { box: "p-5 space-y-3.5", value: "text-3xl" },
};

/**
 * StatCard — Clean KPI readout with variants (default, flat, bordered, accent),
 * sizes (sm, md, lg), trend delta chip, and optional bar sparkline.
 */
export function StatCard({
  label,
  value,
  delta,
  trend = "up",
  variant = "default",
  size = "md",
  sparkline = [],
  className,
  ...props
}) {
  const isDown = trend === "down";
  const max = sparkline.length ? Math.max(1, ...sparkline) : 1;
  const sz = SIZES[size] || SIZES.md;

  return (
    <div
      className={cn(
        "w-full",
        VARIANTS[variant] || VARIANTS.default,
        sz.box,
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium",
              isDown
                ? "border-destructive/30 bg-destructive/10 text-destructive"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            )}
          >
            {isDown ? (
              <ArrowDownRight className="h-3 w-3" />
            ) : (
              <ArrowUpRight className="h-3 w-3" />
            )}
            {delta}
          </span>
        )}
      </div>

      <p className={cn("font-semibold tracking-tight text-foreground tabular-nums", sz.value)}>
        {value}
      </p>

      {sparkline.length > 0 && (
        <div className="flex h-8 items-end gap-1" aria-hidden="true">
          {sparkline.map((pt, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-foreground/15"
              style={{ height: `${Math.max(12, Math.round((pt / max) * 100))}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default StatCard;
