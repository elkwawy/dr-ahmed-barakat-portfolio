"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  Film,
  Pause,
  Play,
} from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import type { SpecialtyId } from "@/shared/i18n/types";
import { MintSpecialtyCanvasDynamic } from "./MintCanvasDynamic";

interface TreatmentCinemaSectionProps {
  onBookSpecialty: (id: SpecialtyId) => void;
}

type StageViewMode = "video" | "3d";

const TREATMENT_VIDEOS: Record<SpecialtyId, string> = {
  conservative: "/media/treatment-conservative.mp4",
  endodontic: "/media/treatment-endodontic.mp4",
  fixed: "/media/treatment-fixed.mp4",
  removable: "/media/treatment-removable.mp4",
  surgery: "/media/treatment-surgery.mp4",
};

const DISPLAY_ORDER: SpecialtyId[] = [
  "endodontic",
  "surgery",
  "conservative",
  "fixed",
  "removable",
];

export function TreatmentCinemaSection({
  onBookSpecialty,
}: TreatmentCinemaSectionProps) {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";
  const [selectedMode, setSelectedMode] = useState<SpecialtyId>("endodontic");
  const [stageMode, setStageMode] = useState<StageViewMode>("video");
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const orderedItems = DISPLAY_ORDER.map(
    (id) => t.services.items.find((item) => item.id === id) ?? t.services.items[0]
  );

  const activeItem =
    t.services.items.find((item) => item.id === selectedMode) ??
    t.services.items[0];

  const handleSelectMode = (id: SpecialtyId) => {
    setSelectedMode(id);
    setIsPaused(false);
  };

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
      id="studio-3d"
      className="relative py-20 lg:py-28 bg-bg-primary border-y border-border-subtle overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 clinical-grid opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.studio3d.eyebrow}
          title={t.studio3d.title}
          subtitle={t.studio3d.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Video + Mint.gg 3D Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 relative aspect-video w-full rounded-3xl border border-border-subtle bg-gradient-to-b from-bg-elevated/90 to-bg-secondary shadow-2xl overflow-hidden"
          >
            {stageMode === "video" ? (
              <AnimatePresence mode="wait">
                <motion.video
                  key={selectedMode}
                  ref={videoRef}
                  src={TREATMENT_VIDEOS[selectedMode]}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            ) : (
              <MintSpecialtyCanvasDynamic specialtyId={selectedMode} />
            )}

            {stageMode === "video" && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-bg-primary/30" />
            )}

            {/* Active Specialty Badge */}
            <div className="absolute top-4 start-4 z-10 flex items-center gap-2 rounded-full bg-bg-primary/80 backdrop-blur-md border border-border-subtle px-3.5 py-1.5 text-xs font-medium text-text-primary">
              {stageMode === "video" ? (
                <Film className="h-3.5 w-3.5 text-accent-teal" />
              ) : (
                <Box className="h-3.5 w-3.5 text-accent-teal" />
              )}
              <span>{activeItem.title}</span>
            </div>

            {/* Video / 3D Switcher + Play/Pause */}
            <div className="absolute top-4 end-4 z-10 flex items-center gap-2">
              <div className="inline-flex items-center rounded-full border border-border-subtle bg-bg-primary/85 backdrop-blur-md p-1">
                <button
                  type="button"
                  onClick={() => setStageMode("video")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    stageMode === "video"
                      ? "bg-accent-teal text-bg-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>{isAr ? "فيديو" : "Video"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageMode("3d")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    stageMode === "3d"
                      ? "bg-accent-teal text-bg-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>3D</span>
                </button>
              </div>

              {stageMode === "video" && (
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={
                    isPaused ? "Play treatment video" : "Pause treatment video"
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-bg-primary/85 backdrop-blur-md text-text-primary hover:border-border-accent hover:text-accent-teal transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <Play className="h-4 w-4" />
                  ) : (
                    <Pause className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>

            <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-center justify-between gap-2">
              <span className="rounded-full bg-bg-primary/80 backdrop-blur-md border border-border-subtle px-4 py-1.5 text-xs text-text-secondary">
                {stageMode === "3d"
                  ? isAr
                    ? "اسحب لتدوير النموذج 360°"
                    : "Drag to orbit 3D model 360°"
                  : t.studio3d.controlsHint}
              </span>
              <span className="hidden sm:inline-flex rounded-full bg-accent-teal/15 border border-border-accent px-3 py-1 text-[11px] font-semibold text-accent-teal">
                {stageMode === "3d"
                  ? isAr
                    ? "نموذج تشريحي 3D"
                    : "Interactive 3D"
                  : isAr
                  ? "عرض سريري بالفيديو"
                  : "Clinical Video"}
              </span>
            </div>
          </motion.div>

          {/* Specialty Mode Switcher & Details */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {orderedItems.map((item) => {
                const active = item.id === selectedMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectMode(item.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                      active
                        ? "border-accent-teal bg-accent-teal/15 text-accent-teal shadow-[0_0_20px_rgba(45,212,191,0.18)]"
                        : "border-border-subtle bg-bg-elevated/60 text-text-secondary hover:border-border-accent hover:text-text-primary"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-border-subtle bg-bg-elevated/70 backdrop-blur-md p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-gold">
                  {activeItem.clinicalSubtitle}
                </span>
                <span className="rounded-full bg-accent-teal/10 border border-border-accent px-3 py-0.5 text-xs font-medium text-accent-teal">
                  {activeItem.precisionTag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-text-primary mb-3">
                {activeItem.title}
              </h3>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-5">
                {activeItem.fullDesc}
              </p>

              <ul className="space-y-2.5 mb-6">
                {activeItem.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-text-primary"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-teal mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                <div className="text-xs text-text-muted">
                  {t.services.durationLabel}:{" "}
                  <span className="text-text-primary font-semibold">
                    {activeItem.duration}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookSpecialty(activeItem.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent-teal px-4 py-2.5 text-xs sm:text-sm font-bold text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  {t.studio3d.bookServiceCta}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
