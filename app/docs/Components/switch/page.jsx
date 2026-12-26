"use client";

import React, { useState } from "react";
import { Switch } from "@/src/components/ui/switch";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <label className="flex items-center gap-3 text-sm">
      <Switch checked={enabled} onChange={setEnabled} />
      <span>Email notifications</span>
    </label>
  );
}`;

const settingsCode = `import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchSettings() {
  const [marketing, setMarketing] = useState(false);
  const [security, setSecurity] = useState(true);

  return (
    <div className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
      <div className="flex items-center justify-between gap-4 p-4">
        <div>
          <p className="text-sm font-medium">Product updates</p>
          <p className="text-xs text-muted-foreground">Release notes and changelogs.</p>
        </div>
        <Switch checked={marketing} onChange={setMarketing} />
      </div>
      <div className="flex items-center justify-between gap-4 p-4">
        <div>
          <p className="text-sm font-medium">Security alerts</p>
          <p className="text-xs text-muted-foreground">Sign-in notifications and warnings.</p>
        </div>
        <Switch checked={security} onChange={setSecurity} />
      </div>
    </div>
  );
}`;

const propsRows = [
  { prop: "checked", type: "boolean", default: "false", description: "Controlled checked state of the switch." },
  { prop: "onChange", type: "(checked: boolean) => void", default: "undefined", description: "Fired when the user toggles the switch." },
  { prop: "disabled", type: "boolean", default: "false", description: "Prevents interaction when true." },
];

export default function SwitchDocPage() {
  const [enabled, setEnabled] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [security, setSecurity] = useState(true);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Switch"
        description="A toggle control for switching between two mutually exclusive states."
      />

      <ComponentPreview code={defaultCode}>
        <label className="flex items-center gap-3 text-sm text-foreground">
          <Switch checked={enabled} onChange={setEnabled} />
          <span>Email notifications</span>
        </label>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add switch" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Settings list"
          description="Pair switches with short titles and descriptions inside preference rows."
          code={settingsCode}
        >
          <div className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-medium text-foreground">Product updates</p>
                <p className="text-xs text-muted-foreground">Release notes and changelogs.</p>
              </div>
              <Switch checked={marketing} onChange={setMarketing} />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-medium text-foreground">Security alerts</p>
                <p className="text-xs text-muted-foreground">Sign-in notifications and warnings.</p>
              </div>
              <Switch checked={security} onChange={setSecurity} />
            </div>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
