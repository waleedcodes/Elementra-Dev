"use client";
import React, { useId } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function Checkbox({
  checked = false,
  onChange,
  onCheckedChange,
  disabled = false,
  size = "md",
  variant = "default",
  indeterminate = false,
  label,
  description,
  className,
  id,
  ...props
}) {
  const checkboxId = useId();
  const inputId = id || checkboxId;

  const sizeClasses = {
    sm: "h-4 w-4 rounded-[4px]",
    md: "h-[18px] w-[18px] rounded-[5px]",
    lg: "h-5 w-5 rounded-md",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-3.5 w-3.5",
    lg: "h-4 w-4",
  };

  const active = checked || indeterminate;

  const activeColors = {
    default: "border-primary bg-primary text-primary-foreground",
    destructive: "border-destructive bg-destructive text-destructive-foreground",
  };

  const handleChange = (e) => {
    if (disabled) return;
    const next = e.target.checked;
    onChange?.(next);
    onCheckedChange?.(next);
  };

  const checkbox = (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      <input
        type="checkbox"
        id={inputId}
        checked={Boolean(checked)}
        onChange={handleChange}
        disabled={disabled}
        aria-checked={indeterminate ? "mixed" : Boolean(checked)}
        className="peer sr-only"
        {...props}
      />
      <label
        htmlFor={inputId}
        data-state={indeterminate ? "indeterminate" : checked ? "checked" : "unchecked"}
        className={cn(
          "flex items-center justify-center border transition-all duration-150",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-foreground/40",
          sizeClasses[size] || sizeClasses.md,
          active
            ? activeColors[variant] || activeColors.default
            : "border-input bg-background"
        )}
      >
        {indeterminate ? (
          <Minus className={cn(iconSizes[size] || iconSizes.md, "stroke-[2.5]")} />
        ) : checked ? (
          <Check className={cn(iconSizes[size] || iconSizes.md, "stroke-[2.5]")} />
        ) : null}
      </label>
    </span>
  );

  if (label || description) {
    return (
      <div className={cn("flex items-start gap-2.5", disabled && "opacity-60", className)}>
        <div className="pt-0.5">{checkbox}</div>
        <div className="grid gap-1 leading-none">
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "text-sm font-medium leading-none text-foreground",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {label}
            </label>
          )}
          {description && (
            <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
    );
  }

  return <div className={cn("inline-flex", className)}>{checkbox}</div>;
}

export default Checkbox;
