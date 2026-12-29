"use client";
import React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
  children,
  ...props
}) {
  if (children) {
    return (
      <nav
        role="navigation"
        aria-label="pagination"
        className={cn("mx-auto flex w-full justify-center", className)}
        {...props}
      >
        {children}
      </nav>
    );
  }

  const current = currentPage || 1;
  const total = totalPages || 1;

  const generatePages = () => {
    const pages = [];
    const leftSibling = Math.max(current - siblingCount, 1);
    const rightSibling = Math.min(current + siblingCount, total);

    const showLeftEllipsis = leftSibling > 2;
    const showRightEllipsis = rightSibling < total - 1;

    pages.push(1);
    if (showLeftEllipsis) {
      pages.push("...");
    } else if (total > 1 && leftSibling === 2) {
      pages.push(2);
    }

    for (let i = Math.max(2, leftSibling); i <= Math.min(total - 1, rightSibling); i++) {
      if (!pages.includes(i)) pages.push(i);
    }

    if (showRightEllipsis) {
      pages.push("...");
    } else if (total > 1 && rightSibling === total - 1) {
      pages.push(total - 1);
    }

    if (total > 1 && !pages.includes(total)) {
      pages.push(total);
    }
    return pages;
  };

  const pages = generatePages();

  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("flex select-none items-center justify-center gap-1", className)}
      {...props}
    >
      <button
        type="button"
        disabled={current <= 1}
        onClick={() => onPageChange?.(current - 1)}
        className={cn(
          "inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          "disabled:cursor-not-allowed disabled:opacity-40"
        )}
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Previous</span>
      </button>

      {pages.map((page, idx) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${idx}`}
              className="inline-flex h-9 w-9 items-center justify-center text-muted-foreground"
            >
              <MoreHorizontal className="h-4 w-4" />
            </span>
          );
        }

        const isCurrent = page === current;
        return (
          <button
            key={page}
            type="button"
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => onPageChange?.(page)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              isCurrent
                ? "border border-primary/35 bg-primary/10 text-primary"
                : "border border-transparent bg-transparent text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground"
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={current >= total}
        onClick={() => onPageChange?.(current + 1)}
        className={cn(
          "inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors",
          "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          "disabled:cursor-not-allowed disabled:opacity-40"
        )}
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

export function PaginationContent({ className, ...props }) {
  return <ul className={cn("flex flex-row items-center gap-1", className)} {...props} />;
}

export function PaginationItem({ className, ...props }) {
  return <li className={cn("", className)} {...props} />;
}

export function PaginationLink({ className, isActive, size = "icon", children, ...props }) {
  return (
    <button
      type="button"
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        size === "icon" ? "h-9 w-9" : "h-9 px-3.5 py-2",
        isActive
          ? "border border-primary/35 bg-primary/10 text-primary"
          : "border border-transparent text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function PaginationPrevious({ className, disabled, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label="Go to previous page"
      className={cn(
        "inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span>Previous</span>
    </button>
  );
}

export function PaginationNext({ className, disabled, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label="Go to next page"
      className={cn(
        "inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <span>Next</span>
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

export function PaginationEllipsis({ className, ...props }) {
  return (
    <span
      aria-hidden
      className={cn("flex h-9 w-9 items-center justify-center text-muted-foreground", className)}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export default Pagination;
