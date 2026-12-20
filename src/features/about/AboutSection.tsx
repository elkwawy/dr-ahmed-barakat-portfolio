"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, ShieldCheck, Scan, HeartHandshake, Stethoscope } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";

const PILLAR_ICONS = [HeartHandshake, Scan, ShieldCheck, Stethoscope];

export function AboutSection() {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-bg-secondary/50 border-y border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Doctor Photos + Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border-accent/40 bg-bg-elevated shadow-2xl">
              <Image
                src="/images/dr-ahmed-arms-crossed.png"
                alt={t.nav.brand}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[50%_30%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/15 to-transparent" />
              <div className="absolute bottom-4 start-4 end-4 flex items-end justify-between gap-2">
                <div>
                  <p className="text-base font-bold text-text-primary">
                    {t.nav.brand}
                  </p>
                  <p className="text-xs text-accent-teal font-medium">
                    {t.nav.brandSub}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <span className="inline-block rounded-full border border-border-accent bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal mb-4">
                {t.about.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
                {t.about.title}
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                {t.about.bio}
              </p>
            </div>
          </motion.div>

          {/* 4 Clinical Pillars + Secondary Clinic Snapshot */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="rounded-2xl border border-border-subtle bg-bg-elevated/60 p-6 transition-colors hover:border-border-accent"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-teal/12 text-accent-teal mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-text-primary mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-3xl border border-border-accent/40 bg-gradient-to-br from-bg-elevated/85 to-bg-primary/90 p-5"
            >
              <div className="sm:col-span-5 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle">
                <Image
                  src="/images/dr-ahmed-chair.png"
                  alt={isAr ? "د. أحمد بركات أثناء العمل" : "Dr. Ahmed Barakat at work"}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-3 py-1 text-xs font-bold text-accent-gold">
                  <Building2 className="h-3.5 w-3.5" />
                  {t.about.clinicSoon.badge}
                </span>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {t.about.clinicSoon.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {t.about.clinicSoon.text}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
