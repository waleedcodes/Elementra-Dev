"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Timeline — Clean vertical or horizontal changelog and milestone sequence.
 * Variants: default | compact | card | horizontal
 */
export function Timeline({
  items = [],
  variant = "default",
  className,
  ...props
}) {
  if (variant === "horizontal") {
    return (
      <ol
        className={cn("flex w-full items-start overflow-x-auto", className)}
        {...props}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={item.id || item.title || idx}
              className="relative flex min-w-[160px] flex-1 flex-col pr-4 last:pr-0"
            >
              <div className="flex w-full items-center">
                <span
                  className={cn(
                    "relative z-10 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-background",
                    item.active ? "bg-primary" : "bg-muted-foreground/45"
                  )}
                />
                {!isLast && (
                  <span aria-hidden="true" className="ml-2 h-px flex-1 bg-border" />
                )}
              </div>
              <div className="mt-2.5 space-y-0.5 pr-2">
                {item.date && (
                  <span className="block font-mono text-[10px] text-muted-foreground">
                    {item.date}
                  </span>
                )}
                <h4 className="text-xs font-medium text-foreground">{item.title}</h4>
                {item.description && (
                  <p className="text-[11px] leading-4 text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  if (variant === "card") {
    return (
      <ol className={cn("w-full space-y-0", className)} {...props}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.id || item.title || idx} className="relative flex gap-4 pb-3 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-5 bottom-0 w-px bg-border"
                />
              )}
              <span
                className={cn(
                  "relative z-10 mt-3.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 border-background",
                  item.active ? "bg-primary" : "bg-muted-foreground/45"
                )}
              />
              <div
                className={cn(
                  "min-w-0 flex-1 space-y-1 rounded-lg border bg-card p-3",
                  item.active ? "border-primary/40" : "border-border"
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
                  {item.date && (
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {item.date}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  const isCompact = variant === "compact";

  return (
    <ol className={cn("w-full space-y-0", className)} {...props}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li
            key={item.id || item.title || idx}
            className={cn(
              "relative flex last:pb-0",
              isCompact ? "gap-3 pb-3" : "gap-4 pb-6"
            )}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-0 w-px bg-border",
                  isCompact ? "left-[3px] top-3" : "left-[5px] top-3.5"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 mt-1.5 shrink-0 rounded-full border-2 border-background",
                isCompact ? "h-2 w-2" : "h-[11px] w-[11px]",
                item.active ? "bg-primary" : "bg-muted-foreground/45"
              )}
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4
                  className={cn(
                    "font-medium text-foreground",
                    isCompact ? "text-xs" : "text-sm"
                  )}
                >
                  {item.title}
                </h4>
                {item.date && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {item.date}
                  </span>
                )}
              </div>
              {!isCompact && item.description && (
                <p className="text-xs leading-5 text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default Timeline;
