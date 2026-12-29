"use client";
import React, { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  type = "single",
  value: controlledValue,
  defaultValue,
  onValueChange,
  collapsible = true,
  className,
  children,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? (type === "single" ? "" : [])
  );
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleValueChange = (newValue) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  const isItemOpen = (itemValue) => {
    if (type === "single") return value === itemValue;
    return Array.isArray(value) && value.includes(itemValue);
  };

  const toggleItem = (itemValue) => {
    if (type === "single") {
      if (value === itemValue && !collapsible) return;
      handleValueChange(value === itemValue ? "" : itemValue);
    } else {
      const currentValue = Array.isArray(value) ? value : [];
      const newValue = currentValue.includes(itemValue)
        ? currentValue.filter((v) => v !== itemValue)
        : [...currentValue, itemValue];
      handleValueChange(newValue);
    }
  };

  return (
    <div
      className={cn(
        "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            isOpen: isItemOpen(child.props.value),
            onToggle: () => toggleItem(child.props.value),
            type,
          });
        }
        return child;
      })}
    </div>
  );
}

export function AccordionItem({
  value,
  isOpen,
  onToggle,
  type,
  className,
  children,
  ...props
}) {
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const contentId = `${baseId}-content`;

  return (
    <div
      data-state={isOpen ? "open" : "closed"}
      className={cn("transition-colors", className)}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            isOpen,
            onToggle,
            value,
            type,
            triggerId,
            contentId,
          });
        }
        return child;
      })}
    </div>
  );
}

export function AccordionTrigger({
  isOpen,
  onToggle,
  value,
  type,
  triggerId,
  contentId,
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      id={triggerId}
      aria-expanded={Boolean(isOpen)}
      aria-controls={contentId}
      data-state={isOpen ? "open" : "closed"}
      onClick={onToggle}
      className={cn(
        "flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-foreground transition-colors",
        "hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/40",
        "[&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
    </button>
  );
}

export function AccordionContent({
  isOpen,
  onToggle,
  value,
  type,
  triggerId,
  contentId,
  className,
  children,
  ...props
}) {
  return (
    <div
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
      {...props}
    >
      <div className="overflow-hidden">
        <div
          className={cn(
            "px-4 pb-4 pt-0.5 text-sm leading-relaxed text-muted-foreground",
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Accordion;
