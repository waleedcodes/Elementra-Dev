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

const tailwindConfig = `/** @type {import('tailwindcss').Config} */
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
    },
  },
  plugins: [require("tailwindcss-animate")],
};`;

const utilsSnippet = `import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}`;

export default function NextInstallationPage() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="Next.js"
        description="Install and configure Elementra UI in a Next.js App Router project."
      />

      <DocSteps>
        <DocStep
          number={1}
          title="Create a project"
          description="Scaffold a new Next.js app with Tailwind CSS enabled."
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
          title="Install dependencies"
          description="Install Elementra UI and its peer utilities."
        >
          <InstallCommand command="npm install elementra-ui lucide-react clsx tailwind-merge" />
        </DocStep>

        <DocStep
          number={3}
          title="Configure Tailwind CSS"
          description="Make sure Tailwind scans your app, components, and src directories and maps semantic color tokens."
        >
          <CodeBlock code={tailwindConfig} language="javascript" title="tailwind.config.js" />
        </DocStep>

        <DocStep
          number={4}
          title="Add class-name helper"
          description="Create a shared cn helper for merging Tailwind utility classes cleanly."
        >
          <CodeBlock code={utilsSnippet} language="javascript" title="lib/utils.js" />
        </DocStep>

        <DocStep
          number={5}
          title="Add components"
          description="Use the CLI to copy any components you need into your project."
        >
          <InstallCommand command="npx elementra-ui add button alert-dialog tabs" />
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
