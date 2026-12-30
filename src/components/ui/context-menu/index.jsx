"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ContextMenuContext = React.createContext(null);

export function useContextMenu() {
  const context = React.useContext(ContextMenuContext);
  if (!context) throw new Error("ContextMenu components must be used within <ContextMenu>");
  return context;
}

export function ContextMenu({ open, onOpenChange, className, children, ...props }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const isOpen = open !== undefined ? open : internalOpen;

  const setIsOpen = (value) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };

  return (
    <ContextMenuContext.Provider value={{ isOpen, setIsOpen, coords, setCoords, triggerRef }}>
      <div className={cn("relative", className)} {...props}>
        {children}
      </div>
    </ContextMenuContext.Provider>
  );
}

export function ContextMenuTrigger({ asChild, children, className, ...props }) {
  const { setIsOpen, setCoords, triggerRef } = useContextMenu();

  const handleContextMenu = (e) => {
    e.preventDefault();
    const x = typeof window !== "undefined" ? Math.min(e.clientX, window.innerWidth - 200) : e.clientX;
    const y = typeof window !== "undefined" ? Math.min(e.clientY, window.innerHeight - 180) : e.clientY;
    setCoords({ top: Math.max(8, y), left: Math.max(8, x) });
    setIsOpen(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: (node) => {
        triggerRef.current = node;
        if (typeof children.ref === "function") children.ref(node);
        else if (children.ref) children.ref.current = node;
      },
      onContextMenu: (e) => {
        children.props?.onContextMenu?.(e);
        handleContextMenu(e);
      },
    });
  }

  return (
    <div
      ref={triggerRef}
      onContextMenu={handleContextMenu}
      className={cn("cursor-context-menu", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContextMenuContent({ children, className, ...props }) {
  const { isOpen, setIsOpen, coords, triggerRef } = useContextMenu();
  const contentRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!isOpen) return;
    function onDocKey(e) {
      if (e.key === "Escape") setIsOpen(false);
    }
    function onDocClick(e) {
      if (!contentRef.current) return;
      if (!contentRef.current.contains(e.target) && !triggerRef.current?.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", onDocKey);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("keydown", onDocKey);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, [isOpen, setIsOpen, triggerRef]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={contentRef}
      id={id}
      role="menu"
      tabIndex={-1}
      className={cn(
        "fixed z-50 min-w-[11rem] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl",
        "animate-in fade-in-0 zoom-in-95 duration-150",
        className
      )}
      style={{ top: coords.top, left: coords.left }}
      data-state="open"
      {...props}
    >
      {children}
    </div>,
    document.body
  );
}

export function ContextMenuItem({
  onSelect,
  disabled = false,
  inset = false,
  className,
  children,
  ...props
}) {
  const { setIsOpen } = useContextMenu();

  return (
    <div
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-md px-2.5 py-1.5 text-sm text-popover-foreground outline-none transition-colors",
        "hover:bg-muted focus-visible:bg-muted",
        inset && "pl-8",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        setIsOpen(false);
      }}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
          setIsOpen(false);
        }
      }}
      data-disabled={disabled || undefined}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContextMenuSeparator({ className, ...props }) {
  return <div role="separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

export function ContextMenuLabel({ inset = false, className, children, ...props }) {
  return (
    <div
      className={cn(
        "px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function ContextMenuSub({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export function ContextMenuSubTrigger({ inset = false, className, children, ...props }) {
  return (
    <div
      className={cn(
        "flex cursor-pointer select-none items-center rounded-md px-2.5 py-1.5 text-sm outline-none hover:bg-muted",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
    </div>
  );
}

export function ContextMenuSubContent({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "z-50 min-w-[10rem] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default ContextMenu;
