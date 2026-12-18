"use client";

import dynamic from "next/dynamic";
import type { MintScrollToothCanvasProps } from "./MintScrollToothCanvas";
import type { MintSpecialtyCanvasProps } from "./MintSpecialtyCanvas";

function MintCanvasLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-border-accent bg-bg-elevated/60">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-accent-teal/30 border-t-accent-teal" />
      </div>
    </div>
  );
}

const MintScrollToothCanvas = dynamic(() => import("./MintScrollToothCanvas"), {
  ssr: false,
  loading: MintCanvasLoader,
});

const MintSpecialtyCanvas = dynamic(() => import("./MintSpecialtyCanvas"), {
  ssr: false,
  loading: MintCanvasLoader,
});

export function MintScrollToothCanvasDynamic(
  props: MintScrollToothCanvasProps
) {
  return <MintScrollToothCanvas {...props} />;
}

export function MintSpecialtyCanvasDynamic(props: MintSpecialtyCanvasProps) {
  return <MintSpecialtyCanvas {...props} />;
}
