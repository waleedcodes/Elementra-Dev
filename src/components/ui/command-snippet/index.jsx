"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-lg border border-border bg-muted/35 text-foreground",
  dark: "rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100",
  minimal: "rounded-md border border-border/60 bg-transparent text-foreground",
  inline: "inline-flex w-auto items-center rounded-md border border-border bg-muted/40 text-foreground",
};

/**
 * CommandSnippet — Clean terminal command block with variants
 * (default, dark, minimal, inline), optional tabs, and one-click copy.
 */
export function CommandSnippet({
  command = "",
  tabs = [],
  variant = "default",
  prefix = "$",
  className,
  ...props
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const isDark = variant === "dark";
  const hasTabs = tabs.length > 0 && variant !== "inline";
  const activeCommand = hasTabs ? tabs[active]?.command || "" : command;

  const handleCopy = () => {
    if (!activeCommand) return;
    navigator.clipboard?.writeText(activeCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  if (variant === "inline") {
    return (
      <span
        className={cn(VARIANTS.inline, "gap-2 px-2.5 py-1 font-mono text-xs", className)}
        {...props}
      >
        {prefix && <span className="select-none text-muted-foreground">{prefix}</span>}
        <code>{activeCommand}</code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy command"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </button>
      </span>
    );
  }

  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      {hasTabs && (
        <div
          className={cn(
            "flex items-center justify-between border-b px-2",
            isDark ? "border-zinc-800 bg-zinc-900/60" : "border-border bg-muted/40"
          )}
        >
          <div className="flex items-center" role="tablist">
            {tabs.map((tab, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative px-2.5 py-2 font-mono text-xs transition-colors",
                    isSelected
                      ? isDark
                        ? "font-medium text-zinc-100"
                        : "font-medium text-foreground"
                      : isDark
                        ? "text-zinc-400 hover:text-zinc-100"
                        : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                  {isSelected && (
                    <span className="absolute inset-x-1 bottom-0 h-[1.5px] bg-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2 overflow-x-auto font-mono text-[13px]">
          {prefix && (
            <span
              className={cn(
                "select-none",
                isDark ? "text-zinc-500" : "text-muted-foreground"
              )}
            >
              {prefix}
            </span>
          )}
          <code className="whitespace-nowrap">{activeCommand}</code>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy command"
          className={cn(
            "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors",
            isDark
              ? "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}

export default CommandSnippet;
