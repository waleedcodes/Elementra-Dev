"use client";

import React from "react";
import { CheckCircle, AlertCircle, Shield } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}`;

const pillCode = `import { Badge } from "@/components/ui/badge";

export default function BadgePills() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="primary" rounded="full">Online</Badge>
      <Badge variant="success" rounded="full">v0.1.7</Badge>
      <Badge variant="secondary" rounded="full">Beta</Badge>
      <Badge variant="danger" rounded="full">12</Badge>
    </div>
  );
}`;

const sizesCode = `import { Badge } from "@/components/ui/badge";

export default function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm" variant="default">Small</Badge>
      <Badge size="md" variant="default">Medium</Badge>
      <Badge size="lg" variant="default">Large</Badge>
    </div>
  );
}`;

const iconsCode = `import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Shield } from "lucide-react";

export default function BadgeWithIcons() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" className="gap-1">
        <CheckCircle className="h-3 w-3" />
        Verified
      </Badge>
      <Badge variant="warning" className="gap-1">
        <AlertCircle className="h-3 w-3" />
        Deprecated
      </Badge>
      <Badge variant="secondary" className="gap-1">
        <Shield className="h-3 w-3" />
        Admin
      </Badge>
    </div>
  );
}`;

const propsRows = [
  {
    prop: "variant",
    type: '"default" | "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "outline"',
    default: '"default"',
    description: "Color tone and semantic style of the badge.",
  },
  {
    prop: "size",
    type: '"sm" | "md" | "lg"',
    default: '"md"',
    description: "Padding and font size scale.",
  },
  {
    prop: "rounded",
    type: '"default" | "full" | "none"',
    default: '"default"',
    description: "Border radius style. Use full for pill badges.",
  },
  {
    prop: "animation",
    type: '"none" | "pulse" | "bounce" | "fade" | "glow"',
    default: '"none"',
    description: "Optional CSS animation class applied to the badge.",
  },
];

export default function BadgeDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Display & Media"
        title="Badge"
        description="A compact label used for status indicators, categories, and short numeric counts."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add badge" />
      </DocSection>

      <DocSection title="Examples" className="space-y-8">
        <ComponentPreview
          title="Pill shape"
          description="Set rounded to full for capsule labels and counters."
          code={pillCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge variant="primary" rounded="full">Online</Badge>
            <Badge variant="success" rounded="full">v0.1.7</Badge>
            <Badge variant="secondary" rounded="full">Beta</Badge>
            <Badge variant="danger" rounded="full">12</Badge>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes"
          description="Three standard sizes for inline metadata and headings."
          code={sizesCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge size="sm" variant="default">Small</Badge>
            <Badge size="md" variant="default">Medium</Badge>
            <Badge size="lg" variant="default">Large</Badge>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="With icons"
          description="Pair icons with concise text for quick visual scanning."
          code={iconsCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge variant="success" className="gap-1">
              <CheckCircle className="h-3 w-3" />
              Verified
            </Badge>
            <Badge variant="warning" className="gap-1">
              <AlertCircle className="h-3 w-3" />
              Deprecated
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Shield className="h-3 w-3" />
              Admin
            </Badge>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
