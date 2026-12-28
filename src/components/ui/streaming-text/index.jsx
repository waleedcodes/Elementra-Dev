"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TEXT_VARIANTS = {
  default: "text-sm leading-6 text-foreground",
  mono: "font-mono text-[13px] leading-6 text-foreground",
  lead: "text-base leading-7 text-foreground",
  muted: "text-sm leading-6 text-muted-foreground",
};

const CURSOR_STYLES = {
  bar: "ml-0.5 inline-block h-[15px] w-[2px] align-text-bottom bg-primary animate-pulse",
  block: "ml-0.5 inline-block h-[15px] w-[8px] align-text-bottom bg-primary/80 animate-pulse",
  dot: "ml-1 inline-block h-2 w-2 rounded-full align-middle bg-primary animate-pulse",
};

/**
 * StreamingText — Progressive token/character text reveal for AI responses,
 * with configurable speed, caret style, and completion callback.
 * Variants: default | mono | lead | muted
 * Cursor styles: bar | block | dot
 */
export function StreamingText({
  text = "",
  speed = 18,
  chunkSize = 2,
  showCursor = true,
  cursorStyle = "bar",
  variant = "default",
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
    <span
      className={cn(TEXT_VARIANTS[variant] || TEXT_VARIANTS.default, className)}
      {...props}
    >
      {text.slice(0, cursor)}
      {showCursor && !done && (
        <span
          aria-hidden="true"
          className={CURSOR_STYLES[cursorStyle] || CURSOR_STYLES.bar}
        />
      )}
    </span>
  );
}

export default StreamingText;
