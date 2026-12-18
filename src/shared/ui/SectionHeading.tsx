"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Centered section header shared by all content sections. */
export function SectionHeading({ eyebrow, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto mb-14 max-w-2xl text-center ${className}`}
    >
      <span className="mb-5 inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-accent-teal">
        <span className="h-px w-8 bg-gradient-to-l from-accent-teal to-transparent" />
        {eyebrow}
        <span className="h-px w-8 bg-gradient-to-r from-accent-teal to-transparent" />
      </span>
      <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.25] tracking-tight text-text-primary text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-text-secondary text-pretty">{subtitle}</p>
      )}
    </motion.div>
  );
}
