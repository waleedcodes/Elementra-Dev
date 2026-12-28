"use client";

import React from "react";
import { ArrowUp, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * QueueBar — Pending follow-up prompt queue rendered above a busy AI composer,
 * letting users run a queued prompt next or remove it.
 * Variants: default | compact | minimal | bordered
 */
export function QueueBar({
  items = [],
  onRemove,
  onRunNow,
  variant = "default",
  className,
  ...props
}) {
  if (!items.length) return null;

  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";
  const isBordered = variant === "bordered";

  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        isMinimal
          ? "bg-transparent"
          : isBordered
            ? "rounded-lg border border-border border-l-2 border-l-primary bg-card"
            : "rounded-lg border border-border bg-muted/25",
        className
      )}
      {...props}
    >
      {!isCompact && (
        <div
          className={cn(
            "flex items-center justify-between text-[11px] text-muted-foreground",
            isMinimal
              ? "border-b border-border pb-1.5"
              : "border-b border-border/70 px-3 py-1.5"
          )}
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Clock className="h-3 w-3 text-muted-foreground" />
            Queued
          </span>
          <span className="font-mono">{items.length}</span>
        </div>
      )}

      <ul className="divide-y divide-border/60">
        {items.map((item, idx) => {
          const text = typeof item === "string" ? item : item.text;
          const id = typeof item === "string" ? idx : item.id ?? idx;
          return (
            <li
              key={id}
              className={cn(
                "flex items-center justify-between gap-3 text-xs",
                isCompact ? "px-2.5 py-1.5" : isMinimal ? "py-2" : "px-3 py-2"
              )}
            >
              <span className="truncate text-foreground">{text}</span>
              <div className="flex shrink-0 items-center gap-1">
                {onRunNow && (
                  <button
                    type="button"
                    onClick={() => onRunNow(id, item)}
                    title="Send now"
                    aria-label="Send now"
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                )}
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove(id, item)}
                    title="Remove from queue"
                    aria-label="Remove from queue"
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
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

export default QueueBar;
