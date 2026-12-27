"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Kbd — Styled keyboard shortcut cap.
 */
export function Kbd({ children, className, ...props }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-[20px] select-none items-center justify-center rounded border border-border bg-muted/60 px-1.5 font-mono text-[10px] font-medium text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}

/**
 * ShortcutList — Structured keyboard shortcut cheat sheet.
 */
export function ShortcutList({ items = [], className, ...props }) {
  return (
    <ul
      className={cn(
        "w-full divide-y divide-border overflow-hidden rounded-lg border border-border bg-background",
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm"
        >
          <span className="text-foreground">{item.label}</span>
          <span className="flex items-center gap-1">
            {(item.keys || []).map((key, idx) => (
              <React.Fragment key={`${key}-${idx}`}>
                <Kbd>{key}</Kbd>
                {idx < item.keys.length - 1 && (
                  <span className="text-[10px] text-muted-foreground">+</span>
                )}
              </React.Fragment>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default Kbd;
