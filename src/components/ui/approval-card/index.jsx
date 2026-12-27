"use client";

import React, { useState } from "react";
import { Check, ShieldAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

const RISK_STYLES = {
  low: "border-border bg-muted/50 text-muted-foreground",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  high: "border-destructive/30 bg-destructive/10 text-destructive",
};

/**
 * ApprovalCard — Human-in-the-loop confirmation card with
 * variants (default, compact, inline) for sensitive AI agent actions.
 */
export function ApprovalCard({
  title = "Action requires approval",
  description,
  command,
  variant = "default",
  risk = "medium",
  approveLabel = "Approve",
  denyLabel = "Deny",
  onApprove,
  onDeny,
  onAlwaysAllow,
  status: controlledStatus,
  className,
  ...props
}) {
  const [internalStatus, setInternalStatus] = useState("pending");
  const status = controlledStatus || internalStatus;

  const handleDecision = (next, cb) => {
    if (!controlledStatus) setInternalStatus(next);
    cb?.();
  };

  if (variant === "inline") {
    return (
      <div
        className={cn(
          "flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs",
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 items-center gap-2">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-foreground/80" />
          <span className="truncate font-medium text-foreground">{title}</span>
          {command && (
            <code className="hidden truncate rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
              {command}
            </code>
          )}
        </div>
        {status === "pending" ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleDecision("denied", onDeny)}
              className="h-6 rounded border border-border bg-background px-2 text-[11px] font-medium text-foreground hover:bg-muted"
            >
              {denyLabel}
            </button>
            <button
              type="button"
              onClick={() => handleDecision("approved", onApprove)}
              className="h-6 rounded bg-foreground px-2 text-[11px] font-medium text-background hover:opacity-85"
            >
              {approveLabel}
            </button>
          </div>
        ) : (
          <span className="font-mono text-[11px] text-muted-foreground capitalize">
            {status}
          </span>
        )}
      </div>
    );
  }

  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border border-border bg-card",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-start justify-between gap-3",
          isCompact ? "p-3" : "p-4"
        )}
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-foreground/80" />
          <div className="min-w-0 space-y-1">
            <h4 className={cn("font-medium text-foreground", isCompact ? "text-xs" : "text-sm")}>
              {title}
            </h4>
            {description && (
              <p className="text-xs leading-5 text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase",
            RISK_STYLES[risk] || RISK_STYLES.medium
          )}
        >
          {risk}
        </span>
      </div>

      {command && (
        <div
          className={cn(
            "overflow-x-auto rounded-md border border-border bg-muted/50 px-3 py-2",
            isCompact ? "mx-3 mb-3" : "mx-4 mb-4"
          )}
        >
          <pre className="font-mono text-xs text-foreground">
            <code>{command}</code>
          </pre>
        </div>
      )}

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/20",
          isCompact ? "px-3 py-2" : "px-4 py-2.5"
        )}
      >
        {status === "pending" ? (
          <>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleDecision("approved", onApprove)}
                className="inline-flex h-7 items-center gap-1.5 rounded-md bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-85"
              >
                <Check className="h-3.5 w-3.5" />
                {approveLabel}
              </button>
              <button
                type="button"
                onClick={() => handleDecision("denied", onDeny)}
                className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <X className="h-3.5 w-3.5" />
                {denyLabel}
              </button>
            </div>
            {onAlwaysAllow && (
              <button
                type="button"
                onClick={() => handleDecision("allowed", onAlwaysAllow)}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Always allow
              </button>
            )}
          </>
        ) : (
          <div className="flex w-full items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              {status === "denied" ? (
                <>
                  <X className="h-3.5 w-3.5 text-destructive" />
                  Action denied
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {status === "allowed" ? "Always allowed" : "Approved"}
                </>
              )}
            </span>
            {!controlledStatus && (
              <button
                type="button"
                onClick={() => setInternalStatus("pending")}
                className="text-muted-foreground hover:text-foreground"
              >
                Reset
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ApprovalCard;
