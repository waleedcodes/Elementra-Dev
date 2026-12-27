"use client";

import React from "react";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const PRIORITY_STYLES = {
  low: "bg-muted-foreground/40",
  medium: "bg-amber-500",
  high: "bg-primary",
  urgent: "bg-destructive",
};

const PRIORITY_BORDERS = {
  low: "border-l-muted-foreground/40",
  medium: "border-l-amber-500",
  high: "border-l-primary",
  urgent: "border-l-destructive",
};

/**
 * KanbanCard — Compact issue / task card with key ID, priority indicator,
 * labels, assignee initials, and optional due date.
 * Variants: default | compact | minimal | priority
 * Sizes: sm | md
 */
export function KanbanCard({
  id,
  title,
  priority = "medium",
  tags = [],
  assignee,
  dueDate,
  onClick,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  if (variant === "minimal") {
    return (
      <div
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        className={cn(
          "flex w-full items-center justify-between gap-3 border-b border-border py-2.5 text-left transition-colors last:border-b-0",
          onClick && "cursor-pointer hover:bg-muted/30 px-2 -mx-2 rounded",
          className
        )}
        {...props}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              "h-2 w-2 shrink-0 rounded-full",
              PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
            )}
            title={`Priority: ${priority}`}
          />
          {id && (
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
              {id}
            </span>
          )}
          <span className="truncate text-sm font-medium text-foreground">{title}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {dueDate && (
            <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
              {dueDate}
            </span>
          )}
          {assignee && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border bg-muted font-mono text-[9px] font-semibold text-foreground">
              {assignee}
            </span>
          )}
        </div>
      </div>
    );
  }

  const isCompact = variant === "compact";
  const isPriority = variant === "priority";

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "w-full rounded-lg border border-border bg-card text-left transition-colors",
        isCompact || size === "sm" ? "space-y-1.5 p-2.5" : "space-y-2.5 p-3.5",
        isPriority && cn("border-l-2", PRIORITY_BORDERS[priority] || PRIORITY_BORDERS.medium),
        onClick && "cursor-pointer hover:bg-muted/40",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-mono">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
            )}
            title={`Priority: ${priority}`}
          />
          {id}
        </span>
        {assignee && (
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border bg-muted font-mono text-[9px] font-semibold text-foreground">
            {assignee}
          </span>
        )}
      </div>

      <h4
        className={cn(
          "font-medium text-foreground",
          isCompact || size === "sm" ? "text-xs leading-4" : "text-sm leading-5"
        )}
      >
        {title}
      </h4>

      {!isCompact && (tags.length > 0 || dueDate) && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-muted/40 px-1.5 py-0 font-mono text-[10px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          {dueDate && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {dueDate}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default KanbanCard;
