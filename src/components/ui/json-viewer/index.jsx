"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronRight, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

function JsonNode({ name, value, depth, defaultExpandedDepth }) {
  const [expanded, setExpanded] = useState(depth < defaultExpandedDepth);

  const isArray = Array.isArray(value);
  const isObject = value !== null && typeof value === "object";

  if (!isObject) {
    let valClass = "text-foreground";
    let formatted = String(value);
    if (typeof value === "string") {
      valClass = "text-emerald-600 dark:text-emerald-400";
      formatted = `"${value}"`;
    } else if (typeof value === "number") {
      valClass = "text-sky-600 dark:text-sky-400";
    } else if (typeof value === "boolean") {
      valClass = "text-amber-600 dark:text-amber-400";
    } else if (value === null) {
      valClass = "text-muted-foreground italic";
      formatted = "null";
    }

    return (
      <div className="flex items-start gap-1.5 py-0.5 pl-4 font-mono text-xs leading-relaxed">
        {name !== undefined && (
          <span className="shrink-0 text-primary">&quot;{name}&quot;:</span>
        )}
        <span className={cn("break-all", valClass)}>{formatted}</span>
      </div>
    );
  }

  const entries = isArray
    ? value.map((v, i) => [i, v])
    : Object.entries(value);
  const openBracket = isArray ? "[" : "{";
  const closeBracket = isArray ? "]" : "}";

  return (
    <div className="font-mono text-xs leading-relaxed">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="flex w-full items-center gap-1 rounded px-1 py-0.5 text-left hover:bg-muted/60"
      >
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        )}
        {name !== undefined && (
          <span className="text-primary">&quot;{name}&quot;:</span>
        )}
        <span className="text-muted-foreground">{openBracket}</span>
        {!expanded && (
          <span className="text-muted-foreground">
            {entries.length} {isArray ? "items" : "keys"} {closeBracket}
          </span>
        )}
      </button>

      {expanded && (
        <div className="ml-3 border-l border-border/70 pl-2">
          {entries.map(([k, v]) => (
            <JsonNode
              key={k}
              name={isArray ? undefined : k}
              value={v}
              depth={depth + 1}
              defaultExpandedDepth={defaultExpandedDepth}
            />
          ))}
          <div className="pl-4 text-muted-foreground">{closeBracket}</div>
        </div>
      )}
    </div>
  );
}

export function JsonViewer({
  data,
  title = "payload.json",
  defaultExpandedDepth = 2,
  showCopy = true,
  className,
  ...props
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2">
        <span className="font-mono text-xs font-medium text-foreground">
          {title}
        </span>
        {showCopy && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy JSON"}</span>
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-auto p-3.5">
        <JsonNode
          value={data}
          depth={0}
          defaultExpandedDepth={defaultExpandedDepth}
        />
      </div>
    </div>
  );
}

export default JsonViewer;
