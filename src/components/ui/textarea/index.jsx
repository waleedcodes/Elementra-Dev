"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function Textarea({
  size = "md",
  intent = "default",
  disabled = false,
  resize = "vertical",
  maxLength,
  className,
  ...props
}) {
  const sizeClasses = {
    sm: "min-h-[64px] px-3 py-2 text-xs rounded-md",
    md: "min-h-[88px] px-3.5 py-2.5 text-sm rounded-lg",
    lg: "min-h-[112px] px-4 py-3 text-base rounded-lg",
  };

  const intentClasses = {
    default:
      "border-input bg-background hover:border-foreground/25 focus-visible:border-ring focus-visible:ring-ring/20",
    success:
      "border-emerald-500/60 bg-background focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20",
    error:
      "border-destructive/60 bg-background focus-visible:border-destructive focus-visible:ring-destructive/20",
  };

  const resizeClasses = {
    none: "resize-none",
    vertical: "resize-y",
    horizontal: "resize-x",
    both: "resize",
  };

  return (
    <div className={cn("w-full", className)}>
      <textarea
        disabled={disabled}
        maxLength={maxLength}
        className={cn(
          "flex w-full border text-foreground shadow-xs outline-none transition-colors duration-150",
          "placeholder:text-muted-foreground/80 focus-visible:ring-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          sizeClasses[size] || sizeClasses.md,
          intentClasses[intent] || intentClasses.default,
          resizeClasses[resize] || resizeClasses.vertical
        )}
        {...props}
      />
      {typeof props.value === "string" && maxLength ? (
        <div className="mt-1.5 text-right font-mono text-[11px] text-muted-foreground">
          {props.value.length}/{maxLength}
        </div>
      ) : null}
    </div>
  );
}

export default Textarea;
