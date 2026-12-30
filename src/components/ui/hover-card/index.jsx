"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

const HoverCardContext = React.createContext(null);

export function useHoverCard() {
  const context = React.useContext(HoverCardContext);
  if (!context) throw new Error("HoverCard components must be used within <HoverCard>");
  return context;
}

export function HoverCard({
  open,
  onOpenChange,
  openDelay = 180,
  closeDelay = 180,
  className,
  children,
  ...props
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const triggerRef = useRef(null);
  const openTimer = useRef(null);
  const closeTimer = useRef(null);
  const isOpen = open !== undefined ? open : internalOpen;

  const setIsOpen = (value) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };

  const scheduleOpen = () => {
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => setIsOpen(true), openDelay);
  };

  const scheduleClose = () => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsOpen(false), closeDelay);
  };

  useEffect(() => {
    return () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <HoverCardContext.Provider
      value={{ isOpen, setIsOpen, triggerRef, scheduleOpen, scheduleClose }}
    >
      <div className={cn("relative inline-flex", className)} {...props}>
        {children}
      </div>
    </HoverCardContext.Provider>
  );
}

export function HoverCardTrigger({ asChild, children, className, ...props }) {
  const { triggerRef, scheduleOpen, scheduleClose } = useHoverCard();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      ref: (node) => {
        triggerRef.current = node;
        if (typeof children.ref === "function") children.ref(node);
        else if (children.ref) children.ref.current = node;
      },
      onMouseEnter: (e) => {
        children.props?.onMouseEnter?.(e);
        scheduleOpen();
      },
      onMouseLeave: (e) => {
        children.props?.onMouseLeave?.(e);
        scheduleClose();
      },
      onFocus: (e) => {
        children.props?.onFocus?.(e);
        scheduleOpen();
      },
      onBlur: (e) => {
        children.props?.onBlur?.(e);
        scheduleClose();
      },
    });
  }

  return (
    <div
      ref={triggerRef}
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
      onFocus={scheduleOpen}
      onBlur={scheduleClose}
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function HoverCardContent({
  children,
  className,
  side = "top",
  align = "center",
  offset = 8,
  ...props
}) {
  const { isOpen, triggerRef, scheduleOpen, scheduleClose } = useHoverCard();
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const id = useId();

  useEffect(() => {
    if (!isOpen || !triggerRef.current || typeof window === "undefined") return;
    const updatePosition = () => {
      if (!triggerRef.current) return;
      const r = triggerRef.current.getBoundingClientRect();
      let top = side === "bottom" ? r.bottom + offset : side === "top" ? r.top - offset : r.top + r.height / 2;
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
      setPos({ top, left });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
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
      id={id}
      role="region"
      aria-live="polite"
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
      className={cn(
        "fixed z-50 w-72 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-xl outline-none",
        "animate-in fade-in-0 zoom-in-95 duration-150",
        transformClass,
        className
      )}
      style={{ top: pos.top, left: pos.left }}
      data-state="open"
      {...props}
    >
      {children}
    </div>,
    document.body
  );
}

export default HoverCard;
