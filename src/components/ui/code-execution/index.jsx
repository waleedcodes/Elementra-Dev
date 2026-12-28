"use client";

import React, { useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CodeExecution — Sandboxed code runner panel displaying source code,
 * Run / Copy buttons, stdout / stderr output, exit code, and duration.
 * Variants: default | dark | minimal | compact
 */
export function CodeExecution({
  language = "python",
  code = "",
  output = "",
  stderr = "",
  exitCode,
  duration,
  isRunning = false,
  onRun,
  variant = "default",
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border",
        isDark
          ? "border-zinc-800 bg-zinc-950 text-zinc-100"
          : isMinimal
            ? "border-border bg-transparent"
            : "border-border bg-background",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-2 border-b text-xs",
          isCompact ? "px-2.5 py-1.5" : "px-3 py-2",
          isDark
            ? "border-zinc-800 bg-zinc-900/70"
            : isMinimal
              ? "border-border bg-transparent"
              : "border-border bg-muted/40"
        )}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-mono text-[11px]",
            isDark ? "text-zinc-400" : "text-muted-foreground"
          )}
        >
          <Terminal className="h-3.5 w-3.5" />
          {language}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className={cn(
              "inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] transition-colors",
              isDark
                ? "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {copied ? (
              <Check className={cn("h-3 w-3", isDark ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400")} />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
          {onRun && (
            <button
              type="button"
              disabled={isRunning}
              onClick={onRun}
              className={cn(
                "inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-medium transition-opacity hover:opacity-85 disabled:opacity-50",
                isDark ? "bg-zinc-100 text-zinc-950" : "bg-foreground text-background"
              )}
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{isRunning ? "Running" : "Run"}</span>
            </button>
          )}
        </div>
      </div>

      <pre
        className={cn(
          "overflow-x-auto font-mono",
          isCompact ? "p-2.5 text-[11px] leading-5" : "p-3.5 text-[12px] leading-6",
          isDark ? "text-zinc-100" : "text-foreground"
        )}
      >
        <code>{code}</code>
      </pre>

      {(output || stderr || exitCode !== undefined) && (
        <div
          className={cn(
            "border-t",
            isDark
              ? "border-zinc-800 bg-zinc-900/50"
              : isMinimal
                ? "border-border bg-transparent"
                : "border-border bg-muted/25"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between font-mono text-[10px] uppercase tracking-wider",
              isCompact ? "px-2.5 py-1" : "px-3.5 py-1.5",
              isDark ? "text-zinc-500" : "text-muted-foreground"
            )}
          >
            <span>Output</span>
            <div className="flex items-center gap-3">
              {duration && <span>{duration}</span>}
              {exitCode !== undefined && (
                <span
                  className={cn(
                    exitCode === 0
                      ? isDark
                        ? "text-emerald-400"
                        : "text-emerald-600 dark:text-emerald-400"
                      : isDark
                        ? "text-red-400"
                        : "text-destructive"
                  )}
                >
                  exit {exitCode}
                </span>
              )}
            </div>
          </div>
          {output && (
            <pre
              className={cn(
                "overflow-x-auto font-mono leading-5",
                isCompact ? "px-2.5 pb-2 text-[11px]" : "px-3.5 pb-3 text-[12px]",
                isDark ? "text-zinc-300" : "text-foreground/90"
              )}
            >
              <code>{output}</code>
            </pre>
          )}
          {stderr && (
            <pre
              className={cn(
                "overflow-x-auto font-mono leading-5",
                isCompact ? "px-2.5 pb-2 text-[11px]" : "px-3.5 pb-3 text-[12px]",
                isDark ? "text-red-400" : "text-destructive"
              )}
            >
              <code>{stderr}</code>
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default CodeExecution;
