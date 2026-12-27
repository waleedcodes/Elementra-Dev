"use client";

import React from "react";
import { ExternalLink, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SourcePreview — Retrieved RAG document chunk card displaying title,
 * path/domain, similarity score, section label, and excerpt.
 */
export function SourcePreview({
  title,
  source,
  section,
  score,
  excerpt,
  href,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        "w-full space-y-2 rounded-lg border border-border bg-card p-3.5 text-left",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <h4 className="truncate text-sm font-medium text-foreground">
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

      {excerpt && (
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
