"use client";

import React from "react";
import { Plug, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_META = {
  connected: { label: "Connected", dot: "bg-emerald-500", border: "border-l-emerald-500" },
  connecting: { label: "Connecting", dot: "bg-primary", border: "border-l-primary" },
  disconnected: { label: "Disconnected", dot: "bg-muted-foreground/40", border: "border-l-border" },
  error: { label: "Error", dot: "bg-destructive", border: "border-l-destructive" },
};

/**
 * McpServerCard — Model Context Protocol (MCP) server status card with
 * transport badge, tool count, enable toggle, and reconnect button.
 * Variants: default | compact | minimal | bordered
 */
export function McpServerCard({
  name,
  transport = "stdio",
  status = "connected",
  toolCount = 0,
  description,
  enabled = true,
  onToggle,
  onReconnect,
  variant = "default",
  className,
  ...props
}) {
  const meta = STATUS_META[status] || STATUS_META.disconnected;
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  return (
    <div
      className={cn(
        "flex w-full justify-between gap-4",
        isCompact && "items-center rounded-md border border-border bg-background px-3 py-2",
        isMinimal && "items-start border-b border-border py-3 last:border-b-0",
        variant === "bordered" &&
          cn("items-start rounded-lg border border-border border-l-2 bg-card p-3.5", meta.border),
        variant === "default" && "items-start rounded-lg border border-border bg-card p-3.5",
        !enabled && "opacity-65",
        className
      )}
      {...props}
    >
      <div className={cn("flex min-w-0", isCompact ? "items-center gap-2.5" : "items-start gap-3")}>
        {!isCompact && (
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-foreground">
            <Plug className="h-4 w-4" />
          </div>
        )}
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {isCompact && (
              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", meta.dot)} />
            )}
            <span className="truncate font-mono text-xs font-medium text-foreground">
              {name}
            </span>
            <span className="rounded border border-border bg-background px-1.5 py-0 font-mono text-[10px] uppercase text-muted-foreground">
              {transport}
            </span>
            {isCompact && (
              <span className="font-mono text-[11px] text-muted-foreground">
                {toolCount} tool{toolCount === 1 ? "" : "s"}
              </span>
            )}
          </div>
          {!isCompact && description && (
            <p className="text-xs leading-5 text-muted-foreground">
              {description}
            </p>
          )}
          {!isCompact && (
            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                <span>{meta.label}</span>
              </span>
              <span className="font-mono">
                {toolCount} tool{toolCount === 1 ? "" : "s"}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {onReconnect && (
          <button
            type="button"
            onClick={onReconnect}
            aria-label={`Reconnect ${name}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        )}
        {onToggle && (
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={`Toggle ${name}`}
            onClick={() => onToggle(!enabled)}
            className={cn(
              "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent transition-colors",
              enabled ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "block h-4 w-4 rounded-full bg-background transition-transform",
                enabled ? "translate-x-4" : "translate-x-0.5"
              )}
            />
          </button>
        )}
      </div>
    </div>
  );
}

export default McpServerCard;
