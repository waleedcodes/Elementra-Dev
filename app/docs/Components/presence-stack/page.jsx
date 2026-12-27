"use client";

import React from "react";
import { PresenceStack } from "@/src/components/ui/presence-stack";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const users = [
  { id: "1", name: "Alex Rivera", initials: "AR", status: "editing" },
  { id: "2", name: "Sana Khan", initials: "SK", status: "online" },
  { id: "3", name: "Maya Patel", initials: "MP", status: "idle" },
  { id: "4", name: "David Kim", initials: "DK", status: "online" },
  { id: "5", name: "Noah Lee", initials: "NL", status: "online" },
];

const defaultCode = `import { PresenceStack } from "@/components/ui/presence-stack";

const users = [
  { id: "1", name: "Alex Rivera", initials: "AR", status: "editing" },
  { id: "2", name: "Sana Khan", initials: "SK", status: "online" },
  { id: "3", name: "Maya Patel", initials: "MP", status: "idle" },
  { id: "4", name: "David Kim", initials: "DK", status: "online" },
  { id: "5", name: "Noah Lee", initials: "NL", status: "online" },
];

export default function PresenceStackDemo() {
  return <PresenceStack users={users} max={3} label="5 viewing" />;
}`;

const propsRows = [
  { prop: "users", type: "{ id?, name, initials?, status?: 'online' | 'editing' | 'idle' }[]", default: "[]", description: "Active collaborators displayed in the stack." },
  { prop: "max", type: "number", default: "4", description: "Maximum visible avatars before showing +N." },
  { prop: "label", type: "string", default: "`${n} active`", description: "Optional status summary shown beside the stack." },
];

export default function PresenceStackDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Presence Stack"
        description="Live collaborator avatar stack with status dots, overflow count, and active viewer label."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-col items-center gap-4">
          <PresenceStack users={users} max={3} label="5 viewing · Alex editing" />
          <PresenceStack users={users.slice(0, 2)} label="2 online" />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add presence-stack" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
