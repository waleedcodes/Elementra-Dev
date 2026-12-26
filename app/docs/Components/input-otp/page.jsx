"use client";

import React from "react";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export default function InputOTPDemo() {
  return (
    <InputOTP maxLength={6} onComplete={(val) => console.log(val)}>
      <InputOTPGroup length={3} />
      <InputOTPSeparator />
      <InputOTPGroup length={3} />
    </InputOTP>
  );
}`;

const propsRows = [
  { prop: "maxLength", type: "number", default: "6", description: "Total number of verification code digits." },
  { prop: "value", type: "string", default: "undefined", description: "Controlled passcode string." },
  { prop: "onChange", type: "(value: string) => void", default: "undefined", description: "Called on every digit change." },
  { prop: "onComplete", type: "(value: string) => void", default: "undefined", description: "Called when all slots are filled." },
];

export default function InputOTPDocPage() {
  const handleInput = (e) => {
    if (e.target.value && e.target.nextElementSibling) {
      e.target.nextElementSibling.focus();
    }
  };

  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="Input OTP"
        description="Accessible one-time passcode input with segmented character slots and keyboard focus progression."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <input
                key={i}
                type="text"
                inputMode="numeric"
                maxLength={1}
                onChange={handleInput}
                aria-label={`Digit ${i + 1}`}
                className="h-10 w-10 rounded-md border border-border bg-background text-center font-mono text-sm font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            ))}
          </div>
          <span className="text-muted-foreground">-</span>
          <div className="flex items-center gap-1.5">
            {[3, 4, 5].map((i) => (
              <input
                key={i}
                type="text"
                inputMode="numeric"
                maxLength={1}
                onChange={handleInput}
                aria-label={`Digit ${i + 1}`}
                className="h-10 w-10 rounded-md border border-border bg-background text-center font-mono text-sm font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            ))}
          </div>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add input-otp" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
