"use client";

import React from "react";
import { History, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CheckpointList — Snapshot restore-point timeline for coding agents,
 * showing edited file counts, timestamps, and one-click restore actions.
 * Variants: default | compact | timeline
 */
export function CheckpointList({
  checkpoints = [],
  activeId,
  onRestore,
  variant = "default",
  className,
  ...props
}) {
  if (variant === "timeline") {
    return (
      <ol className={cn("w-full space-y-0", className)} {...props}>
        {checkpoints.map((cp, index) => {
          const isActive = cp.id === activeId;
          const isLast = index === checkpoints.length - 1;
          return (
            <li
              key={cp.id}
              className="relative flex items-start justify-between gap-3 pb-4 last:pb-0"
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[4px] top-3 bottom-0 w-px bg-border"
                />
              )}
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className={cn(
                    "relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-background",
                    isActive ? "bg-primary" : "bg-muted-foreground/45"
                  )}
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-xs font-medium text-foreground">
                      {cp.label}
                    </span>
                    {isActive && (
                      <span className="rounded border border-border bg-muted/50 px-1.5 py-0 font-mono text-[10px] text-muted-foreground">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {[
                      cp.filesChanged !== undefined
                        ? `${cp.filesChanged} file${cp.filesChanged === 1 ? "" : "s"}`
                        : null,
                      cp.timestamp,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </div>

              {onRestore && !isActive && (
                <button
                  type="button"
                  onClick={() => onRestore(cp.id, cp)}
                  className="inline-flex h-6 shrink-0 items-center gap-1 rounded border border-border bg-background px-2 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <RotateCcw className="h-3 w-3" />
                  Restore
                </button>
              )}
            </li>
          );
        })}
      </ol>
    );
  }

  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-border bg-background",
        className
      )}
      {...props}
    >
      {!isCompact && (
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <History className="h-3.5 w-3.5 text-muted-foreground" />
            Checkpoints
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {checkpoints.length} saved
          </span>
        </div>
      )}

      <ul className="divide-y divide-border">
        {checkpoints.map((cp) => {
          const isActive = cp.id === activeId;
          return (
            <li
              key={cp.id}
              className={cn(
                "flex items-center justify-between gap-3 text-xs transition-colors",
                isCompact ? "px-3 py-1.5" : "px-3.5 py-2.5",
                isActive ? "bg-muted/35" : "hover:bg-muted/20"
              )}
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      isActive ? "bg-primary" : "bg-muted-foreground/40"
                    )}
                  />
                  <span className="truncate font-medium text-foreground">
                    {cp.label}
                  </span>
                  {isActive && (
                    <span className="rounded border border-border bg-background px-1.5 py-0 font-mono text-[10px] text-muted-foreground">
                      Current
                    </span>
                  )}
                </div>
                {!isCompact && (
                  <p className="truncate pl-3.5 font-mono text-[11px] text-muted-foreground">
                    {[
                      cp.filesChanged !== undefined
                        ? `${cp.filesChanged} file${cp.filesChanged === 1 ? "" : "s"}`
                        : null,
                      cp.timestamp,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {isCompact && cp.timestamp && (
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {cp.timestamp}
                  </span>
                )}
                {onRestore && !isActive && (
                  <button
                    type="button"
                    onClick={() => onRestore(cp.id, cp)}
                    className="inline-flex h-6 shrink-0 items-center gap-1 rounded border border-border bg-background px-2 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Restore
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CheckpointList;
