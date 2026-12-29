"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSteps,
  DocStep,
  InstallCommand,
  CodeBlock,
} from "@/components/docs";

const usageSnippet = `import { Button } from "@/components/ui/button";
import { PromptInput } from "@/components/ui/prompt-input";

export default function App() {
  return (
    <div className="mx-auto max-w-lg space-y-4 p-6">
      <PromptInput variant="elevated" placeholder="Ask anything..." />
      <Button variant="default">Continue</Button>
    </div>
  );
}`;

export default function ReactInstallationPage() {
  return (
    <DocPage>
      <DocHeader
        category="Getting Started"
        title="React (Vite)"
        description="Install and configure Elementra UI in a client-side React project powered by Vite."
      />

      <DocSteps>
        <DocStep
          number={1}
          title="Create a Vite project"
          description="Initialize a new React application using the Vite template."
        >
          <InstallCommand
            commands={{
              npm: "npm create vite@latest my-app -- --template react-ts",
              pnpm: "pnpm create vite my-app --template react-ts",
              yarn: "yarn create vite my-app --template react-ts",
              bun: "bun create vite my-app --template react-ts",
            }}
          />
        </DocStep>

        <DocStep
          number={2}
          title="Install Tailwind CSS (v4.3)"
          description="Add Tailwind CSS v4.3 and the Vite plugin for zero-config builds."
        >
          <InstallCommand command="npm install tailwindcss@latest @tailwindcss/vite@latest" />
        </DocStep>

        <DocStep
          number={3}
          title="Initialize Elementra UI"
          description="Sets up elementra.json and src/lib/utils.js. Projects without an @/ alias automatically use relative imports."
        >
          <InstallCommand command="npx elementra-ui init -y" />
        </DocStep>

        <DocStep
          number={4}
          title="Add components"
          description="Install by name, by category, or switch to the shadcn tab for registry installs."
        >
          <InstallCommand command="npx elementra-ui add button prompt-input" />
        </DocStep>

        <DocStep
          number={5}
          title="Import and verify"
          description="Check dependencies with `npx elementra-ui doctor`, then render your components."
        >
          <CodeBlock code={usageSnippet} language="jsx" title="src/App.jsx" />
        </DocStep>
      </DocSteps>
    </DocPage>
  );
}
