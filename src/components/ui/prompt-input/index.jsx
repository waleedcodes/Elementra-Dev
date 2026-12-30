"use client";

import React, { useRef, useState } from "react";
import { ArrowUp, Paperclip, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";

const CONTAINER_VARIANTS = {
  default: "rounded-lg border border-border bg-background focus-within:border-foreground/40",
  minimal: "rounded-lg border border-transparent bg-muted/50 focus-within:border-border focus-within:bg-background",
  pill: "rounded-full border border-border bg-background px-2 focus-within:border-foreground/40",
  elevated: "rounded-xl border border-border bg-card shadow-sm focus-within:border-foreground/40",
};

const PADDING_SIZES = {
  sm: "px-3 py-2 text-xs leading-5",
  md: "px-3.5 py-3 text-sm leading-6",
  lg: "px-4 py-3.5 text-[15px] leading-6",
};

/**
 * PromptInput — Multi-line AI prompt composer with variants
 * (default, minimal, pill, elevated), sizes, attachments, and stop state.
 */
export function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onStop,
  variant = "default",
  size = "md",
  isStreaming = false,
  disabled = false,
  placeholder = "Ask anything...",
  attachments = [],
  onRemoveAttachment,
  onAttachClick,
  modelSlot,
  hint = "Enter to send · Shift+Enter for newline",
  className,
  minRows = 1,
  maxRows = 8,
  ...props
}) {
  const [internal, setInternal] = useState(defaultValue);
  const textareaRef = useRef(null);

  const currentValue = value !== undefined ? value : internal;
  const isPill = variant === "pill";

  const updateValue = (next) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const autoResize = (el) => {
    if (!el || isPill) return;
    el.style.height = "auto";
    const lineHeight = 22;
    const maxHeight = maxRows * lineHeight + 16;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  };

  const handleSubmit = () => {
    if (disabled || isStreaming) return;
    const trimmed = currentValue.trim();
    if (!trimmed && attachments.length === 0) return;
    onSubmit?.(trimmed, attachments);
    updateValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend =
    !disabled && (currentValue.trim().length > 0 || attachments.length > 0);

  const actionButton = isStreaming ? (
    <button
      type="button"
      onClick={onStop}
      aria-label="Stop generating"
      className={cn(
        "inline-flex h-7 w-7 shrink-0 items-center justify-center bg-foreground text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        isPill ? "rounded-full" : "rounded-md"
      )}
    >
      <Square className="h-3 w-3 fill-current" />
    </button>
  ) : (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={!canSend}
      aria-label="Send prompt"
      className={cn(
        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        isPill && "rounded-full",
        canSend
          ? "bg-primary text-primary-foreground hover:opacity-90"
          : "bg-muted text-muted-foreground cursor-not-allowed"
      )}
    >
      <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );

  if (isPill) {
    return (
      <div
        className={cn(
          "flex w-full items-center gap-2 py-1.5 transition-colors",
          CONTAINER_VARIANTS.pill,
          disabled && "opacity-60",
          className
        )}
        {...props}
      >
        {onAttachClick && (
          <button
            type="button"
            onClick={onAttachClick}
            disabled={disabled}
            aria-label="Attach file"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <Paperclip className="h-3.5 w-3.5" />
          </button>
        )}
        <input
          type="text"
          value={currentValue}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => updateValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-8 flex-1 bg-transparent px-1 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        {actionButton}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full transition-colors",
        CONTAINER_VARIANTS[variant] || CONTAINER_VARIANTS.default,
        disabled && "opacity-60",
        className
      )}
      {...props}
    >
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-3 pt-3">
          {attachments.map((file, idx) => {
            const label = typeof file === "string" ? file : file?.name || `File ${idx + 1}`;
            return (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-1 text-xs text-foreground"
              >
                <Paperclip className="h-3 w-3 text-muted-foreground" />
                <span className="max-w-[160px] truncate">{label}</span>
                {onRemoveAttachment && (
                  <button
                    type="button"
                    aria-label={`Remove ${label}`}
                    onClick={() => onRemoveAttachment(idx)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </span>
            );
          })}
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={minRows}
        value={currentValue}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => {
          updateValue(e.target.value);
          autoResize(e.target);
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          "block w-full resize-none bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed",
          PADDING_SIZES[size] || PADDING_SIZES.md
        )}
      />

      <div className="flex items-center justify-between gap-2 border-t border-border/60 px-2.5 py-2">
        <div className="flex min-w-0 items-center gap-1.5">
          {onAttachClick && (
            <button
              type="button"
              onClick={onAttachClick}
              disabled={disabled}
              aria-label="Attach file"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none"
            >
              <Paperclip className="h-3.5 w-3.5" />
            </button>
          )}
          {modelSlot}
          {hint && (
            <span className="hidden truncate pl-1 font-mono text-[11px] text-muted-foreground sm:inline">
              {hint}
            </span>
          )}
        </div>

        {actionButton}
      </div>
    </div>
  );
}

export default PromptInput;
