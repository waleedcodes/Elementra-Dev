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
 */
export function FeedbackBar({
  reasons = DEFAULT_REASONS,
  onSubmit,
  label = "Was this helpful?",
  className,
  ...props
}) {
  const [rating, setRating] = useState(null);
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);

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
    <div className={cn("w-full space-y-2.5", className)} {...props}>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{label}</span>
        <button
          type="button"
          aria-label="Helpful"
          onClick={() => handleRate("up")}
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-md border border-border transition-colors hover:bg-muted hover:text-foreground",
            rating === "up" && "bg-muted text-foreground"
          )}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Not helpful"
          onClick={() => handleRate("down")}
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-md border border-border transition-colors hover:bg-muted hover:text-foreground",
            rating === "down" && "border-foreground bg-muted text-foreground"
          )}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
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
                  "rounded-md border px-2.5 py-1 text-xs transition-colors",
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
            className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
}

export default FeedbackBar;
