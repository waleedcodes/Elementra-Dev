"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SuggestedPrompts — Starter prompt suggestions for empty AI chat states.
 * Variants: default | compact | pills | minimal
 */
export function SuggestedPrompts({
  prompts = [],
  onSelect,
  columns = 2,
  variant = "default",
  className,
  ...props
}) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  };

  if (variant === "pills") {
    return (
      <div className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
        {prompts.map((item, index) => {
          const prompt = typeof item === "string" ? { title: item, value: item } : item;
          return (
            <button
              key={prompt.id || `${prompt.title}-${index}`}
              type="button"
              onClick={() => onSelect?.(prompt.value || prompt.title, prompt)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <span>{prompt.title}</span>
              <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div className={cn("w-full divide-y divide-border", className)} {...props}>
        {prompts.map((item, index) => {
          const prompt = typeof item === "string" ? { title: item, value: item } : item;
          return (
            <button
              key={prompt.id || `${prompt.title}-${index}`}
              type="button"
              onClick={() => onSelect?.(prompt.value || prompt.title, prompt)}
              className="group flex w-full items-center justify-between gap-3 py-2.5 text-left text-sm transition-colors hover:text-primary"
            >
              <span className="truncate font-medium text-foreground group-hover:text-primary">
                {prompt.title}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          );
        })}
      </div>
    );
  }

  const isCompact = variant === "compact";

  return (
    <div
      className={cn("grid w-full gap-2.5", gridCols[columns] || gridCols[2], className)}
      {...props}
    >
      {prompts.map((item, index) => {
        const prompt = typeof item === "string" ? { title: item, value: item } : item;
        return (
          <button
            key={prompt.id || `${prompt.title}-${index}`}
            type="button"
            onClick={() => onSelect?.(prompt.value || prompt.title, prompt)}
            className={cn(
              "group flex items-start justify-between gap-3 rounded-lg border border-border bg-background text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              isCompact ? "p-2.5" : "p-3.5"
            )}
          >
            <div className="min-w-0 space-y-0.5">
              {prompt.category && !isCompact && (
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {prompt.category}
                </p>
              )}
              <p className={cn("font-medium text-foreground", isCompact ? "text-xs" : "text-sm")}>
                {prompt.title}
              </p>
              {prompt.description && !isCompact && (
                <p className="text-xs leading-5 text-muted-foreground">
                  {prompt.description}
                </p>
              )}
            </div>
            <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        );
      })}
    </div>
  );
}

export default SuggestedPrompts;
