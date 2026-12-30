"use client";
import React, { useState, useRef, useCallback } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

function matchesAccept(file, accept) {
  if (!accept || accept === "*") return true;
  const rules = accept.split(",").map((r) => r.trim().toLowerCase()).filter(Boolean);
  if (rules.length === 0) return true;
  const fileName = file.name.toLowerCase();
  const mime = (file.type || "").toLowerCase();

  return rules.some((rule) => {
    if (rule.startsWith(".")) return fileName.endsWith(rule);
    if (rule.endsWith("/*")) return mime.startsWith(rule.slice(0, -1));
    return mime === rule;
  });
}

export function FileUpload({
  onFilesChange,
  accept = "*",
  maxFiles = 5,
  maxSizeMB = 10,
  multiple = true,
  className,
  ...props
}) {
  const [files, setFiles] = useState([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFiles = useCallback(
    (newFilesList) => {
      setError(null);
      const incoming = Array.from(newFilesList);

      const validFiles = incoming.filter((file) => {
        if (!matchesAccept(file, accept)) {
          setError(`File "${file.name}" does not match accepted type (${accept}).`);
          return false;
        }
        const sizeMB = file.size / (1024 * 1024);
        if (sizeMB > maxSizeMB) {
          setError(`File "${file.name}" exceeds the maximum size limit of ${maxSizeMB}MB.`);
          return false;
        }
        return true;
      });

      if (validFiles.length === 0) return;

      setFiles((prev) => {
        const merged = multiple ? [...prev, ...validFiles] : validFiles.slice(0, 1);
        const deduped = [];
        const seen = new Set();
        for (const f of merged) {
          const key = `${f.name}:${f.size}`;
          if (!seen.has(key)) {
            seen.add(key);
            deduped.push(f);
          }
        }
        const limited = deduped.length > maxFiles ? deduped.slice(0, maxFiles) : deduped;
        if (deduped.length > maxFiles) {
          setError(`Maximum limit of ${maxFiles} files reached.`);
        }
        onFilesChange?.(limited);
        return limited;
      });
    },
    [accept, maxFiles, maxSizeMB, multiple, onFilesChange]
  );

  const removeFile = (index) => {
    setFiles((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      onFilesChange?.(updated);
      return updated;
    });
  };

  return (
    <div className={cn("w-full space-y-3", className)} {...props}>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload files"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragOver(false);
        }}
        className={cn(
          "relative flex cursor-pointer select-none flex-col items-center justify-center rounded-xl border border-dashed p-8 transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          isDragOver
            ? "border-primary bg-primary/8"
            : "border-border bg-card hover:border-foreground/30 hover:bg-muted/40"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
            e.target.value = "";
          }}
          className="hidden"
        />
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
          <Upload className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-foreground">
          Click to upload <span className="font-normal text-muted-foreground">or drag and drop</span>
        </p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          Max {maxSizeMB}MB · Up to {maxFiles} file{maxFiles > 1 ? "s" : ""}
        </p>
      </div>

      {error && <p className="text-xs font-medium text-destructive">{error}</p>}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, idx) => (
            <div
              key={`${file.name}-${file.size}-${idx}`}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 font-mono text-[10px] font-semibold uppercase text-primary">
                  {(file.name.split(".").pop() || "file").slice(0, 4)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">{file.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                aria-label={`Remove ${file.name}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FileUpload;
