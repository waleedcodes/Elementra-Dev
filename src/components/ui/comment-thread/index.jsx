"use client";

import React, { useState } from "react";
import { Check, Reply } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  default: "rounded-lg border border-border bg-card p-4",
  compact: "rounded-md border border-border bg-background p-3",
  minimal: "border-b border-border py-3 last:border-b-0",
  bordered: "rounded-lg border border-border border-l-2 border-l-primary bg-card p-4",
};

/**
 * CommentThread — Review or discussion thread with nested replies,
 * resolve state, and inline reply input.
 * Variants: default | compact | minimal | bordered
 */
export function CommentThread({
  comment,
  onReply,
  onResolve,
  resolved = false,
  variant = "default",
  className,
  ...props
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const isCompact = variant === "compact";

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onReply?.(text);
    setDraft("");
    setReplyOpen(false);
  };

  return (
    <div
      className={cn(
        "w-full",
        VARIANTS[variant] || VARIANTS.default,
        resolved && "opacity-70",
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "flex shrink-0 items-center justify-center rounded-full border border-border bg-muted font-mono font-semibold text-foreground",
              isCompact ? "h-5 w-5 text-[9px]" : "h-6 w-6 text-[10px]"
            )}
          >
            {comment?.initials || comment?.author?.slice(0, 2).toUpperCase() || "U"}
          </span>
          <span className="text-xs font-medium text-foreground">
            {comment?.author}
          </span>
          {comment?.timestamp && (
            <span className="font-mono text-[11px] text-muted-foreground">
              {comment.timestamp}
            </span>
          )}
        </div>

        {onResolve && (
          <button
            type="button"
            onClick={onResolve}
            className="inline-flex h-6 items-center gap-1 rounded border border-border bg-background px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Check className="h-3 w-3" />
            {resolved ? "Resolved" : "Resolve"}
          </button>
        )}
      </div>

      <p
        className={cn(
          "text-foreground",
          isCompact ? "mt-2 text-xs leading-5" : "mt-2.5 text-sm leading-6"
        )}
      >
        {comment?.body}
      </p>

      {comment?.replies?.length > 0 && (
        <div
          className={cn(
            "border-l border-border pl-3.5",
            isCompact ? "mt-2 space-y-2" : "mt-3 space-y-3"
          )}
        >
          {comment.replies.map((reply, i) => (
            <div key={reply.id || i} className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-medium text-foreground">{reply.author}</span>
                {reply.timestamp && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {reply.timestamp}
                  </span>
                )}
              </div>
              <p className="text-xs leading-5 text-muted-foreground">{reply.body}</p>
            </div>
          ))}
        </div>
      )}

      {onReply && (
        <div className="mt-3 border-t border-border/60 pt-2.5">
          {replyOpen ? (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a reply..."
                className="h-8 flex-1 rounded-md border border-border bg-background px-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <button
                type="submit"
                className="h-8 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                Reply
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setReplyOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <Reply className="h-3.5 w-3.5" />
              Reply
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default CommentThread;
