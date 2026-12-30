"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function Toggle({
  pressed: controlledPressed,
  defaultPressed = false,
  onPressedChange,
  variant = "default",
  size = "md",
  disabled = false,
  asChild = false,
  className,
  children,
  ...props
}) {
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isControlled = controlledPressed !== undefined;
  const pressed = isControlled ? controlledPressed : internalPressed;

  const sizeClasses = {
    sm: "h-8 px-2.5 text-xs",
    md: "h-9 px-3 text-sm",
    lg: "h-10 px-4 text-base",
  };

  const variantClasses = {
    default:
      "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground data-[state=on]:bg-muted data-[state=on]:text-foreground",
    outline:
      "border border-border bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground data-[state=on]:border-primary/40 data-[state=on]:bg-primary/10 data-[state=on]:text-primary",
    ghost:
      "text-muted-foreground hover:bg-muted hover:text-foreground data-[state=on]:bg-muted data-[state=on]:text-foreground",
    destructive:
      "bg-transparent text-muted-foreground hover:bg-destructive/15 hover:text-destructive data-[state=on]:bg-destructive data-[state=on]:text-destructive-foreground",
  };

  const handleClick = () => {
    if (disabled) return;
    const next = !pressed;
    if (!isControlled) setInternalPressed(next);
    onPressedChange?.(next);
  };

  const sharedClasses = cn(
    "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
    "disabled:pointer-events-none disabled:opacity-50",
    sizeClasses[size] || sizeClasses.md,
    variantClasses[variant] || variantClasses.default,
    className
  );

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (e) => {
        children.props?.onClick?.(e);
        handleClick();
      },
      "data-state": pressed ? "on" : "off",
      "aria-pressed": pressed,
      disabled,
      className: cn(sharedClasses, children.props?.className),
      ...props,
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      data-state={pressed ? "on" : "off"}
      aria-pressed={pressed}
      className={sharedClasses}
      {...props}
    >
      {children}
    </button>
  );
}

export function ToggleGroup({
  type = "single",
  value: controlledValue,
  defaultValue,
  onValueChange,
  variant = "default",
  size = "md",
  disabled = false,
  className,
  children,
  ...props
}) {
  const [internalVal, setInternalVal] = useState(
    defaultValue ?? (type === "single" ? "" : [])
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalVal;

  const handleValueChange = (newValue) => {
    let next;
    if (type === "single") {
      next = newValue === value ? "" : newValue;
    } else {
      const current = Array.isArray(value) ? value : [];
      next = current.includes(newValue)
        ? current.filter((v) => v !== newValue)
        : [...current, newValue];
    }
    if (!isControlled) setInternalVal(next);
    onValueChange?.(next);
  };

  return (
    <div
      role="group"
      className={cn(
        "inline-flex items-center justify-center gap-0.5 rounded-lg border border-border bg-muted/60 p-1 text-muted-foreground",
        className
      )}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          const childValue = child.props.value;
          const isPressed =
            type === "single"
              ? value === childValue
              : Array.isArray(value) && value.includes(childValue);

          return React.cloneElement(child, {
            pressed: isPressed,
            onPressedChange: () => handleValueChange(childValue),
            variant,
            size,
            disabled: disabled || child.props.disabled,
          });
        }
        return child;
      })}
    </div>
  );
}

export function ToggleGroupItem({ value, className, children, ...props }) {
  return (
    <Toggle
      value={value}
      className={cn(
        "rounded-md data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-xs",
        className
      )}
      {...props}
    >
      {children}
    </Toggle>
  );
}

export default Toggle;
