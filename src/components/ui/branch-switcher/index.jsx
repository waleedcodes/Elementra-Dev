"use client";

import React from "react";
import { ChevronLeft, ChevronRight, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-md border border-border bg-background",
  pill: "rounded-full border border-border bg-background",
  ghost: "rounded-md border border-transparent bg-transparent",
  minimal: "rounded-none border-none bg-transparent px-0",
};

/**
 * BranchSwitcher — Compact version navigator for regenerated responses
 * or edited conversation branches (e.g. "< 2 / 4 >").
 * Variants: default | pill | ghost | minimal
 * Sizes: sm | md
 */
export function BranchSwitcher({
  current = 1,
  total = 1,
  onChange,
  label,
  showIcon = true,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(safeTotal, Math.max(1, current));
  const canPrev = safeCurrent > 1;
  const canNext = safeCurrent < safeTotal;
  const isSm = size === "sm";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 px-1 py-0.5 text-xs text-muted-foreground",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      {showIcon && <GitBranch className={cn("ml-1 shrink-0", isSm ? "h-2.5 w-2.5" : "h-3 w-3")} />}
      <button
        type="button"
        disabled={!canPrev}
        aria-label="Previous branch"
        onClick={() => canPrev && onChange?.(safeCurrent - 1)}
        className={cn(
          "inline-flex items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35",
          variant === "pill" && "rounded-full",
          isSm ? "h-5 w-5" : "h-6 w-6"
        )}
      >
        <ChevronLeft className={isSm ? "h-3 w-3" : "h-3.5 w-3.5"} />
      </button>
      <span
        className={cn(
          "min-w-[32px] text-center font-mono font-medium text-foreground tabular-nums",
          isSm ? "text-[10px]" : "text-[11px]"
        )}
      >
        {safeCurrent}/{safeTotal}
      </span>
      <button
        type="button"
        disabled={!canNext}
        aria-label="Next branch"
        onClick={() => canNext && onChange?.(safeCurrent + 1)}
        className={cn(
          "inline-flex items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-35",
          variant === "pill" && "rounded-full",
          isSm ? "h-5 w-5" : "h-6 w-6"
        )}
      >
        <ChevronRight className={isSm ? "h-3 w-3" : "h-3.5 w-3.5"} />
      </button>
      {label && (
        <span className="border-l border-border pl-2 pr-1.5 text-[11px] text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  );
}

export default BranchSwitcher;
