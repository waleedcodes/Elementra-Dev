"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

async function copyTextSafe(text) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  value = "",
  label,
  copiedLabel = "Copied",
  variant = "outline",
  size = "md",
  resetDelay = 1800,
  onCopy,
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleClick = async (e) => {
    e.stopPropagation();
    const ok = await copyTextSafe(String(value));
    if (!ok) return;
    setCopied(true);
    onCopy?.(value);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), resetDelay);
  };

  const variants = {
    default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
    outline:
      "border border-border bg-card text-foreground hover:bg-muted hover:border-foreground/20",
    ghost: "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
    inline: "bg-muted/70 text-foreground border border-border/70 font-mono hover:bg-muted",
  };

  const sizes = {
    sm: label ? "h-7 px-2.5 text-xs rounded-md gap-1.5" : "h-7 w-7 rounded-md",
    md: label ? "h-8 px-3 text-xs rounded-lg gap-1.5" : "h-8 w-8 rounded-lg",
    lg: label ? "h-9 px-3.5 text-sm rounded-lg gap-2" : "h-9 w-9 rounded-lg",
  };

  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={copied ? copiedLabel : label || "Copy to clipboard"}
      data-copied={copied || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        "active:scale-[0.97]",
        variants[variant] || variants.outline,
        sizes[size] || sizes.md,
        copied && "text-emerald-600 dark:text-emerald-400 border-emerald-500/35",
        className
      )}
      {...props}
    >
      {copied ? <Check className={iconSize} /> : <Copy className={iconSize} />}
      {label ? <span>{copied ? copiedLabel : label}</span> : null}
    </button>
  );
}

export default CopyButton;
