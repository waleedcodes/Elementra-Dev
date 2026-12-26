"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { getAdjacentDocs } from "@/lib/docs-nav";

export function DocPage({ children, className }) {
  return (
    <article className={cn("w-full space-y-10 pb-16", className)}>
      {children}
    </article>
  );
}

export function DocHeader({
  title,
  description,
  category,
  meta,
  className,
}) {
  return (
    <header className={cn("space-y-2.5 border-b border-border pb-6", className)}>
      {category && (
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {category}
        </p>
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[34px] leading-tight">
          {title}
        </h1>
        {meta && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {meta}
          </div>
        )}
      </div>
      {description && (
        <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  );
}

export function DocSection({ id, title, description, children, className }) {
  return (
    <section id={id} className={cn("scroll-mt-20 space-y-4", className)}>
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <h2 className="text-xl font-semibold tracking-tight text-foreground border-b border-border/60 pb-2">
              {title}
            </h2>
          )}
          {description && (
            <p className="pt-1 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export function DocSteps({ children, className }) {
  return (
    <div
      className={cn(
        "relative ml-3 space-y-8 border-l border-border pl-6",
        className
      )}
    >
      {children}
    </div>
  );
}

export function DocStep({ number, title, description, children }) {
  return (
    <div className="relative space-y-3">
      <span className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background font-mono text-[11px] font-medium text-foreground">
        {number}
      </span>
      <div className="space-y-1">
        <h3 className="text-[15px] font-medium text-foreground">{title}</h3>
        {description && (
          <p className="text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

export function DocCallout({ title, children, className }) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground",
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-foreground/70" />
      <div className="space-y-1 leading-6">
        {title && (
          <p className="font-medium text-foreground">{title}</p>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}

export function DocPager({ className }) {
  const pathname = usePathname();
  const { prev, next } = getAdjacentDocs(pathname);

  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "mt-14 flex items-center justify-between gap-4 border-t border-border pt-6",
        className
      )}
    >
      {prev ? (
        <Link
          href={prev.url}
          className="group flex flex-col items-start gap-1 text-left transition-colors"
        >
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.url}
          className="group flex flex-col items-end gap-1 text-right transition-colors"
        >
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
