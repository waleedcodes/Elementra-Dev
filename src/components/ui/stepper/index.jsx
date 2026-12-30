"use client";

import React from "react";
import { AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stepper({
  steps = [],
  activeStep = 0,
  onStepChange,
  orientation = "horizontal",
  variant = "default",
  allowStepClick = false,
  className,
  ...props
}) {
  const isVertical = orientation === "vertical";

  const getStatus = (step, index) => {
    if (step.status) return step.status;
    if (index < activeStep) return "completed";
    if (index === activeStep) return "active";
    return "pending";
  };

  return (
    <ol
      aria-label="Progress steps"
      className={cn(
        "flex w-full",
        isVertical ? "flex-col gap-0" : "flex-row items-start justify-between gap-2",
        className
      )}
      {...props}
    >
      {steps.map((step, index) => {
        const status = getStatus(step, index);
        const isLast = index === steps.length - 1;
        const clickable =
          allowStepClick &&
          typeof onStepChange === "function" &&
          !step.disabled;

        const circleStyles = {
          completed: "border-primary bg-primary text-primary-foreground",
          active:
            "border-primary bg-primary/10 text-primary ring-4 ring-primary/15",
          error:
            "border-destructive bg-destructive/10 text-destructive ring-4 ring-destructive/15",
          pending: "border-border bg-card text-muted-foreground",
        };

        const indicatorSize = variant === "compact" ? "h-7 w-7 text-xs" : "h-8 w-8 text-xs";

        return (
          <li
            key={step.id ?? step.title ?? index}
            aria-current={status === "active" ? "step" : undefined}
            className={cn(
              "relative flex",
              isVertical ? "gap-3.5 pb-7 last:pb-0" : "flex-1 flex-col items-center text-center last:flex-none"
            )}
          >
            {/* Connector line */}
            {!isLast &&
              (isVertical ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-9 bottom-1 w-px transition-colors",
                    variant === "compact" ? "left-[13px]" : "left-[15px]",
                    status === "completed" ? "bg-primary" : "bg-border"
                  )}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[calc(50%+20px)] right-[calc(-50%+20px)] top-4 h-px transition-colors",
                    status === "completed" ? "bg-primary" : "bg-border"
                  )}
                />
              ))}

            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepChange(index)}
              className={cn(
                "relative z-10 inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-semibold transition-all",
                indicatorSize,
                circleStyles[status] || circleStyles.pending,
                clickable
                  ? "cursor-pointer hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                  : "cursor-default"
              )}
            >
              {status === "completed" ? (
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              ) : status === "error" ? (
                <AlertCircle className="h-3.5 w-3.5" />
              ) : (
                index + 1
              )}
            </button>

            <div
              className={cn(
                "min-w-0",
                isVertical ? "pt-0.5 text-left" : "mt-2.5 max-w-[140px]"
              )}
            >
              <div
                className={cn(
                  "text-sm font-medium leading-tight transition-colors",
                  status === "pending"
                    ? "text-muted-foreground"
                    : status === "error"
                    ? "text-destructive"
                    : "text-foreground"
                )}
              >
                {step.title}
              </div>
              {step.description && variant !== "compact" && (
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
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

export default Stepper;
