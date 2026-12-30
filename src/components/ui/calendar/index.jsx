"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Calendar({
  value,
  onValueChange,
  mode = "single",
  disabled,
  className,
  ...props
}) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const initial = Array.isArray(value) ? value[0] : value;
    return initial instanceof Date ? new Date(initial.getFullYear(), initial.getMonth(), 1) : new Date();
  });

  const today = new Date();
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const days = [];
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    days.push({ date: new Date(year, month, -i), isCurrentMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push({ date: new Date(year, month, day), isCurrentMonth: true });
  }
  const remainingDays = 42 - days.length;
  for (let day = 1; day <= remainingDays; day++) {
    days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false });
  }

  const sameDay = (a, b) =>
    a instanceof Date && b instanceof Date && a.toDateString() === b.toDateString();

  const isSelected = (date) => {
    if (!value) return false;
    if (Array.isArray(value)) return value.some((d) => sameDay(d, date));
    return sameDay(value, date);
  };

  const isInRange = (date) => {
    if (!Array.isArray(value) || value.length !== 2 || !value[0] || !value[1]) return false;
    const [start, end] = value;
    const t = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
    const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
    return t >= Math.min(s, e) && t <= Math.max(s, e);
  };

  const isToday = (date) => sameDay(date, today);

  const handleDateClick = (date) => {
    if (disabled?.(date)) return;
    if (mode === "single") {
      onValueChange?.(date);
    } else if (mode === "multiple") {
      const currentValue = Array.isArray(value) ? value : [];
      const exists = currentValue.some((d) => sameDay(d, date));
      onValueChange?.(
        exists ? currentValue.filter((d) => !sameDay(d, date)) : [...currentValue, date]
      );
    } else if (mode === "range") {
      const currentValue = Array.isArray(value) ? value : [];
      if (currentValue.length === 0 || currentValue.length === 2) {
        onValueChange?.([date]);
      } else {
        const [start] = currentValue;
        onValueChange?.(date < start ? [date, start] : [start, date]);
      }
    }
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div
      role="application"
      aria-label={`${monthNames[month]} ${year} calendar`}
      className={cn(
        "w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground",
        className
      )}
      {...props}
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <h2 className="text-sm font-semibold tracking-tight text-foreground" aria-live="polite">
          {monthNames[month]} {year}
        </h2>

        <button
          type="button"
          aria-label="Next month"
          onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 gap-1" role="row">
        {dayNames.map((day) => (
          <div
            key={day}
            role="columnheader"
            className="py-1 text-center font-mono text-[11px] font-medium text-muted-foreground"
          >
            {day.slice(0, 2)}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1" role="grid">
        {days.map(({ date, isCurrentMonth }, index) => {
          const selected = isSelected(date);
          const inRange = isInRange(date) && !selected;
          const isDisabled = Boolean(disabled?.(date));

          return (
            <button
              key={index}
              type="button"
              onClick={() => handleDateClick(date)}
              disabled={isDisabled}
              aria-pressed={selected}
              aria-label={date.toDateString()}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                "disabled:pointer-events-none disabled:opacity-40",
                isCurrentMonth ? "text-foreground" : "text-muted-foreground/50",
                !selected && "hover:bg-muted",
                inRange && "bg-primary/10 text-foreground",
                isToday(date) && !selected && "border border-primary/40 font-semibold text-primary",
                selected && "bg-primary font-medium text-primary-foreground hover:bg-primary/90"
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;
