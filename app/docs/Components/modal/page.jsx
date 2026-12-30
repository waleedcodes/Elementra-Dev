"use client";

import React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  ModalProvider,
  useModal,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/src/components/ui/modal";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

function ModalTriggerDemo() {
  const { openModal, closeModal } = useModal();

  return (
    <>
      <Button variant="outline" onClick={() => openModal("demo")}>
        Open modal
      </Button>
      <Modal id="demo">
        <ModalHeader>Invite team member</ModalHeader>
        <ModalBody>
          <p className="text-sm text-muted-foreground">
            Send an invitation link to collaborate inside this workspace.
          </p>
          <input
            type="email"
            placeholder="colleague@company.com"
            className="mt-3 h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" size="sm" onClick={() => closeModal("demo")}>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => {
              closeModal("demo");
              toast.success("Invitation sent");
            }}
          >
            Send invite
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

const defaultCode = `import {
  ModalProvider,
  useModal,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

function Demo() {
  const { openModal, closeModal } = useModal();

  return (
    <>
      <Button variant="outline" onClick={() => openModal("invite")}>
        Open modal
      </Button>
      <Modal id="invite">
        <ModalHeader>Invite team member</ModalHeader>
        <ModalBody>
          <p className="text-sm text-muted-foreground">
            Send an invitation link to collaborate inside this workspace.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => closeModal("invite")}>
            Cancel
          </Button>
          <Button onClick={() => closeModal("invite")}>Send invite</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

export default function App() {
  return (
    <ModalProvider>
      <Demo />
    </ModalProvider>
  );
}`;

const partsRows = [
  { prop: "ModalProvider", type: "component", default: "—", description: "Context provider tracking active modal instances." },
  { prop: "useModal", type: "hook", default: "—", description: "Returns openModal(id) and closeModal(id) helpers." },
  { prop: "Modal", type: "component", default: "—", description: "Overlay surface keyed by its id prop." },
  { prop: "ModalHeader", type: "component", default: "—", description: "Top title slot inside the modal." },
  { prop: "ModalBody", type: "component", default: "—", description: "Main scrollable content region." },
  { prop: "ModalFooter", type: "component", default: "—", description: "Bottom action bar." },
];

export default function ModalDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Overlays & Feedback"
        title="Modal"
        description="Context-managed modal dialog with header, body, and footer slots."
      />

      <ComponentPreview code={defaultCode}>
        <ModalProvider>
          <ModalTriggerDemo />
        </ModalProvider>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add modal" />
        <p className="text-xs text-muted-foreground">
          Dependencies: <code className="font-mono text-foreground">clsx</code>, <code className="font-mono text-foreground">tailwind-merge</code>, <code className="font-mono text-foreground">lucide-react</code>
        </p>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable title="Subcomponents" rows={partsRows} />
      </DocSection>
    </DocPage>
  );
}
