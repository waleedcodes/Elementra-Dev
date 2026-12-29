"use client";
import React, { useId } from "react";
import { cn } from "@/lib/utils";

const thumbStyles =
  "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 " +
  "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:shadow-sm [&::-moz-range-thumb]:transition-transform [&::-moz-range-thumb]:hover:scale-110";

export function Slider({
  value = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  orientation = "horizontal",
  className,
  ...props
}) {
  const sliderId = useId();
  const isRange = Array.isArray(value);
  const low = isRange ? Math.min(value[0], value[1]) : value;
  const high = isRange ? Math.max(value[0], value[1]) : value;
  const span = Math.max(1e-6, max - min);

  const lowPct = Math.min(100, Math.max(0, ((low - min) / span) * 100));
  const highPct = Math.min(100, Math.max(0, ((high - min) / span) * 100));

  const handleSingle = (e) => {
    if (disabled) return;
    onValueChange?.(parseFloat(e.target.value));
  };

  const handleRange = (index, e) => {
    if (disabled) return;
    const nextVal = parseFloat(e.target.value);
    const next = [...value];
    next[index] = nextVal;
    if (index === 0) next[0] = Math.min(next[0], next[1]);
    if (index === 1) next[1] = Math.max(next[1], next[0]);
    onValueChange?.(next);
  };

  const trackBg = isRange
    ? `linear-gradient(to right, hsl(var(--muted)) 0%, hsl(var(--muted)) ${lowPct}%, hsl(var(--primary)) ${lowPct}%, hsl(var(--primary)) ${highPct}%, hsl(var(--muted)) ${highPct}%, hsl(var(--muted)) 100%)`
    : `linear-gradient(to right, hsl(var(--primary)) 0%, hsl(var(--primary)) ${highPct}%, hsl(var(--muted)) ${highPct}%, hsl(var(--muted)) 100%)`;

  return (
    <div
      className={cn(
        "relative flex w-full touch-none select-none items-center py-1",
        orientation === "vertical" && "h-full w-6 flex-col",
        className
      )}
      {...props}
    >
      <div
        className="relative h-1.5 w-full rounded-full"
        style={{ background: trackBg }}
      >
        <input
          type="range"
          id={sliderId}
          min={min}
          max={max}
          step={step}
          value={isRange ? value[0] : value}
          onChange={isRange ? (e) => handleRange(0, e) : handleSingle}
          disabled={disabled}
          className={cn(
            "absolute inset-0 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-transparent outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:cursor-not-allowed disabled:opacity-50",
            isRange && "pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto",
            thumbStyles
          )}
        />
        {isRange && (
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value[1]}
            onChange={(e) => handleRange(1, e)}
            disabled={disabled}
            className={cn(
              "pointer-events-none absolute inset-0 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-transparent outline-none",
              "[&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto",
              "disabled:cursor-not-allowed disabled:opacity-50",
              thumbStyles
            )}
          />
        )}
      </div>
    </div>
  );
}

export function SliderWithLabels({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  label,
  showValue = true,
  className,
  ...props
}) {
  const isRange = Array.isArray(value);

  return (
    <div className={cn("space-y-2", className)} {...props}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">{label}</label>
          {showValue && (
            <span className="font-mono text-xs text-muted-foreground">
              {isRange ? `${value[0]} – ${value[1]}` : value}
            </span>
          )}
        </div>
      )}
      <Slider
        value={value}
        onValueChange={onValueChange}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      />
      <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default Slider;
