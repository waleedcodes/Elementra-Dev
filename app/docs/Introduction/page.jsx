"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  DocCallout,
  InstallCommand,
} from "@/components/docs";
import { COMPONENT_GROUPS, DOCS_VERSION, TOTAL_COMPONENTS } from "@/lib/docs-nav";

export default function Introduction() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Introduction"
        description={`A collection of ${TOTAL_COMPONENTS} reusable React components styled with Tailwind CSS. Copy components into your project with the CLI and customize the source directly.`}
        meta={<span className="font-mono">{DOCS_VERSION}</span>}
      />

      <DocSection
        title="Quick Start"
        description="Install the core package or pull individual components straight into your source tree."
      >
        <InstallCommand command="npm install elementra-ui" />
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/docs/Installation"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Installation guide
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/docs/Components/button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Browse components
          </Link>
          <Link
            href="/docs/MCP"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            MCP &amp; AI Agents
          </Link>
        </div>
      </DocSection>

      <DocSection title="Principles">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-1.5 border-t border-border pt-4">
            <h3 className="text-sm font-medium text-foreground">
              You own the code
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              The CLI writes readable JSX/TSX source files into your repository so you can edit styles, markup, and behavior without fighting library overrides.
            </p>
          </div>
          <div className="space-y-1.5 border-t border-border pt-4">
            <h3 className="text-sm font-medium text-foreground">
              Semantic theme tokens
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              Colors, borders, and surfaces use CSS custom properties for clean light and dark themes with predictable contrast.
            </p>
          </div>
          <div className="space-y-1.5 border-t border-border pt-4">
            <h3 className="text-sm font-medium text-foreground">
              Composable primitives
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              Components expose explicit sub-parts (header, content, trigger, footer) rather than deeply nested configuration objects.
            </p>
          </div>
          <div className="space-y-1.5 border-t border-border pt-4">
            <h3 className="text-sm font-medium text-foreground">
              Keyboard and ARIA support
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              Interactive overlays, tabs, accordions, and menus support standard focus management and keyboard navigation patterns.
            </p>
          </div>
        </div>
      </DocSection>

      <DocCallout title="About the repository layout">
        Canonical Elementra UI components live under{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          src/components/ui/
        </code>
        , while documentation shell primitives live separately under{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          components/
        </code>
        .
      </DocCallout>

      <DocSection
        title="Component Index"
        description={`All ${TOTAL_COMPONENTS} documented components organized by function.`}
      >
        <div className="space-y-8">
          {COMPONENT_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {group.title}
                <span className="ml-2 font-mono text-[11px] text-muted-foreground/70">
                  {group.items.length}
                </span>
              </h3>
              <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    className="group flex flex-col rounded-md px-2.5 py-2 -mx-2.5 transition-colors hover:bg-muted/70"
                  >
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </span>
                    <span className="text-xs text-muted-foreground line-clamp-1">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
