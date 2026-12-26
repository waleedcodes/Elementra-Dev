"use client";

import React from "react";
import { toast } from "sonner";
import { FileUpload } from "@/src/components/ui/file-upload";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const defaultCode = `import { FileUpload } from "@/components/ui/file-upload";

export default function FileUploadDemo() {
  return (
    <FileUpload
      accept="image/*,.pdf"
      maxSizeMB={10}
      maxFiles={4}
      multiple
      onFilesChange={(files) => console.log(files)}
      className="w-full max-w-md"
    />
  );
}`;

const propsRows = [
  { prop: "accept", type: "string", default: '"*"', description: "Comma-separated MIME types or file extensions." },
  { prop: "maxSizeMB", type: "number", default: "10", description: "Maximum allowed size per file in megabytes." },
  { prop: "maxFiles", type: "number", default: "5", description: "Maximum number of files allowed at once." },
  { prop: "multiple", type: "boolean", default: "false", description: "Allow selecting multiple files." },
  { prop: "onFilesChange", type: "(files: File[]) => void", default: "undefined", description: "Called whenever the selected file list changes." },
];

export default function FileUploadDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Inputs & Forms"
        title="File Upload"
        description="A drag-and-drop file input with validation, file previews, and removal controls."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-md">
          <FileUpload
            accept="image/*,.pdf,.zip"
            maxSizeMB={10}
            maxFiles={4}
            multiple
            onFilesChange={(files) => toast.success(`${files.length} file(s) selected`)}
            className="w-full"
          />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add file-upload" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
