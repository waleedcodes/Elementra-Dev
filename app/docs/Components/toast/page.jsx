"use client";

import React from "react";
import { ToastProvider, useToast } from "@/src/components/ui/toast";
import { Button } from "@/src/components/ui/button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ToastProvider, useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

function ToastButtons() {
  const { addToast } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => addToast("Changes saved", { variant: "success", title: "Saved" })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => addToast("Request failed", { variant: "destructive", title: "Error" })}>
        Error
      </Button>
      <Button variant="outline" onClick={() => addToast("Storage almost full", { variant: "warning", progress: true })}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => addToast("Update available", { variant: "info" })}>
        Info
      </Button>
    </div>
  );
}

export default function ToastDemo() {
  return (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  );
}`;

const propsRows = [
  { prop: "variant", type: '"default" | "success" | "info" | "warning" | "destructive"', default: '"default"', description: "Color accent and status styling passed in addToast options." },
  { prop: "title", type: "ReactNode", default: "undefined", description: "Optional heading rendered above the message." },
  { prop: "position", type: '"top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center"', default: '"bottom-right"', description: "Screen corner anchor for stacked toasts." },
  { prop: "duration", type: "number", default: "4500", description: "Auto-dismiss timeout in milliseconds (Infinity disables)." },
  { prop: "progress", type: "boolean", default: "false", description: "Shows a countdown bar along the bottom edge." },
  { prop: "dismissible", type: "boolean", default: "true", description: "Renders a close button inside the toast." },
];

function ToastShowcaseButtons() {
  const { addToast } = useToast();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          addToast("Deployment queued for production.", {
            title: "Default Toast",
          })
        }
      >
        Default
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          addToast("All 105 templates synced cleanly.", {
            title: "Saved",
            variant: "success",
            progress: true,
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          addToast("Could not connect to PostgreSQL.", {
            title: "Error",
            variant: "destructive",
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          addToast("Token usage at 85% of daily cap.", {
            title: "Warning",
            variant: "warning",
            progress: true,
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          addToast("Elementra UI v1.2.0 is ready.", {
            title: "Info",
            variant: "info",
          })
        }
      >
        Info
      </Button>
    </div>
  );
}

export default function ToastDocPage() {
  return (
    <ToastProvider>
      <DocPage>
        <DocHeader
          category="Overlays & Feedback"
          title="Toast"
          description="Non-blocking floating notification stack managed via ToastProvider and useToast()."
        />

        <ComponentPreview code={defaultCode}>
          <ToastShowcaseButtons />
        </ComponentPreview>

        <DocSection title="Installation">
          <InstallCommand command="npx elementra-ui add toast" />
          <p className="text-xs text-muted-foreground">
            Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
          </p>
        </DocSection>

        <DocSection title="API Reference">
          <PropsTable rows={propsRows} />
        </DocSection>
      </DocPage>
    </ToastProvider>
  );
}
