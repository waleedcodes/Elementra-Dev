"use client";

import React, { useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function TagInput({
  value: controlledValue,
  defaultValue = [],
  onChange,
  placeholder = "Add tag and press Enter...",
  suggestions = [],
  maxTags,
  allowDuplicates = false,
  delimiters = [",", "Enter"],
  variant = "default",
  disabled = false,
  className,
  ...props
}) {
  const [internalTags, setInternalTags] = useState(defaultValue);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const tags = controlledValue !== undefined ? controlledValue : internalTags;

  const updateTags = (next) => {
    if (controlledValue === undefined) setInternalTags(next);
    onChange?.(next);
  };

  const addTags = (rawItems) => {
    if (disabled) return;
    const next = [...tags];
    for (const raw of rawItems) {
      const cleaned = raw.trim();
      if (!cleaned) continue;
      if (maxTags && next.length >= maxTags) break;
      if (
        !allowDuplicates &&
        next.some((t) => t.toLowerCase() === cleaned.toLowerCase())
      ) {
        continue;
      }
      next.push(cleaned);
    }
    if (next.length !== tags.length) updateTags(next);
  };

  const removeTag = (idx) => {
    if (disabled) return;
    updateTags(tags.filter((_, i) => i !== idx));
  };

  const handleKeyDown = (e) => {
    if (delimiters.includes(e.key)) {
      if (input.trim()) {
        e.preventDefault();
        addTags([input]);
        setInput("");
      } else if (e.key === "Enter") {
        e.preventDefault();
      }
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text");
    if (text.includes(",") || text.includes("\n")) {
      e.preventDefault();
      addTags(text.split(/[,\n]+/));
      setInput("");
    }
  };

  const filteredSuggestions = useMemo(() => {
    if (!suggestions.length || !focused) return [];
    const q = input.trim().toLowerCase();
    return suggestions
      .filter((s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase()))
      .filter((s) => (!q ? true : s.toLowerCase().includes(q)))
      .slice(0, 6);
  }, [suggestions, tags, input, focused]);

  const chipStyles = {
    default: "border-border bg-muted text-foreground",
    accent: "border-primary/25 bg-primary/10 text-primary",
    outline: "border-border bg-background text-foreground",
  };

  const isAtMax = Boolean(maxTags && tags.length >= maxTags);

  return (
    <div className={cn("relative w-full", className)} {...props}>
      <div
        onClick={() => inputRef.current?.focus()}
        className={cn(
          "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg border border-input bg-background px-2.5 py-1.5 text-sm shadow-xs transition-colors",
          focused && "border-ring ring-2 ring-ring/20",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium",
              chipStyles[variant] || chipStyles.default
            )}
          >
            <span>{tag}</span>
            {!disabled && (
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(index);
                }}
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </span>
        ))}

        <input
          ref={inputRef}
          type="text"
          value={input}
          disabled={disabled || isAtMax}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 120)}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={
            isAtMax ? `Limit reached (${maxTags})` : tags.length ? "" : placeholder
          }
          aria-label="Add tag"
          className="min-w-[120px] flex-1 bg-transparent py-0.5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        />
      </div>

      {maxTags && (
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Press Enter or comma to add</span>
          <span className="font-mono">
            {tags.length}/{maxTags}
          </span>
        </div>
      )}

      {filteredSuggestions.length > 0 && !isAtMax && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-40 mt-1.5 w-full rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg"
        >
          {filteredSuggestions.map((s) => (
            <li
              key={s}
              role="option"
              onMouseDown={(e) => {
                e.preventDefault();
                addTags([s]);
                setInput("");
              }}
              className="cursor-pointer rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TagInput;
