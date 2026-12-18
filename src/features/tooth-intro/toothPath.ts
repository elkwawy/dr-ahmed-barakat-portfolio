/**
 * Scroll timeline of the intro (progress 0 → 1 over the pinned section):
 * opening headline → three chapter cards → finale call-to-action.
 */

/** Chapter windows (fade in → hold → fade out). */
export const CHAPTER_RANGES: readonly (readonly [number, number, number, number])[] = [
  [0.18, 0.25, 0.36, 0.42],
  [0.44, 0.5, 0.62, 0.68],
  [0.7, 0.75, 0.84, 0.88],
];

export const INTRO_FADE_RANGE = [0, 0.12] as const;
export const FINALE_RANGE = [0.88, 0.95] as const;

export type IntroStage =
  | { kind: "intro" }
  | { kind: "chapter"; index: number; descent: number }
  | { kind: "finale" };

/** Progress where the tooth hands over from one stage to the next (mid-gap between fades). */
const CHAPTER_SEGMENTS: readonly (readonly [number, number])[] = [
  [0.15, 0.43],
  [0.43, 0.69],
  [0.69, 0.88],
];

/** How far down its free zone the tooth sits (0 = top, 1 = bottom) across each chapter. */
const CHAPTER_DESCENT: readonly (readonly [number, number])[] = [
  [0.05, 0.35],
  [0.3, 0.6],
  [0.55, 0.95],
];

export function getIntroStage(progress: number): IntroStage {
  const p = Math.min(Math.max(progress, 0), 1);
  if (p < CHAPTER_SEGMENTS[0][0]) return { kind: "intro" };

  const index = CHAPTER_SEGMENTS.findIndex(([, end]) => p < end);
  if (index === -1) return { kind: "finale" };

  const [start, end] = CHAPTER_SEGMENTS[index];
  const [from, to] = CHAPTER_DESCENT[index];
  const local = (p - start) / (end - start);
  return { kind: "chapter", index, descent: from + (to - from) * local };
}
