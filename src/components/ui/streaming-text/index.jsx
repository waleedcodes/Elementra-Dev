"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * StreamingText — Progressive token/character text reveal for AI responses,
 * with configurable speed, caret indicator, and completion callback.
 */
export function StreamingText({
  text = "",
  speed = 18,
  chunkSize = 2,
  showCursor = true,
  isPlaying = true,
  onComplete,
  className,
  ...props
}) {
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    setCursor(0);
  }, [text]);

  useEffect(() => {
    if (!isPlaying || cursor >= text.length) {
      if (text.length > 0 && cursor >= text.length) {
        onComplete?.();
      }
      return;
    }

    const timer = setTimeout(() => {
      setCursor((prev) => Math.min(text.length, prev + chunkSize));
    }, speed);

    return () => clearTimeout(timer);
  }, [cursor, isPlaying, text.length, speed, chunkSize, onComplete]);

  const done = cursor >= text.length;

  return (
    <span className={cn("text-sm leading-6 text-foreground", className)} {...props}>
      {text.slice(0, cursor)}
      {showCursor && !done && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[15px] w-[2px] align-text-bottom bg-primary animate-pulse"
        />
      )}
    </span>
  );
}

export default StreamingText;
