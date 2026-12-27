"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { VoiceWaveform } from "@/src/components/ui/voice-waveform";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const states = ["idle", "listening", "speaking", "muted"];

const defaultCode = `import { VoiceWaveform } from "@/components/ui/voice-waveform";

export default function VoiceWaveformDemo() {
  return (
    <VoiceWaveform
      state="listening"
      duration="00:18"
      onToggleMute={() => console.log("toggle mute")}
      onStop={() => console.log("stop")}
    />
  );
}`;

const propsRows = [
  { prop: "state", type: '"idle" | "listening" | "speaking" | "muted"', default: '"listening"', description: "Controls indicator color, label, and bar animation." },
  { prop: "duration", type: "string", default: '"00:00"', description: "Formatted elapsed session time." },
  { prop: "onToggleMute", type: "() => void", default: "undefined", description: "Renders the microphone mute toggle button." },
  { prop: "onStop", type: "() => void", default: "undefined", description: "Renders the end-session stop button." },
];

export default function VoiceWaveformDocPage() {
  const [state, setState] = useState("listening");

  return (
    <DocPage>
      <DocHeader
        category="AI & Agents"
        title="Voice Waveform"
        description="Compact audio visualizer strip for real-time voice assistants with mute and stop controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex w-full max-w-md flex-col items-center gap-4">
          <div className="flex flex-wrap gap-1.5">
            {states.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setState(s)}
                className={cn(
                  "rounded-md border px-2.5 py-1 text-xs capitalize transition-colors",
                  state === s
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <VoiceWaveform
            state={state}
            duration={state === "idle" ? "00:00" : "00:18"}
            onToggleMute={() => setState((prev) => (prev === "muted" ? "listening" : "muted"))}
            onStop={() => setState("idle")}
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add voice-waveform" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
