"use client";

import React from "react";
import { Avatar, AvatarGroup } from "@/src/components/ui/avatar";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Avatar } from "@/components/ui/avatar";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar fallback="AR" status="online" size="lg" />
      <Avatar fallback="SK" status="busy" size="lg" />
      <Avatar fallback="MK" status="away" size="lg" />
      <Avatar fallback="JD" status="offline" size="lg" />
    </div>
  );
}`;

const groupCode = `import { Avatar, AvatarGroup } from "@/components/ui/avatar";

export default function AvatarGroupDemo() {
  return (
    <AvatarGroup max={4} size="md">
      <Avatar fallback="AL" />
      <Avatar fallback="TC" />
      <Avatar fallback="MR" />
      <Avatar fallback="EV" />
      <Avatar fallback="DK" />
      <Avatar fallback="HN" />
    </AvatarGroup>
  );
}`;

const sizesCode = `import { Avatar } from "@/components/ui/avatar";

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="xs" fallback="XS" />
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
      <Avatar size="xl" fallback="XL" />
      <Avatar size="lg" shape="square" fallback="SQ" />
    </div>
  );
}`;

const propsRows = [
  { prop: "src", type: "string", default: "undefined", description: "Image URL for the avatar portrait." },
  { prop: "fallback", type: "string", default: "undefined", description: "Initials displayed when no image is loaded." },
  { prop: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "Diameter or edge size of the avatar." },
  { prop: "shape", type: '"circle" | "square"', default: '"circle"', description: "Corner geometry of the avatar frame." },
  { prop: "status", type: '"online" | "offline" | "away" | "busy"', default: "undefined", description: "Optional presence dot displayed at the corner." },
];

export default function AvatarDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Display & Media"
        title="Avatar"
        description="An image element with automatic fallback initials, presence status indicators, and group stacking."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1.5">
            <Avatar fallback="AR" status="online" size="lg" />
            <span className="text-xs text-muted-foreground">Online</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Avatar fallback="SK" status="busy" size="lg" />
            <span className="text-xs text-muted-foreground">Busy</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Avatar fallback="MK" status="away" size="lg" />
            <span className="text-xs text-muted-foreground">Away</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <Avatar fallback="JD" status="offline" size="lg" />
            <span className="text-xs text-muted-foreground">Offline</span>
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add avatar" />
      </DocSection>

      <DocSection title="Examples" className="space-y-8">
        <ComponentPreview
          title="Group stack"
          description="Display overlapping avatars with an automatic overflow counter."
          code={groupCode}
        >
          <AvatarGroup max={4} size="md">
            <Avatar fallback="AL" />
            <Avatar fallback="TC" />
            <Avatar fallback="MR" />
            <Avatar fallback="EV" />
            <Avatar fallback="DK" />
            <Avatar fallback="HN" />
          </AvatarGroup>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes and shapes"
          description="Switch between five sizes and circular or square geometry."
          code={sizesCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Avatar size="xs" fallback="XS" />
            <Avatar size="sm" fallback="SM" />
            <Avatar size="md" fallback="MD" />
            <Avatar size="lg" fallback="LG" />
            <Avatar size="xl" fallback="XL" />
            <Avatar size="lg" shape="square" fallback="SQ" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
