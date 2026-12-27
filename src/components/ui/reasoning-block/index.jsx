"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-lg border border-border bg-muted/25",
  minimal: "rounded-md bg-transparent",
  bordered: "rounded-lg border border-border bg-background",
  accent: "rounded-lg border border-border border-l-2 border-l-primary bg-muted/20",
};

/**
 * ReasoningBlock — Collapsible model reasoning / thinking trace block
 * with variants (default, minimal, bordered, accent) and elapsed duration.
 */
export function ReasoningBlock({
  title = "Reasoning",
  variant = "default",
  duration,
  isStreaming = false,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  children,
  className,
  ...props
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div
      className={cn(
        "w-full text-sm",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full items-center justify-between gap-2 py-2 text-left text-xs text-muted-foreground transition-colors hover:text-foreground",
          variant === "minimal" ? "px-0" : "px-3"
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-transform duration-150",
              isOpen && "rotate-90"
            )}
          />
          <span
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full",
              isStreaming
                ? "bg-primary animate-pulse"
                : "bg-muted-foreground/50"
            )}
          />
          <span className="truncate font-medium text-foreground/90">
            {isStreaming ? `${title}...` : title}
          </span>
        </span>
        {duration && (
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {duration}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className={cn(
            "py-2.5 text-xs leading-6 text-muted-foreground whitespace-pre-wrap",
            variant === "minimal"
              ? "ml-1.5 border-l border-border pl-4"
              : "border-t border-border/60 px-3.5"
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default ReasoningBlock;
