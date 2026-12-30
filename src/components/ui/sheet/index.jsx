"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const SheetContext = React.createContext(null);

export function useSheet() {
  const context = React.useContext(SheetContext);
  if (!context) throw new Error("Sheet components must be used within <Sheet>");
  return context;
}

export function Sheet({ open, onOpenChange, side = "right", className, children, ...props }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open !== undefined ? open : internalOpen;
  const setIsOpen = (value) => {
    if (open === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  };

  useEffect(() => {
    if (typeof document === "undefined" || !isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <SheetContext.Provider value={{ isOpen, setIsOpen, side }}>
      <div className={cn("relative", className)} {...props}>
        {children}
      </div>
    </SheetContext.Provider>
  );
}

export function SheetTrigger({ asChild, children, className, ...props }) {
  const { setIsOpen } = useSheet();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (e) => {
        children.props?.onClick?.(e);
        setIsOpen(true);
      },
    });
  }

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      {children || "Open Sheet"}
    </button>
  );
}

export function SheetContent({ children, className, ...props }) {
  const { isOpen, setIsOpen, side } = useSheet();
  const contentRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!isOpen) return;
    function onDocKey(e) {
      if (e.key === "Escape") setIsOpen(false);
    }
    function onDocClick(e) {
      if (!contentRef.current) return;
      if (!contentRef.current.contains(e.target)) setIsOpen(false);
    }
    document.addEventListener("keydown", onDocKey);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      document.removeEventListener("keydown", onDocKey);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, [isOpen, setIsOpen]);

  const sideClasses = {
    top: "inset-x-0 top-0 max-h-[85dvh] w-full border-b animate-in slide-in-from-top duration-200",
    right: "inset-y-0 right-0 h-full w-3/4 max-w-sm border-l animate-in slide-in-from-right duration-200",
    bottom: "inset-x-0 bottom-0 max-h-[85dvh] w-full border-t animate-in slide-in-from-bottom duration-200",
    left: "inset-y-0 left-0 h-full w-3/4 max-w-sm border-r animate-in slide-in-from-left duration-200",
  };

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-150"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <div
        ref={contentRef}
        id={id}
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed z-50 flex flex-col border-border bg-card text-card-foreground shadow-2xl",
          sideClasses[side] || sideClasses.right,
          className
        )}
        data-state="open"
        {...props}
      >
        <button
          type="button"
          aria-label="Close sheet"
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </>,
    document.body
  );
}

export function SheetHeader({ className, children, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 p-6 pr-12", className)} {...props}>{children}</div>;
}

export function SheetTitle({ className, children, ...props }) {
  return <h2 className={cn("text-lg font-semibold leading-none tracking-tight text-foreground", className)} {...props}>{children}</h2>;
}

export function SheetDescription({ className, children, ...props }) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props}>{children}</p>;
}

export function SheetFooter({ className, children, ...props }) {
  return (
    <div className={cn("mt-auto flex flex-col-reverse gap-2 border-t border-border p-6 sm:flex-row sm:justify-end", className)} {...props}>
      {children}
    </div>
  );
}

export function SheetClose({ asChild, children, className, ...props }) {
  const { setIsOpen } = useSheet();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (e) => {
        children.props?.onClick?.(e);
        setIsOpen(false);
      },
    });
  }

  return (
    <button
      type="button"
      onClick={() => setIsOpen(false)}
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      {children || "Close"}
    </button>
  );
}

export default Sheet;
