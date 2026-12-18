import type { IntroStage } from "./toothPath";

export interface Box {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/** Measured layout, in pixels relative to the canvas. */
export interface IntroLayout {
  width: number;
  height: number;
  intro: Box | null;
  card: Box | null;
  finale: Box | null;
}

export interface ToothPlacement {
  /** Center of the tooth, px from the canvas top-left. */
  x: number;
  y: number;
  /** Largest tooth dimension, px. */
  size: number;
}

/** Fixed navbar height (`h-18`). */
export const NAV_HEIGHT = 72;
/** Same breakpoint as Tailwind `sm`, where cards switch from bottom sheet to side card. */
export const NARROW_MAX_WIDTH = 640;

const GAP = 20;
const MIN_SIZE = 90;

/**
 * Places the tooth inside the area left free by the visible text, so it never
 * covers the headline, a chapter card or the finale, whatever the language or screen.
 */
export function placeTooth(stage: IntroStage, layout: IntroLayout): ToothPlacement {
  const { width, height } = layout;
  const isNarrow = width < NARROW_MAX_WIDTH;
  const zone: Box = { top: NAV_HEIGHT + GAP, bottom: height - GAP, left: GAP, right: width - GAP };
  let descent = 0.5;

  if (stage.kind === "intro" && layout.intro) {
    zone.bottom = layout.intro.top - GAP;
  } else if (stage.kind === "finale" && layout.finale) {
    zone.top = layout.finale.bottom + GAP;
  } else if (stage.kind === "chapter" && layout.card) {
    descent = stage.descent;
    if (isNarrow) {
      zone.bottom = layout.card.top - GAP;
    } else if ((layout.card.left + layout.card.right) / 2 < width / 2) {
      zone.left = layout.card.right + GAP;
    } else {
      zone.right = layout.card.left - GAP;
    }
  }

  const zoneWidth = Math.max(zone.right - zone.left, 0);
  const zoneHeight = Math.max(zone.bottom - zone.top, 0);
  const maxSize = isNarrow ? width * 0.62 : height * 0.46;
  const size = Math.max(Math.min(zoneWidth * 0.7, zoneHeight * 0.9, maxSize), MIN_SIZE);

  return {
    x: (zone.left + zone.right) / 2,
    y: zone.top + size / 2 + Math.max(zoneHeight - size, 0) * descent,
    size,
  };
}
