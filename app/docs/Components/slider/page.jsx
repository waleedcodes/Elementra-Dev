"use client";

import React, { useState } from "react";
import { Slider } from "@/src/components/ui/slider";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export default function SliderDemo() {
  const [value, setValue] = useState(65);

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Volume</span>
        <span className="font-mono text-muted-foreground">{value}%</span>
      </div>
      <Slider value={value} onValueChange={setValue} min={0} max={100} />
    </div>
  );
}`;

const stepCode = `import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export default function SteppedSlider() {
  const [budget, setBudget] = useState(250);

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex justify-between text-sm">
        <span className="font-medium">Max budget</span>
        <span className="font-mono text-muted-foreground">\${budget}</span>
      </div>
      <Slider value={budget} onValueChange={setBudget} min={50} max={1000} step={25} />
    </div>
  );
}`;

const propsRows = [
  { prop: "value", type: "number | [number, number]", default: "0", description: "Current slider value or range pair." },
  { prop: "onValueChange", type: "(value) => void", default: "undefined", description: "Called continuously as the slider moves." },
  { prop: "min", type: "number", default: "0", description: "Minimum allowed value." },
  { prop: "max", type: "number", default: "100", description: "Maximum allowed value." },
  { prop: "step", type: "number", default: "1", description: "Step increment between valid values." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disables pointer and keyboard interaction." },
];

export default function SliderDocPage() {
  const [volume, setVolume] = useState(65);
  const [budget, setBudget] = useState(250);

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Slider"
        description="An input where the user selects a numeric value from within a given range."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-sm space-y-2.5">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-foreground">Volume</span>
            <span className="font-mono text-muted-foreground">{volume}%</span>
          </div>
          <Slider value={volume} onValueChange={setVolume} min={0} max={100} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add slider" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Stepped increment"
          description="Set step to snap values to fixed intervals."
          code={stepCode}
        >
          <div className="w-full max-w-sm space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-foreground">Max budget</span>
              <span className="font-mono text-muted-foreground">${budget}</span>
            </div>
            <Slider value={budget} onValueChange={setBudget} min={50} max={1000} step={25} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
