"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function FilterBar({
  search = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  facets = [],
  values = {},
  onChange,
  onClear,
  resultCount,
  className,
  ...props
}) {
  const [openFacet, setOpenFacet] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!openFacet) return;
    const onOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpenFacet(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpenFacet(null);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [openFacet]);

  const activeChips = facets.flatMap((facet) => {
    const selected = values[facet.key];
    if (!selected || (Array.isArray(selected) && selected.length === 0)) return [];
    const list = Array.isArray(selected) ? selected : [selected];
    return list.map((val) => {
      const opt = facet.options?.find((o) => o.value === val);
      return {
        facetKey: facet.key,
        facetLabel: facet.label,
        value: val,
        label: opt?.label ?? val,
      };
    });
  });

  const hasFilters = Boolean(search) || activeChips.length > 0;

  const toggleFacetOption = (facet, optValue) => {
    const current = values[facet.key];
    if (facet.multiple) {
      const arr = Array.isArray(current) ? current : [];
      const next = arr.includes(optValue)
        ? arr.filter((v) => v !== optValue)
        : [...arr, optValue];
      onChange?.({ ...values, [facet.key]: next });
    } else {
      onChange?.({
        ...values,
        [facet.key]: current === optValue ? "" : optValue,
      });
      setOpenFacet(null);
    }
  };

  const removeChip = (facetKey, val) => {
    const current = values[facetKey];
    if (Array.isArray(current)) {
      onChange?.({ ...values, [facetKey]: current.filter((v) => v !== val) });
    } else {
      onChange?.({ ...values, [facetKey]: "" });
    }
  };

  const handleClearAll = () => {
    onSearchChange?.("");
    if (onClear) onClear();
    else onChange?.({});
  };

  return (
    <div ref={barRef} className={cn("w-full space-y-2.5", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2">
        {onSearchChange && (
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-8 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
            />
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {facets.map((facet) => {
          const isOpen = openFacet === facet.key;
          const current = values[facet.key];
          const count = Array.isArray(current)
            ? current.length
            : current
            ? 1
            : 0;

          return (
            <div key={facet.key} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenFacet(isOpen ? null : facet.key)}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors",
                  count > 0
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-card text-foreground hover:bg-muted"
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{facet.label}</span>
                {count > 0 && (
                  <span className="rounded-full bg-primary px-1.5 py-px font-mono text-[10px] text-primary-foreground">
                    {count}
                  </span>
                )}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")} />
              </button>

              {isOpen && (
                <div className="absolute left-0 top-full z-40 mt-1.5 min-w-[11rem] rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg">
                  {(facet.options || []).map((opt) => {
                    const selected = Array.isArray(current)
                      ? current.includes(opt.value)
                      : current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => toggleFacetOption(facet, opt.value)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors",
                          selected
                            ? "bg-muted font-medium text-foreground"
                            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                        )}
                      >
                        <span>{opt.label}</span>
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {typeof resultCount === "number" && (
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {resultCount} {resultCount === 1 ? "result" : "results"}
          </span>
        )}
      </div>

      {hasFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {activeChips.map((chip) => (
            <span
              key={`${chip.facetKey}-${chip.value}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/70 px-2.5 py-0.5 text-xs text-foreground"
            >
              <span className="text-muted-foreground">{chip.facetLabel}:</span>
              <span className="font-medium">{chip.label}</span>
              <button
                type="button"
                aria-label={`Remove ${chip.facetLabel} filter ${chip.label}`}
                onClick={() => removeChip(chip.facetKey, chip.value)}
                className="ml-0.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}

          <button
            type="button"
            onClick={handleClearAll}
            className="px-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterBar;
