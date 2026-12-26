"use client";

import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast("Event created", {
            description: "Monday, December 29 at 9:00 AM",
          })
        }
      >
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Changes saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Request failed")}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Storage almost full")}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.info("Update available")}>
        Info
      </Button>
    </div>
  );
}`;

const actionCode = `import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function ToastActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast("Message archived", {
            action: {
              label: "Undo",
              onClick: () => toast.success("Restored to inbox"),
            },
          })
        }
      >
        With undo action
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(
            new Promise((resolve) => setTimeout(() => resolve("Done"), 1500)),
            {
              loading: "Saving...",
              success: "Saved successfully",
              error: "Could not save",
            }
          )
        }
      >
        Promise lifecycle
      </Button>
    </div>
  );
}`;

const propsRows = [
  { prop: "toast.success()", type: "(message, options?) => id", default: "—", description: "Displays a confirmation toast." },
  { prop: "toast.error()", type: "(message, options?) => id", default: "—", description: "Displays an error toast." },
  { prop: "toast.warning()", type: "(message, options?) => id", default: "—", description: "Displays a warning toast." },
  { prop: "toast.info()", type: "(message, options?) => id", default: "—", description: "Displays an informational toast." },
  { prop: "toast.promise()", type: "(promise, messages) => id", default: "—", description: "Transitions from loading to success or error automatically." },
  { prop: "action", type: "{ label: string; onClick: () => void }", default: "undefined", description: "Optional button rendered inside the toast." },
];

export default function ToastDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Toast"
        description="A brief, non-blocking notification displayed temporarily to confirm or explain an action."
      />

      <ComponentPreview code={defaultCode}>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast("Event created", {
                description: "Monday, December 29 at 9:00 AM",
              })
            }
          >
            Default
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success("Changes saved")}
          >
            Success
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.error("Request failed")}
          >
            Error
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.warning("Storage almost full")}
          >
            Warning
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.info("Update available")}
          >
            Info
          </Button>
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npm install sonner" />
      </DocSection>

      <DocSection title="Examples">
        <ComponentPreview
          title="Actions and promises"
          description="Attach undo buttons or track async promises with loading, success, and error states."
          code={actionCode}
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast("Message archived", {
                  action: {
                    label: "Undo",
                    onClick: () => toast.success("Restored to inbox"),
                  },
                })
              }
            >
              With undo action
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                toast.promise(
                  new Promise((resolve) => setTimeout(() => resolve("Done"), 1500)),
                  {
                    loading: "Saving...",
                    success: "Saved successfully",
                    error: "Could not save",
                  }
                )
              }
            >
              Promise lifecycle
            </Button>
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
