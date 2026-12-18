"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, CalendarHeart } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { IntroChapterCard, IntroProgressRail } from "./IntroChapterCard";
import { CHAPTER_RANGES, FINALE_RANGE, INTRO_FADE_RANGE } from "./toothPath";
import type { IntroElements } from "./IntroToothCanvas";

const IntroToothCanvas = dynamic(() => import("./IntroToothCanvas"), { ssr: false });

export function ToothIntroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  // Text blocks the 3D tooth measures each frame so it never floats over them.
  const elementsRef = useRef<IntroElements>({ intro: null, cards: [], finale: null });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const introOpacity = useTransform(scrollYProgress, [...INTRO_FADE_RANGE], [1, 0]);
  const introY = useTransform(scrollYProgress, [...INTRO_FADE_RANGE], [0, -80]);
  const haloScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.6]);
  const finaleOpacity = useTransform(scrollYProgress, [...FINALE_RANGE], [0, 1]);
  const finaleY = useTransform(scrollYProgress, [...FINALE_RANGE], [40, 0]);
  const finaleEvents = useTransform(finaleOpacity, (value) => (value > 0.5 ? "auto" : "none"));

  return (
    <section id="intro" ref={sectionRef} className="relative h-[420vh]" aria-label={t.intro.headline}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Soft ambient backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.16),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 clinical-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <motion.div
          style={{ opacity: introOpacity, scale: haloScale }}
          className="pointer-events-none absolute start-1/2 top-[27%] h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(191,247,238,0.22),rgba(45,212,191,0.08)_45%,transparent_70%)]"
        />

        <div className="absolute inset-0">
          <IntroToothCanvas progress={scrollYProgress} elements={elementsRef} />
        </div>

        {/* Opening headline */}
        <motion.div
          ref={(el) => {
            elementsRef.current.intro = el;
          }}
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-x-0 bottom-[5vh] flex flex-col items-center px-6 text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" />
            {t.intro.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.2] tracking-tight text-text-primary">
            {t.intro.headline}
            <span className="block bg-gradient-to-r from-accent-teal via-[#bff7ee] to-accent-gold bg-clip-text text-transparent">
              {t.intro.headlineAccent}
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base sm:text-lg text-text-secondary">{t.intro.subtitle}</p>
          <span className="mt-8 inline-flex flex-col items-center gap-2 text-xs font-medium text-text-muted">
            {t.intro.scrollCue}
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-9 w-6 items-start justify-center rounded-full border border-white/20 pt-1.5"
            >
              <ArrowDown className="h-3.5 w-3.5 text-accent-teal" />
            </motion.span>
          </span>
        </motion.div>

        {t.intro.chapters.map((chapter, index) => (
          <IntroChapterCard
            key={chapter.code}
            ref={(el) => {
              elementsRef.current.cards[index] = el;
            }}
            chapter={chapter}
            progress={scrollYProgress}
            range={CHAPTER_RANGES[index % CHAPTER_RANGES.length]}
            side={index % 2 === 0 ? "end" : "start"}
          />
        ))}

        <IntroProgressRail progress={scrollYProgress} count={t.intro.chapters.length} />

        {/* Landing finale */}
        <motion.div
          ref={(el) => {
            elementsRef.current.finale = el;
          }}
          style={{ opacity: finaleOpacity, y: finaleY, pointerEvents: finaleEvents }}
          className="absolute inset-x-0 top-[16vh] flex flex-col items-center px-6 text-center"
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
            {t.intro.finale.title}
          </h2>
          <p className="mt-4 max-w-md text-base sm:text-lg text-text-secondary">{t.intro.finale.subtitle}</p>
          <a
            href="#booking"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-accent-teal px-6 py-3.5 text-sm sm:text-base font-bold text-bg-primary shadow-[0_0_40px_rgba(45,212,191,0.35)] transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-teal"
          >
            <CalendarHeart className="h-4 w-4" />
            {t.intro.finale.cta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
