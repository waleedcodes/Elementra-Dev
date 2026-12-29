"use client";
import React, { useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Input component
 *
 * Props:
 * - type: text | email | password | number | search | url
 * - size: sm | md | lg
 * - intent: default | success | error
 * - disabled: boolean
 * - leftIcon: ReactNode
 * - rightIcon: ReactNode
 * - showPasswordToggle: boolean (only for type="password")
 * - maxLength: number (enables character counter when provided)
 */
export function Input({
  type = "text",
  size = "md",
  intent = "default",
  disabled = false,
  leftIcon,
  rightIcon,
  showPasswordToggle = true,
  maxLength,
  className,
  ...props
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPassword = type === "password";

  const sizeClasses = useMemo(
    () =>
      ({
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-9 px-3.5 text-sm rounded-lg",
        lg: "h-11 px-4 text-base rounded-lg",
      })[size] || "h-9 px-3.5 text-sm rounded-lg",
    [size]
  );

  const intentClasses = useMemo(
    () =>
      ({
        default:
          "border-input bg-background hover:border-foreground/25 placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-ring/20",
        success:
          "border-emerald-500/60 bg-background placeholder:text-emerald-600/60 dark:placeholder:text-emerald-400/60 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20",
        error:
          "border-destructive/60 bg-background placeholder:text-destructive/60 focus-visible:border-destructive focus-visible:ring-destructive/20",
      })[intent] ||
      "border-input bg-background hover:border-foreground/25 placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:ring-ring/20",
    [intent]
  );

  const leftPadding = leftIcon ? "pl-9" : "";
  const rightPadding =
    rightIcon || (isPassword && showPasswordToggle) ? "pr-9" : "";

  const inputType = isPassword
    ? isPasswordVisible
      ? "text"
      : "password"
    : type;

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "relative inline-flex w-full items-center",
          disabled && "opacity-50"
        )}
      >
        {leftIcon ? (
          <span className="pointer-events-none absolute left-3 inline-flex text-muted-foreground">
            {leftIcon}
          </span>
        ) : null}

        <input
          type={inputType}
          disabled={disabled}
          className={cn(
            "w-full border text-foreground shadow-xs outline-none transition-colors duration-150",
            "focus-visible:ring-2",
            "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
            sizeClasses,
            intentClasses,
            leftPadding,
            rightPadding
          )}
          {...(maxLength ? { maxLength } : {})}
          {...props}
        />

        {isPassword && showPasswordToggle ? (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setIsPasswordVisible((v) => !v)}
            className="absolute right-1.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
          >
            {isPasswordVisible ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        ) : null}

        {rightIcon && !(isPassword && showPasswordToggle) ? (
          <span className="absolute right-3 inline-flex text-muted-foreground">
            {rightIcon}
          </span>
        ) : null}
      </div>

      {typeof props.value === "string" && maxLength ? (
        <div className="mt-1.5 text-right font-mono text-[11px] text-muted-foreground">
          {props.value.length}/{maxLength}
        </div>
      ) : null}
    </div>
  );
}

export default Input;
