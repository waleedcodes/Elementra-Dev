"use client";

import React, { useState } from "react";
import { AlertTriangle, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function ConfirmInput({
  phrase = "delete",
  title = "Confirm permanent action",
  description,
  confirmLabel = "Confirm",
  cancelLabel,
  onConfirm,
  onCancel,
  variant = "destructive",
  caseSensitive = true,
  isLoading = false,
  className,
  ...props
}) {
  const [typed, setTyped] = useState("");
  const [copiedPhrase, setCopiedPhrase] = useState(false);

  const matches = caseSensitive
    ? typed === phrase
    : typed.trim().toLowerCase() === phrase.trim().toLowerCase();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!matches || isLoading) return;
    onConfirm?.();
  };

  const handleCopyPhrase = async () => {
    try {
      await navigator.clipboard?.writeText(phrase);
      setCopiedPhrase(true);
      setTimeout(() => setCopiedPhrase(false), 1200);
    } catch {}
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "w-full space-y-4 rounded-xl border bg-card p-5 text-card-foreground",
        variant === "destructive" ? "border-destructive/30" : "border-border",
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
            variant === "destructive"
              ? "border-destructive/30 bg-destructive/10 text-destructive"
              : "border-primary/30 bg-primary/10 text-primary"
          )}
        >
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          {description && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            Type{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono font-medium text-foreground">
              {phrase}
            </code>{" "}
            to confirm
          </span>
          <button
            type="button"
            onClick={handleCopyPhrase}
            aria-label="Copy confirmation phrase"
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {copiedPhrase ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            <span>{copiedPhrase ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <input
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder={phrase}
          aria-label={`Type ${phrase} to confirm`}
          className={cn(
            "h-9 w-full rounded-lg border bg-background px-3 font-mono text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus-visible:ring-2",
            matches
              ? "border-emerald-500/60 focus-visible:ring-emerald-500/20"
              : "border-input focus-visible:border-ring focus-visible:ring-ring/20"
          )}
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            {cancelLabel || "Cancel"}
          </button>
        )}
        <button
          type="submit"
          disabled={!matches || isLoading}
          className={cn(
            "inline-flex h-9 items-center justify-center rounded-lg px-4 text-xs font-medium transition-colors",
            "disabled:cursor-not-allowed disabled:opacity-45",
            variant === "destructive"
              ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {isLoading ? "Processing..." : confirmLabel}
        </button>
      </div>
    </form>
  );
}

export default ConfirmInput;
