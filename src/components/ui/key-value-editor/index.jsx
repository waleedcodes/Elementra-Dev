"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

function parseEnvText(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => {
      const idx = line.indexOf("=");
      const key = line.slice(0, idx).trim();
      const rawVal = line.slice(idx + 1).trim();
      const value = rawVal.replace(/^["']|["']$/g, "");
      return { id: makeId(), key, value, enabled: true };
    });
}

export function KeyValueEditor({
  value: controlledRows,
  defaultValue = [{ id: "kv-1", key: "", value: "", enabled: true }],
  onChange,
  keyPlaceholder = "KEY",
  valuePlaceholder = "value",
  secret = false,
  addLabel = "Add variable",
  allowBulkPaste = true,
  className,
  ...props
}) {
  const [internalRows, setInternalRows] = useState(defaultValue);
  const [revealed, setRevealed] = useState({});

  const rows = controlledRows !== undefined ? controlledRows : internalRows;

  const updateRows = (next) => {
    if (controlledRows === undefined) setInternalRows(next);
    onChange?.(next);
  };

  const updateField = (idx, field, val) => {
    const next = rows.map((r, i) => (i === idx ? { ...r, [field]: val } : r));
    updateRows(next);
  };

  const addRow = () => {
    updateRows([...rows, { id: makeId(), key: "", value: "", enabled: true }]);
  };

  const removeRow = (idx) => {
    const next = rows.filter((_, i) => i !== idx);
    updateRows(next.length ? next : [{ id: makeId(), key: "", value: "", enabled: true }]);
  };

  const handlePaste = (idx, e) => {
    if (!allowBulkPaste) return;
    const text = e.clipboardData.getData("text");
    if (!text.includes("=") || (!text.includes("\n") && rows[idx].key)) return;
    const parsed = parseEnvText(text);
    if (parsed.length === 0) return;
    e.preventDefault();
    const before = rows.slice(0, idx);
    const after = rows.slice(idx + 1);
    updateRows([...before, ...parsed, ...after]);
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-[auto_1fr_1fr_auto] items-center gap-2 border-b border-border bg-muted/40 px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        <span className="w-4" />
        <span>Key</span>
        <span>Value</span>
        <span className="w-16 text-right">Actions</span>
      </div>

      <div className="divide-y divide-border">
        {rows.map((row, idx) => {
          const isMasked = secret && !revealed[row.id ?? idx];
          const enabled = row.enabled !== false;

          return (
            <div
              key={row.id ?? idx}
              className={cn(
                "grid grid-cols-[auto_1fr_1fr_auto] items-center gap-2 px-3 py-2 transition-opacity",
                !enabled && "opacity-50"
              )}
            >
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => updateField(idx, "enabled", e.target.checked)}
                aria-label={`Toggle row ${idx + 1}`}
                className="h-4 w-4 rounded border-input accent-primary"
              />
              <input
                type="text"
                value={row.key}
                onChange={(e) => updateField(idx, "key", e.target.value)}
                onPaste={(e) => handlePaste(idx, e)}
                placeholder={keyPlaceholder}
                aria-label={`Key ${idx + 1}`}
                className="h-8 min-w-0 rounded-md border border-input bg-background px-2.5 font-mono text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
              />
              <input
                type={isMasked ? "password" : "text"}
                value={row.value}
                onChange={(e) => updateField(idx, "value", e.target.value)}
                placeholder={valuePlaceholder}
                aria-label={`Value ${idx + 1}`}
                className="h-8 min-w-0 rounded-md border border-input bg-background px-2.5 font-mono text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20"
              />
              <div className="flex w-16 items-center justify-end gap-0.5">
                {secret && (
                  <button
                    type="button"
                    aria-label={isMasked ? "Reveal value" : "Mask value"}
                    onClick={() =>
                      setRevealed((prev) => ({
                        ...prev,
                        [row.id ?? idx]: !prev[row.id ?? idx],
                      }))
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {isMasked ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`Remove row ${idx + 1}`}
                  onClick={() => removeRow(idx)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-border bg-muted/25 px-3 py-2">
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          <Plus className="h-3.5 w-3.5" />
          {addLabel}
        </button>
        {allowBulkPaste && (
          <span className="font-mono text-[11px] text-muted-foreground">
            Paste KEY=VALUE lines
          </span>
        )}
      </div>
    </div>
  );
}

export default KeyValueEditor;
