"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, FileCode, FileText, Table } from "lucide-react";
import { cn } from "@/lib/utils";

const TYPE_ICONS = {
  code: FileCode,
  document: FileText,
  table: Table,
};

const VARIANTS = {
  default: "rounded-lg border border-border bg-card hover:bg-muted/40",
  compact: "rounded-md border border-border bg-background hover:bg-muted/35",
  bordered: "rounded-lg border border-border border-l-2 border-l-primary bg-background hover:bg-muted/30",
  elevated: "rounded-lg border border-border/80 bg-card shadow-sm hover:bg-muted/25",
};

const SIZES = {
  sm: "p-2 gap-2.5",
  md: "p-3 gap-3",
  lg: "p-4 gap-3.5",
};

const ICON_BOX_SIZES = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-10 w-10",
};

/**
 * ArtifactCard — Preview card for AI-generated deliverables (code, docs, tables)
 * with version indicator, open, and copy actions.
 * Variants: default | compact | bordered | elevated
 * Sizes: sm | md | lg
 */
export function ArtifactCard({
  title,
  type = "code",
  subtitle,
  version,
  copyText,
  onOpen,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const Icon = TYPE_ICONS[type] || FileCode;
  const isCompact = variant === "compact";
  const resolvedSize = isCompact ? "sm" : size;

  const handleCopy = (e) => {
    e.stopPropagation();
    if (!copyText) return;
    navigator.clipboard?.writeText(copyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between transition-colors",
        VARIANTS[variant] || VARIANTS.default,
        SIZES[resolvedSize] || SIZES.md,
        onOpen && "cursor-pointer",
        className
      )}
      onClick={onOpen}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={(e) => {
        if (onOpen && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen();
        }
      }}
      {...props}
    >
      <div className={cn("flex min-w-0 items-center", isCompact ? "gap-2" : "gap-3")}>
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-foreground",
            ICON_BOX_SIZES[resolvedSize] || ICON_BOX_SIZES.md
          )}
        >
          <Icon className={resolvedSize === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2">
            <p
              className={cn(
                "truncate font-medium text-foreground",
                resolvedSize === "sm" ? "text-xs" : "text-sm"
              )}
            >
              {title}
            </p>
            {version && (
              <span className="shrink-0 rounded border border-border bg-background px-1.5 py-0 font-mono text-[10px] text-muted-foreground">
                {version}
              </span>
            )}
          </div>
          {subtitle && !isCompact && (
            <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {copyText && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy artifact content"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        )}
        {onOpen && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            aria-label="Open artifact"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ArtifactCard;
