import React from "react";
import { cn } from "@/lib/utils";

export function Label({
  variant = "default",
  size = "md",
  required = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const variantClasses = {
    default: "text-foreground",
    destructive: "text-destructive",
    success: "text-emerald-600 dark:text-emerald-400",
    warning: "text-amber-600 dark:text-amber-400",
    muted: "text-muted-foreground",
  };

  return (
    <label
      className={cn(
        "inline-flex items-center font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        sizeClasses[size] || sizeClasses.md,
        variantClasses[variant] || variantClasses.default,
        disabled && "cursor-not-allowed opacity-60",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-destructive" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export default Label;
