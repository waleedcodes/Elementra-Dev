"use client";

import React from "react";
import { CodeBlock } from "@/src/components/ui/code-block";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleCode = `import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  );
}`;

const defaultCode = `import { CodeBlock } from "@/components/ui/code-block";

export default function CodeBlockDemo() {
  return <CodeBlock filename="counter.jsx" language="jsx" code={code} />;
}`;

const variantsCode = `import { CodeBlock } from "@/components/ui/code-block";

export default function CodeBlockVariants() {
  return (
    <div className="space-y-4">
      <CodeBlock variant="dark" filename="counter.jsx" language="jsx" code={code} />
      <CodeBlock variant="compact" filename="counter.jsx" language="jsx" code={code} showLineNumbers={false} />
      <CodeBlock variant="minimal" filename="counter.jsx" language="jsx" code={code} collapsible maxHeight="130px" />
    </div>
  );
}`;

const propsRows = [
  { prop: "code", type: "string", default: "sample", description: "Source text displayed inside the block." },
  { prop: "filename", type: "string", default: "undefined", description: "Optional file path shown in the header." },
  { prop: "language", type: "string", default: '"jsx"', description: "Language badge text." },
  { prop: "variant", type: '"default" | "dark" | "minimal" | "compact"', default: '"default"', description: "Surface theme and padding density." },
  { prop: "showLineNumbers", type: "boolean", default: "true", description: "Toggles the left line-number gutter." },
  { prop: "collapsible", type: "boolean", default: "false", description: "Adds expand/collapse controls past maxHeight." },
  { prop: "maxHeight", type: "string", default: '"280px"', description: "Collapsed height when collapsible is enabled." },
];

export default function CodeBlockDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Developer Tools"
        title="Code Block"
        description="Copyable source code panel with optional filename header, line numbers, dark surface, and collapsible view."
      />

      <ComponentPreview code={defaultCode}>
        <CodeBlock
          filename="counter.jsx"
          language="jsx"
          code={sampleCode}
          className="max-w-xl"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add code-block" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-xl space-y-5">
            <CodeBlock variant="dark" filename="counter.jsx" language="jsx" code={sampleCode} />
            <CodeBlock variant="compact" filename="counter.jsx" language="jsx" code={sampleCode} showLineNumbers={false} />
            <CodeBlock variant="minimal" filename="counter.jsx" language="jsx" code={sampleCode} collapsible maxHeight="130px" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
