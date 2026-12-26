"use client";

import React, { useState, useEffect } from "react";
import { Check, Copy, FileCode } from "lucide-react";
import { useTheme } from "next-themes";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { cn } from "@/lib/utils";

const lightSyntaxTheme = {
  'code[class*="language-"]': { color: "#1c1917", background: "transparent" },
  'pre[class*="language-"]': { color: "#1c1917", background: "transparent" },
  comment: { color: "#78716c", fontStyle: "italic" },
  prolog: { color: "#78716c" },
  doctype: { color: "#78716c" },
  cdata: { color: "#78716c" },
  punctuation: { color: "#57534e" },
  property: { color: "#9a3412" },
  tag: { color: "#9a3412" },
  boolean: { color: "#b45309" },
  number: { color: "#b45309" },
  constant: { color: "#9a3412" },
  symbol: { color: "#9a3412" },
  selector: { color: "#15803d" },
  "attr-name": { color: "#57534e" },
  string: { color: "#166534" },
  char: { color: "#166534" },
  builtin: { color: "#c2410c" },
  inserted: { color: "#166534" },
  operator: { color: "#44403c" },
  entity: { color: "#44403c" },
  url: { color: "#166534" },
  atrule: { color: "#1d4ed8" },
  "attr-value": { color: "#166534" },
  keyword: { color: "#c2410c" },
  function: { color: "#1c1917", fontWeight: "500" },
  "class-name": { color: "#1e3a8a" },
  regex: { color: "#b45309" },
  important: { color: "#b91c1c", fontWeight: "500" },
};

const darkSyntaxTheme = {
  'code[class*="language-"]': { color: "#e7e5e4", background: "transparent" },
  'pre[class*="language-"]': { color: "#e7e5e4", background: "transparent" },
  comment: { color: "#78716c", fontStyle: "italic" },
  prolog: { color: "#78716c" },
  doctype: { color: "#78716c" },
  cdata: { color: "#78716c" },
  punctuation: { color: "#a8a29e" },
  property: { color: "#fdba74" },
  tag: { color: "#fdba74" },
  boolean: { color: "#fcd34d" },
  number: { color: "#fcd34d" },
  constant: { color: "#fdba74" },
  symbol: { color: "#fdba74" },
  selector: { color: "#86efac" },
  "attr-name": { color: "#d6d3d1" },
  string: { color: "#86efac" },
  char: { color: "#86efac" },
  builtin: { color: "#fb923c" },
  inserted: { color: "#86efac" },
  operator: { color: "#d6d3d1" },
  entity: { color: "#d6d3d1" },
  url: { color: "#86efac" },
  atrule: { color: "#93c5fd" },
  "attr-value": { color: "#86efac" },
  keyword: { color: "#fb923c" },
  function: { color: "#f5f5f4" },
  "class-name": { color: "#93c5fd" },
  regex: { color: "#fcd34d" },
  important: { color: "#fca5a5" },
};

export function CopyButton({ value, className, label }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {label ? <span>{copied ? "Copied" : label}</span> : null}
    </button>
  );
}

export function CodeBlock({
  code = "",
  language = "jsx",
  title,
  showLineNumbers = false,
  className,
  maxHeight,
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const trimmed = String(code || "").trim();

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-border bg-muted/40",
        className
      )}
    >
      {title ? (
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-3.5 py-2">
          <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <FileCode className="h-3.5 w-3.5" />
            {title}
          </span>
          <CopyButton value={trimmed} />
        </div>
      ) : (
        <CopyButton
          value={trimmed}
          className="absolute right-2.5 top-2.5 z-10 bg-background/80 backdrop-blur-sm border-border/60"
        />
      )}

      <div
        className={cn("overflow-x-auto", maxHeight && "overflow-y-auto")}
        style={maxHeight ? { maxHeight } : undefined}
      >
        <SyntaxHighlighter
          language={language}
          style={isDark ? darkSyntaxTheme : lightSyntaxTheme}
          showLineNumbers={showLineNumbers}
          lineNumberStyle={{
            color: isDark ? "#57534e" : "#a8a29e",
            paddingRight: "1rem",
            minWidth: "2.25rem",
            userSelect: "none",
          }}
          customStyle={{
            margin: 0,
            padding: title ? "1rem" : "1rem 3rem 1rem 1rem",
            background: "transparent",
            fontSize: "0.8125rem",
            lineHeight: "1.6",
            fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, monospace",
          }}
          codeTagProps={{
            style: {
              fontFamily: "inherit",
            },
          }}
        >
          {trimmed}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
