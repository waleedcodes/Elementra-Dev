"use client";

import React, { useMemo, useState } from "react";
import { Check, Eye, EyeOff, X } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_RULES = [
  { id: "length", label: "At least 8 characters", test: (v) => v.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { id: "number", label: "One number", test: (v) => /\d/.test(v) },
  { id: "symbol", label: "One special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

const STRENGTH_META = [
  { label: "Empty", color: "bg-muted", text: "text-muted-foreground" },
  { label: "Weak", color: "bg-destructive", text: "text-destructive" },
  { label: "Fair", color: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
  { label: "Good", color: "bg-sky-500", text: "text-sky-600 dark:text-sky-400" },
  { label: "Strong", color: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
];

export function PasswordStrength({
  value: controlledValue,
  defaultValue = "",
  onChange,
  placeholder = "Create a strong password",
  rules = DEFAULT_RULES,
  showChecklist = true,
  disabled = false,
  className,
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [visible, setVisible] = useState(false);

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const results = useMemo(
    () => rules.map((r) => ({ ...r, passed: Boolean(r.test(value)) })),
    [rules, value]
  );

  const passedCount = results.filter((r) => r.passed).length;
  const score = !value
    ? 0
    : Math.min(4, Math.max(1, Math.round((passedCount / Math.max(1, rules.length)) * 4)));
  const meta = STRENGTH_META[score];

  const handleChange = (e) => {
    const next = e.target.value;
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next, score);
  };

  return (
    <div className={cn("w-full space-y-2.5", className)} {...props}>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          disabled={disabled}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete="new-password"
          aria-label="Password"
          className="h-9 w-full rounded-lg border border-input bg-background px-3 pr-9 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {/* 4-segment meter */}
      <div className="space-y-1.5">
        <div
          className="grid grid-cols-4 gap-1.5"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={score}
          aria-label={`Password strength: ${meta.label}`}
        >
          {[1, 2, 3, 4].map((seg) => (
            <span
              key={seg}
              className={cn(
                "h-1.5 rounded-full transition-colors duration-200",
                score >= seg ? meta.color : "bg-muted"
              )}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Strength</span>
          <span className={cn("font-mono font-medium", meta.text)}>
            {meta.label}
          </span>
        </div>
      </div>

      {showChecklist && (
        <ul className="grid gap-1.5 rounded-lg border border-border bg-card p-3 sm:grid-cols-2">
          {results.map((rule) => (
            <li
              key={rule.id}
              className={cn(
                "flex items-center gap-2 text-xs transition-colors",
                rule.passed
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-muted-foreground"
              )}
            >
              {rule.passed ? (
                <Check className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <X className="h-3.5 w-3.5 shrink-0 opacity-50" />
              )}
              <span>{rule.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PasswordStrength;
