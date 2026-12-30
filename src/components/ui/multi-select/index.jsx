"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function MultiSelect({
  options = [],
  value: controlledValue,
  defaultValue = [],
  onChange,
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  emptyText = "No matching options.",
  maxSelected,
  disabled = false,
  className,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);

  const selectedValues =
    controlledValue !== undefined ? controlledValue : internalValue;

  const setSelected = (next) => {
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) =>
      String(o.label ?? o.value).toLowerCase().includes(q)
    );
  }, [options, search]);

  const selectedOptions = useMemo(
    () =>
      selectedValues
        .map((val) => options.find((o) => o.value === val))
        .filter(Boolean),
    [options, selectedValues]
  );

  const toggleOption = (val) => {
    if (disabled) return;
    if (selectedValues.includes(val)) {
      setSelected(selectedValues.filter((v) => v !== val));
    } else {
      if (maxSelected && selectedValues.length >= maxSelected) return;
      setSelected([...selectedValues, val]);
    }
  };

  const removeOption = (val, e) => {
    e.stopPropagation();
    if (disabled) return;
    setSelected(selectedValues.filter((v) => v !== val));
  };

  const selectAllVisible = () => {
    const next = [...selectedValues];
    for (const opt of filtered) {
      if (maxSelected && next.length >= maxSelected) break;
      if (!next.includes(opt.value)) next.push(opt.value);
    }
    setSelected(next);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)} {...props}>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((v) => !v)}
        className={cn(
          "flex min-h-10 w-full items-center justify-between gap-2 rounded-lg border border-input bg-background px-2.5 py-1.5 text-left text-sm shadow-xs transition-colors",
          "hover:border-foreground/25 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          open && "border-ring ring-2 ring-ring/20"
        )}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1">
          {selectedOptions.length === 0 ? (
            <span className="px-1 text-muted-foreground">{placeholder}</span>
          ) : (
            selectedOptions.map((opt) => (
              <span
                key={opt.value}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-medium text-foreground"
              >
                <span>{opt.label}</span>
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Remove ${opt.label}`}
                  onClick={(e) => removeOption(opt.value, e)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      removeOption(opt.value, e);
                    }
                  }}
                  className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </span>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150",
            open && "rotate-180 text-foreground"
          )}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-xl animate-in fade-in-0 zoom-in-95 duration-150">
          <div className="flex items-center border-b border-border px-3 py-2">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              autoFocus
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center justify-between border-b border-border bg-muted/30 px-3 py-1.5 text-[11px]">
            <button
              type="button"
              onClick={selectAllVisible}
              className="font-medium text-muted-foreground hover:text-foreground"
            >
              Select all
            </button>
            <span className="font-mono text-muted-foreground">
              {selectedValues.length}
              {maxSelected ? `/${maxSelected}` : ""} selected
            </span>
            <button
              type="button"
              onClick={() => setSelected([])}
              className="font-medium text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          </div>

          <ul role="listbox" aria-multiselectable="true" className="max-h-56 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <li className="py-6 text-center text-xs text-muted-foreground">{emptyText}</li>
            ) : (
              filtered.map((opt) => {
                const isSelected = selectedValues.includes(opt.value);
                const isDisabled = Boolean(
                  !isSelected && maxSelected && selectedValues.length >= maxSelected
                );
                return (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => !isDisabled && toggleOption(opt.value)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors",
                      isSelected
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                      isDisabled && "cursor-not-allowed opacity-45"
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-primary" />}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default MultiSelect;
