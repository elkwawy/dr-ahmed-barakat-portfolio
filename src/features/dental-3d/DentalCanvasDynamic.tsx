"use client";

import dynamic from "next/dynamic";
import type { SpecialtyId } from "@/shared/i18n/types";

const DentalCanvas = dynamic(() => import("./DentalCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-border-accent bg-bg-elevated/60">
        <div className="h-16 w-16 animate-spin rounded-full border-2 border-accent-teal/30 border-t-accent-teal" />
      </div>
    </div>
  ),
});

interface DentalCanvasDynamicProps {
  mode: SpecialtyId;
  xrayMode: boolean;
}

export function DentalCanvasDynamic({
  mode,
  xrayMode,
}: DentalCanvasDynamicProps) {
  return <DentalCanvas mode={mode} xrayMode={xrayMode} />;
}
