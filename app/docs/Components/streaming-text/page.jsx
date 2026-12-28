"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StreamingText } from "@/src/components/ui/streaming-text";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleText =
  "Elementra UI gives you readable React components styled with Tailwind CSS. Stream responses progressively, display reasoning traces, and let users approve sensitive agent actions before they run.";

const defaultCode = `import { StreamingText } from "@/components/ui/streaming-text";

export default function StreamingTextDemo() {
  return (
    <StreamingText
      text="Elementra UI gives you readable React components styled with Tailwind CSS."
      speed={18}
      chunkSize={2}
      showCursor
    />
  );
}`;

const variantsCode = `import { StreamingText } from "@/components/ui/streaming-text";

export default function StreamingTextVariants() {
  return (
    <div className="space-y-4">
      <StreamingText variant="lead" cursorStyle="bar" text="Lead editorial streaming response." />
      <StreamingText variant="mono" cursorStyle="block" text="npx elementra-ui add streaming-text" />
      <StreamingText variant="muted" cursorStyle="dot" text="Thinking through dependencies..." />
    </div>
  );
}`;

const propsRows = [
  { prop: "text", type: "string", default: '""', description: "Full target string to reveal progressively." },
  { prop: "variant", type: '"default" | "mono" | "lead" | "muted"', default: '"default"', description: "Typography style preset." },
  { prop: "cursorStyle", type: '"bar" | "block" | "dot"', default: '"bar"', description: "Caret shape rendered while streaming." },
  { prop: "speed", type: "number", default: "18", description: "Interval in milliseconds between chunks." },
  { prop: "chunkSize", type: "number", default: "2", description: "Characters revealed per tick." },
  { prop: "showCursor", type: "boolean", default: "true", description: "Displays a pulsing caret until streaming ends." },
  { prop: "isPlaying", type: "boolean", default: "true", description: "Pause or resume the reveal timer." },
  { prop: "onComplete", type: "() => void", default: "undefined", description: "Called once the entire text is visible." },
];

export default function StreamingTextDocPage() {
  const [runId, setRunId] = useState(0);

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Streaming Text"
        description="Progressive token-by-token text reveal for assistant responses with configurable typography and cursor styles."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-lg space-y-4">
          <div className="min-h-[72px] rounded-lg border border-border bg-muted/25 p-4">
            <StreamingText key={runId} text={sampleText} speed={18} chunkSize={2} />
          </div>
          <Button variant="outline" size="sm" onClick={() => setRunId((n) => n + 1)}>
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Replay stream
          </Button>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add streaming-text" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode} resettable>
          <div className="w-full max-w-lg space-y-4">
            <div>
              <p className="mb-1 font-mono text-[11px] text-muted-foreground">lead · bar</p>
              <StreamingText key={`a-${runId}`} variant="lead" cursorStyle="bar" text="Lead editorial streaming response." speed={30} />
            </div>
            <div>
              <p className="mb-1 font-mono text-[11px] text-muted-foreground">mono · block</p>
              <StreamingText key={`b-${runId}`} variant="mono" cursorStyle="block" text="npx elementra-ui add streaming-text" speed={35} chunkSize={1} />
            </div>
            <div>
              <p className="mb-1 font-mono text-[11px] text-muted-foreground">muted · dot</p>
              <StreamingText key={`c-${runId}`} variant="muted" cursorStyle="dot" text="Thinking through dependencies and file imports..." speed={30} />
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
