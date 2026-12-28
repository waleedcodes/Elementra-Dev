"use client";

import React, { useState } from "react";
import { CommentThread } from "@/src/components/ui/comment-thread";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const initialComment = {
  author: "Sana Khan",
  initials: "SK",
  timestamp: "18m ago",
  body: "Should we keep the neutral accent preset as an option inside the theme playground?",
  replies: [
    {
      id: "r1",
      author: "Alex Rivera",
      timestamp: "12m ago",
      body: "Yes — it shows how clean the components look in monochrome too.",
    },
  ],
};

const defaultCode = `import { CommentThread } from "@/components/ui/comment-thread";

export default function CommentThreadDemo() {
  return (
    <CommentThread
      comment={{
        author: "Sana Khan",
        timestamp: "18m ago",
        body: "Should we keep the neutral accent preset?",
        replies: [
          { author: "Alex Rivera", timestamp: "12m ago", body: "Yes, looks great." },
        ],
      }}
      onReply={(text) => console.log("reply:", text)}
      onResolve={() => console.log("resolve")}
    />
  );
}`;

const variantsCode = `import { CommentThread } from "@/components/ui/comment-thread";

export default function CommentThreadVariants() {
  return (
    <div className="space-y-4">
      <CommentThread variant="compact" comment={comment} />
      <CommentThread variant="bordered" comment={comment} />
      <CommentThread variant="minimal" comment={comment} />
    </div>
  );
}`;

const propsRows = [
  { prop: "comment", type: "{ author, initials?, timestamp?, body, replies? }", default: "—", description: "Root comment object and nested replies." },
  { prop: "variant", type: '"default" | "compact" | "minimal" | "bordered"', default: '"default"', description: "Card framing and text density." },
  { prop: "resolved", type: "boolean", default: "false", description: "Marks the thread as resolved." },
  { prop: "onReply", type: "(text: string) => void", default: "undefined", description: "Enables the inline reply composer." },
  { prop: "onResolve", type: "() => void", default: "undefined", description: "Shows the resolve toggle button." },
];

export default function CommentThreadDocPage() {
  const [comment, setComment] = useState(initialComment);
  const [resolved, setResolved] = useState(false);

  return (
    <DocPage>
      <DocHeader
        category="Collaboration & Workflow"
        title="Comment Thread"
        description="Nested discussion card with inline replies and thread resolution state."
      />

      <ComponentPreview code={defaultCode}>
        <CommentThread
          comment={comment}
          resolved={resolved}
          onResolve={() => setResolved((r) => !r)}
          onReply={(text) =>
            setComment((prev) => ({
              ...prev,
              replies: [
                ...prev.replies,
                { id: String(Date.now()), author: "You", timestamp: "Just now", body: text },
              ],
            }))
          }
          className="max-w-lg"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add comment-thread" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-5">
            <CommentThread variant="compact" comment={initialComment} />
            <CommentThread variant="bordered" comment={initialComment} />
            <CommentThread variant="minimal" comment={initialComment} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
