"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function SplitButton({
  label = "Save",
  onClick,
  options = [],
  variant = "default",
  size = "md",
  disabled = false,
  align = "end",
  className,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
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

  const variants = {
    default: {
      btn: "bg-primary text-primary-foreground hover:bg-primary/90",
      divider: "border-primary-foreground/20",
    },
    outline: {
      btn: "border border-border bg-card text-foreground hover:bg-muted",
      divider: "border-border",
    },
    secondary: {
      btn: "bg-muted text-foreground hover:bg-muted/80 border border-border",
      divider: "border-border",
    },
  };

  const sizes = {
    sm: { main: "h-8 px-3 text-xs", menu: "h-8 px-2" },
    md: { main: "h-9 px-3.5 text-sm", menu: "h-9 px-2.5" },
    lg: { main: "h-10 px-4 text-sm", menu: "h-10 px-3" },
  };

  const v = variants[variant] || variants.default;
  const s = sizes[size] || sizes.md;

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)} {...props}>
      <div className="inline-flex overflow-hidden rounded-lg shadow-xs">
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          className={cn(
            "inline-flex items-center justify-center rounded-l-lg font-medium transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
            "disabled:cursor-not-allowed disabled:opacity-50",
            s.main,
            v.btn
          )}
        >
          {label}
        </button>

        <button
          type="button"
          disabled={disabled}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="More actions"
          onClick={() => !disabled && setOpen((x) => !x)}
          className={cn(
            "inline-flex items-center justify-center rounded-r-lg border-l transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
            "disabled:cursor-not-allowed disabled:opacity-50",
            s.menu,
            v.btn,
            v.divider
          )}
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")}
          />
        </button>
      </div>

      {open && options.length > 0 && (
        <div
          role="menu"
          className={cn(
            "absolute top-full z-50 mt-1.5 min-w-[12rem] rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl animate-in fade-in-0 zoom-in-95 duration-150",
            align === "start" ? "left-0" : "right-0"
          )}
        >
          {options.map((opt, idx) => (
            <button
              key={opt.value ?? idx}
              type="button"
              role="menuitem"
              disabled={opt.disabled}
              onClick={() => {
                if (opt.disabled) return;
                setOpen(false);
                opt.onSelect?.();
              }}
              className="flex w-full flex-col rounded-md px-2.5 py-2 text-left transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-45"
            >
              <span className="text-xs font-medium text-foreground">{opt.label}</span>
              {opt.description && (
                <span className="mt-0.5 text-[11px] text-muted-foreground">
                  {opt.description}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SplitButton;
