"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export function Tooltip({
  children,
  content,
  side = "top",
  align = "center",
  offset = 8,
  delay = 120,
  className,
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const id = useId();
  const triggerRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        clearTimeout(timer.current);
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function show() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  }
  function hide() {
    clearTimeout(timer.current);
    setOpen(false);
  }

  useEffect(() => {
    if (!open || !triggerRef.current || typeof window === "undefined") return;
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
    setCoords({ top, left });
  }, [open, side, align, offset]);

  const transformClass = cn(
    side === "top" && "-translate-y-full",
    (side === "top" || side === "bottom") && align === "center" && "-translate-x-1/2",
    (side === "top" || side === "bottom") && align === "end" && "-translate-x-full",
    side === "left" && "-translate-x-full -translate-y-1/2",
    side === "right" && "-translate-y-1/2"
  );

  const trigger = React.isValidElement(children)
    ? React.cloneElement(children, {
        ref: (node) => {
          triggerRef.current = node;
          const { ref } = children;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        onMouseEnter: (e) => { children.props?.onMouseEnter?.(e); show(); },
        onMouseLeave: (e) => { children.props?.onMouseLeave?.(e); hide(); },
        onFocus: (e) => { children.props?.onFocus?.(e); show(); },
        onBlur: (e) => { children.props?.onBlur?.(e); hide(); },
        "aria-describedby": open ? id : undefined,
      })
    : children;

  return (
    <>
      {trigger}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            id={id}
            className={cn(
              "pointer-events-none fixed z-50 max-w-xs whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-lg",
              "animate-in fade-in-0 zoom-in-95 duration-100",
              transformClass,
              className
            )}
            style={{ top: coords.top, left: coords.left }}
          >
            {content}
          </div>,
          document.body
        )}
    </>
  );
}

export default Tooltip;
