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

const DARK_LEVEL_STYLES = {
  info: "text-zinc-400",
  warn: "text-amber-400",
  error: "text-red-400",
  success: "text-emerald-400",
};

const LEVELS = ["all", "info", "warn", "error"];

/**
 * LogViewer — Console / build log panel with level filter pills,
 * monospace timestamps, and copy-all action.
 * Variants: default | dark | compact | minimal
 */
export function LogViewer({
  entries = [],
  title = "Logs",
  variant = "default",
  className,
  ...props
}) {
  const [level, setLevel] = useState("all");
  const [copied, setCopied] = useState(false);

  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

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
          "flex flex-wrap items-center justify-between gap-2 border-b text-xs",
          isCompact ? "px-2.5 py-1.5" : "px-3 py-2",
          isDark
            ? "border-zinc-800 bg-zinc-900/70"
            : isMinimal
              ? "border-border bg-transparent"
              : "border-border bg-muted/40"
        )}
      >
        <div className="flex items-center gap-3">
          <span className={cn("font-medium", isDark ? "text-zinc-100" : "text-foreground")}>
            {title}
          </span>
          <div className="flex items-center gap-1">
            {LEVELS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLevel(l)}
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[10px] uppercase transition-colors",
                  level === l
                    ? isDark
                      ? "bg-zinc-100 text-zinc-950"
                      : "bg-foreground text-background"
                    : isDark
                      ? "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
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
      </div>

      <div
        className={cn(
          "max-h-60 overflow-auto font-mono",
          isCompact ? "p-2 text-[11px] leading-5" : "p-3 text-[12px] leading-6"
        )}
      >
        {visible.length === 0 ? (
          <p className={cn("py-4 text-center text-xs", isDark ? "text-zinc-500" : "text-muted-foreground")}>
            No matching log entries.
          </p>
        ) : (
          visible.map((entry, i) => {
            const lvl = (entry.level || "info").toLowerCase();
            const styles = isDark ? DARK_LEVEL_STYLES : LEVEL_STYLES;
            return (
              <div key={i} className="flex min-w-max gap-3">
                {entry.timestamp && (
                  <span className={cn("select-none", isDark ? "text-zinc-600" : "text-muted-foreground/70")}>
                    {entry.timestamp}
                  </span>
                )}
                <span
                  className={cn(
                    "w-14 shrink-0 pt-0.5 text-[10px] uppercase",
                    styles[lvl] || styles.info
                  )}
                >
                  {lvl}
                </span>
                <span className={isDark ? "text-zinc-200" : "text-foreground"}>
                  {entry.message}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default LogViewer;
