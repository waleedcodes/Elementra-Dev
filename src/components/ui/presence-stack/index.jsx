"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * PresenceStack — Live multiplayer collaborator stack showing online avatars,
 * overflow count, and active viewing / editing label.
 */
export function PresenceStack({
  users = [],
  max = 4,
  label,
  className,
  ...props
}) {
  const visible = users.slice(0, max);
  const overflow = Math.max(0, users.length - max);

  return (
    <div
      className={cn("inline-flex items-center gap-2.5 text-xs", className)}
      {...props}
    >
      <div className="flex items-center -space-x-2">
        {visible.map((user, i) => (
          <span
            key={user.id || user.name || i}
            title={user.status ? `${user.name} (${user.status})` : user.name}
            className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted font-mono text-[10px] font-semibold text-foreground"
          >
            {user.initials || user.name?.slice(0, 2).toUpperCase() || "•"}
            <span
              className={cn(
                "absolute bottom-0 right-0 h-2 w-2 rounded-full border border-background",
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
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted font-mono text-[10px] font-medium text-muted-foreground">
            +{overflow}
          </span>
        )}
      </div>

      <span className="text-muted-foreground">
        {label || `${users.length} active`}
      </span>
    </div>
  );
}

export default PresenceStack;
