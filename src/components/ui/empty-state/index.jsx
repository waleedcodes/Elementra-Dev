"use client";

import React from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  dashed: "rounded-lg border border-dashed border-border bg-muted/15",
  solid: "rounded-lg border border-border bg-card",
  plain: "bg-transparent",
};

const SIZES = {
  sm: "px-4 py-7",
  md: "px-6 py-12",
  lg: "px-8 py-16",
};

/**
 * EmptyState — Quiet zero-data placeholder with variants (dashed, solid, plain),
 * sizes (sm, md, lg), icon, title, short guidance, and action slots.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title = "No items yet",
  description,
  action,
  variant = "dashed",
  size = "md",
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center text-center",
        VARIANTS[variant] || VARIANTS.dashed,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-4 flex items-center gap-2">{action}</div>}
    </div>
  );
}

export default EmptyState;
