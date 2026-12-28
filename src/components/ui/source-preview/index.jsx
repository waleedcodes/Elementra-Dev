"use client";

import React from "react";
import { ExternalLink, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-lg border border-border bg-card p-3.5 space-y-2",
  compact: "rounded-md border border-border bg-background p-2.5 space-y-1.5",
  minimal: "border-b border-border py-3 space-y-1.5 last:border-b-0",
  bordered: "rounded-lg border border-border border-l-2 border-l-primary bg-card p-3.5 space-y-2",
};

/**
 * SourcePreview — Retrieved RAG document chunk card displaying title,
 * path/domain, similarity score, section label, and excerpt.
 * Variants: default | compact | minimal | bordered
 */
export function SourcePreview({
  title,
  source,
  section,
  score,
  excerpt,
  href,
  variant = "default",
  className,
  ...props
}) {
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "w-full text-left",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          {!isCompact && (
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          )}
          <div className="min-w-0">
            <h4
              className={cn(
                "truncate font-medium text-foreground",
                isCompact ? "text-xs" : "text-sm"
              )}
            >
              {title}
            </h4>
            {(source || section) && (
              <p className="truncate font-mono text-[11px] text-muted-foreground">
                {[source, section].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
        </div>

        {score !== undefined && (
          <span className="shrink-0 rounded border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground">
            {typeof score === "number" ? score.toFixed(2) : score}
          </span>
        )}
      </div>

      {excerpt && !isCompact && (
        <p className="border-l-2 border-border pl-3 text-xs leading-5 text-muted-foreground">
          {excerpt}
        </p>
      )}

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          View document
          <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

export default SourcePreview;
