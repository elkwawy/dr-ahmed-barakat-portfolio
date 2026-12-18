"use client";

import { motion } from "framer-motion";
import { Activity, Camera, Crown, ShieldPlus, Smile, Sparkles } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import type { SpecialtyId } from "@/shared/i18n/types";

const SPECIALTY_ICONS: Record<SpecialtyId, typeof Sparkles> = {
  conservative: Sparkles,
  endodontic: Activity,
  fixed: Crown,
  removable: Smile,
  surgery: ShieldPlus,
};

/** Real case counts per field, read from the services data (single source of truth). */
export function CasesSection() {
  const { t } = useLanguage();
  const items = [...t.services.items].sort((a, b) => b.casesDone - a.casesDone);
  const total = items.reduce((sum, item) => sum + item.casesDone, 0);
  const maxCount = Math.max(...items.map((item) => item.casesDone), 1);

  return (
    <section id="cases" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.cases.eyebrow} title={t.cases.title} subtitle={t.cases.subtitle} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center rounded-3xl border border-border-accent/50 bg-gradient-to-br from-accent-teal/12 to-bg-secondary p-8 text-center lg:col-span-4"
          >
            <span className="text-7xl font-extrabold leading-none text-accent-teal">{total}</span>
            <span className="mt-3 text-sm font-semibold text-text-secondary">{t.cases.totalLabel}</span>
          </motion.div>

          <div className="space-y-3 lg:col-span-8">
            {items.map((item, index) => {
              const Icon = SPECIALTY_ICONS[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex items-center gap-4 rounded-2xl border border-border-subtle bg-bg-secondary/80 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-teal/12 text-accent-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <span className="truncate text-sm sm:text-base font-bold text-text-primary">{item.title}</span>
                      <span className="shrink-0 text-sm text-text-secondary">
                        <span className="text-lg font-extrabold text-text-primary">{item.casesDone}</span> {t.cases.casesUnit}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-bg-elevated">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(item.casesDone / maxCount) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-teal to-accent-gold rtl:bg-gradient-to-l"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-text-muted">
          <Camera className="h-4 w-4 text-accent-gold" />
          {t.cases.photosNote}
        </p>
      </div>
    </section>
  );
}
