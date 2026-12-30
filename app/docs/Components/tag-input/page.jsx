"use client";

import React, { useState } from "react";
import { TagInput } from "@/src/components/ui/tag-input";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { TagInput } from "@/components/ui/tag-input";

export default function TagInputDemo() {
  return (
    <TagInput
      defaultValue={["nextjs", "tailwindcss"]}
      suggestions={["react", "typescript", "framer-motion", "postgresql", "prisma"]}
      maxTags={6}
      placeholder="Add a skill..."
    />
  );
}`;

const variantsCode = `import { TagInput } from "@/components/ui/tag-input";

export default function TagInputVariants() {
  return (
    <div className="w-full max-w-md space-y-4">
      <TagInput variant="default" defaultValue={["backend", "api"]} />
      <TagInput variant="accent" defaultValue={["featured", "open-source"]} />
      <TagInput variant="outline" defaultValue={["v1.2.0", "mit"]} />
    </div>
  );
}`;

const propsRows = [
  { prop: "value / defaultValue", type: "string[]", default: "[]", description: "Controlled or uncontrolled array of tags." },
  { prop: "onChange", type: "(tags: string[]) => void", default: "undefined", description: "Fires whenever tags are added or removed." },
  { prop: "suggestions", type: "string[]", default: "[]", description: "Autocomplete options shown on focus." },
  { prop: "maxTags", type: "number", default: "undefined", description: "Caps tag count and shows live counter." },
  { prop: "allowDuplicates", type: "boolean", default: "false", description: "Allow repeated case-insensitive tags." },
  { prop: "variant", type: '"default" | "accent" | "outline"', default: '"default"', description: "Visual chip styling." },
];

export default function TagInputDocPage() {
  const [tags, setTags] = useState(["nextjs", "tailwindcss"]);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Tag Input"
        description="Chip input supporting Enter/comma entry, Backspace deletion, comma/newline bulk paste, deduplication, and suggestions."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md">
          <TagInput
            value={tags}
            onChange={setTags}
            suggestions={["react", "typescript", "node", "postgresql", "redis", "docker"]}
            maxTags={6}
            placeholder="Add a technology..."
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add tag-input" />
      </DocSection>

      <DocSection title="Chip Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-md space-y-4">
            <TagInput variant="default" defaultValue={["backend", "api"]} />
            <TagInput variant="accent" defaultValue={["featured", "open-source"]} />
            <TagInput variant="outline" defaultValue={["v1.2.0", "mit"]} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
