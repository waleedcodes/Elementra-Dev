"use client";

import React from "react";
import { Alert, AlertTitle, AlertDescription } from "@/src/components/ui/alert";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function AlertDemo() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <Alert variant="default">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          You can add components to your app using the CLI.
        </AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>
          Version 0.1.7 includes updated dark mode tokens.
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Rate limit</AlertTitle>
        <AlertDescription>
          You have used 85% of your monthly API quota.
        </AlertDescription>
      </Alert>
      <Alert variant="error">
        <AlertTitle>Request failed</AlertTitle>
        <AlertDescription>
          Your session has expired. Please sign in again.
        </AlertDescription>
      </Alert>
    </div>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "info" | "success" | "warning" | "error"', default: '"default"', description: "Semantic tone applied to border, background, and text." },
  { prop: "animation", type: '"none" | "fade" | "bounce" | "shake" | "slideDown"', default: '"none"', description: "Optional entrance animation preset." },
];

export default function AlertDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Alert"
        description="Displays a prominent inline message to call attention to status updates, warnings, or errors."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-3">
          <Alert variant="default">
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              You can add components to your app using the CLI.
            </AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>Update available</AlertTitle>
            <AlertDescription>
              Version 0.1.7 includes updated dark mode tokens.
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Rate limit</AlertTitle>
            <AlertDescription>
              You have used 85% of your monthly API quota.
            </AlertDescription>
          </Alert>
          <Alert variant="error">
            <AlertTitle>Request failed</AlertTitle>
            <AlertDescription>
              Your session has expired. Please sign in again.
            </AlertDescription>
          </Alert>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add alert" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
