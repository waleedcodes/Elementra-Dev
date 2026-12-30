"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

export function Resizable({
  direction = "horizontal",
  defaultSize = 50,
  minSize = 15,
  maxSize = 85,
  className,
  children,
  ...props
}) {
  const [size, setSize] = useState(defaultSize);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef(null);
  const startPosRef = useRef(0);
  const startSizeRef = useRef(defaultSize);

  const handleMouseDown = (e) => {
    e.preventDefault();
    startPosRef.current = direction === "horizontal" ? e.clientX : e.clientY;
    startSizeRef.current = size;
    setIsResizing(true);
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = direction === "horizontal" ? rect.width : rect.height;
      if (total <= 0) return;
      const pos = direction === "horizontal" ? e.clientX : e.clientY;
      const deltaPercent = ((pos - startPosRef.current) / total) * 100;
      setSize(Math.max(minSize, Math.min(maxSize, startSizeRef.current + deltaPercent)));
    },
    [direction, minSize, maxSize]
  );

  useEffect(() => {
    if (!isResizing || typeof document === "undefined") return;
    const handleMouseUp = () => setIsResizing(false);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.body.style.cursor = direction === "horizontal" ? "col-resize" : "row-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, direction, handleMouseMove]);

  const childrenArray = React.Children.toArray(children);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex overflow-hidden rounded-xl border border-border bg-card",
        direction === "horizontal" ? "flex-row" : "flex-col",
        className
      )}
      {...props}
    >
      <div
        className={cn("shrink-0 overflow-auto", direction === "horizontal" ? "h-full" : "w-full")}
        style={{ [direction === "horizontal" ? "width" : "height"]: `${size}%` }}
      >
        {childrenArray[0]}
      </div>

      <ResizableHandle
        direction={direction}
        active={isResizing}
        value={Math.round(size)}
        onMouseDown={handleMouseDown}
      />

      <div
        className={cn("min-w-0 min-h-0 flex-1 overflow-auto", direction === "horizontal" ? "h-full" : "w-full")}
      >
        {childrenArray[1]}
      </div>
    </div>
  );
}

export function ResizablePanel({ className, children, ...props }) {
  return <div className={cn("h-full w-full overflow-auto", className)} {...props}>{children}</div>;
}

export function ResizableHandle({ direction = "horizontal", active = false, value, className, ...props }) {
  return (
    <div
      role="separator"
      aria-orientation={direction === "horizontal" ? "vertical" : "horizontal"}
      aria-valuenow={value}
      tabIndex={0}
      className={cn(
        "relative flex shrink-0 items-center justify-center bg-border transition-colors hover:bg-primary/60 focus-visible:bg-primary focus-visible:outline-none",
        direction === "horizontal" ? "w-1 cursor-col-resize" : "h-1 cursor-row-resize",
        active && "bg-primary",
        className
      )}
      {...props}
    />
  );
}

export function ResizableGroup({
  direction = "horizontal",
  minSize = 15,
  className,
  children,
  ...props
}) {
  const items = React.Children.toArray(children);
  const [sizes, setSizes] = useState(() => items.map(() => 100 / Math.max(1, items.length)));
  const groupRef = useRef(null);

  const startDrag = (index, e) => {
    e.preventDefault();
    if (!groupRef.current || typeof document === "undefined") return;
    const rect = groupRef.current.getBoundingClientRect();
    const total = direction === "horizontal" ? rect.width : rect.height;
    if (total <= 0) return;
    const startPos = direction === "horizontal" ? e.clientX : e.clientY;
    const snapshot = [...sizes];
    const pairTotal = snapshot[index] + snapshot[index + 1];

    const onMove = (ev) => {
      const pos = direction === "horizontal" ? ev.clientX : ev.clientY;
      const deltaPct = ((pos - startPos) / total) * 100;
      const nextA = Math.max(minSize, Math.min(pairTotal - minSize, snapshot[index] + deltaPct));
      setSizes((prev) => {
        const updated = [...prev];
        updated[index] = nextA;
        updated[index + 1] = pairTotal - nextA;
        return updated;
      });
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    document.body.style.cursor = direction === "horizontal" ? "col-resize" : "row-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  return (
    <div
      ref={groupRef}
      className={cn(
        "flex overflow-hidden rounded-xl border border-border bg-card",
        direction === "horizontal" ? "flex-row" : "flex-col",
        className
      )}
      {...props}
    >
      {items.map((child, index) => (
        <React.Fragment key={index}>
          <div
            className={cn("shrink-0 overflow-auto", direction === "horizontal" ? "h-full" : "w-full")}
            style={{ [direction === "horizontal" ? "width" : "height"]: `${sizes[index] ?? 0}%` }}
          >
            {child}
          </div>
          {index < items.length - 1 && (
            <ResizableHandle direction={direction} onMouseDown={(e) => startDrag(index, e)} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default Resizable;
