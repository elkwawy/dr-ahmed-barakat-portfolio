"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import type { SpecialtyId } from "@/shared/i18n/types";

type FilterValue = "all" | SpecialtyId;

export function CasesSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");

  const filteredCases =
    filter === "all"
      ? t.cases.items
      : t.cases.items.filter((item) => item.specialtyId === filter);

  return (
    <section id="cases" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.cases.eyebrow}
          title={t.cases.title}
          subtitle={t.cases.subtitle}
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              filter === "all"
                ? "border-accent-teal bg-accent-teal text-bg-primary"
                : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-accent hover:text-text-primary"
            }`}
          >
            {t.cases.allFilter}
          </button>
          {t.services.items.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setFilter(service.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                filter === service.id
                  ? "border-accent-teal bg-accent-teal text-bg-primary"
                  : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-accent hover:text-text-primary"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Case Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCases.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-bg-secondary/80 p-6 hover:border-border-accent transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-full bg-accent-teal/12 border border-border-accent px-3 py-1 text-xs font-semibold text-accent-teal">
                      {item.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                      <CalendarClock className="h-3.5 w-3.5 text-accent-gold" />
                      {item.visits}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary mb-5">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-border-subtle text-xs sm:text-sm">
                  <div className="flex items-start gap-2 rounded-xl bg-bg-primary/60 p-3">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                    <div>
                      <span className="font-semibold text-text-muted block text-[11px]">
                        {t.cases.beforeLabel}
                      </span>
                      <span className="text-text-secondary">
                        {item.beforeNote}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-accent-teal/8 border border-border-accent/40 p-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-teal mt-0.5" />
                    <div>
                      <span className="font-semibold text-accent-teal block text-[11px]">
                        {t.cases.afterLabel}
                      </span>
                      <span className="text-text-primary">{item.afterNote}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
