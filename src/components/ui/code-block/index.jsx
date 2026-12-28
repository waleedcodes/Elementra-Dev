"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy, FileCode } from "lucide-react";
import { cn } from "@/lib/utils";

const defaultCode = `import { KanbanBoard, Timeline } from "elementra-ui";

export default function Dashboard() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Project Overview</h1>
      <KanbanBoard />
      <Timeline variant="horizontal" />
    </div>
  );
}`;

const VARIANTS = {
  default: "border-border bg-background text-foreground",
  dark: "border-zinc-800 bg-zinc-950 text-zinc-100",
  minimal: "border-border bg-transparent text-foreground",
  compact: "border-border bg-background text-foreground",
};

/**
 * CodeBlock — Copyable source code viewer with filename header,
 * language badge, optional line numbers, and collapsible height.
 * Variants: default | dark | minimal | compact
 */
export const CodeBlock = React.forwardRef(
  (
    {
      code = defaultCode,
      language = "jsx",
      filename,
      showLineNumbers = true,
      collapsible = false,
      maxHeight = "280px",
      variant = "default",
      className,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = useState(false);
    const [isExpanded, setIsExpanded] = useState(!collapsible);
    const isDark = variant === "dark";
    const isCompact = variant === "compact";
    const isMinimal = variant === "minimal";

    const handleCopy = async () => {
      try {
        await navigator.clipboard?.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    };

    const lines = code.trim().split("\n");

    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full flex-col overflow-hidden rounded-lg border font-mono text-xs",
          VARIANTS[variant] || VARIANTS.default,
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "flex select-none items-center justify-between gap-3 border-b",
            isCompact ? "px-2.5 py-1.5" : "px-3.5 py-2",
            isDark
              ? "border-zinc-800 bg-zinc-900/70"
              : isMinimal
                ? "border-border bg-transparent"
                : "border-border bg-muted/40"
          )}
        >
          <div className="flex min-w-0 items-center gap-2">
            <FileCode
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                isDark ? "text-zinc-400" : "text-muted-foreground"
              )}
            />
            <span
              className={cn(
                "truncate font-sans text-xs font-medium",
                isDark ? "text-zinc-200" : "text-foreground"
              )}
            >
              {filename || language}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {filename && (
              <span
                className={cn(
                  "rounded border px-1.5 py-0 font-mono text-[10px] uppercase",
                  isDark
                    ? "border-zinc-700 text-zinc-400"
                    : "border-border text-muted-foreground"
                )}
              >
                {language}
              </span>
            )}
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy code"
              className={cn(
                "inline-flex h-6 items-center gap-1 rounded px-2 font-sans text-[11px] font-medium transition-colors",
                isDark
                  ? "text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {copied ? (
                <>
                  <Check
                    className={cn(
                      "h-3 w-3",
                      isDark ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400"
                    )}
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "relative overflow-x-auto",
            isCompact ? "p-2.5 text-[11px] leading-5" : "p-3.5 text-[12px] leading-6",
            !isExpanded && collapsible && "overflow-hidden"
          )}
          style={{ maxHeight: !isExpanded && collapsible ? maxHeight : undefined }}
        >
          <pre className="flex min-w-max">
            {showLineNumbers && (
              <div
                aria-hidden="true"
                className={cn(
                  "mr-4 flex min-w-[2rem] select-none flex-col border-r pr-3 text-right text-[11px]",
                  isDark
                    ? "border-zinc-800 text-zinc-600"
                    : "border-border text-muted-foreground/60"
                )}
              >
                {lines.map((_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
            )}
            <code className="flex-1 whitespace-pre">{lines.join("\n")}</code>
          </pre>

          {!isExpanded && collapsible && (
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 flex h-16 items-end justify-center pb-2.5",
                isDark
                  ? "bg-gradient-to-t from-zinc-950 to-transparent"
                  : "bg-gradient-to-t from-background to-transparent"
              )}
            >
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-sans text-[11px] font-medium transition-colors",
                  isDark
                    ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                    : "border-border bg-background text-foreground hover:bg-muted"
                )}
              >
                <ChevronDown className="h-3 w-3" />
                Expand code
              </button>
            </div>
          )}
        </div>

        {collapsible && isExpanded && (
          <div
            className={cn(
              "border-t p-1.5 text-center",
              isDark ? "border-zinc-800" : "border-border"
            )}
          >
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className={cn(
                "inline-flex items-center gap-1 font-sans text-[11px] transition-colors",
                isDark
                  ? "text-zinc-400 hover:text-zinc-200"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <ChevronUp className="h-3 w-3" />
              Collapse
            </button>
          </div>
        )}
      </div>
    );
  }
);

CodeBlock.displayName = "CodeBlock";

export default CodeBlock;
