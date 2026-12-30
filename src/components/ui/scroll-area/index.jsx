"use client";
import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const ScrollArea = React.forwardRef(
  ({ orientation = "vertical", type = "hover", className, children, ...props }, ref) => {
    const viewportRef = useRef(null);
    const [thumbTop, setThumbTop] = useState(0);
    const [thumbHeight, setThumbHeight] = useState(0);

    const handleScroll = () => {
      const el = viewportRef.current;
      if (!el || el.scrollHeight <= el.clientHeight) {
        setThumbHeight(0);
        return;
      }
      const ratio = el.clientHeight / el.scrollHeight;
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setThumbHeight(Math.max(16, ratio * 100));
      setThumbTop(pct * (100 - Math.max(16, ratio * 100)));
    };

    const overflowClass =
      orientation === "horizontal"
        ? "overflow-x-auto overflow-y-hidden"
        : orientation === "both"
        ? "overflow-auto"
        : "overflow-y-auto overflow-x-hidden";

    return (
      <div
        ref={ref}
        className={cn(
          "group relative overflow-hidden rounded-xl border border-border bg-card",
          className
        )}
        {...props}
      >
        <div
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-label="Scrollable content"
          onScroll={handleScroll}
          onMouseEnter={handleScroll}
          className={cn(
            "h-full w-full [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none",
            overflowClass
          )}
        >
          {children}
        </div>
        {orientation !== "horizontal" && thumbHeight > 0 && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute right-1 top-1 bottom-1 w-1.5 transition-opacity duration-200",
              type === "always" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}
          >
            <div
              className="w-full rounded-full bg-muted-foreground/35"
              style={{
                height: `${thumbHeight}%`,
                transform: `translateY(${(thumbTop / Math.max(1, thumbHeight)) * 100}%)`,
              }}
            />
          </div>
        )}
      </div>
    );
  }
);

ScrollArea.displayName = "ScrollArea";

export default ScrollArea;
