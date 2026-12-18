"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Calendar, Pause, Play, Sparkles } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";

export function HeroSection() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const totalCases = t.services.items.reduce((sum, item) => sum + item.casesDone, 0);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden flex items-center"
    >
      {/* Ambient background radial glows */}
      <div className="pointer-events-none absolute -top-32 start-1/4 h-[420px] w-[420px] rounded-full bg-accent-teal/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 end-1/6 h-[360px] w-[360px] rounded-full bg-accent-gold/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Text & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col items-start text-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              {t.hero.badge}
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-text-primary leading-[1.18] mb-5">
              {t.hero.titlePrefix}{" "}
              <span className="block mt-2 bg-gradient-to-r from-accent-teal via-text-primary to-accent-gold bg-clip-text text-transparent">
                {t.hero.doctorName}
              </span>
              <span className="block mt-2 text-xl sm:text-2xl font-semibold text-text-secondary">
                {t.hero.titleSuffix}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mb-8">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-2xl bg-accent-teal px-6 py-3.5 text-sm sm:text-base font-bold text-bg-primary shadow-[0_0_30px_rgba(45,212,191,0.3)] transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" />
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#studio-3d"
                className="inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-bg-elevated/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-text-primary transition-colors hover:border-border-accent hover:text-accent-teal"
              >
                {t.hero.ctaSecondary}
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg pt-6 border-t border-border-subtle">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-accent-teal">
                  {totalCases}
                </div>
                <div className="text-xs sm:text-sm text-text-secondary mt-1">
                  {t.hero.stats.casesLabel}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                  {t.services.items.length}
                </div>
                <div className="text-xs sm:text-sm text-text-secondary mt-1">
                  {t.hero.stats.fieldsLabel}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-accent-gold">
                  {t.hero.stats.graduation}
                </div>
                <div className="text-xs sm:text-sm text-text-secondary mt-1">
                  {t.hero.stats.graduationLabel}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Priority #1 Video Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative h-[400px] sm:h-[480px] lg:h-[540px] rounded-3xl border border-border-accent/50 bg-bg-secondary shadow-2xl overflow-hidden"
          >
            <video
              ref={videoRef}
              src="/media/hero-doctor-gloves.mp4"
              poster="/images/dr-ahmed-chair.png"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/15 to-transparent" />

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPaused ? "Play hero video" : "Pause hero video"}
              className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-primary/75 backdrop-blur-md text-text-primary hover:border-border-accent hover:text-accent-teal transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
            </button>

            <div className="pointer-events-none absolute bottom-5 inset-x-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-bg-primary/85 backdrop-blur-md border border-border-subtle px-4 py-2 text-xs font-semibold text-text-primary">
                <span className="h-2 w-2 rounded-full bg-accent-teal animate-pulse" />
                {t.hero.dragHint}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
