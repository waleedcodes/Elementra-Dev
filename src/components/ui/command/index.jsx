"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const CommandContext = React.createContext(null);

export function useCommand() {
  const context = React.useContext(CommandContext);
  if (!context) throw new Error("Command components must be used within <Command>");
  return context;
}

export function Command({
  open,
  onOpenChange,
  placeholder = "Type a command or search...",
  closeOnSelect = true,
  className,
  children,
  ...props
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isOpen = open !== undefined ? open : internalOpen;

  const setIsOpen = useCallback(
    (value) => {
      const next = typeof value === "function" ? value(isOpen) : value;
      if (open === undefined) setInternalOpen(next);
      if (!next) setQuery("");
      onOpenChange?.(next);
    },
    [open, isOpen, onOpenChange]
  );

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className={cn(
          "fixed left-1/2 top-[22%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2",
          "overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl",
          "animate-in fade-in-0 zoom-in-95 duration-150",
          className
        )}
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        <CommandContext.Provider
          value={{ isOpen, setIsOpen, placeholder, query, setQuery, closeOnSelect }}
        >
          {children}
        </CommandContext.Provider>
      </div>
    </div>,
    document.body
  );
}

export function CommandInput({ className, onChange, value: valueProp, ...props }) {
  const { placeholder, query, setQuery } = useCommand();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const currentValue = valueProp !== undefined ? valueProp : query;

  return (
    <div className="flex items-center border-b border-border px-3.5">
      <Search className="mr-2.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <input
        ref={inputRef}
        type="text"
        value={currentValue}
        onChange={(e) => {
          setQuery(e.target.value);
          onChange?.(e);
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "flex h-11 w-full bg-transparent py-3 text-sm text-foreground outline-none",
          "placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, children, ...props }) {
  return (
    <div
      role="listbox"
      className={cn("max-h-[320px] overflow-y-auto overflow-x-hidden p-1.5", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CommandEmpty({ className, children = "No results found.", ...props }) {
  return (
    <div
      className={cn("py-8 text-center text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CommandGroup({ heading, className, children, ...props }) {
  return (
    <div className={cn("p-1", className)} role="group" {...props}>
      {heading && (
        <div className="px-2 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {heading}
        </div>
      )}
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function extractText(node) {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(" ");
  if (React.isValidElement(node)) return extractText(node.props?.children);
  return "";
}

export function CommandItem({
  value,
  keywords = "",
  onSelect,
  disabled = false,
  className,
  children,
  ...props
}) {
  const { query, setIsOpen, closeOnSelect } = useCommand();
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery) {
    const haystack = `${value ?? ""} ${keywords} ${extractText(children)}`.toLowerCase();
    if (!haystack.includes(normalizedQuery)) return null;
  }

  return (
    <div
      role="option"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={() => {
        if (disabled) return;
        onSelect?.(value);
        if (closeOnSelect) setIsOpen(false);
      }}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(value);
          if (closeOnSelect) setIsOpen(false);
        }
      }}
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-foreground outline-none transition-colors",
        "hover:bg-muted focus-visible:bg-muted",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      data-disabled={disabled || undefined}
      {...props}
    >
      {children}
    </div>
  );
}

export function CommandSeparator({ className, ...props }) {
  return <div className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

export function CommandShortcut({ className, ...props }) {
  return (
    <span
      className={cn("ml-auto font-mono text-[11px] tracking-wider text-muted-foreground", className)}
      {...props}
    />
  );
}

export default Command;
