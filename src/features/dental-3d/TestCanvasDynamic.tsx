"use client";

import dynamic from "next/dynamic";
import type { GlbTestCanvasProps } from "./GlbTestCanvas";
import type { ScrollToothCanvasProps } from "./ScrollToothCanvas";

function CanvasLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-border-accent bg-bg-elevated/60">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-accent-teal/30 border-t-accent-teal" />
      </div>
    </div>
  );
}

const GlbTestCanvas = dynamic(() => import("./GlbTestCanvas"), {
  ssr: false,
  loading: CanvasLoader,
});

const ScrollToothCanvas = dynamic(() => import("./ScrollToothCanvas"), {
  ssr: false,
  loading: CanvasLoader,
});

export function GlbTestCanvasDynamic(props: GlbTestCanvasProps) {
  return <GlbTestCanvas {...props} />;
}

export function ScrollToothCanvasDynamic(props: ScrollToothCanvasProps) {
  return <ScrollToothCanvas {...props} />;
}
