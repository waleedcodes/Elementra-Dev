"use client";

import React from "react";
import { FileCode, FileText, Globe, Plug, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

const CONTEXT_ICONS = {
  file: FileCode,
  doc: FileText,
  url: Globe,
  mcp: Plug,
};

const CHIP_VARIANTS = {
  default: "rounded-md border border-border bg-muted/40",
  pill: "rounded-full border border-border bg-muted/40",
  outline: "rounded-md border border-border bg-background",
  compact: "rounded border border-border bg-muted/30",
};

const CHIP_SIZES = {
  sm: "gap-1 px-1.5 py-0.5 text-[11px]",
  md: "gap-1.5 px-2 py-1 text-xs",
};

/**
 * ContextChips — Attached context pill strip for files, docs, URLs, and MCP tools
 * passed into an AI prompt or agent session.
 * Variants: default | pill | outline | compact
 * Sizes: sm | md
 */
export function ContextChips({
  items = [],
  onRemove,
  onAdd,
  addLabel = "Add context",
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const isCompact = variant === "compact";
  const resolvedSize = isCompact ? "sm" : size;

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)} {...props}>
      {items.map((item, idx) => {
        const Icon = CONTEXT_ICONS[item.type] || FileText;
        return (
          <span
            key={item.id || `${item.label}-${idx}`}
            className={cn(
              "inline-flex items-center text-foreground",
              CHIP_VARIANTS[variant] || CHIP_VARIANTS.default,
              CHIP_SIZES[resolvedSize] || CHIP_SIZES.md
            )}
          >
            <Icon className="h-3 w-3 shrink-0 text-muted-foreground" />
            <span className="max-w-[160px] truncate font-medium">
              {item.label}
            </span>
            {item.tokens && !isCompact && (
              <span className="font-mono text-[10px] text-muted-foreground">
                {item.tokens}
              </span>
            )}
            {onRemove && (
              <button
                type="button"
                aria-label={`Remove ${item.label}`}
                onClick={() => onRemove(item.id ?? idx)}
                className="ml-0.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </span>
        );
      })}

      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className={cn(
            "inline-flex items-center border border-dashed border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground",
            variant === "pill" ? "rounded-full" : isCompact ? "rounded" : "rounded-md",
            CHIP_SIZES[resolvedSize] || CHIP_SIZES.md
          )}
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      )}
    </div>
  );
}

export default ContextChips;
