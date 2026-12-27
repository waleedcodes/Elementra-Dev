"use client";

import React from "react";
import { Check, FileCode, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * DiffViewer — Clean unified code diff card for AI coding agents,
 * with line numbers, +/- counts, and optional Accept / Reject controls.
 * Variants: default | compact | minimal | dark
 */
export function DiffViewer({
  filename,
  lines = [],
  onAccept,
  onReject,
  status,
  variant = "default",
  className,
  ...props
}) {
  const additions = lines.filter((l) => l.type === "add").length;
  const deletions = lines.filter((l) => l.type === "remove").length;
  const isDark = variant === "dark";
  const isCompact = variant === "compact";
  const isMinimal = variant === "minimal";

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-lg border",
        isDark
          ? "border-zinc-800 bg-zinc-950 text-zinc-100"
          : isMinimal
            ? "border-border bg-transparent"
            : "border-border bg-background",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-b",
          isCompact ? "px-2.5 py-1.5" : "px-3 py-2",
          isDark
            ? "border-zinc-800 bg-zinc-900/70"
            : isMinimal
              ? "border-border bg-transparent"
              : "border-border bg-muted/40"
        )}
      >
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <FileCode
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              isDark ? "text-zinc-400" : "text-muted-foreground"
            )}
          />
          <code
            className={cn(
              "truncate font-mono font-medium",
              isDark ? "text-zinc-100" : "text-foreground"
            )}
          >
            {filename}
          </code>
          <span
            className={cn(
              "shrink-0 font-mono text-[11px]",
              isDark ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400"
            )}
          >
            +{additions}
          </span>
          <span
            className={cn(
              "shrink-0 font-mono text-[11px]",
              isDark ? "text-red-400" : "text-destructive"
            )}
          >
            -{deletions}
          </span>
        </div>

        {(onAccept || onReject || status) && (
          <div className="flex items-center gap-1.5 text-xs">
            {status ? (
              <span
                className={cn(
                  "font-mono text-[11px] capitalize",
                  isDark ? "text-zinc-400" : "text-muted-foreground"
                )}
              >
                {status}
              </span>
            ) : (
              <>
                {onReject && (
                  <button
                    type="button"
                    onClick={onReject}
                    className={cn(
                      "inline-flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-medium transition-colors",
                      isDark
                        ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    )}
                  >
                    <X className="h-3 w-3" />
                    Reject
                  </button>
                )}
                {onAccept && (
                  <button
                    type="button"
                    onClick={onAccept}
                    className={cn(
                      "inline-flex h-6 items-center gap-1 rounded px-2 text-[11px] font-medium transition-opacity hover:opacity-85",
                      isDark
                        ? "bg-zinc-100 text-zinc-950"
                        : "bg-foreground text-background"
                    )}
                  >
                    <Check className="h-3 w-3" />
                    Accept
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div
        className={cn(
          "overflow-x-auto font-mono",
          isCompact ? "text-[11px] leading-5" : "text-[12px] leading-6"
        )}
      >
        {lines.map((line, i) => {
          const isAdd = line.type === "add";
          const isRemove = line.type === "remove";

          return (
            <div
              key={i}
              className={cn(
                "flex min-w-max",
                isCompact ? "px-2" : "px-3",
                isDark
                  ? cn(
                      isAdd && "bg-emerald-500/15 text-emerald-200",
                      isRemove && "bg-red-500/15 text-red-200",
                      !isAdd && !isRemove && "text-zinc-300"
                    )
                  : cn(
                      isAdd && "bg-emerald-500/10 text-emerald-950 dark:text-emerald-200",
                      isRemove && "bg-red-500/10 text-red-950 dark:text-red-200",
                      !isAdd && !isRemove && "text-foreground/85"
                    )
              )}
            >
              {!isCompact && (
                <span
                  className={cn(
                    "w-8 shrink-0 select-none pr-2 text-right text-[11px]",
                    isDark ? "text-zinc-600" : "text-muted-foreground/70"
                  )}
                >
                  {line.oldLine ?? ""}
                </span>
              )}
              <span
                className={cn(
                  "shrink-0 select-none text-right text-[11px]",
                  isCompact ? "w-6 pr-2" : "w-8 pr-3",
                  isDark ? "text-zinc-600" : "text-muted-foreground/70"
                )}
              >
                {line.newLine ?? line.oldLine ?? ""}
              </span>
              <span
                className={cn(
                  "w-4 shrink-0 select-none",
                  isAdd && (isDark ? "text-emerald-400" : "text-emerald-600 dark:text-emerald-400"),
                  isRemove && (isDark ? "text-red-400" : "text-destructive"),
                  !isAdd && !isRemove && (isDark ? "text-zinc-600" : "text-muted-foreground/50")
                )}
              >
                {isAdd ? "+" : isRemove ? "-" : " "}
              </span>
              <span className="whitespace-pre pr-4">{line.content}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DiffViewer;
