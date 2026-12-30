"use client";

import React from "react";
import { toast } from "sonner";
import { ConfirmInput } from "@/src/components/ui/confirm-input";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ConfirmInput } from "@/components/ui/confirm-input";

export default function DeleteWorkspaceGuard() {
  return (
    <ConfirmInput
      phrase="elementra-prod"
      title="Delete workspace"
      description="This permanently removes deployments, audit logs, and API keys."
      confirmLabel="Delete workspace"
      onConfirm={() => console.log("Confirmed")}
    />
  );
}`;

const propsRows = [
  { prop: "phrase", type: "string", default: '"delete"', description: "Exact text user must type to enable confirmation." },
  { prop: "onConfirm", type: "() => void", default: "undefined", description: "Triggered on submit once typed value matches phrase." },
  { prop: "variant", type: '"destructive" | "default"', default: '"destructive"', description: "Visual emphasis for danger vs standard confirmations." },
  { prop: "caseSensitive", type: "boolean", default: "true", description: "Whether phrase comparison enforces exact case." },
];

export default function ConfirmInputDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Confirm Input"
        description="Phrase-matched dangerous action guard for deleting workspaces, revoking tokens, or transferring ownership."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md">
          <ConfirmInput
            phrase="elementra-prod"
            title="Delete workspace"
            description="This permanently removes all deployments, webhooks, and team tokens."
            confirmLabel="Delete workspace"
            cancelLabel="Cancel"
            onCancel={() => toast("Action cancelled")}
            onConfirm={() => toast.error("Confirmed: elementra-prod deleted")}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add confirm-input" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
