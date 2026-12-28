"use client";

import React, { useState } from "react";
import { Check, Copy, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const METHOD_STYLES = {
  GET: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  POST: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
  PUT: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  PATCH: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  DELETE: "border-destructive/30 bg-destructive/10 text-destructive",
};

const METHOD_BORDERS = {
  GET: "border-l-emerald-500",
  POST: "border-l-blue-500",
  PUT: "border-l-amber-500",
  PATCH: "border-l-amber-500",
  DELETE: "border-l-destructive",
};

/**
 * ApiEndpoint — REST / HTTP route signature bar with method badge,
 * monospace path, optional auth indicator, and copy action.
 * Variants: default | compact | minimal | bordered
 * Sizes: sm | md
 */
export function ApiEndpoint({
  method = "GET",
  path = "/",
  description,
  auth = false,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const upper = String(method).toUpperCase();
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${upper} ${path}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "w-full",
        isMinimal && "border-b border-border py-2 last:border-b-0",
        isCompact && "rounded-md border border-border bg-background px-2.5 py-1.5",
        variant === "bordered" &&
          cn(
            "rounded-lg border border-border border-l-2 bg-card px-3.5 py-2.5",
            METHOD_BORDERS[upper] || "border-l-border"
          ),
        variant === "default" && "rounded-lg border border-border bg-card px-3.5 py-2.5",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "shrink-0 rounded border font-mono font-semibold tracking-wide",
              size === "sm" || isCompact ? "px-1 py-0 text-[9px]" : "px-1.5 py-0.5 text-[10px]",
              METHOD_STYLES[upper] || "border-border bg-muted text-foreground"
            )}
          >
            {upper}
          </span>
          <code
            className={cn(
              "truncate font-mono text-foreground",
              size === "sm" || isCompact ? "text-xs" : "text-[13px]"
            )}
          >
            {path}
          </code>
          {auth && (
            <span
              title="Authentication required"
              className="hidden shrink-0 items-center gap-1 font-mono text-[10px] text-muted-foreground sm:inline-flex"
            >
              <Lock className="h-3 w-3" />
              Auth
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy endpoint"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
      {description && !isCompact && (
        <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export default ApiEndpoint;
