"use client";

import React, { useState } from "react";
import { ColorPicker } from "@/src/components/ui/color-picker";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { ColorPicker } from "@/components/ui/color-picker";

export default function BrandColorDemo() {
  return <ColorPicker label="Accent token" defaultValue="#F97316" onChange={console.log} />;
}`;

const propsRows = [
  { prop: "value / defaultValue", type: "string", default: '"#F97316"', description: "Hex color value." },
  { prop: "onChange", type: "(hex: string) => void", default: "undefined", description: "Fires when swatch, hex input, or native picker changes." },
  { prop: "swatches", type: "string[]", default: "10 preset colors", description: "Quick-pick palette swatches." },
  { prop: "showCopy", type: "boolean", default: "true", description: "Displays a clipboard copy button for the hex code." },
];

export default function ColorPickerDocPage() {
  const [color, setColor] = useState("#F97316");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Color Picker"
        description="Hex input synced with preset palette swatches, native color wheel, and one-click clipboard copy."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-col items-center gap-4">
          <ColorPicker label="Accent color" value={color} onChange={setColor} />
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
            Selected: {color}
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add color-picker" />
      </DocSection>

      <DocSection title="Props">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
