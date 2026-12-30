"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function PricingCard({
  name = "Pro",
  description = "For growing teams shipping fast.",
  price = "$29",
  period = "/month",
  badge,
  features = [],
  ctaLabel = "Get started",
  onSelect,
  popular = false,
  disabled = false,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between rounded-2xl border p-6 transition-shadow",
        popular
          ? "border-primary/50 bg-card shadow-lg ring-1 ring-primary/20"
          : "border-border bg-card shadow-xs",
        className
      )}
      {...props}
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {name}
            </h3>
            {badge && (
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                  popular
                    ? "border-primary/30 bg-primary/10 text-primary"
                    : "border-border bg-muted text-muted-foreground"
                )}
              >
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold tracking-tight text-foreground">
            {price}
          </span>
          {period && (
            <span className="text-xs font-medium text-muted-foreground">
              {period}
            </span>
          )}
        </div>

        {features.length > 0 && (
          <ul className="space-y-2.5 border-t border-border pt-5">
            {features.map((feat, idx) => {
              const text = typeof feat === "string" ? feat : feat.label;
              const included = typeof feat === "string" ? true : feat.included !== false;
              return (
                <li
                  key={idx}
                  className={cn(
                    "flex items-start gap-2.5 text-sm",
                    included ? "text-foreground" : "text-muted-foreground/50 line-through"
                  )}
                >
                  <Check
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      included ? "text-primary" : "text-muted-foreground/40"
                    )}
                  />
                  <span>{text}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onSelect}
        className={cn(
          "mt-6 inline-flex h-10 w-full items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          "disabled:cursor-not-allowed disabled:opacity-50",
          popular
            ? "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90"
            : "border border-border bg-muted/70 text-foreground hover:bg-muted"
        )}
      >
        {ctaLabel}
      </button>
    </div>
  );
}

export default PricingCard;
