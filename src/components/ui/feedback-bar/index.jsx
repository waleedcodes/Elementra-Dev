"use client";

import React, { useState } from "react";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_REASONS = [
  "Inaccurate",
  "Incomplete",
  "Wrong format",
  "Outdated",
];

/**
 * FeedbackBar — Inline response evaluation strip with thumbs rating
 * and expandable reason chips for AI quality / eval collection.
 * Variants: default | compact | bordered | pill
 */
export function FeedbackBar({
  reasons = DEFAULT_REASONS,
  onSubmit,
  label = "Was this helpful?",
  variant = "default",
  className,
  ...props
}) {
  const [rating, setRating] = useState(null);
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const isCompact = variant === "compact";
  const isPill = variant === "pill";
  const isBordered = variant === "bordered";

  const toggleReason = (reason) => {
    setSelected((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleRate = (value) => {
    setRating(value);
    if (value === "up") {
      setSubmitted(true);
      onSubmit?.({ rating: "up", reasons: [] });
    } else {
      setSubmitted(false);
    }
  };

  const handleSendDetails = () => {
    setSubmitted(true);
    onSubmit?.({ rating: "down", reasons: selected });
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
          isBordered && "rounded-lg border border-border bg-card px-3.5 py-2",
          className
        )}
        {...props}
      >
        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span>Thanks for the feedback</span>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setRating(null);
            setSelected([]);
          }}
          className="ml-1 underline underline-offset-2 hover:text-foreground"
        >
          Undo
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "space-y-2.5",
        isBordered ? "w-full rounded-lg border border-border bg-card p-3.5" : "w-full",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center gap-2 text-xs text-muted-foreground",
          isPill && "inline-flex rounded-full border border-border bg-background py-1 pl-3 pr-1.5"
        )}
      >
        {!isCompact && <span>{label}</span>}
        <button
          type="button"
          aria-label="Helpful"
          onClick={() => handleRate("up")}
          className={cn(
            "inline-flex items-center justify-center border border-border transition-colors hover:bg-muted hover:text-foreground",
            isPill ? "h-6 w-6 rounded-full" : isCompact ? "h-6 w-6 rounded" : "h-7 w-7 rounded-md",
            rating === "up" && "bg-muted text-foreground"
          )}
        >
          <ThumbsUp className={isCompact || isPill ? "h-3 w-3" : "h-3.5 w-3.5"} />
        </button>
        <button
          type="button"
          aria-label="Not helpful"
          onClick={() => handleRate("down")}
          className={cn(
            "inline-flex items-center justify-center border border-border transition-colors hover:bg-muted hover:text-foreground",
            isPill ? "h-6 w-6 rounded-full" : isCompact ? "h-6 w-6 rounded" : "h-7 w-7 rounded-md",
            rating === "down" && "border-foreground bg-muted text-foreground"
          )}
        >
          <ThumbsDown className={isCompact || isPill ? "h-3 w-3" : "h-3.5 w-3.5"} />
        </button>
      </div>

      {rating === "down" && (
        <div className="flex flex-wrap items-center gap-1.5">
          {reasons.map((reason) => {
            const active = selected.includes(reason);
            return (
              <button
                key={reason}
                type="button"
                onClick={() => toggleReason(reason)}
                className={cn(
                  "border px-2.5 py-1 text-xs transition-colors",
                  isPill ? "rounded-full" : "rounded-md",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                {reason}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleSendDetails}
            className={cn(
              "bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90",
              isPill ? "rounded-full" : "rounded-md"
            )}
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}

export default FeedbackBar;
