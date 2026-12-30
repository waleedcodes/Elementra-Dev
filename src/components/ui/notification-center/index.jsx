"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bell, Check, CheckCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function NotificationCenter({
  notifications: controlledItems,
  defaultNotifications = [],
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  align = "end",
  className,
  ...props
}) {
  const [internalItems, setInternalItems] = useState(defaultNotifications);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("all");
  const containerRef = useRef(null);

  const items =
    controlledItems !== undefined ? controlledItems : internalItems;

  const unreadCount = useMemo(
    () => items.filter((n) => !n.read).length,
    [items]
  );

  const visibleItems = useMemo(
    () => (tab === "unread" ? items.filter((n) => !n.read) : items),
    [items, tab]
  );

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleMarkRead = (id) => {
    if (controlledItems === undefined) {
      setInternalItems((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    }
    onMarkRead?.(id);
  };

  const handleMarkAllRead = () => {
    if (controlledItems === undefined) {
      setInternalItems((prev) => prev.map((n) => ({ ...n, read: true })));
    }
    onMarkAllRead?.();
  };

  const handleDismiss = (id) => {
    if (controlledItems === undefined) {
      setInternalItems((prev) => prev.filter((n) => n.id !== id));
    }
    onDismiss?.(id);
  };

  const typeDot = {
    info: "bg-sky-500",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-destructive",
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-block", className)}
      {...props}
    >
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-semibold text-primary-foreground">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className={cn(
            "absolute top-full z-50 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl sm:w-96",
            "animate-in fade-in-0 zoom-in-95 duration-150",
            align === "start" ? "left-0" : "right-0"
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                Notifications
              </span>
              {unreadCount > 0 && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
                  {unreadCount}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 border-b border-border bg-muted/30 px-3 py-1.5">
            {["all", "unread"].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                  tab === key
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {key}
                {key === "unread" ? ` (${unreadCount})` : ` (${items.length})`}
              </button>
            ))}
          </div>

          <div className="max-h-80 divide-y divide-border overflow-y-auto">
            {visibleItems.length === 0 ? (
              <div className="px-4 py-10 text-center text-xs text-muted-foreground">
                {tab === "unread"
                  ? "You are all caught up."
                  : "No notifications yet."}
              </div>
            ) : (
              visibleItems.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/40",
                    !item.read && "bg-primary/[0.03]"
                  )}
                >
                  <span
                    className={cn(
                      "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                      item.read
                        ? "bg-transparent"
                        : typeDot[item.type] || "bg-primary"
                    )}
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      {item.time && (
                        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                          {item.time}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                    {!item.read && (
                      <button
                        type="button"
                        aria-label="Mark as read"
                        onClick={() => handleMarkRead(item.id)}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Dismiss notification"
                      onClick={() => handleDismiss(item.id)}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationCenter;
