"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * ActivityFeed — Chronological event stream for workspaces, pull requests, and teams.
 * Variants: default | compact | bordered | minimal
 */
export function ActivityFeed({
  items = [],
  variant = "default",
  className,
  ...props
}) {
  if (variant === "bordered") {
    return (
      <ul
        className={cn(
          "w-full divide-y divide-border overflow-hidden rounded-lg border border-border bg-card",
          className
        )}
        {...props}
      >
        {items.map((item, idx) => (
          <li key={item.id || idx} className="flex items-start gap-3 px-3.5 py-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 font-mono text-[9px] font-semibold text-foreground">
              {item.initials || item.actor?.slice(0, 2).toUpperCase() || "•"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs leading-5 text-muted-foreground">
                <span className="font-medium text-foreground">{item.actor}</span>{" "}
                {item.action}
                {item.target && (
                  <>
                    {" "}
                    <span className="font-medium text-foreground">{item.target}</span>
                  </>
                )}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                {item.timestamp && <span className="font-mono">{item.timestamp}</span>}
                {item.tag && (
                  <span className="rounded border border-border bg-background px-1.5 py-0 font-mono text-[10px]">
                    {item.tag}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "minimal") {
    return (
      <ul className={cn("w-full divide-y divide-border", className)} {...props}>
        {items.map((item, idx) => (
          <li
            key={item.id || idx}
            className="flex items-baseline justify-between gap-3 py-2 text-xs"
          >
            <p className="min-w-0 truncate text-muted-foreground">
              <span className="font-medium text-foreground">{item.actor}</span>{" "}
              {item.action}
              {item.target && (
                <>
                  {" "}
                  <span className="font-medium text-foreground">{item.target}</span>
                </>
              )}
            </p>
            {item.timestamp && (
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {item.timestamp}
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "compact") {
    return (
      <ul className={cn("w-full space-y-0", className)} {...props}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.id || idx} className="relative flex gap-2.5 pb-2.5 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[3px] top-3 bottom-0 w-px bg-border"
                />
              )}
              <span className="relative z-10 mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full bg-muted-foreground/50" />
              <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2 text-xs">
                <p className="truncate text-muted-foreground">
                  <span className="font-medium text-foreground">{item.actor}</span>{" "}
                  {item.action}
                  {item.target && (
                    <>
                      {" "}
                      <span className="font-medium text-foreground">{item.target}</span>
                    </>
                  )}
                </p>
                {item.timestamp && (
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {item.timestamp}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("w-full space-y-0", className)} {...props}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={item.id || idx} className="relative flex gap-3 pb-4 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-[13px] top-7 bottom-0 w-px bg-border"
              />
            )}
            <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 font-mono text-[10px] font-semibold text-foreground">
              {item.initials || item.actor?.slice(0, 2).toUpperCase() || "•"}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-xs leading-5 text-muted-foreground">
                <span className="font-medium text-foreground">{item.actor}</span>{" "}
                {item.action}
                {item.target && (
                  <>
                    {" "}
                    <span className="font-medium text-foreground">{item.target}</span>
                  </>
                )}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                {item.timestamp && <span className="font-mono">{item.timestamp}</span>}
                {item.tag && (
                  <span className="rounded border border-border bg-muted/40 px-1.5 py-0 font-mono text-[10px]">
                    {item.tag}
                  </span>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default ActivityFeed;
