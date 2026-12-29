"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSteps,
  DocStep,
  InstallCommand,
  CodeBlock,
  DocCallout,
} from "@/components/docs";

const tailwindCss = `@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
}`;

export default function NextInstallationPage() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Next.js"
        description="Install and configure Elementra UI in a Next.js 16.5+ App Router project with Tailwind CSS v4.3."
      />

      <DocSteps>
        <DocStep
          number={1}
          title="Create a project"
          description="Scaffold a new Next.js app with React 19 and Tailwind CSS v4 enabled."
        >
          <InstallCommand
            commands={{
              npm: "npx create-next-app@latest my-app --tailwind --eslint --app",
              pnpm: "pnpm create next-app my-app --tailwind --eslint --app",
              yarn: "yarn create next-app my-app --tailwind --eslint --app",
              bun: "bun create next-app my-app --tailwind --eslint --app",
            }}
          />
        </DocStep>

        <DocStep
          number={2}
          title="Initialize Elementra UI"
          description="Creates elementra.json and the cn() helper automatically based on your project layout and @/ alias."
        >
          <InstallCommand command="npx elementra-ui init -y" />
        </DocStep>

        <DocStep
          number={3}
          title="Configure Tailwind CSS (v4.3)"
          description="Map semantic tokens in app/globals.css using CSS-first @theme inline. No tailwind.config.js required."
        >
          <CodeBlock code={tailwindCss} language="css" title="app/globals.css" />
        </DocStep>

        <DocStep
          number={4}
          title="Add components"
          description="Use the Elementra CLI or switch to the shadcn tab to install via our /r/*.json registry."
        >
          <InstallCommand command="npx elementra-ui add button alert-dialog prompt-input" />
        </DocStep>

        <DocStep
          number={5}
          title="Verify your setup"
          description="Run doctor anytime to check aliases, utils, and missing peer dependencies."
        >
          <InstallCommand command="npx elementra-ui doctor" />
        </DocStep>
      </DocSteps>

      <DocCallout title="Client Components">
        Components that manage state, portals, or browser events include{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground">
          &quot;use client&quot;
        </code>{" "}
        at the top of the file so they can be imported safely from Server Components.
      </DocCallout>
    </DocPage>
  );
}
