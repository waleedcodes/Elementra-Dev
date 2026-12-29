"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Switch = React.forwardRef(
  (
    {
      className,
      checked,
      defaultChecked = false,
      variant = "default",
      size = "md",
      disabled = false,
      animation = "smooth",
      label,
      labelPosition = "right",
      onChange,
      onCheckedChange,
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const actualChecked = isControlled ? checked : internalChecked;

    const handleChange = (event) => {
      if (disabled) return;
      const newChecked = event.target.checked;
      if (!isControlled) {
        setInternalChecked(newChecked);
      }
      onChange?.(event);
      onCheckedChange?.(newChecked);
    };

    const variants = {
      default: {
        base: "bg-muted border-border",
        active: "bg-primary border-primary",
      },
      primary: {
        base: "bg-muted border-border",
        active: "bg-primary border-primary",
      },
      success: {
        base: "bg-muted border-border",
        active: "bg-emerald-500 border-emerald-500",
      },
      warning: {
        base: "bg-muted border-border",
        active: "bg-amber-500 border-amber-500",
      },
      danger: {
        base: "bg-muted border-border",
        active: "bg-destructive border-destructive",
      },
      info: {
        base: "bg-muted border-border",
        active: "bg-sky-500 border-sky-500",
      },
      light: {
        base: "bg-muted border-border",
        active: "bg-foreground/80 border-foreground/80",
      },
      dark: {
        base: "bg-muted border-border",
        active: "bg-foreground border-foreground",
      },
    };

    const sizes = {
      xs: { switch: "h-4 w-7", thumb: "h-3 w-3", translate: "translate-x-3" },
      sm: { switch: "h-5 w-9", thumb: "h-3.5 w-3.5", translate: "translate-x-4" },
      md: { switch: "h-6 w-11", thumb: "h-4 w-4", translate: "translate-x-5" },
      lg: { switch: "h-7 w-13", thumb: "h-5 w-5", translate: "translate-x-6" },
      xl: { switch: "h-8 w-14", thumb: "h-6 w-6", translate: "translate-x-6" },
    };

    const animations = {
      smooth: "transition-transform duration-200 ease-out",
      bounce: "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
      elastic: "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
      none: "",
      slide: "transition-transform duration-250 ease-in-out",
      flip: "transition-transform duration-250 ease-in-out",
    };

    const currentVariant = variants[variant] || variants.default;
    const currentSize = sizes[size] || sizes.md;

    return (
      <label
        className={cn(
          "inline-flex items-center gap-2.5",
          labelPosition === "left" && "flex-row-reverse",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
      >
        <input
          type="checkbox"
          role="switch"
          aria-checked={actualChecked}
          className="peer sr-only"
          checked={actualChecked}
          disabled={disabled}
          onChange={handleChange}
          {...props}
        />
        <span
          ref={ref}
          className={cn(
            "relative inline-flex shrink-0 items-center rounded-full border p-0.5 transition-colors duration-200",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
            currentSize.switch,
            actualChecked ? currentVariant.active : currentVariant.base
          )}
        >
          <span
            className={cn(
              "pointer-events-none inline-block rounded-full bg-background shadow-sm ring-0",
              animations[animation] || animations.smooth,
              currentSize.thumb,
              actualChecked ? currentSize.translate : "translate-x-0"
            )}
          />
        </span>
        {label && (
          <span className="select-none text-sm font-medium text-foreground">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Switch.displayName = "Switch";

export default Switch;
