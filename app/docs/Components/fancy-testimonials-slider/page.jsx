"use client";

import React from "react";
import { FancyTestimonialsSlider } from "@/src/components/ui/fancy-testimonials-slider";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const testimonials = [
  {
    img: "/user.png",
    quote: "Elementra UI keeps our shared interface components readable and easy to tailor.",
    name: "Jessie Wong",
    role: "Acme Inc.",
  },
  {
    img: "/user1.png",
    quote: "Copying components directly into our repo saved hours of fighting style overrides.",
    name: "Nick Peterson",
    role: "Starlight Co.",
  },
  {
    img: "/user3.png",
    quote: "Responsive defaults and clean dark mode tokens worked out of the box.",
    name: "Amelia Ward",
    role: "Northstar Labs",
  },
];

const defaultCode = `import { FancyTestimonialsSlider } from "@/components/ui/fancy-testimonials-slider";

const testimonials = [
  {
    img: "/user.png",
    quote: "Elementra UI keeps our shared interface components readable and easy to tailor.",
    name: "Jessie Wong",
    role: "Acme Inc.",
  },
  {
    img: "/user1.png",
    quote: "Copying components directly into our repo saved hours of fighting style overrides.",
    name: "Nick Peterson",
    role: "Starlight Co.",
  },
];

export default function TestimonialsDemo() {
  return <FancyTestimonialsSlider testimonials={testimonials} />;
}`;

const propsRows = [
  { prop: "testimonials", type: "{ img: string; quote: string; name: string; role: string }[]", default: "[]", description: "List of quotes, authors, roles, and avatar images." },
  { prop: "autorotate", type: "boolean", default: "true", description: "Cycles through testimonials automatically." },
  { prop: "autorotateTiming", type: "number", default: "7000", description: "Milliseconds between slide transitions." },
];

export default function FancyTestimonialsDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Display & Media"
        title="Fancy Testimonial"
        description="An animated testimonial rotator with portrait transitions and author selector buttons."
      />

      <ComponentPreview code={defaultCode}>
        <div className="w-full max-w-xl">
          <FancyTestimonialsSlider testimonials={testimonials} />
        </div>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add fancy-testimonials-slider" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
