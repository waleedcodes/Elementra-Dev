"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const TRIGGER_VARIANTS = {
  default: "rounded-md border border-border bg-background hover:bg-muted/60",
  ghost: "rounded-md border border-transparent bg-transparent hover:bg-muted/70",
  pill: "rounded-full border border-border bg-background hover:bg-muted/60",
  minimal: "rounded-none border-b border-border bg-transparent px-0 hover:border-foreground/50",
};

const TRIGGER_SIZES = {
  sm: "h-7 gap-1.5 px-2 text-[11px]",
  md: "h-8 gap-2 px-2.5 text-xs",
  lg: "h-9 gap-2.5 px-3.5 text-sm",
};

/**
 * ModelSelector — Compact dropdown picker for switching LLM models
 * with optional provider label, context size, and capability tags.
 * Variants: default | ghost | pill | minimal
 * Sizes: sm | md | lg
 */
export function ModelSelector({
  models = [],
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select model",
  disabled = false,
  align = "left",
  variant = "default",
  size = "md",
  className,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue ?? models[0]?.id ?? "");
  const containerRef = useRef(null);

  const selectedId = value !== undefined ? value : internal;
  const selected = models.find((m) => m.id === selectedId);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  const handleSelect = (id) => {
    if (value === undefined) setInternal(id);
    onValueChange?.(id);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)} {...props}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => !disabled && setOpen((o) => !o)}
        className={cn(
          "inline-flex items-center justify-between font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50",
          TRIGGER_SIZES[size] || TRIGGER_SIZES.md,
          TRIGGER_VARIANTS[variant] || TRIGGER_VARIANTS.default,
          variant === "minimal" && "px-0"
        )}
      >
        <span className="truncate">{selected ? selected.name : placeholder}</span>
        {selected?.context && (
          <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
            {selected.context}
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={cn(
            "absolute top-full z-40 mt-1.5 w-72 overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {models.map((model) => {
            const active = model.id === selectedId;
            return (
              <button
                key={model.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(model.id)}
                className={cn(
                  "flex w-full items-start justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors",
                  active ? "bg-muted" : "hover:bg-muted/60"
                )}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-medium text-foreground">
                      {model.name}
                    </span>
                    {model.badge && (
                      <span className="rounded border border-border bg-background px-1.5 py-0 font-mono text-[10px] text-muted-foreground">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  {(model.provider || model.description) && (
                    <p className="truncate text-[11px] text-muted-foreground">
                      {[model.provider, model.description].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2 pt-0.5">
                  {model.context && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {model.context}
                    </span>
                  )}
                  <Check
                    className={cn(
                      "h-3.5 w-3.5 text-foreground",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ModelSelector;
