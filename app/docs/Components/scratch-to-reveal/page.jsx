"use client";

import React from "react";
import ScratchToReveal from "@/src/components/ui/scratch-to-reveal";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import ScratchToReveal from "@/components/ui/scratch-to-reveal";

export default function ScratchToRevealDemo() {
  return (
    <ScratchToReveal
      width={280}
      height={160}
      minScratchPercentage={50}
      gradientColors={["#292524", "#57534e", "#292524"]}
      borderRadius="8px"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <p className="font-mono text-lg font-semibold">WELCOME20</p>
        <p className="mt-1 text-xs text-muted-foreground">20% off coupon</p>
      </div>
    </ScratchToReveal>
  );
}`;

const propsRows = [
  { prop: "width", type: "number", default: "300", description: "Width of the scratch canvas in pixels." },
  { prop: "height", type: "number", default: "300", description: "Height of the scratch canvas in pixels." },
  { prop: "minScratchPercentage", type: "number", default: "50", description: "Percent erased before auto-completing reveal." },
  { prop: "gradientColors", type: "string[]", default: "—", description: "Colors composing the scratch-off coating." },
  { prop: "borderRadius", type: "string", default: '"12px"', description: "CSS border-radius applied to the surface." },
];

export default function ScratchToRevealDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Display & Media"
        title="Scratch To Reveal"
        description="An interactive canvas surface users can wipe away with pointer or touch input to reveal hidden content."
      />

      <ComponentPreview code={defaultCode} resettable>
        <ScratchToReveal
          width={280}
          height={160}
          minScratchPercentage={50}
          gradientColors={["#292524", "#57534e", "#292524"]}
          borderRadius="8px"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <p className="font-mono text-lg font-semibold text-foreground">
              WELCOME20
            </p>
            <p className="mt-1 text-xs text-muted-foreground">20% off coupon</p>
          </div>
        </ScratchToReveal>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add scratch-to-reveal" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
