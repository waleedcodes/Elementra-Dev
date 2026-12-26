"use client";

import React, { useState } from "react";
import { Code, Globe, Laptop, Server } from "lucide-react";
import { Select, SelectOption } from "@/src/components/ui/select";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { useState } from "react";
import { Select, SelectOption } from "@/components/ui/select";
import { Code, Laptop } from "lucide-react";

export default function SelectDemo() {
  const [framework, setFramework] = useState("next");

  return (
    <Select value={framework} onChange={setFramework} placeholder="Select framework">
      <SelectOption value="next" icon={Code}>Next.js</SelectOption>
      <SelectOption value="react" icon={Laptop}>React (Vite)</SelectOption>
      <SelectOption value="remix">Remix</SelectOption>
      <SelectOption value="astro">Astro</SelectOption>
    </Select>
  );
}`;

const regionCode = `import { useState } from "react";
import { Select, SelectOption } from "@/components/ui/select";
import { Globe, Server } from "lucide-react";

export default function RegionSelect() {
  const [region, setRegion] = useState("iad1");

  return (
    <Select value={region} onChange={setRegion} placeholder="Select region">
      <SelectOption value="iad1" icon={Server}>US East (iad1)</SelectOption>
      <SelectOption value="sfo1" icon={Server}>US West (sfo1)</SelectOption>
      <SelectOption value="fra1" icon={Globe}>Europe (fra1)</SelectOption>
      <SelectOption value="hnd1" icon={Globe}>Asia Pacific (hnd1)</SelectOption>
    </Select>
  );
}`;

const propsRows = [
  { prop: "value", type: "string", default: "undefined", description: "Controlled selected option value." },
  { prop: "defaultValue", type: "string", default: "undefined", description: "Initial option value when uncontrolled." },
  { prop: "onChange", type: "(value: string) => void", default: "undefined", description: "Fired when an option is selected." },
  { prop: "placeholder", type: "string", default: '"Select an option"', description: "Label displayed before selection." },
  { prop: "disabled", type: "boolean", default: "false", description: "Prevents opening the dropdown." },
];

export default function SelectDocPage() {
  const [framework, setFramework] = useState("next");
  const [region, setRegion] = useState("iad1");

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Select"
        description="Displays a list of options in a dropdown menu triggered by a button."
      />

      <ComponentPreview code={defaultCode} previewClassName="overflow-visible" className="[&>div]:overflow-visible">
        <Select
          value={framework}
          onChange={setFramework}
          placeholder="Select framework"
          className="w-full max-w-xs"
        >
          <SelectOption value="next" icon={Code}>Next.js</SelectOption>
          <SelectOption value="react" icon={Laptop}>React (Vite)</SelectOption>
          <SelectOption value="remix">Remix</SelectOption>
          <SelectOption value="astro">Astro</SelectOption>
        </Select>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add select" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Region picker"
          description="Attach Lucide icons to options via the icon prop."
          code={regionCode}
          className="[&>div]:overflow-visible"
        >
          <Select
            value={region}
            onChange={setRegion}
            placeholder="Select region"
            className="w-full max-w-xs"
          >
            <SelectOption value="iad1" icon={Server}>US East (iad1)</SelectOption>
            <SelectOption value="sfo1" icon={Server}>US West (sfo1)</SelectOption>
            <SelectOption value="fra1" icon={Globe}>Europe (fra1)</SelectOption>
            <SelectOption value="hnd1" icon={Globe}>Asia Pacific (hnd1)</SelectOption>
          </Select>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
