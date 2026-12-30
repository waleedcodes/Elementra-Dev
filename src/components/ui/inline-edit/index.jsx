"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function InlineEdit({
  value: controlledValue,
  defaultValue = "",
  onSave,
  placeholder = "Click to edit...",
  multiline = false,
  validate,
  disabled = false,
  showActions = true,
  className,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(defaultValue);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const currentValue =
    controlledValue !== undefined ? controlledValue : internalValue;

  useEffect(() => {
    if (editing) {
      setDraft(currentValue);
      setError("");
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select?.();
      }, 0);
    }
  }, [editing, currentValue]);

  const cancel = () => {
    setDraft(currentValue);
    setError("");
    setEditing(false);
  };

  const commit = async () => {
    const trimmed = draft.trim();
    if (validate) {
      const msg = validate(trimmed);
      if (msg) {
        setError(msg);
        return;
      }
    }
    if (trimmed !== currentValue) {
      if (controlledValue === undefined) setInternalValue(trimmed);
      await onSave?.(trimmed);
    }
    setError("");
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    } else if (e.key === "Enter" && (!multiline || e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      commit();
    }
  };

  if (!editing) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setEditing(true)}
        className={cn(
          "group inline-flex max-w-full items-center gap-2 rounded-lg border border-transparent px-2.5 py-1.5 text-left text-sm text-foreground transition-colors",
          "hover:border-border hover:bg-muted/60 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25",
          disabled && "cursor-not-allowed opacity-50",
          !currentValue && "text-muted-foreground",
          className
        )}
        {...props}
      >
        <span className="truncate whitespace-pre-wrap">{currentValue || placeholder}</span>
        {!disabled && (
          <Pencil className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
      </button>
    );
  }

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      <div className="flex items-start gap-1.5">
        {multiline ? (
          <textarea
            ref={inputRef}
            value={draft}
            rows={3}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (!showActions) commit();
            }}
            className={cn(
              "w-full rounded-lg border bg-background px-2.5 py-1.5 text-sm text-foreground outline-none transition-colors focus-visible:ring-2",
              error
                ? "border-destructive focus-visible:ring-destructive/20"
                : "border-ring focus-visible:ring-ring/25"
            )}
          />
        ) : (
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (!showActions) commit();
            }}
            className={cn(
              "h-9 w-full rounded-lg border bg-background px-2.5 text-sm text-foreground outline-none transition-colors focus-visible:ring-2",
              error
                ? "border-destructive focus-visible:ring-destructive/20"
                : "border-ring focus-visible:ring-ring/25"
            )}
          />
        )}

        {showActions && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              aria-label="Save"
              onClick={commit}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Check className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Cancel"
              onClick={cancel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {error && <p className="px-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

export default InlineEdit;
