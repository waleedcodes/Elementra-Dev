"use client";
import React, { useId } from "react";
import { cn } from "@/lib/utils";

export function Radio({
  value,
  checked = false,
  onChange,
  disabled = false,
  size = "md",
  variant = "default",
  label,
  description,
  className,
  id,
  ...props
}) {
  const radioId = useId();
  const inputId = id || radioId;

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-[18px] w-[18px]",
    lg: "h-5 w-5",
  };

  const dotSizes = {
    sm: "h-1.5 w-1.5",
    md: "h-2 w-2",
    lg: "h-2.5 w-2.5",
  };

  const activeColors = {
    default: "border-primary text-primary",
    destructive: "border-destructive text-destructive",
  };

  const handleChange = () => {
    if (disabled) return;
    onChange?.(value);
  };

  const radio = (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      <input
        type="radio"
        id={inputId}
        value={value}
        checked={Boolean(checked)}
        onChange={handleChange}
        disabled={disabled}
        className="peer sr-only"
        {...props}
      />
      <label
        htmlFor={inputId}
        data-state={checked ? "checked" : "unchecked"}
        className={cn(
          "flex items-center justify-center rounded-full border bg-background transition-all duration-150",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-foreground/40",
          sizeClasses[size] || sizeClasses.md,
          checked ? activeColors[variant] || activeColors.default : "border-input"
        )}
      >
        {checked && (
          <span className={cn("rounded-full bg-current", dotSizes[size] || dotSizes.md)} />
        )}
      </label>
    </span>
  );

  if (label || description) {
    return (
      <div className={cn("flex items-start gap-2.5", disabled && "opacity-60", className)}>
        <div className="pt-0.5">{radio}</div>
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

  return <div className={cn("inline-flex", className)}>{radio}</div>;
}

export function RadioGroup({
  value,
  onChange,
  onValueChange,
  children,
  className,
  ...props
}) {
  return (
    <div role="radiogroup" className={cn("space-y-2.5", className)} {...props}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            checked: child.props.value === value,
            onChange: () => {
              onChange?.(child.props.value);
              onValueChange?.(child.props.value);
            },
          });
        }
        return child;
      })}
    </div>
  );
}

export default Radio;
