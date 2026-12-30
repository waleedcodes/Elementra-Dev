"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_SWATCHES = [
  "#F97316",
  "#EF4444",
  "#F59E0B",
  "#10B981",
  "#0EA5E9",
  "#3B82F6",
  "#6366F1",
  "#EC4899",
  "#78716C",
  "#1C1917",
];

function isValidHex(hex) {
  return /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(hex);
}

export function ColorPicker({
  value: controlledValue,
  defaultValue = "#F97316",
  onChange,
  swatches = DEFAULT_SWATCHES,
  label,
  showCopy = true,
  className,
  ...props
}) {
  const [internalColor, setInternalColor] = useState(defaultValue);
  const [draftHex, setDraftHex] = useState(controlledValue ?? defaultValue);
  const [copied, setCopied] = useState(false);

  const color = controlledValue !== undefined ? controlledValue : internalColor;

  const commitColor = (next) => {
    const normalized = next.toUpperCase();
    setDraftHex(normalized);
    if (controlledValue === undefined) setInternalColor(normalized);
    onChange?.(normalized);
  };

  const handleHexInput = (e) => {
    let val = e.target.value;
    if (val && !val.startsWith("#")) val = `#${val}`;
    setDraftHex(val);
    if (isValidHex(val)) {
      if (controlledValue === undefined) setInternalColor(val.toUpperCase());
      onChange?.(val.toUpperCase());
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(color);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div
      className={cn(
        "w-full max-w-xs space-y-3 rounded-xl border border-border bg-card p-3.5 text-card-foreground",
        className
      )}
      {...props}
    >
      {label && <div className="text-xs font-medium text-foreground">{label}</div>}

      <div className="flex items-center gap-2">
        <label className="relative flex h-9 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-border shadow-xs">
          <span className="h-full w-full" style={{ backgroundColor: color }} />
          <input
            type="color"
            aria-label="Pick custom color"
            value={isValidHex(color) && color.length === 7 ? color : "#F97316"}
            onChange={(e) => commitColor(e.target.value)}
            className="sr-only"
          />
        </label>

        <input
          type="text"
          value={controlledValue !== undefined ? color : draftHex}
          onChange={handleHexInput}
          maxLength={7}
          aria-label="Hex color code"
          className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-2.5 font-mono text-xs uppercase text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
        />

        {showCopy && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy hex color"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {swatches.length > 0 && (
        <div className="grid grid-cols-5 gap-2 pt-0.5">
          {swatches.map((hex) => {
            const active = color.toLowerCase() === hex.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                aria-label={`Select color ${hex}`}
                aria-pressed={active}
                onClick={() => commitColor(hex)}
                className={cn(
                  "flex h-7 w-full items-center justify-center rounded-md border transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                  active ? "border-foreground ring-2 ring-ring/30" : "border-border"
                )}
                style={{ backgroundColor: hex }}
              >
                {active && (
                  <Check className="h-3.5 w-3.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ColorPicker;
