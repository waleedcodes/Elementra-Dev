"use client";

import React, { useState } from "react";
import { Lock, Mail, Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Input } from "@/components/ui/input";

export default function InputDemo() {
  return <Input type="email" placeholder="you@example.com" className="max-w-sm" />;
}`;

const iconsCode = `import { Input } from "@/components/ui/input";
import { Mail, Search } from "lucide-react";

export default function InputWithIcons() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <Input
        placeholder="Search documentation..."
        leftIcon={<Search className="h-4 w-4 text-muted-foreground" />}
      />
      <Input
        type="email"
        placeholder="name@company.com"
        leftIcon={<Mail className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}`;

const passwordCode = `import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";

export default function PasswordInput() {
  return (
    <Input
      type="password"
      placeholder="Enter password"
      leftIcon={<Lock className="h-4 w-4 text-muted-foreground" />}
      showPasswordToggle
      className="max-w-sm"
    />
  );
}`;

const statesCode = `import { Input } from "@/components/ui/input";

export default function InputStates() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-foreground">Valid</label>
        <Input intent="success" defaultValue="alexrivera" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-foreground">Error</label>
        <Input intent="error" defaultValue="invalid@" />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-foreground">Disabled</label>
        <Input disabled placeholder="Read-only value" />
      </div>
    </div>
  );
}`;

const sizesCode = `import { Input } from "@/components/ui/input";

export default function InputSizes() {
  return (
    <div className="w-full max-w-sm space-y-3">
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
    </div>
  );
}`;

const propsRows = [
  { prop: "type", type: '"text" | "email" | "password" | "number" | "search" | "url"', default: '"text"', description: "Native input type attribute." },
  { prop: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Controls height, padding, and text size." },
  { prop: "intent", type: '"default" | "success" | "error"', default: '"default"', description: "Border and focus-ring tone for validation states." },
  { prop: "leftIcon", type: "React.ReactNode", default: "undefined", description: "Icon rendered inside the leading edge of the input." },
  { prop: "rightIcon", type: "React.ReactNode", default: "undefined", description: "Icon rendered inside the trailing edge of the input." },
  { prop: "showPasswordToggle", type: "boolean", default: "true", description: "Shows a visibility toggle when type is password." },
  { prop: "maxLength", type: "number", default: "undefined", description: "Enables a character counter when provided." },
];

export default function InputDocPage() {
  const [value, setValue] = useState("");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Input"
        description="A text input field supporting icon slots, validation intents, sizes, and password visibility toggles."
      />

      <ComponentPreview code={defaultCode}>
        <Input
          type="email"
          placeholder="you@example.com"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full max-w-sm"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add input" />
      </DocSection>

      <DocSection title="Examples" className="space-y-8">
        <ComponentPreview
          title="With icons"
          description="Use leftIcon or rightIcon to add contextual glyphs inside the input."
          code={iconsCode}
        >
          <div className="w-full max-w-sm space-y-3">
            <Input
              placeholder="Search documentation..."
              leftIcon={<Search className="h-4 w-4 text-muted-foreground" />}
            />
            <Input
              type="email"
              placeholder="name@company.com"
              leftIcon={<Mail className="h-4 w-4 text-muted-foreground" />}
            />
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Password toggle"
          description='Password inputs include a built-in visibility toggle when showPasswordToggle is enabled.'
          code={passwordCode}
        >
          <Input
            type="password"
            placeholder="Enter password"
            leftIcon={<Lock className="h-4 w-4 text-muted-foreground" />}
            showPasswordToggle
            className="w-full max-w-sm"
          />
        </ComponentPreview>

        <ComponentPreview
          title="Validation & disabled states"
          description="Communicate valid, error, and disabled input states with intent."
          code={statesCode}
        >
          <div className="w-full max-w-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">Valid</label>
              <Input intent="success" defaultValue="alexrivera" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">Error</label>
              <Input intent="error" defaultValue="invalid@" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">Disabled</label>
              <Input disabled placeholder="Read-only value" />
            </div>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes"
          description="Match input height to compact toolbars or spacious forms."
          code={sizesCode}
        >
          <div className="w-full max-w-sm space-y-3">
            <Input size="sm" placeholder="Small" />
            <Input size="md" placeholder="Medium" />
            <Input size="lg" placeholder="Large" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
