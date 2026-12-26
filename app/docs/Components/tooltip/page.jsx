"use client";

import React from "react";
import { Bookmark, Heart, Settings, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/src/components/ui/tooltip";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export default function TooltipDemo() {
  return (
    <div className="flex gap-3">
      <Tooltip content="Shown above trigger" side="top">
        <Button variant="outline">Top</Button>
      </Tooltip>
      <Tooltip content="Shown below trigger" side="bottom">
        <Button variant="outline">Bottom</Button>
      </Tooltip>
    </div>
  );
}`;

const iconCode = `import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Bookmark, Heart, Settings, Share2 } from "lucide-react";

export default function IconTooltips() {
  return (
    <div className="flex gap-2">
      <Tooltip content="Like">
        <Button size="icon" variant="outline" aria-label="Like">
          <Heart className="h-4 w-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Bookmark">
        <Button size="icon" variant="outline" aria-label="Bookmark">
          <Bookmark className="h-4 w-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Share">
        <Button size="icon" variant="outline" aria-label="Share">
          <Share2 className="h-4 w-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Settings">
        <Button size="icon" variant="outline" aria-label="Settings">
          <Settings className="h-4 w-4" />
        </Button>
      </Tooltip>
    </div>
  );
}`;

const propsRows = [
  { prop: "content", type: "React.ReactNode", default: "—", description: "Text or elements displayed inside the tooltip." },
  { prop: "side", type: '"top" | "bottom"', default: '"top"', description: "Side of the trigger where the tooltip appears." },
  { prop: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Horizontal alignment relative to the trigger." },
  { prop: "delay", type: "number", default: "100", description: "Delay in milliseconds before showing the tooltip." },
  { prop: "offset", type: "number", default: "8", description: "Pixel spacing between trigger and tooltip." },
];

export default function TooltipDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Tooltip"
        description="A brief informational label revealed when an element receives hover or keyboard focus."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex items-center gap-3">
          <Tooltip content="Shown above trigger" side="top">
            <Button variant="outline">Top</Button>
          </Tooltip>
          <Tooltip content="Shown below trigger" side="bottom">
            <Button variant="outline">Bottom</Button>
          </Tooltip>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add tooltip" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Icon buttons"
          description="Clarify icon-only controls without cluttering the interface."
          code={iconCode}
        >
          <div className="flex items-center gap-2">
            <Tooltip content="Like">
              <Button size="icon" variant="outline" aria-label="Like">
                <Heart className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip content="Bookmark">
              <Button size="icon" variant="outline" aria-label="Bookmark">
                <Bookmark className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip content="Share">
              <Button size="icon" variant="outline" aria-label="Share">
                <Share2 className="h-4 w-4" />
              </Button>
            </Tooltip>
            <Tooltip content="Settings">
              <Button size="icon" variant="outline" aria-label="Settings">
                <Settings className="h-4 w-4" />
              </Button>
            </Tooltip>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
