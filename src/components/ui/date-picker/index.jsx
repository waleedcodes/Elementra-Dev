"use client";
import React, { useState, useRef, useEffect } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function DatePicker({
  date: controlledDate,
  onDateChange,
  placeholder = "Pick a date",
  disabled = false,
  className,
  ...props
}) {
  const [internalDate, setInternalDate] = useState(null);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedDate =
    controlledDate !== undefined ? controlledDate : internalDate;

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const formatDate = (d) => {
    if (!d) return null;
    return new Date(d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const toInputValue = (d) => {
    if (!d) return "";
    const dateObj = new Date(d);
    if (Number.isNaN(dateObj.getTime())) return "";
    return dateObj.toISOString().slice(0, 10);
  };

  const handleSelectDate = (d) => {
    if (controlledDate === undefined) {
      setInternalDate(d);
    }
    onDateChange?.(d);
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-block w-full max-w-xs", className)}
      {...props}
    >
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        onClick={() => !disabled && setOpen((v) => !v)}
        className={cn(
          "flex h-9 w-full items-center justify-start rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors",
          "hover:border-foreground/25 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25",
          "disabled:cursor-not-allowed disabled:opacity-50",
          !selectedDate && "text-muted-foreground"
        )}
      >
        <CalendarIcon className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="truncate">
          {selectedDate ? formatDate(selectedDate) : placeholder}
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-64 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95 duration-150">
          <div className="flex items-center justify-between border-b border-border pb-2 text-xs">
            <span className="font-medium text-foreground">Select date</span>
            <button
              type="button"
              onClick={() => handleSelectDate(new Date())}
              className="font-medium text-primary hover:underline"
            >
              Today
            </button>
          </div>
          <div className="pt-2.5">
            <input
              type="date"
              value={toInputValue(selectedDate)}
              className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/20 dark:[color-scheme:dark]"
              onChange={(e) => {
                if (e.target.valueAsDate) {
                  handleSelectDate(e.target.valueAsDate);
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default DatePicker;
