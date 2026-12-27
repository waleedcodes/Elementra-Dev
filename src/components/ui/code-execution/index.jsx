"use client";

import React, { useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CodeExecution — Sandboxed code runner panel displaying source code,
 * Run / Copy buttons, stdout / stderr output, exit code, and duration.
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
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-border bg-background",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <Terminal className="h-3.5 w-3.5" />
          {language}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className="inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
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
              className="inline-flex h-6 items-center gap-1 rounded bg-foreground px-2 text-[11px] font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{isRunning ? "Running" : "Run"}</span>
            </button>
          )}
        </div>
      </div>

      <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-6 text-foreground">
        <code>{code}</code>
      </pre>

      {(output || stderr || exitCode !== undefined) && (
        <div className="border-t border-border bg-muted/25">
          <div className="flex items-center justify-between px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            <span>Output</span>
            <div className="flex items-center gap-3">
              {duration && <span>{duration}</span>}
              {exitCode !== undefined && (
                <span
                  className={cn(
                    exitCode === 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-destructive"
                  )}
                >
                  exit {exitCode}
                </span>
              )}
            </div>
          </div>
          {output && (
            <pre className="overflow-x-auto px-3.5 pb-3 font-mono text-[12px] leading-5 text-foreground/90">
              <code>{output}</code>
            </pre>
          )}
          {stderr && (
            <pre className="overflow-x-auto px-3.5 pb-3 font-mono text-[12px] leading-5 text-destructive">
              <code>{stderr}</code>
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default CodeExecution;
