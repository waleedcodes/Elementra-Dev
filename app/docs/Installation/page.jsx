"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  CodeBlock,
} from "@/components/docs";

const frameworks = [
  {
    name: "Next.js",
    href: "/docs/Installation/next",
    description: "Recommended setup for App Router and Pages Router projects with Tailwind CSS.",
  },
  {
    name: "React (Vite)",
    href: "/docs/Installation/react",
    description: "Setup guide for client-side React applications bundled with Vite.",
  },
];

const themeCss = `:root {
  --background: 0 0% 100%;
  --foreground: 24 10% 10%;
  --card: 0 0% 99%;
  --card-foreground: 24 10% 10%;
  --muted: 30 12% 96%;
  --muted-foreground: 25 6% 45%;
  --border: 30 10% 89%;
  --primary: 24 94% 50%;
  --primary-foreground: 0 0% 100%;
  --ring: 24 94% 50%;
  --radius: 0.5rem;
}

.dark {
  --background: 24 10% 7%;
  --foreground: 30 10% 94%;
  --card: 24 8% 10%;
  --card-foreground: 30 10% 94%;
  --muted: 24 7% 14%;
  --muted-foreground: 28 6% 62%;
  --border: 24 6% 18%;
  --primary: 24 94% 54%;
  --primary-foreground: 0 0% 100%;
  --ring: 24 94% 54%;
}`;

export default function Installation() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Installation"
        description="Set up Elementra UI with our CLI, the shadcn registry, or direct npm install across 105 components."
      />

      <DocSection
        title="1. Quick Start (Elementra CLI)"
        description="Auto-detects Next.js/Vite, src/ layout, Tailwind version, @/ alias, tsconfig.json types, and your package manager."
      >
        <div className="space-y-3">
          <InstallCommand command="npx elementra-ui init -y --agents" />
          <InstallCommand command="npx elementra-ui add prompt-input reasoning-block tool-call" />
          <InstallCommand command="npx elementra-ui list --category AI" />
          <InstallCommand command="npx elementra-ui validate" />
        </div>
      </DocSection>

      <DocSection
        title="2. Install via shadcn CLI"
        description="Every component is also published as a static shadcn-compatible registry item at /r/<slug>.json."
      >
        <InstallCommand command="npx shadcn@latest add https://elementra-ui.vercel.app/r/prompt-input.json" />
      </DocSection>

      <DocSection
        title="3. Install the package"
        description="Includes compiled ESM + CJS bundles and generated TypeScript declarations (types/index.d.ts)."
      >
        <InstallCommand command="npm install elementra-ui lucide-react clsx tailwind-merge" />
      </DocSection>

      <DocSection
        title="Theme tokens (globals.css)"
        description="Drop these calm, neutral semantic CSS variables into your global stylesheet."
      >
        <CodeBlock code={themeCss} language="css" filename="globals.css" />
      </DocSection>

      <DocSection
        title="For AI coding tools (MCP + Registry)"
        description="Connect Claude Code, Cursor, or Codex via stdio MCP or point agents at our structured endpoints."
      >
        <div className="mb-3">
          <InstallCommand command="claude mcp add elementra-ui -- npx -y elementra-ui mcp" />
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/docs/MCP"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /docs/MCP
          </Link>
          <Link
            href="/llms.txt"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /llms.txt
          </Link>
          <Link
            href="/llms-full.txt"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /llms-full.txt
          </Link>
          <Link
            href="/r/catalog.json"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /r/catalog.json
          </Link>
          <Link
            href="/r/registry.json"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-muted"
          >
            /r/registry.json
          </Link>
        </div>
      </DocSection>

      <DocSection
        title="Frameworks"
        description="Pick the framework you are building with to follow the exact setup steps."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {frameworks.map((framework) => (
            <Link
              key={framework.name}
              href={framework.href}
              className="group flex flex-col justify-between gap-4 rounded-lg border border-border bg-background p-5 transition-colors hover:bg-muted/50"
            >
              <div className="space-y-1.5">
                <h3 className="text-base font-medium text-foreground">
                  {framework.name}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {framework.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                Open guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
