"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock, CopyButton } from "./code-block";

export function ComponentPreview({
  children,
  code,
  language = "jsx",
  align = "center",
  resettable = false,
  className,
  previewClassName,
  title,
  description,
  minHeight = "min-h-[220px]",
}) {
  const [tab, setTab] = useState("preview");
  const [resetKey, setResetKey] = useState(0);

  const alignClasses = {
    center: "items-center justify-center",
    start: "items-start justify-start",
    stretch: "items-stretch justify-center",
  };

  return (
    <div className={cn("space-y-3", className)}>
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <h3 className="text-base font-medium tracking-tight text-foreground">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-border bg-background">
        <div className="flex items-center justify-between border-b border-border px-2">
          <div className="flex items-center" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              onClick={() => setTab("preview")}
              className={cn(
                "relative px-3 py-2.5 text-xs font-medium transition-colors",
                tab === "preview"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Preview
              {tab === "preview" && (
                <span className="absolute inset-x-1 bottom-0 h-[1.5px] bg-foreground" />
              )}
            </button>
            {code && (
              <button
                type="button"
                role="tab"
                aria-selected={tab === "code"}
                onClick={() => setTab("code")}
                className={cn(
                  "relative px-3 py-2.5 text-xs font-medium transition-colors",
                  tab === "code"
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Code
                {tab === "code" && (
                  <span className="absolute inset-x-1 bottom-0 h-[1.5px] bg-foreground" />
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-0.5 pr-1">
            {resettable && tab === "preview" && (
              <button
                type="button"
                onClick={() => setResetKey((k) => k + 1)}
                title="Reset preview"
                aria-label="Reset preview"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            {code && <CopyButton value={code.trim()} />}
          </div>
        </div>

        {tab === "preview" ? (
          <div
            key={resetKey}
            data-component-preview="true"
            className={cn(
              "flex w-full flex-col p-6 sm:p-10",
              minHeight,
              alignClasses[align],
              previewClassName
            )}
          >
            {children}
          </div>
        ) : (
          <CodeBlock
            code={code}
            language={language}
            maxHeight={420}
            className="rounded-none border-0"
          />
        )}
      </div>
    </div>
  );
}
