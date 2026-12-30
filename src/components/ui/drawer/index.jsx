"use client";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

const DrawerContext = React.createContext({});

export function Drawer({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  position = "bottom",
  children,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <DrawerContext.Provider value={{ open, setOpen, position }}>
      {children}
    </DrawerContext.Provider>
  );
}

export function DrawerTrigger({ asChild, children, className, ...props }) {
  const { setOpen } = React.useContext(DrawerContext);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...children.props,
      onClick: (e) => {
        children.props.onClick?.(e);
        setOpen(true);
      },
    });
  }
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      onClick={() => setOpen(true)}
      {...props}
    >
      {children}
    </button>
  );
}

export function DrawerContent({ position: positionProp, className, children, ...props }) {
  const { open, setOpen, position: ctxPosition } = React.useContext(DrawerContext);
  const position = positionProp || ctxPosition || "bottom";
  const [mounted, setMounted] = useState(false);
  const panelRef = React.useRef(null);
  const previousFocusRef = React.useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || typeof document === "undefined") return;
    if (open) {
      previousFocusRef.current = document.activeElement;
      panelRef.current?.focus({ preventScroll: true });
    } else if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
      previousFocusRef.current.focus({ preventScroll: true });
      previousFocusRef.current = null;
    }
  }, [open, mounted]);

  if (!mounted || typeof document === "undefined") return null;

  const panelPosClasses = {
    bottom: cn(
      "bottom-0 left-0 right-0 max-h-[90dvh] rounded-t-2xl border-t",
      open ? "translate-y-0" : "translate-y-full"
    ),
    top: cn(
      "top-0 left-0 right-0 max-h-[90dvh] rounded-b-2xl border-b",
      open ? "translate-y-0" : "-translate-y-full"
    ),
    right: cn(
      "top-0 bottom-0 right-0 w-full max-w-md border-l",
      open ? "translate-x-0" : "translate-x-full"
    ),
    left: cn(
      "top-0 bottom-0 left-0 w-full max-w-md border-r",
      open ? "translate-x-0" : "-translate-x-full"
    ),
  };

  return createPortal(
    <div
      aria-modal="true"
      aria-hidden={!open}
      role="dialog"
      className={cn(
        "fixed inset-0 z-50",
        open ? "pointer-events-auto visible" : "pointer-events-none invisible"
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={() => setOpen(false)}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "absolute flex flex-col border-border bg-card text-card-foreground shadow-2xl transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          panelPosClasses[position] || panelPosClasses.bottom,
          className
        )}
        {...props}
      >
        {(position === "bottom" || position === "top") && <DrawerHandle />}
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body
  );
}

export function DrawerHandle({ className, ...props }) {
  return (
    <div
      className={cn("flex cursor-grab justify-center pb-1 pt-3 active:cursor-grabbing", className)}
      {...props}
    >
      <div className="h-1 w-10 rounded-full bg-muted-foreground/30" />
    </div>
  );
}

export function DrawerHeader({ className, children, ...props }) {
  return <div className={cn("px-6 pb-2 pt-4", className)} {...props}>{children}</div>;
}

export function DrawerTitle({ className, children, ...props }) {
  return <h2 className={cn("text-lg font-semibold text-foreground", className)} {...props}>{children}</h2>;
}

export function DrawerDescription({ className, children, ...props }) {
  return <p className={cn("mt-1 text-sm leading-relaxed text-muted-foreground", className)} {...props}>{children}</p>;
}

export function DrawerFooter({ className, children, ...props }) {
  return (
    <div
      className={cn("mt-auto flex flex-col gap-3 border-t border-border px-6 py-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function DrawerClose({ asChild, children, className, ...props }) {
  const { setOpen } = React.useContext(DrawerContext);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ...children.props,
      onClick: (e) => {
        children.props.onClick?.(e);
        setOpen(false);
      },
    });
  }
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      onClick={() => setOpen(false)}
      {...props}
    >
      {children}
    </button>
  );
}

export default Drawer;
