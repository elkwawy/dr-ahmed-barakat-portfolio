"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import type { SpecialtyId } from "@/shared/i18n/types";
import { DentalCanvasDynamic } from "./DentalCanvasDynamic";

interface Dental3DStudioProps {
  onBookSpecialty: (id: SpecialtyId) => void;
}

export function Dental3DStudio({ onBookSpecialty }: Dental3DStudioProps) {
  const { t } = useLanguage();
  const [selectedMode, setSelectedMode] = useState<SpecialtyId>("conservative");
  const [xrayMode, setXrayMode] = useState(false);

  const activeItem =
    t.services.items.find((item) => item.id === selectedMode) ??
    t.services.items[0];

  return (
    <section
      id="studio-3d"
      className="relative py-20 lg:py-28 bg-bg-secondary/60 border-y border-border-subtle overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 clinical-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            {t.studio3d.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
            {t.studio3d.title}
          </h2>
          <p className="text-text-secondary text-base sm:text-lg">
            {t.studio3d.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive 3D Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 relative h-[420px] sm:h-[500px] rounded-3xl border border-border-subtle bg-gradient-to-b from-bg-elevated/90 to-bg-primary/95 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-4 start-4 z-10 flex items-center gap-2 rounded-full bg-bg-primary/80 backdrop-blur-md border border-border-subtle px-3.5 py-1.5 text-xs font-medium text-text-secondary">
              <span className="h-2 w-2 rounded-full bg-accent-teal animate-pulse" />
              {t.studio3d.interactiveBadge}
            </div>

            <button
              type="button"
              onClick={() => setXrayMode((prev) => !prev)}
              className={`absolute top-4 end-4 z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
                xrayMode || selectedMode === "endodontic"
                  ? "border-accent-teal bg-accent-teal/20 text-accent-teal shadow-[0_0_20px_rgba(45,212,191,0.25)]"
                  : "border-border-subtle bg-bg-primary/80 text-text-secondary hover:border-border-accent hover:text-text-primary"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {t.studio3d.xrayLabel}
            </button>

            <DentalCanvasDynamic mode={selectedMode} xrayMode={xrayMode} />

            <div className="pointer-events-none absolute bottom-4 inset-x-4 flex justify-center">
              <span className="rounded-full bg-bg-primary/75 backdrop-blur-md border border-border-subtle px-4 py-1.5 text-xs text-text-muted">
                {t.studio3d.controlsHint}
              </span>
            </div>
          </motion.div>

          {/* Specialty Mode Switcher & Details */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {t.services.items.map((item) => {
                const active = item.id === selectedMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMode(item.id)}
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
