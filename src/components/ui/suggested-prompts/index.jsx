"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SuggestedPrompts — Starter prompt suggestions for empty AI chat states.
 */
export function SuggestedPrompts({
  prompts = [],
  onSelect,
  columns = 2,
  className,
  ...props
}) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  };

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
            className="group flex items-start justify-between gap-3 rounded-lg border border-border bg-background p-3.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <div className="min-w-0 space-y-0.5">
              {prompt.category && (
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {prompt.category}
                </p>
              )}
              <p className="text-sm font-medium text-foreground">
                {prompt.title}
              </p>
              {prompt.description && (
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
