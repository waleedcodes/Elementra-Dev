"use client";

import React, { useState } from "react";
import { CodeExecution } from "@/src/components/ui/code-execution";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const sampleCode = `const totals = [12, 18, 24, 30];
const sum = totals.reduce((acc, n) => acc + n, 0);
console.log("Total tokens (k):", sum);`;

const defaultCode = `import { CodeExecution } from "@/components/ui/code-execution";

export default function CodeExecutionDemo() {
  return (
    <CodeExecution
      language="javascript"
      code={\`const sum = [12, 18, 24, 30].reduce((a, b) => a + b, 0);
console.log("Total:", sum);\`}
      output="Total: 84"
      exitCode={0}
      duration="38ms"
      onRun={() => console.log("run")}
    />
  );
}`;

const variantsCode = `import { CodeExecution } from "@/components/ui/code-execution";

export default function CodeExecutionVariants() {
  return (
    <div className="space-y-4">
      <CodeExecution variant="dark" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} duration="38ms" onRun={() => {}} />
      <CodeExecution variant="compact" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} />
      <CodeExecution variant="minimal" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} />
    </div>
  );
}`;

const propsRows = [
  { prop: "language", type: "string", default: '"python"', description: "Language label displayed in the header." },
  { prop: "code", type: "string", default: '""', description: "Source code shown inside the runner." },
  { prop: "output / stderr", type: "string", default: '""', description: "Standard output and error console text." },
  { prop: "variant", type: '"default" | "dark" | "compact" | "minimal"', default: '"default"', description: "Surface theme and padding density." },
  { prop: "exitCode", type: "number", default: "undefined", description: "Process exit status shown next to duration." },
  { prop: "duration", type: "string", default: "undefined", description: "Execution duration readout." },
  { prop: "isRunning", type: "boolean", default: "false", description: "Disables the Run button while executing." },
  { prop: "onRun", type: "() => void", default: "undefined", description: "Callback fired when Run is clicked." },
];

export default function CodeExecutionDocPage() {
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState("Total tokens (k): 84");
  const [exitCode, setExitCode] = useState(0);
  const [duration, setDuration] = useState("38ms");

  const handleRun = () => {
    setRunning(true);
    setOutput("");
    setExitCode(undefined);
    setTimeout(() => {
      setOutput("Total tokens (k): 84");
      setExitCode(0);
      setDuration("41ms");
      setRunning(false);
    }, 700);
  };

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Code Execution"
        description="Sandboxed code runner card with Run/Copy controls, console stdout/stderr, exit code, and timing."
      />

      <ComponentPreview code={defaultCode}>
        <CodeExecution
          language="javascript"
          code={sampleCode}
          output={output}
          exitCode={exitCode}
          duration={duration}
          isRunning={running}
          onRun={handleRun}
          className="max-w-lg"
        />
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add code-execution" />
      </DocSection>

      <DocSection title="Variants">
        <ComponentPreview code={variantsCode}>
          <div className="w-full max-w-lg space-y-5">
            <CodeExecution variant="dark" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} duration="38ms" onRun={handleRun} />
            <CodeExecution variant="compact" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} />
            <CodeExecution variant="minimal" language="javascript" code={sampleCode} output="Total tokens (k): 84" exitCode={0} />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
