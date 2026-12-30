"use client";

import React from "react";
import { toast } from "sonner";
import { ChatMessage } from "@/src/components/ui/chat-message";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ChatMessage } from "@/components/ui/chat-message";

export default function ChatMessageDemo() {
  return (
    <div className="w-full max-w-xl space-y-6">
      <ChatMessage role="user" author="You" timestamp="09:41">
        Why did the Tailwind build drop classes from src/components/ui?
      </ChatMessage>
      <ChatMessage
        role="assistant"
        author="Assistant"
        timestamp="09:41"
        copyText="Add ./src/**/*.{js,ts,jsx,tsx,mdx} to tailwind.config.js."
        onRegenerate={() => console.log("regenerate")}
        onFeedback={(value) => console.log("feedback:", value)}
      >
        Add ./src/**/*.jsx to the content array in tailwind.config.js and rebuild.
      </ChatMessage>
    </div>
  );
}`;

const bubbleCode = `import { ChatMessage } from "@/components/ui/chat-message";

export default function BubbleMessages() {
  return (
    <div className="w-full max-w-xl space-y-4">
      <ChatMessage role="user" variant="bubble">
        Summarize the pull request in two lines.
      </ChatMessage>
      <ChatMessage role="assistant" variant="bubble">
        Added 8 AI components and mirrored them into the CLI templates folder.
      </ChatMessage>
    </div>
  );
}`;

const compactCode = `import { ChatMessage } from "@/components/ui/chat-message";

export default function CompactMessages() {
  return (
    <div className="w-full max-w-xl space-y-3">
      <ChatMessage role="user" variant="compact" size="sm" author="You">
        Check build status
      </ChatMessage>
      <ChatMessage role="assistant" variant="compact" size="sm" author="Agent">
        All 100 static pages compiled without errors.
      </ChatMessage>
    </div>
  );
}`;

const borderedCode = `import { ChatMessage } from "@/components/ui/chat-message";

export default function BorderedMessages() {
  return (
    <div className="w-full max-w-xl space-y-3">
      <ChatMessage role="user" variant="bordered" author="You">
        Update button variants in docs.
      </ChatMessage>
      <ChatMessage role="assistant" variant="bordered" author="Assistant">
        Updated button docs with live examples and API reference rows.
      </ChatMessage>
    </div>
  );
}`;

const propsRows = [
  { prop: "role", type: '"user" | "assistant"', default: '"assistant"', description: "Controls alignment, avatar side, and surface treatment." },
  { prop: "variant", type: '"default" | "bubble" | "compact" | "bordered"', default: '"default"', description: "Visual layout preset for messages." },
  { prop: "size", type: '"sm" | "md"', default: '"md"', description: "Typography size and line-height scale." },
  { prop: "author", type: "string", default: "undefined", description: "Sender label shown above the message." },
  { prop: "timestamp", type: "string", default: "undefined", description: "Optional monospace timestamp." },
  { prop: "isStreaming", type: "boolean", default: "false", description: "Shows a subtle caret and hides actions while streaming." },
  { prop: "copyText", type: "string", default: "undefined", description: "Plain text copied when clicking the copy button." },
  { prop: "onRegenerate", type: "() => void", default: "undefined", description: "Renders a regenerate action on assistant messages." },
  { prop: "onFeedback", type: "(value: 'up' | 'down' | null) => void", default: "undefined", description: "Renders thumbs up/down feedback buttons." },
];

export default function ChatMessageDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Chat Message"
        description="Structured user and assistant conversation message with four layout variants, two sizes, copy, regenerate, and feedback controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xl space-y-6">
          <ChatMessage role="user" author="You" timestamp="09:41">
            Why did the Tailwind build drop classes from src/components/ui?
          </ChatMessage>
          <ChatMessage
            role="assistant"
            author="Assistant"
            timestamp="09:41"
            copyText="Add ./src/**/*.{js,ts,jsx,tsx,mdx} to the content array in tailwind.config.js."
            onRegenerate={() => toast("Regenerating response")}
            onFeedback={(val) => toast(val ? `Feedback: ${val}` : "Feedback cleared")}
          >
            Add <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">./src/**/*.jsx</code>{" "}
            to the <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">content</code>{" "}
            array in <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">tailwind.config.js</code>{" "}
            and rebuild.
          </ChatMessage>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add chat-message" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="Variants" className="space-y-8">
        <ComponentPreview title="Bubble" description="High-contrast messenger bubbles for conversational chat UIs." code={bubbleCode}>
          <div className="w-full max-w-xl space-y-4">
            <ChatMessage role="user" variant="bubble">
              Summarize the pull request in two lines.
            </ChatMessage>
            <ChatMessage role="assistant" variant="bubble">
              Added 8 AI components and mirrored them into the CLI templates folder.
            </ChatMessage>
          </div>
        </ComponentPreview>

        <ComponentPreview title="Compact" description="Single-axis dense log layout ideal for side panels and IDE chat." code={compactCode}>
          <div className="w-full max-w-xl space-y-3">
            <ChatMessage role="user" variant="compact" size="sm" author="You">
              Check build status
            </ChatMessage>
            <ChatMessage role="assistant" variant="compact" size="sm" author="Agent">
              All 100 static pages compiled without errors.
            </ChatMessage>
          </div>
        </ComponentPreview>

        <ComponentPreview title="Bordered" description="Card-framed messages with an accent rail on user prompts." code={borderedCode}>
          <div className="w-full max-w-xl space-y-3">
            <ChatMessage role="user" variant="bordered" author="You">
              Update button variants in docs.
            </ChatMessage>
            <ChatMessage role="assistant" variant="bordered" author="Assistant">
              Updated button docs with live examples and API reference rows.
            </ChatMessage>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
