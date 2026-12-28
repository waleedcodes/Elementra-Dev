"use client";

import React from "react";
import { cn } from "@/lib/utils";

const KBD_VARIANTS = {
  default: "border border-border bg-muted/60 text-foreground",
  outline: "border border-border bg-background text-foreground shadow-[0_1px_0_0_hsl(var(--border))]",
  flat: "border border-transparent bg-muted text-muted-foreground",
};

const KBD_SIZES = {
  sm: "h-4 min-w-[16px] px-1 text-[9px]",
  md: "h-5 min-w-[20px] px-1.5 text-[10px]",
};

/**
 * Kbd — Styled keyboard shortcut cap.
 * Variants: default | outline | flat
 * Sizes: sm | md
 */
export function Kbd({
  children,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  return (
    <kbd
      className={cn(
        "inline-flex select-none items-center justify-center rounded font-mono font-medium",
        KBD_VARIANTS[variant] || KBD_VARIANTS.default,
        KBD_SIZES[size] || KBD_SIZES.md,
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
 * Variants: default | compact | minimal
 */
export function ShortcutList({
  items = [],
  variant = "default",
  kbdVariant = "default",
  className,
  ...props
}) {
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  return (
    <ul
      className={cn(
        "w-full divide-y divide-border overflow-hidden",
        !isMinimal && "rounded-lg border border-border bg-background",
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <li
          key={item.label}
          className={cn(
            "flex items-center justify-between gap-4",
            isCompact ? "px-3 py-1.5 text-xs" : isMinimal ? "py-2 text-xs" : "px-3.5 py-2.5 text-sm"
          )}
        >
          <span className="text-foreground">{item.label}</span>
          <span className="flex items-center gap-1">
            {(item.keys || []).map((key, idx) => (
              <React.Fragment key={`${key}-${idx}`}>
                <Kbd variant={kbdVariant} size={isCompact ? "sm" : "md"}>
                  {key}
                </Kbd>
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
