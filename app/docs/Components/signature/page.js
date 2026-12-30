"use client";

import React, { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ReactSignature } from "@/src/components/ui/react-signature";
import { cn } from "@/lib/utils";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const colors = [
  { label: "Ink", value: "currentColor", swatchClass: "bg-foreground" },
  { label: "Orange", value: "#ea580c" },
  { label: "Blue", value: "#2563eb" },
  { label: "Green", value: "#16a34a" },
];

const defaultCode = `import { ReactSignature } from "@/components/ui/react-signature";

export default function SignatureDemo() {
  return (
    <ReactSignature
      penColor="currentColor"
      strokeWidth={2}
      width={440}
      height={200}
      className="rounded-lg border border-border bg-card"
    />
  );
}`;

const propsRows = [
  { prop: "penColor", type: "string", default: '"currentColor"', description: "Stroke color used when drawing." },
  { prop: "strokeWidth", type: "number", default: "2", description: "Base stroke thickness in pixels." },
  { prop: "width", type: "number", default: "400", description: "Canvas width in pixels." },
  { prop: "height", type: "number", default: "200", description: "Canvas height in pixels." },
];

export default function SignatureDocPage() {
  const [penColor, setPenColor] = useState("currentColor");
  const sigRef = useRef(null);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Signature"
        description="A vector signature canvas with smooth stroke rendering and customizable ink color."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex w-full max-w-md flex-col items-center gap-4">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-1.5">
              {colors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.label}
                  aria-label={c.label}
                  onClick={() => setPenColor(c.value)}
                  style={c.swatchClass ? undefined : { backgroundColor: c.value }}
                  className={cn(
                    "h-5 w-5 rounded-full border border-border transition-transform",
                    c.swatchClass,
                    penColor === c.value && "ring-2 ring-ring ring-offset-2 ring-offset-background"
                  )}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              aria-label="Clear signature pad"
              onClick={() => {
                sigRef.current?.clear?.();
                toast("Canvas cleared");
              }}
            >
              <Trash2 className="mr-1.5 h-3.5 w-3.5" />
              Reset pad
            </Button>
          </div>
          <div className="w-full overflow-hidden rounded-lg border border-border bg-card p-3">
            <ReactSignature
              ref={sigRef}
              penColor={penColor}
              strokeWidth={2}
              height={180}
              className="w-full"
            />
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add react-signature" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
