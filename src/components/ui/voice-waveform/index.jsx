"use client";

import React from "react";
import { Mic, MicOff, Square } from "lucide-react";
import { cn } from "@/lib/utils";

const BAR_HEIGHTS = [35, 65, 95, 55, 85, 45, 100, 60, 40, 75, 50, 30];

const STATE_LABELS = {
  idle: "Ready",
  listening: "Listening",
  speaking: "Speaking",
  muted: "Muted",
};

const VARIANTS = {
  default: "rounded-lg border border-border bg-background px-3.5 py-2.5",
  pill: "rounded-full border border-border bg-background px-4 py-2",
  compact: "rounded-md border border-border bg-background px-2.5 py-1.5",
  minimal: "border-b border-border bg-transparent px-0 py-2",
};

/**
 * VoiceWaveform — Compact audio visualizer bar for voice AI modes
 * with state label, elapsed timer, mute toggle, and stop action.
 * Variants: default | pill | compact | minimal
 */
export function VoiceWaveform({
  state = "listening",
  duration = "00:00",
  onToggleMute,
  onStop,
  variant = "default",
  className,
  ...props
}) {
  const isActive = state === "listening" || state === "speaking";
  const isMuted = state === "muted";
  const isPill = variant === "pill";
  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "flex w-full max-w-md items-center justify-between gap-4",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            state === "listening" && "bg-primary animate-pulse",
            state === "speaking" && "bg-emerald-500 animate-pulse",
            state === "muted" && "bg-destructive",
            state === "idle" && "bg-muted-foreground/40"
          )}
        />
        <div
          className={cn("flex items-center gap-[3px]", isCompact ? "h-4" : "h-6")}
          aria-hidden="true"
        >
          {BAR_HEIGHTS.map((height, i) => (
            <span
              key={i}
              className={cn(
                "w-[3px] rounded-full transition-all duration-300",
                isActive ? "bg-foreground animate-pulse" : "bg-muted-foreground/35"
              )}
              style={{
                height: isActive ? `${height}%` : "22%",
                animationDelay: isActive ? `${(i % 5) * 120}ms` : undefined,
                animationDuration: state === "speaking" ? "700ms" : "1100ms",
              }}
            />
          ))}
        </div>
        {!isCompact && (
          <span className="text-xs font-medium text-foreground">
            {STATE_LABELS[state] || "Ready"}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <span className="pr-1 font-mono text-[11px] text-muted-foreground">
          {duration}
        </span>
        {onToggleMute && (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}
            className={cn(
              "inline-flex items-center justify-center border border-border transition-colors hover:bg-muted",
              isPill ? "h-7 w-7 rounded-full" : "h-7 w-7 rounded-md",
              isMuted ? "text-destructive" : "text-foreground"
            )}
          >
            {isMuted ? (
              <MicOff className="h-3.5 w-3.5" />
            ) : (
              <Mic className="h-3.5 w-3.5" />
            )}
          </button>
        )}
        {onStop && (
          <button
            type="button"
            onClick={onStop}
            aria-label="End voice session"
            className={cn(
              "inline-flex items-center justify-center bg-foreground text-background transition-opacity hover:opacity-85",
              isPill ? "h-7 w-7 rounded-full" : "h-7 w-7 rounded-md"
            )}
          >
            <Square className="h-3 w-3 fill-current" />
          </button>
        )}
      </div>
    </div>
  );
}

export default VoiceWaveform;
