"use client";

import type { Ref } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import type { IntroChapter } from "@/shared/i18n/types";

interface IntroChapterCardProps {
  chapter: IntroChapter;
  progress: MotionValue<number>;
  range: readonly [number, number, number, number];
  side: "start" | "end";
  ref?: Ref<HTMLElement>;
}

export function IntroChapterCard({ chapter, progress, range, side, ref }: IntroChapterCardProps) {
  const opacity = useTransform(progress, [...range], [0, 1, 1, 0]);
  const y = useTransform(progress, [...range], [48, 0, 0, -48]);
  const visibility = useTransform(opacity, (value) => (value < 0.02 ? "hidden" : "visible"));

  return (
    <motion.article
      ref={ref}
      style={{ opacity, y, visibility }}
      className={`absolute inset-x-4 bottom-8 sm:inset-x-auto sm:bottom-auto sm:top-1/2 ${side === "end" ? "sm:end-[7vw]" : "sm:start-[7vw]"} sm:w-[min(420px,38vw)] sm:-translate-y-1/2`}
    >
      <div className="rounded-3xl border border-white/10 bg-bg-elevated/55 p-6 sm:p-8 backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-sans text-4xl sm:text-5xl font-extrabold leading-none text-transparent bg-clip-text bg-gradient-to-b from-accent-teal to-accent-teal/10">
            {chapter.code}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-accent-teal/50 to-transparent rtl:bg-gradient-to-l" />
        </div>
        <p className="mb-2 text-xs sm:text-sm font-semibold text-accent-gold">{chapter.tag}</p>
        <h3 className="mb-3 text-2xl sm:text-3xl font-bold leading-snug text-text-primary">
          {chapter.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-text-secondary">{chapter.desc}</p>
      </div>
    </motion.article>
  );
}

interface IntroProgressRailProps {
  progress: MotionValue<number>;
  count: number;
}

/** Thin vertical rail on the start edge showing how far the tooth has descended. */
export function IntroProgressRail({ progress, count }: IntroProgressRailProps) {
  const fill = useTransform(progress, [0.12, 0.9], ["0%", "100%"]);

  return (
    <div className="pointer-events-none absolute start-10 top-1/2 hidden h-[44vh] -translate-y-1/2 md:flex flex-col items-center">
      <div className="relative h-full w-px bg-white/10">
        <motion.div style={{ height: fill }} className="absolute inset-x-0 top-0 bg-gradient-to-b from-accent-teal to-accent-gold" />
      </div>
      <div className="absolute inset-0 flex flex-col justify-between py-[12%]">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className="-ms-[3px] block h-[7px] w-[7px] rounded-full border border-accent-teal/60 bg-bg-primary" />
        ))}
      </div>
    </div>
  );
}
