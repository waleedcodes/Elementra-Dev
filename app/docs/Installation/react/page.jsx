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

export default function App() {
  return <Button variant="default">Continue</Button>;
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
          title="Install dependencies"
          description="Install Elementra UI along with icon and class-merging utilities."
        >
          <InstallCommand command="npm install elementra-ui lucide-react clsx tailwind-merge" />
        </DocStep>

        <DocStep
          number={3}
          title="Install Tailwind CSS"
          description="Add Tailwind CSS, PostCSS, and Autoprefixer to your dev dependencies."
        >
          <InstallCommand command="npm install -D tailwindcss postcss autoprefixer" />
        </DocStep>

        <DocStep
          number={4}
          title="Add a component and use it"
          description="Copy components with the CLI or import directly from elementra-ui."
        >
          <CodeBlock code={usageSnippet} language="jsx" title="src/App.jsx" />
        </DocStep>
      </DocSteps>
    </DocPage>
  );
}
