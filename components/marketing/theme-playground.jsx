"use client";

import React, { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export const ACCENT_PRESETS = [
  { id: "orange", label: "Orange", hslLight: "21 90% 48%", hslDark: "24 90% 56%", swatch: "#ea580c" },
  { id: "zinc", label: "Neutral", hslLight: "24 10% 10%", hslDark: "30 8% 92%", swatch: "#52525b" },
  { id: "blue", label: "Blue", hslLight: "221 83% 53%", hslDark: "217 91% 60%", swatch: "#2563eb" },
  { id: "emerald", label: "Emerald", hslLight: "152 69% 31%", hslDark: "152 60% 45%", swatch: "#059669" },
  { id: "rose", label: "Rose", hslLight: "347 77% 50%", hslDark: "347 77% 60%", swatch: "#e11d48" },
];

export const RADIUS_PRESETS = [
  { id: "0", label: "0", value: "0rem" },
  { id: "0.25", label: "0.25", value: "0.25rem" },
  { id: "0.5", label: "0.5", value: "0.5rem" },
  { id: "0.75", label: "0.75", value: "0.75rem" },
];

export function buildThemeStyle(accentId, radiusValue) {
  const preset = ACCENT_PRESETS.find((p) => p.id === accentId) || ACCENT_PRESETS[0];
  return {
    "--primary": preset.hslLight,
    "--ring": preset.hslLight,
    "--primary-foreground": accentId === "zinc" ? "0 0% 98%" : "0 0% 100%",
    "--radius": radiusValue,
  };
}

export function buildThemeStyleDark(accentId, radiusValue) {
  const preset = ACCENT_PRESETS.find((p) => p.id === accentId) || ACCENT_PRESETS[0];
  return {
    "--primary": preset.hslDark,
    "--ring": preset.hslDark,
    "--primary-foreground": accentId === "zinc" ? "24 10% 8%" : "0 0% 100%",
    "--radius": radiusValue,
  };
}

export function ThemePlayground({
  accent,
  onAccentChange,
  radius,
  onRadiusChange,
  onReset,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyTokens = () => {
    const preset = ACCENT_PRESETS.find((p) => p.id === accent) || ACCENT_PRESETS[0];
    const css = `:root {
  --primary: ${preset.hslLight};
  --ring: ${preset.hslLight};
  --radius: ${radius};
}

.dark {
  --primary: ${preset.hslDark};
  --ring: ${preset.hslDark};
}`;
    navigator.clipboard?.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="border-b border-border bg-muted/25">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Accent
            </span>
            <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Accent color">
              {ACCENT_PRESETS.map((preset) => {
                const active = accent === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    aria-label={preset.label}
                    title={preset.label}
                    onClick={() => onAccentChange(preset.id)}
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full border border-border transition-transform",
                      active && "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                    )}
                    style={{ backgroundColor: preset.swatch }}
                  >
                    {active && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-4 w-px bg-border hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Radius
            </span>
            <div className="flex items-center rounded-md border border-border bg-background p-0.5">
              {RADIUS_PRESETS.map((item) => {
                const active = radius === item.value;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onRadiusChange(item.value)}
                    className={cn(
                      "rounded px-2 py-0.5 font-mono text-[11px] transition-colors",
                      active
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {(accent !== "orange" || radius !== "0.5rem") && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyTokens}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                Copied CSS
              </>
            ) : (
              <>
                <Copy className="h-3 w-3 text-muted-foreground" />
                Copy tokens
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
