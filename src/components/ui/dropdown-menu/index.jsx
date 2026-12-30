"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

const DropdownMenuContext = React.createContext(null);

export function useDropdownMenu() {
  const ctx = React.useContext(DropdownMenuContext);
  if (!ctx) throw new Error("DropdownMenu components must be used within <DropdownMenu>");
  return ctx;
}

export function DropdownMenu({
  open: openProp,
  onOpenChange,
  align = "start",
  side = "bottom",
  offset = 8,
  children,
  className,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const triggerRef = useRef(null);
  const open = openProp !== undefined ? openProp : internalOpen;

  const setOpen = (v) => {
    if (openProp === undefined) setInternalOpen(v);
    onOpenChange?.(v);
  };

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen, align, side, offset, triggerRef }}>
      <div className={cn("relative inline-flex", className)}>{children}</div>
    </DropdownMenuContext.Provider>
  );
}

export function DropdownMenuTrigger({ asChild, children, className, ...props }) {
  const { open, setOpen, triggerRef } = useDropdownMenu();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: (node) => {
        triggerRef.current = node;
        if (typeof children.ref === "function") children.ref(node);
        else if (children.ref) children.ref.current = node;
      },
      onClick: (e) => {
        children.props?.onClick?.(e);
        setOpen(!open);
      },
      "aria-expanded": open,
      "aria-haspopup": "menu",
    });
  }

  return (
    <button
      type="button"
      ref={triggerRef}
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-haspopup="menu"
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...props}
    >
      {children || "Open"}
    </button>
  );
}

export function DropdownMenuContent({ children, className, style }) {
  const { open, setOpen, align, side, offset, triggerRef } = useDropdownMenu();
  const menuRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, minWidth: 180 });
  const id = useId();

  useEffect(() => {
    if (!open) return;
    function onDocKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    function onDocClick(e) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target) && !triggerRef.current?.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onDocKey);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("keydown", onDocKey);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, [open, setOpen, triggerRef]);

  useEffect(() => {
    if (!open || !triggerRef.current || typeof window === "undefined") return;
    const r = triggerRef.current.getBoundingClientRect();
    const minWidth = Math.max(180, r.width);
    const top = side === "top" ? r.top - offset : r.bottom + offset;
    let left = align === "end" ? r.right - minWidth : r.left;
    left = Math.max(8, Math.min(left, window.innerWidth - minWidth - 8));
    setCoords({ top, left, minWidth });
  }, [open, align, side, offset, triggerRef]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="menu"
      id={id}
      ref={menuRef}
      tabIndex={-1}
      className={cn(
        "fixed z-50 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl outline-none",
        "animate-in fade-in-0 zoom-in-95 duration-150",
        side === "top" && "-translate-y-full",
        className
      )}
      style={{ top: coords.top, left: coords.left, minWidth: coords.minWidth, ...style }}
    >
      {children}
    </div>,
    document.body
  );
}

export function DropdownMenuItem({
  children,
  inset,
  disabled = false,
  onSelect,
  className,
  ...props
}) {
  const { setOpen } = useDropdownMenu();

  return (
    <div
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={(e) => {
        if (disabled) return;
        onSelect?.(e);
        setOpen(false);
      }}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(e);
          setOpen(false);
        }
      }}
      className={cn(
        "flex cursor-pointer select-none items-center rounded-md px-2.5 py-1.5 text-sm text-popover-foreground outline-none transition-colors",
        "hover:bg-muted focus-visible:bg-muted",
        disabled && "pointer-events-none opacity-50",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function DropdownMenuSeparator() {
  return <div role="separator" className="my-1 h-px bg-border" />;
}

export function DropdownMenuLabel({ inset, className, children }) {
  return (
    <div
      className={cn(
        "px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
        inset && "pl-8",
        className
      )}
    >
      {children}
    </div>
  );
}

export default DropdownMenu;
