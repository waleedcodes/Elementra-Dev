"use client";

import React from "react";
import { ArrowUp, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * QueueBar — Pending follow-up prompt queue rendered above a busy AI composer,
 * letting users run a queued prompt next or remove it.
 */
export function QueueBar({
  items = [],
  onRemove,
  onRunNow,
  className,
  ...props
}) {
  if (!items.length) return null;

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-border bg-muted/25",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-border/70 px-3 py-1.5 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Clock className="h-3 w-3 text-muted-foreground" />
          Queued
        </span>
        <span className="font-mono">{items.length}</span>
      </div>

      <ul className="divide-y divide-border/60">
        {items.map((item, idx) => {
          const text = typeof item === "string" ? item : item.text;
          const id = typeof item === "string" ? idx : item.id ?? idx;
          return (
            <li
              key={id}
              className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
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
