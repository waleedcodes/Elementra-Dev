"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

const PopoverContext = React.createContext(null);

export function usePopover() {
  const context = React.useContext(PopoverContext);
  if (!context) throw new Error("Popover components must be used within <Popover>");
  return context;
}

export function Popover({
  open,
  onOpenChange,
  side = "bottom",
  align = "center",
  offset = 8,
  className,
  children,
  ...props
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const triggerRef = useRef(null);
  const isOpen = open !== undefined ? open : internalOpen;

  const setIsOpen = (value) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };

  return (
    <PopoverContext.Provider value={{ isOpen, setIsOpen, side, align, offset, triggerRef }}>
      <div className={cn("relative inline-block", className)} {...props}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

export function PopoverTrigger({ asChild, children, className, ...props }) {
  const { isOpen, setIsOpen, triggerRef } = usePopover();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: (node) => {
        triggerRef.current = node;
        if (typeof children.ref === "function") children.ref(node);
        else if (children.ref) children.ref.current = node;
      },
      onClick: (e) => {
        children.props?.onClick?.(e);
        setIsOpen(!isOpen);
      },
      "aria-expanded": isOpen,
      "aria-haspopup": "dialog",
    });
  }

  return (
    <button
      type="button"
      ref={triggerRef}
      onClick={() => setIsOpen(!isOpen)}
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      {children || "Open"}
    </button>
  );
}

export function PopoverContent({ children, className, style, ...props }) {
  const { isOpen, setIsOpen, side, align, offset, triggerRef } = usePopover();
  const contentRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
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

  useEffect(() => {
    if (!isOpen || !triggerRef.current || typeof window === "undefined") return;
    const update = () => {
      if (!triggerRef.current) return;
      const r = triggerRef.current.getBoundingClientRect();
      let top = side === "top" ? r.top - offset : side === "bottom" ? r.bottom + offset : r.top + r.height / 2;
      let left =
        side === "left"
          ? r.left - offset
          : side === "right"
          ? r.right + offset
          : align === "start"
          ? r.left
          : align === "end"
          ? r.right
          : r.left + r.width / 2;
      if (side === "left" || side === "right") {
        top = align === "start" ? r.top : align === "end" ? r.bottom : r.top + r.height / 2;
      }
      setCoords({ top, left });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [isOpen, side, align, offset, triggerRef]);

  if (!isOpen || typeof document === "undefined") return null;

  const transformClass = cn(
    side === "top" && "-translate-y-full",
    (side === "top" || side === "bottom") && align === "center" && "-translate-x-1/2",
    (side === "top" || side === "bottom") && align === "end" && "-translate-x-full",
    side === "left" && "-translate-x-full",
    (side === "left" || side === "right") && align === "center" && "-translate-y-1/2",
    (side === "left" || side === "right") && align === "end" && "-translate-y-full"
  );

  return createPortal(
    <div
      role="dialog"
      id={id}
      ref={contentRef}
      tabIndex={-1}
      className={cn(
        "fixed z-50 min-w-[240px] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-xl outline-none",
        "animate-in fade-in-0 zoom-in-95 duration-150",
        transformClass,
        className
      )}
      style={{ top: coords.top, left: coords.left, ...style }}
      {...props}
    >
      {children}
    </div>,
    document.body
  );
}

export function PopoverHeader({ className, children, ...props }) {
  return <div className={cn("space-y-1.5 pb-3", className)} {...props}>{children}</div>;
}

export function PopoverTitle({ className, children, ...props }) {
  return <h4 className={cn("text-sm font-semibold leading-none text-foreground", className)} {...props}>{children}</h4>;
}

export function PopoverDescription({ className, children, ...props }) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props}>{children}</p>;
}

export function PopoverFooter({ className, children, ...props }) {
  return <div className={cn("flex flex-col-reverse gap-2 pt-3 sm:flex-row sm:justify-end", className)} {...props}>{children}</div>;
}

export default Popover;
