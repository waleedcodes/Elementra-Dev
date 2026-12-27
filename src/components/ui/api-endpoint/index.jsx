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

/**
 * ApiEndpoint — REST / HTTP route signature bar with method badge,
 * monospace path, optional auth indicator, and copy action.
 */
export function ApiEndpoint({
  method = "GET",
  path = "/",
  description,
  auth = false,
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const upper = String(method).toUpperCase();

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${upper} ${path}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        "w-full rounded-lg border border-border bg-card px-3.5 py-2.5",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide",
              METHOD_STYLES[upper] || "border-border bg-muted text-foreground"
            )}
          >
            {upper}
          </span>
          <code className="truncate font-mono text-[13px] text-foreground">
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
      {description && (
        <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export default ApiEndpoint;
