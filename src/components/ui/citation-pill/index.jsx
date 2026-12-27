"use client";

import React, { useState, useRef, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CitationPill — Inline RAG source reference chip with an anchored source preview card.
 */
export function CitationPill({
  index,
  title,
  source,
  href,
  snippet,
  className,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block align-baseline" {...props}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "mx-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-border bg-muted/60 px-1 font-mono text-[10px] font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-muted",
          className
        )}
      >
        {index}
      </button>

      {open && (
        <span className="absolute bottom-full left-1/2 z-40 mb-2 block w-64 -translate-x-1/2 rounded-lg border border-border bg-popover p-3 text-left text-popover-foreground shadow-md">
          {source && (
            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {source}
            </span>
          )}
          <span className="mt-0.5 block text-xs font-medium text-foreground">
            {title}
          </span>
          {snippet && (
            <span className="mt-1.5 block text-[11px] leading-5 text-muted-foreground">
              {snippet}
            </span>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
            >
              Open source
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </span>
      )}
    </span>
  );
}

/**
 * CitationList — Compact horizontal source strip displayed beneath an AI response.
 */
export function CitationList({ sources = [], className }) {
  if (!sources.length) return null;

  return (
    <div className={cn("flex flex-wrap gap-1.5 pt-1", className)}>
      {sources.map((src, i) => (
        <a
          key={src.href || `${src.title}-${i}`}
          href={src.href || "#"}
          target={src.href ? "_blank" : undefined}
          rel={src.href ? "noopener noreferrer" : undefined}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="font-mono text-[10px] text-foreground/80">
            {src.index ?? i + 1}
          </span>
          <span className="max-w-[160px] truncate font-medium text-foreground">
            {src.title}
          </span>
          {src.source && (
            <span className="hidden text-muted-foreground sm:inline">
              · {src.source}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}

export default CitationPill;
