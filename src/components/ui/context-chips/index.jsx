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

/**
 * ContextChips — Attached context pill strip for files, docs, URLs, and MCP tools
 * passed into an AI prompt or agent session.
 */
export function ContextChips({
  items = [],
  onRemove,
  onAdd,
  addLabel = "Add context",
  className,
  ...props
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)} {...props}>
      {items.map((item, idx) => {
        const Icon = CONTEXT_ICONS[item.type] || FileText;
        return (
          <span
            key={item.id || `${item.label}-${idx}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 text-xs text-foreground"
          >
            <Icon className="h-3 w-3 shrink-0 text-muted-foreground" />
            <span className="max-w-[160px] truncate font-medium">
              {item.label}
            </span>
            {item.tokens && (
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
          className="inline-flex items-center gap-1 rounded-md border border-dashed border-border px-2 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      )}
    </div>
  );
}

export default ContextChips;
