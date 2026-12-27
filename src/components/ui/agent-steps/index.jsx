"use client";

import React from "react";
import { Check, Circle, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_SIZES = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
};

const RAIL_OFFSETS = {
  sm: "left-[9px] top-5",
  md: "left-[11px] top-6",
};

function StepIcon({ status, size = "md" }) {
  return (
    <span
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-center rounded-full border text-[11px]",
        ICON_SIZES[size] || ICON_SIZES.md,
        status === "completed" &&
          "border-foreground bg-foreground text-background",
        status === "active" &&
          "border-primary bg-background text-primary",
        status === "failed" &&
          "border-destructive bg-destructive/10 text-destructive",
        status === "pending" &&
          "border-border bg-background text-muted-foreground"
      )}
    >
      {status === "completed" && <Check className="h-3 w-3" strokeWidth={2.5} />}
      {status === "active" && <Loader2 className="h-3 w-3 animate-spin" />}
      {status === "failed" && <X className="h-3 w-3" />}
      {status === "pending" && <Circle className="h-2 w-2 fill-current opacity-50" />}
    </span>
  );
}

/**
 * AgentSteps — Execution plan / trace for multi-step AI agent workflows.
 * Variants: default | compact | bordered | horizontal
 * Sizes: sm | md
 */
export function AgentSteps({
  steps = [],
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  if (variant === "horizontal") {
    return (
      <ol
        className={cn("flex w-full items-start gap-0 overflow-x-auto", className)}
        {...props}
      >
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const status = step.status || "pending";

          return (
            <li
              key={step.id || `${step.title}-${index}`}
              className="relative flex min-w-[120px] flex-1 flex-col items-start pr-3 last:pr-0"
            >
              <div className="flex w-full items-center">
                <StepIcon status={status} size={size} />
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "ml-2 h-px flex-1",
                      status === "completed" ? "bg-foreground/35" : "bg-border"
                    )}
                  />
                )}
              </div>
              <div className="mt-2 min-w-0 space-y-0.5 pr-2">
                <p
                  className={cn(
                    "font-medium leading-4",
                    size === "sm" ? "text-xs" : "text-[13px]",
                    status === "pending" ? "text-muted-foreground" : "text-foreground"
                  )}
                >
                  {step.title}
                </p>
                {step.duration && (
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {step.duration}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  if (variant === "bordered") {
    return (
      <ol className={cn("w-full space-y-2", className)} {...props}>
        {steps.map((step, index) => {
          const status = step.status || "pending";
          return (
            <li
              key={step.id || `${step.title}-${index}`}
              className={cn(
                "flex items-start gap-3 rounded-lg border bg-card transition-colors",
                size === "sm" ? "px-3 py-2" : "px-3.5 py-2.5",
                status === "active"
                  ? "border-primary/50"
                  : status === "failed"
                    ? "border-destructive/40"
                    : "border-border"
              )}
            >
              <div className="mt-0.5">
                <StepIcon status={status} size={size} />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p
                    className={cn(
                      "font-medium",
                      size === "sm" ? "text-xs" : "text-sm",
                      status === "pending" ? "text-muted-foreground" : "text-foreground"
                    )}
                  >
                    {step.title}
                  </p>
                  {step.duration && (
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      {step.duration}
                    </span>
                  )}
                </div>
                {step.description && (
                  <p className="text-xs leading-5 text-muted-foreground">
                    {step.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  const isCompact = variant === "compact";

  return (
    <ol className={cn("w-full space-y-0", className)} {...props}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const status = step.status || "pending";

        return (
          <li
            key={step.id || `${step.title}-${index}`}
            className={cn(
              "relative flex gap-3 last:pb-0",
              isCompact ? "pb-2.5" : "pb-4"
            )}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-0 w-px",
                  RAIL_OFFSETS[size] || RAIL_OFFSETS.md,
                  status === "completed" ? "bg-foreground/30" : "bg-border"
                )}
              />
            )}

            <div className="mt-0.5">
              <StepIcon status={status} size={isCompact ? "sm" : size} />
            </div>

            <div className="min-w-0 flex-1 space-y-0.5 pt-0.5">
              <div className="flex items-baseline justify-between gap-2">
                <p
                  className={cn(
                    "font-medium",
                    isCompact || size === "sm" ? "text-xs" : "text-sm",
                    status === "pending" ? "text-muted-foreground" : "text-foreground"
                  )}
                >
                  {step.title}
                </p>
                {step.duration && (
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                    {step.duration}
                  </span>
                )}
              </div>
              {step.description && !isCompact && (
                <p className="text-xs leading-5 text-muted-foreground">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default AgentSteps;
