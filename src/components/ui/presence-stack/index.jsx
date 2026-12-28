"use client";

import React from "react";
import { cn } from "@/lib/utils";

const AVATAR_SIZES = {
  sm: "h-6 w-6 text-[9px]",
  md: "h-7 w-7 text-[10px]",
  lg: "h-9 w-9 text-xs",
};

const DOT_SIZES = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
};

/**
 * PresenceStack — Live multiplayer collaborator stack showing online avatars,
 * overflow count, and active viewing / editing label.
 * Variants: default | pill | compact
 * Sizes: sm | md | lg
 */
export function PresenceStack({
  users = [],
  max = 4,
  label,
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const visible = users.slice(0, max);
  const overflow = Math.max(0, users.length - max);
  const isCompact = variant === "compact";
  const isPill = variant === "pill";
  const resolvedSize = isCompact ? "sm" : size;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-xs",
        isPill && "rounded-full border border-border bg-background py-1 pl-1.5 pr-3",
        className
      )}
      {...props}
    >
      <div className="flex items-center -space-x-2">
        {visible.map((user, i) => (
          <span
            key={user.id || user.name || i}
            title={user.status ? `${user.name} (${user.status})` : user.name}
            className={cn(
              "relative flex items-center justify-center rounded-full border-2 border-background bg-muted font-mono font-semibold text-foreground",
              AVATAR_SIZES[resolvedSize] || AVATAR_SIZES.md
            )}
          >
            {user.initials || user.name?.slice(0, 2).toUpperCase() || "•"}
            <span
              className={cn(
                "absolute bottom-0 right-0 rounded-full border border-background",
                DOT_SIZES[resolvedSize] || DOT_SIZES.md,
                user.status === "editing"
                  ? "bg-primary"
                  : user.status === "idle"
                    ? "bg-amber-500"
                    : "bg-emerald-500"
              )}
            />
          </span>
        ))}
        {overflow > 0 && (
          <span
            className={cn(
              "flex items-center justify-center rounded-full border-2 border-background bg-muted font-mono font-medium text-muted-foreground",
              AVATAR_SIZES[resolvedSize] || AVATAR_SIZES.md
            )}
          >
            +{overflow}
          </span>
        )}
      </div>

      {!isCompact && (
        <span className="text-muted-foreground">
          {label || `${users.length} active`}
        </span>
      )}
    </div>
  );
}

export default PresenceStack;
