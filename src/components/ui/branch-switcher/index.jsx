"use client";

import React from "react";
import { ChevronLeft, ChevronRight, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * BranchSwitcher — Compact version navigator for regenerated responses
 * or edited conversation branches (e.g. "< 2 / 4 >").
 */
export function BranchSwitcher({
  current = 1,
  total = 1,
  onChange,
  label,
  showIcon = true,
  className,
  ...props
}) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(safeTotal, Math.max(1, current));
  const canPrev = safeCurrent > 1;
  const canNext = safeCurrent < safeTotal;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-border bg-background px-1 py-0.5 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      {showIcon && <GitBranch className="ml-1 h-3 w-3 shrink-0" />}
      <button
        type="button"
        disabled={!canPrev}
        aria-label="Previous branch"
        onClick={() => canPrev && onChange?.(safeCurrent - 1)}
        className="inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground disabled:opacity-35 disabled:pointer-events-none"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[34px] text-center font-mono text-[11px] font-medium text-foreground tabular-nums">
        {safeCurrent}/{safeTotal}
      </span>
      <button
        type="button"
        disabled={!canNext}
        aria-label="Next branch"
        onClick={() => canNext && onChange?.(safeCurrent + 1)}
        className="inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground disabled:opacity-35 disabled:pointer-events-none"
      >
        <ChevronRight className="h-3.5 w-3.5" />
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
