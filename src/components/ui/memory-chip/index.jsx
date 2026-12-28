"use client";

import React from "react";
import { Bookmark, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * MemoryList — Manageable list of remembered user preferences or project facts
 * stored by an AI assistant, with scope tags and remove actions.
 * Variants: default | compact | chips | minimal
 */
export function MemoryList({
  items = [],
  onDelete,
  onClearAll,
  title = "Saved memory",
  emptyText = "No saved memories yet.",
  variant = "default",
  className,
  ...props
}) {
  if (variant === "chips") {
    return (
      <div className={cn("w-full space-y-2", className)} {...props}>
        {items.length === 0 ? (
          <p className="text-xs text-muted-foreground">{emptyText}</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {items.map((item) => (
              <span
                key={item.id}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs text-foreground"
              >
                <span className="truncate">{item.text}</span>
                {item.scope && (
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {item.scope}
                  </span>
                )}
                {onDelete && (
                  <button
                    type="button"
                    aria-label="Delete memory"
                    onClick={() => onDelete(item.id)}
                    className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        isMinimal
          ? "bg-transparent"
          : "rounded-lg border border-border bg-background",
        className
      )}
      {...props}
    >
      {!isCompact && !isMinimal && (
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Bookmark className="h-3.5 w-3.5 text-muted-foreground" />
            {title}
          </span>
          {onClearAll && items.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[11px] text-muted-foreground transition-colors hover:text-destructive"
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {items.length === 0 ? (
        <p className="px-3.5 py-6 text-center text-xs text-muted-foreground">
          {emptyText}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li
              key={item.id}
              className={cn(
                "flex items-start justify-between gap-3 text-xs",
                isCompact ? "px-3 py-2" : isMinimal ? "py-2.5" : "px-3.5 py-2.5"
              )}
            >
              <div className="min-w-0 space-y-1">
                <p className="leading-5 text-foreground">{item.text}</p>
                {!isCompact && (item.scope || item.updatedAt) && (
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    {item.scope && (
                      <span className="rounded border border-border bg-muted/50 px-1.5 py-0 font-mono text-[10px]">
                        {item.scope}
                      </span>
                    )}
                    {item.updatedAt && (
                      <span className="font-mono">{item.updatedAt}</span>
                    )}
                  </div>
                )}
              </div>

              {onDelete && (
                <button
                  type="button"
                  aria-label="Delete memory"
                  onClick={() => onDelete(item.id)}
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MemoryList;
