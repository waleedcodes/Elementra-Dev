"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicators,
} from "@/src/components/ui/carousel";
import {
  DocPage,
  DocHeader,
  DocSection,
  InstallCommand,
  ComponentPreview,
  PropsTable,
} from "@/components/docs";

const slides = [
  { label: "01", title: "Composable layout", text: "Arrange slides with explicit content, item, and control primitives." },
  { label: "02", title: "Optional autoplay", text: "Enable looping or timed slide transitions with a single prop." },
  { label: "03", title: "Responsive width", text: "Adapts cleanly to mobile, tablet, and desktop containers." },
];

const defaultCode = `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicators,
} from "@/components/ui/carousel";

export default function CarouselDemo() {
  return (
    <Carousel loop className="w-full max-w-lg">
      <CarouselContent>
        <CarouselItem>
          <div className="flex h-44 flex-col items-center justify-center rounded-lg border border-border p-6 text-center">
            <h3 className="text-base font-medium">Slide 1</h3>
            <p className="mt-1 text-sm text-muted-foreground">Composable layout</p>
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="flex h-44 flex-col items-center justify-center rounded-lg border border-border p-6 text-center">
            <h3 className="text-base font-medium">Slide 2</h3>
            <p className="mt-1 text-sm text-muted-foreground">Optional autoplay</p>
          </div>
        </CarouselItem>
        <CarouselItem>
          <div className="flex h-44 flex-col items-center justify-center rounded-lg border border-border p-6 text-center">
            <h3 className="text-base font-medium">Slide 3</h3>
            <p className="mt-1 text-sm text-muted-foreground">Responsive width</p>
          </div>
        </CarouselItem>
      </CarouselContent>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
        <CarouselIndicators />
      </div>
    </Carousel>
  );
}`;

const propsRows = [
  { prop: "loop", type: "boolean", default: "false", description: "Wraps back to the first slide after reaching the last." },
  { prop: "autoplay", type: "boolean", default: "false", description: "Automatically advances slides on an interval." },
  { prop: "autoplayInterval", type: "number", default: "3000", description: "Interval in milliseconds between automatic slides." },
  { prop: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Slide direction axis." },
];

export default function CarouselDocPage() {
  return (
    <DocPage>
      <DocHeader
        category="Display & Media"
        title="Carousel"
        description="A slideshow component for cycling through images, cards, or content panels."
      />

      <ComponentPreview code={defaultCode}>
        <Carousel loop className="w-full max-w-lg">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide.label}>
                <div className="flex h-44 flex-col items-center justify-center rounded-lg border border-border bg-muted/30 p-6 text-center">
                  <span className="font-mono text-xs text-muted-foreground">
                    {slide.label}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-foreground">
                    {slide.title}
                  </h3>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {slide.text}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
            <CarouselIndicators />
          </div>
        </Carousel>
      </ComponentPreview>

      <DocSection title="Installation">
        <InstallCommand command="npx elementra-ui add carousel" />
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable rows={propsRows} />
      </DocSection>
    </DocPage>
  );
}
