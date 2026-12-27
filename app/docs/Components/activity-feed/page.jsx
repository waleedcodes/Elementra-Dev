"use client";

import React from "react";
import { ActivityFeed } from "@/src/components/ui/activity-feed";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const items = [
  { id: "1", actor: "Alex Rivera", initials: "AR", action: "merged pull request", target: "#142 docs-theme", timestamp: "12m ago", tag: "main" },
  { id: "2", actor: "Sana Khan", initials: "SK", action: "commented on", target: "PromptInput API", timestamp: "1h ago" },
  { id: "3", actor: "Maya Patel", initials: "MP", action: "published release", target: "v0.1.7", timestamp: "3h ago", tag: "release" },
];

const defaultCode = `import { ActivityFeed } from "@/components/ui/activity-feed";

const items = [
  { id: "1", actor: "Alex Rivera", initials: "AR", action: "merged", target: "#142", timestamp: "12m ago", tag: "main" },
  { id: "2", actor: "Sana Khan", initials: "SK", action: "commented on", target: "PromptInput API", timestamp: "1h ago" },
];

export default function ActivityFeedDemo() {
  return <ActivityFeed items={items} className="max-w-md" />;
}`;

const variantsCode = `import { ActivityFeed } from "@/components/ui/activity-feed";

export default function ActivityFeedVariants() {
  return (
    <div className="space-y-6">
      <ActivityFeed variant="compact" items={items} />
      <ActivityFeed variant="bordered" items={items} />
      <ActivityFeed variant="minimal" items={items} />
    </div>
  );
}`;

const propsRows = [
  { prop: "items", type: "{ id?, actor, initials?, action, target?, timestamp?, tag? }[]", default: "[]", description: "Chronological event records." },
  { prop: "variant", type: '"default" | "compact" | "bordered" | "minimal"', default: '"default"', description: "Visual layout style for event entries." },
];

export default function ActivityFeedDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Activity Feed"
        description="Chronological event timeline for tracking workspace changes, reviews, and releases."
      />

      <ComponentPreview code={defaultCode}>
        <ActivityFeed items={items} className="max-w-md" />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add activity-feed" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">compact</p>
              <ActivityFeed variant="compact" items={items} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">bordered</p>
              <ActivityFeed variant="bordered" items={items} />
            </div>
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-muted-foreground">minimal</p>
              <ActivityFeed variant="minimal" items={items} />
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
