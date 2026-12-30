"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export function SortableList({
  items: controlledItems,
  defaultItems = [],
  onReorder,
  renderItem,
  showMoveControls = true,
  className,
  ...props
}) {
  const [internalItems, setInternalItems] = useState(defaultItems);
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const items =
    controlledItems !== undefined ? controlledItems : internalItems;

  const commitOrder = (next) => {
    if (controlledItems === undefined) setInternalItems(next);
    onReorder?.(next);
  };

  const move = (from, to) => {
    if (from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    commitOrder(next);
  };

  return (
    <ul
      role="list"
      className={cn(
        "w-full divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
      {...props}
    >
      {items.map((item, idx) => {
        const key = item?.id ?? idx;
        const isDragging = dragIndex === idx;
        const isOver = overIndex === idx && dragIndex !== null && dragIndex !== idx;

        return (
          <li
            key={key}
            draggable
            onDragStart={() => setDragIndex(idx)}
            onDragOver={(e) => {
              e.preventDefault();
              if (overIndex !== idx) setOverIndex(idx);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null) move(dragIndex, idx);
              setDragIndex(null);
              setOverIndex(null);
            }}
            onDragEnd={() => {
              setDragIndex(null);
              setOverIndex(null);
            }}
            className={cn(
              "flex items-center gap-3 px-3.5 py-3 transition-colors",
              isDragging && "bg-muted/60 opacity-60",
              isOver && "bg-primary/10"
            )}
          >
            <span
              aria-hidden="true"
              className="cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing"
            >
              <GripVertical className="h-4 w-4" />
            </span>

            <div className="min-w-0 flex-1 text-sm text-foreground">
              {renderItem ? (
                renderItem(item, idx)
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium">
                    {item.label ?? item.title ?? String(item)}
                  </span>
                  {item.meta && (
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {item.meta}
                    </span>
                  )}
                </div>
              )}
            </div>

            {showMoveControls && (
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  aria-label={`Move item ${idx + 1} up`}
                  onClick={() => move(idx, idx - 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  aria-label={`Move item ${idx + 1} down`}
                  onClick={() => move(idx, idx + 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default SortableList;
