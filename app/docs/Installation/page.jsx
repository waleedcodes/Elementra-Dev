"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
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

export default function Installation() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Installation"
        description="How to install dependencies, configure Tailwind CSS, and add Elementra UI components to your project."
      />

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

      <DocSection
        title="Add components with the CLI"
        description="In an already configured project, add individual components directly into your source directory."
      >
        <InstallCommand command="npx elementra-ui add button dialog tabs" />
      </DocSection>

      <DocSection
        title="Install the package"
        description="Alternatively, install elementra-ui as a dependency alongside its styling helpers."
      >
        <InstallCommand command="npm install elementra-ui lucide-react clsx tailwind-merge" />
      </DocSection>
    </DocPage>
  );
}
