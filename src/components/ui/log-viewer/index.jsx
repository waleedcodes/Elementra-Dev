"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const LEVEL_STYLES = {
  info: "text-muted-foreground",
  warn: "text-amber-700 dark:text-amber-400",
  error: "text-destructive",
  success: "text-emerald-600 dark:text-emerald-400",
};

const LEVELS = ["all", "info", "warn", "error"];

/**
 * LogViewer — Console / build log panel with level filter pills,
 * monospace timestamps, and copy-all action.
 */
export function LogViewer({
  entries = [],
  title = "Logs",
  className,
  ...props
}) {
  const [level, setLevel] = useState("all");
  const [copied, setCopied] = useState(false);

  const visible =
    level === "all"
      ? entries
      : entries.filter((e) => (e.level || "info").toLowerCase() === level);

  const handleCopy = () => {
    const text = visible
      .map((e) => `[${e.timestamp || "--:--"}] ${(e.level || "info").toUpperCase()} ${e.message}`)
      .join("\n");
    navigator.clipboard?.writeText(text);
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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-medium text-foreground">{title}</span>
          <div className="flex items-center gap-1">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[10px] uppercase transition-colors",
                  level === l
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy logs"
          className="inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <div className="max-h-60 overflow-auto p-3 font-mono text-[12px] leading-6">
        {visible.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted-foreground">
            No matching log entries.
          </p>
        ) : (
          visible.map((entry, i) => {
            const lvl = (entry.level || "info").toLowerCase();
            return (
              <div key={i} className="flex gap-3 min-w-max">
                {entry.timestamp && (
                  <span className="select-none text-muted-foreground/70">
                    {entry.timestamp}
                  </span>
                )}
                <span
                  className={cn(
                    "w-14 shrink-0 uppercase text-[10px] pt-0.5",
                    LEVEL_STYLES[lvl] || LEVEL_STYLES.info
                  )}
                >
                  {lvl}
                </span>
                <span className="text-foreground">{entry.message}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default LogViewer;
