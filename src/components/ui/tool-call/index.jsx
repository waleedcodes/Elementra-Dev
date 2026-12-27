"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Loader2,
  Terminal,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_META = {
  pending: { label: "Queued", Icon: Clock, tone: "text-muted-foreground" },
  running: { label: "Running", Icon: Loader2, tone: "text-primary", spin: true },
  success: { label: "Done", Icon: CheckCircle2, tone: "text-emerald-600 dark:text-emerald-400" },
  error: { label: "Failed", Icon: XCircle, tone: "text-destructive" },
};

const VARIANTS = {
  default: "rounded-lg border border-border bg-background",
  compact: "rounded-md border border-border/70 bg-muted/20",
  terminal: "rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100",
};

/**
 * ToolCall — Structured AI agent tool invocation card with variants
 * (default, compact, terminal), execution status, and collapsible JSON payloads.
 */
export function ToolCall({
  name,
  variant = "default",
  status = "success",
  duration,
  input,
  output,
  defaultOpen = false,
  className,
  ...props
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  const meta = STATUS_META[status] || STATUS_META.pending;
  const StatusIcon = meta.Icon;
  const isTerminal = variant === "terminal";

  const formatPayload = (val) => {
    if (val === undefined || val === null) return "";
    return typeof val === "string" ? val : JSON.stringify(val, null, 2);
  };

  const formattedInput = formatPayload(input);
  const formattedOutput = formatPayload(output);

  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-3 text-left text-xs transition-colors",
          variant === "compact" ? "px-2.5 py-1.5" : "px-3 py-2",
          isTerminal ? "hover:bg-zinc-900" : "hover:bg-muted/40"
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-transform duration-150",
              isTerminal ? "text-zinc-500" : "text-muted-foreground",
              open && "rotate-90"
            )}
          />
          <Terminal
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              isTerminal ? "text-zinc-400" : "text-muted-foreground"
            )}
          />
          <code
            className={cn(
              "truncate font-mono text-[12px] font-medium",
              isTerminal ? "text-zinc-100" : "text-foreground"
            )}
          >
            {name}
          </code>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {duration && (
            <span
              className={cn(
                "font-mono text-[11px]",
                isTerminal ? "text-zinc-500" : "text-muted-foreground"
              )}
            >
              {duration}
            </span>
          )}
          <span className={cn("inline-flex items-center gap-1 font-medium", meta.tone)}>
            <StatusIcon className={cn("h-3.5 w-3.5", meta.spin && "animate-spin")} />
            <span>{meta.label}</span>
          </span>
        </div>
      </button>

      {open && (formattedInput || formattedOutput) && (
        <div
          className={cn(
            "divide-y border-t",
            isTerminal
              ? "divide-zinc-800 border-zinc-800 bg-zinc-900/50"
              : "divide-border border-border bg-muted/25"
          )}
        >
          {formattedInput && (
            <div className="space-y-1.5 p-3">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-[10px] font-medium uppercase tracking-wider",
                    isTerminal ? "text-zinc-500" : "text-muted-foreground"
                  )}
                >
                  Input
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(formattedInput)}
                  aria-label="Copy input"
                  className={cn(
                    isTerminal
                      ? "text-zinc-400 hover:text-zinc-100"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
              <pre
                className={cn(
                  "overflow-x-auto font-mono text-[11px] leading-5",
                  isTerminal ? "text-zinc-200" : "text-foreground/90"
                )}
              >
                <code>{formattedInput}</code>
              </pre>
            </div>
          )}

          {formattedOutput && (
            <div className="space-y-1.5 p-3">
              <span
                className={cn(
                  "font-mono text-[10px] font-medium uppercase tracking-wider",
                  isTerminal ? "text-zinc-500" : "text-muted-foreground"
                )}
              >
                Output
              </span>
              <pre
                className={cn(
                  "overflow-x-auto font-mono text-[11px] leading-5",
                  isTerminal ? "text-zinc-200" : "text-foreground/90"
                )}
              >
                <code>{formattedOutput}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ToolCall;
