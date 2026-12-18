"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Activity,
  Crown,
  Smile,
  ShieldPlus,
  ClipboardCheck,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import type { SpecialtyId } from "@/shared/i18n/types";

interface ServicesSectionProps {
  onBookSpecialty: (id: SpecialtyId) => void;
}

const SPECIALTY_ICONS: Record<SpecialtyId, typeof Sparkles> = {
  conservative: Sparkles,
  endodontic: Activity,
  fixed: Crown,
  removable: Smile,
  surgery: ShieldPlus,
};

export function ServicesSection({ onBookSpecialty }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, index) => {
            const Icon = SPECIALTY_ICONS[service.id];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-border-subtle bg-bg-secondary/80 p-6 sm:p-7 transition-colors hover:border-border-accent hover:bg-bg-elevated/80"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-teal/12 border border-border-accent text-accent-teal transition-transform group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-bg-primary/80 border border-border-subtle px-3 py-1 text-[11px] font-semibold text-accent-gold">
                      {service.precisionTag}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
                    {service.clinicalSubtitle}
                  </p>
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-text-primary/90"
                      >
                        <Check className="h-4 w-4 shrink-0 text-accent-teal mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                  <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <ClipboardCheck className="h-3.5 w-3.5 text-accent-teal" />
                    {t.services.casesLabel}:{" "}
                    <span className="font-semibold text-text-primary">{service.casesDone}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onBookSpecialty(service.id)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-accent-teal transition-colors hover:text-text-primary cursor-pointer"
                  >
                    {t.services.bookCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
