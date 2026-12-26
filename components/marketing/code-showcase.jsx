"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/docs";
import { COMPONENT_GROUPS, TOTAL_COMPONENTS } from "@/lib/docs-nav";

const CODE_FILES = [
  {
    id: "card",
    label: "project-card.jsx",
    language: "jsx",
    code: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ProjectCard() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>
          Start from a clean Tailwind CSS setup.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Edit styles and markup directly in your codebase.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Continue</Button>
      </CardFooter>
    </Card>
  );
}`,
  },
  {
    id: "tailwind",
    label: "tailwind.config.js",
    language: "javascript",
    code: `/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};`,
  },
  {
    id: "utils",
    label: "lib/utils.js",
    language: "javascript",
    code: `import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}`,
  },
];

const steps = [
  {
    number: "01",
    title: "Install or run the CLI",
    description:
      "Install elementra-ui once or run the CLI directly with npx, pnpm dlx, or bunx.",
  },
  {
    number: "02",
    title: "Add only what you use",
    description:
      "Pull individual components into src/components/ui without shipping unused abstractions.",
  },
  {
    number: "03",
    title: "Own the source",
    description:
      "Every file is readable React and Tailwind CSS—change variants, tokens, and markup directly.",
  },
];

export function CodeShowcase() {
  const [activeFileId, setActiveFileId] = useState("card");
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [query, setQuery] = useState("");

  const activeFile = CODE_FILES.find((f) => f.id === activeFileId) || CODE_FILES[0];
  const trimmed = query.trim().toLowerCase();

  const filteredGroups = COMPONENT_GROUPS.filter(
    (g) => selectedGroup === "All" || g.title === selectedGroup
  )
    .map((group) => ({
      ...group,
      items: trimmed
        ? group.items.filter(
            (item) =>
              item.title.toLowerCase().includes(trimmed) ||
              item.description?.toLowerCase().includes(trimmed)
          )
        : group.items,
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <section className="border-b border-border bg-muted/20">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Simple workflow
                </h2>
                <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                  No opaque theme runtime or deeply nested config objects. Just
                  standard React components wired to semantic CSS tokens.
                </p>
              </div>

              <div className="space-y-6">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 border-t border-border pt-4"
                  >
                    <span className="pt-0.5 font-mono text-xs text-muted-foreground">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm font-medium text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-7">
              <div className="flex items-center gap-1 border-b border-border" role="tablist">
                {CODE_FILES.map((file) => {
                  const active = file.id === activeFileId;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFileId(file.id)}
                      className={cn(
                        "relative px-3 py-2 font-mono text-xs transition-colors",
                        active
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {file.label}
                      {active && (
                        <span className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-primary" />
                      )}
                    </button>
                  );
                })}
              </div>

              <CodeBlock
                code={activeFile.code}
                language={activeFile.language}
                maxHeight={400}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Component directory
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Browse all {TOTAL_COMPONENTS} documented components by category or name.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter components..."
                aria-label="Filter component directory"
                className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-1.5">
            {["All", ...COMPONENT_GROUPS.map((g) => g.title)].map((name) => {
              const active = selectedGroup === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedGroup(name)}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {filteredGroups.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
              No components match “{query}”.
            </div>
          ) : (
            <div className="space-y-10">
              {filteredGroups.map((group) => (
                <div key={group.title} className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-border pb-2">
                    <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground/70">
                      {group.items.length}
                    </span>
                  </div>
                  <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <Link
                        key={item.url}
                        href={item.url}
                        className="group -mx-2.5 flex items-start justify-between gap-2 rounded-md px-2.5 py-2 transition-colors hover:bg-muted/60"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                            {item.title}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {item.description}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
