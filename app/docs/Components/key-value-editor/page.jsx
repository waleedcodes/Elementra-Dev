"use client";

import React from "react";
import { KeyValueEditor } from "@/src/components/ui/key-value-editor";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { KeyValueEditor } from "@/components/ui/key-value-editor";

export default function EnvVarsEditor() {
  return (
    <KeyValueEditor
      secret
      defaultValue={[
        { id: "1", key: "DATABASE_URL", value: "postgres://...", enabled: true },
        { id: "2", key: "NEXT_PUBLIC_SITE_URL", value: "https://elementra-ui.vercel.app", enabled: true },
      ]}
      onChange={(rows) => console.log(rows)}
    />
  );
}`;

const propsRows = [
  { prop: "value / defaultValue", type: "Array<{ id, key, value, enabled }>", default: "1 blank row", description: "Controlled or uncontrolled rows." },
  { prop: "onChange", type: "(rows) => void", default: "undefined", description: "Invoked on add, edit, toggle, remove, or paste." },
  { prop: "secret", type: "boolean", default: "false", description: "Masks values by default with per-row reveal toggles." },
  { prop: "allowBulkPaste", type: "boolean", default: "true", description: "Parses multi-line KEY=VALUE .env snippets when pasted into any key input." },
  { prop: "addLabel", type: "string", default: '"Add variable"', description: "Label for the add-row action." },
];

export default function KeyValueEditorDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Key Value Editor"
        description="Structured editor for environment variables, HTTP headers, and metadata pairs with secret masking and .env bulk paste."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-2xl">
          <KeyValueEditor
            secret
            defaultValue={[
              { id: "1", key: "DATABASE_URL", value: "postgres://localhost:5432/app", enabled: true },
              { id: "2", key: "NEXT_PUBLIC_APP_URL", value: "https://elementra-ui.vercel.app", enabled: true },
              { id: "3", key: "DEBUG_LOGS", value: "false", enabled: false },
            ]}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add key-value-editor" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
