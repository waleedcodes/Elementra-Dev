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

/**
 * VoiceWaveform — Compact audio visualizer bar for voice AI modes
 * with state label, elapsed timer, mute toggle, and stop action.
 */
export function VoiceWaveform({
  state = "listening",
  duration = "00:00",
  onToggleMute,
  onStop,
  className,
  ...props
}) {
  const isActive = state === "listening" || state === "speaking";
  const isMuted = state === "muted";

  return (
    <div
      className={cn(
        "flex w-full max-w-md items-center justify-between gap-4 rounded-lg border border-border bg-background px-3.5 py-2.5",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            state === "listening" && "bg-primary animate-pulse",
            state === "speaking" && "bg-emerald-500 animate-pulse",
            state === "muted" && "bg-destructive",
            state === "idle" && "bg-muted-foreground/40"
          )}
        />
        <div className="flex h-6 items-center gap-[3px]" aria-hidden="true">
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
        <span className="text-xs font-medium text-foreground">
          {STATE_LABELS[state] || "Ready"}
        </span>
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
              "inline-flex h-7 w-7 items-center justify-center rounded-md border border-border transition-colors hover:bg-muted",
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background transition-opacity hover:opacity-85"
          >
            <Square className="h-3 w-3 fill-current" />
          </button>
        )}
      </div>
    </div>
  );
}

export default VoiceWaveform;
