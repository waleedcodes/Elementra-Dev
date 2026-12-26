"use client";

import React, { useState } from "react";
import { ArrowRight, Download, Heart, Mail, Settings, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="default">Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}`;

const variantsCode = `import { Button } from "@/components/ui/button";

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="default">Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="glass">Glass</Button>
      <Button variant="gradient">Gradient</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="info">Info</Button>
      <Button variant="shadow">Shadow</Button>
      <Button variant="elevated">Elevated</Button>
      <Button variant="text">Text</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`;

const sizesCode = `import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
      <Button size="icon" variant="outline" aria-label="Settings">
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  );
}`;

const iconsCode = `import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Mail, Trash2 } from "lucide-react";

export default function ButtonWithIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">
        <Download className="h-4 w-4" />
        Download
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight className="h-4 w-4" />
      </Button>
      <Button variant="outline">
        <Mail className="h-4 w-4" />
        Inbox
      </Button>
      <Button variant="danger">
        <Trash2 className="h-4 w-4" />
        Delete
      </Button>
    </div>
  );
}`;

const loadingCode = `import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <Button isLoading={loading} onClick={handleClick}>
        Save changes
      </Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>
    </div>
  );
}`;

const motionCode = `import { Button } from "@/components/ui/button";

export default function ButtonMotionVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="pill">Pill</Button>
      <Button variant="pulse">Pulse</Button>
      <Button variant="bounce">Bounce</Button>
      <Button variant="ripple">Ripple</Button>
      <Button variant="scale">Scale</Button>
      <Button variant="shake">Shake</Button>
    </div>
  );
}`;

const propsRows = [
  {
    prop: "variant",
    type: '"default" | "outline" | "glass" | "gradient" | "success" | "danger" | "warning" | "info" | "pill" | "shadow" | "text" | "link" | "elevated" | "neon" | "pulse" | "bounce" | "ripple" | "scale" | "shake"',
    default: '"default"',
    description: "Visual style preset applied to the button.",
  },
  {
    prop: "size",
    type: '"xs" | "sm" | "md" | "lg" | "xl" | "icon"',
    default: '"md"',
    description: "Controls button height, horizontal padding, and font size.",
  },
  {
    prop: "isLoading",
    type: "boolean",
    default: "false",
    description: "Displays a centered spinner and disables interaction.",
  },
  {
    prop: "icon",
    type: "React.ComponentType",
    default: "undefined",
    description: "Optional icon component rendered before the button label.",
  },
  {
    prop: "disabled",
    type: "boolean",
    default: "false",
    description: "Prevents user interaction and applies muted opacity.",
  },
];

export default function ButtonDocPage() {
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleLoadingClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Changes saved");
    }, 1200);
  };

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Button"
        description="Triggers an action or event, with built-in style variants, sizing tokens, icon slots, and loading states."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="default" onClick={() => toast("Default clicked")}>
            Default
          </Button>
          <Button variant="outline" onClick={() => toast("Outline clicked")}>
            Outline
          </Button>
          <Button variant="success" onClick={() => toast.success("Saved")}>
            Success
          </Button>
          <Button variant="danger" onClick={() => toast.error("Deleted")}>
            Danger
          </Button>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add button" />
      </DocSection>

      <DocSection title="Examples" className="space-y-8">
        <ComponentPreview
          title="Variants"
          description="Available visual presets for primary, secondary, semantic, and decorative actions."
          code={variantsCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="default">Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="glass">Glass</Button>
            <Button variant="gradient">Gradient</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="info">Info</Button>
            <Button variant="shadow">Shadow</Button>
            <Button variant="elevated">Elevated</Button>
            <Button variant="text">Text</Button>
            <Button variant="link">Link</Button>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes"
          description="Scale buttons from compact inline controls to larger calls to action."
          code={sizesCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra Large</Button>
            <Button size="icon" variant="outline" aria-label="Settings">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="With Icons"
          description="Combine Lucide icons directly inside the button children."
          code={iconsCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="default">
              <Download className="h-4 w-4" />
              Download
            </Button>
            <Button variant="outline">
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              <Mail className="h-4 w-4" />
              Inbox
            </Button>
            <Button
              variant="outline"
              onClick={() => setLiked((prev) => !prev)}
            >
              <Heart
                className={`h-4 w-4 ${liked ? "fill-red-500 text-red-500" : ""}`}
              />
              {liked ? "Liked" : "Like"}
            </Button>
            <Button variant="danger">
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Loading & Disabled"
          description="Use isLoading to show an inline spinner during async actions."
          code={loadingCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button isLoading={loading} onClick={handleLoadingClick}>
              Save changes
            </Button>
            <Button variant="outline" disabled>
              Disabled
            </Button>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Animated & Pill Variants"
          description="Optional micro-interaction variants included in the component preset map."
          code={motionCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="pill">Pill</Button>
            <Button variant="pulse">Pulse</Button>
            <Button variant="bounce">Bounce</Button>
            <Button variant="ripple">Ripple</Button>
            <Button variant="scale">Scale</Button>
            <Button variant="shake">Shake</Button>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
