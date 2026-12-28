"use client";

import React, { useState } from "react";
import { Check, Copy, RotateCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

const SURFACE_VARIANTS = {
  default: {
    user: "rounded-lg border border-border bg-muted/60 px-3.5 py-2.5",
    assistant: "space-y-2 py-0.5",
  },
  bubble: {
    user: "rounded-2xl rounded-tr-sm bg-foreground text-background px-4 py-2.5",
    assistant: "rounded-2xl rounded-tl-sm border border-border bg-muted/35 px-4 py-2.5",
  },
  compact: {
    user: "rounded-md bg-muted/50 px-2.5 py-1.5",
    assistant: "py-0.5",
  },
  bordered: {
    user: "rounded-lg border border-border bg-background px-3.5 py-2.5 border-l-2 border-l-primary",
    assistant: "rounded-lg border border-border bg-card px-3.5 py-2.5",
  },
};

const SIZE_CLASSES = {
  sm: "text-xs leading-5",
  md: "text-sm leading-6",
};

/**
 * ChatMessage — Structured user or assistant message block with
 * variant styles (default, bubble, compact, bordered), sizes, and action bar.
 */
export function ChatMessage({
  role = "assistant",
  variant = "default",
  size = "md",
  author,
  timestamp,
  content,
  children,
  isStreaming = false,
  copyText,
  onRegenerate,
  onFeedback,
  avatar,
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const isUser = role === "user";
  const styles = SURFACE_VARIANTS[variant] || SURFACE_VARIANTS.default;
  const isCompact = variant === "compact";
  const body = children ?? content;

  const handleCopy = () => {
    const text =
      copyText ?? (typeof body === "string" ? body : "");
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleFeedback = (value) => {
    const next = feedback === value ? null : value;
    setFeedback(next);
    onFeedback?.(next);
  };

  return (
    <div
      className={cn(
        "group flex w-full",
        isCompact ? "gap-2" : "gap-3",
        isUser && variant !== "compact" ? "justify-end" : "justify-start",
        className
      )}
      {...props}
    >
      {(!isUser || isCompact) && (
        <div
          className={cn(
            "mt-0.5 flex shrink-0 items-center justify-center rounded-md border border-border font-mono font-semibold",
            isCompact ? "h-5 w-5 text-[9px]" : "h-7 w-7 text-[11px]",
            isUser
              ? "bg-background text-muted-foreground"
              : "bg-muted/50 text-foreground"
          )}
        >
          {avatar || (isUser ? "U" : "AI")}
        </div>
      )}

      <div
        className={cn(
          "min-w-0 space-y-1.5",
          isCompact ? "flex-1" : "max-w-[85%]",
          isUser && !isCompact && "flex flex-col items-end"
        )}
      >
        {(author || timestamp) && (
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            {author && <span className="font-medium text-foreground">{author}</span>}
            {timestamp && <span className="font-mono">{timestamp}</span>}
          </div>
        )}

        <div
          className={cn(
            SIZE_CLASSES[size] || SIZE_CLASSES.md,
            !(isUser && variant === "bubble") && "text-foreground",
            isUser ? styles.user : styles.assistant
          )}
        >
          {body}
          {isStreaming && (
            <span
              className="ml-1 inline-block h-3.5 w-[2px] align-middle bg-current animate-pulse"
              aria-label="Generating response"
            />
          )}
        </div>

        {!isUser && !isStreaming && (copyText || typeof body === "string" || onRegenerate || onFeedback) && (
          <div className="flex items-center gap-0.5 pt-0.5 text-muted-foreground">
            {(copyText || typeof body === "string") && (
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy message"
                className="inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            )}
            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                aria-label="Regenerate response"
                className="inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted hover:text-foreground"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}
            {onFeedback && (
              <>
                <button
                  type="button"
                  onClick={() => handleFeedback("up")}
                  aria-label="Helpful"
                  className={cn(
                    "inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted",
                    feedback === "up" && "bg-muted text-foreground"
                  )}
                >
                  <ThumbsUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFeedback("down")}
                  aria-label="Not helpful"
                  className={cn(
                    "inline-flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-muted",
                    feedback === "down" && "bg-muted text-foreground"
                  )}
                >
                  <ThumbsDown className="h-3 w-3" />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {isUser && !isCompact && (
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-[11px] font-medium text-muted-foreground">
          {avatar || "U"}
        </div>
      )}
    </div>
  );
}

export default ChatMessage;
