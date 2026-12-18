"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scan, Sparkles } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { MintScrollToothCanvasDynamic } from "./MintCanvasDynamic";

export function ScrollToothSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = scrollContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      scrollProgressRef.current = scrolled / totalScrollable;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const chapters = isAr
    ? [
        {
          code: "01",
          tag: "الحشو التجميلي والمينا الطبيعية",
          title: "ترميم محافظ يحفظ بنية السن السليمة",
          desc: "شاهد تفاصيل الضرس التشريحي بإضاءة ناعمة تعكس دقة الحشوات التجميلية النانوية المطابقة للون وشفافية المينا الطبيعية.",
          highlight: false,
        },
        {
          code: "02",
          tag: "حشو العصب والتشخيص الدقيق",
          title: "استدارة تشريحية تكشف الجذور كاملةً",
          desc: "مع التمرير يدور الضرس بسلاسة بزاوية تشريحية مع إضاءة فيروزية دقيقة لإبراز تفاصيل التاج والجذور قبل العلاج.",
          highlight: true,
        },
        {
          code: "03",
          tag: "التركيبات والجراحة المتكاملة",
          title: "توازن وظيفي وابتسامة تدوم",
          desc: "يكمل السن دورته بانسيابية وإضاءة ذهبية دافئة تعبّر عن ثبات التيجان الثابتة والتركيبات المتحركة وجراحة الفم اللطيفة.",
          highlight: false,
        },
      ]
    : [
        {
          code: "01",
          tag: "Conservative Treatment & Natural Enamel",
          title: "Biomimetic Precision Preserving Structure",
          desc: "Inspect realistic molar anatomy under clean studio lighting, reflecting nano-hybrid fillings matched seamlessly to natural enamel.",
          highlight: false,
        },
        {
          code: "02",
          tag: "Endodontic Precision & Root Anatomy",
          title: "Smooth 360° Root & Crown Inspection on Scroll",
          desc: "As you scroll, the molar rotates smoothly under clinical teal rim lighting to highlight crown contours and root anatomy.",
          highlight: true,
        },
        {
          code: "03",
          tag: "Prosthetics & Atraumatic Surgery",
          title: "Balanced Function & Lasting Aesthetics",
          desc: "Completing the scroll glides into warm champagne highlights representing long-term stability in crowns, dentures, and oral surgery.",
          highlight: false,
        },
      ];

  return (
    <section
      id="scroll-3d"
      ref={scrollContainerRef}
      className="relative py-20 lg:py-28 bg-bg-secondary/50 border-t border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-4 py-1.5 text-xs font-semibold text-accent-teal mb-4">
            <Scan className="h-3.5 w-3.5" />
            {isAr ? "تشريح ثلاثي الأبعاد مع الإسكرول" : "Scroll-Driven 3D Anatomy"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
            {isAr
              ? "ضرس 3D واقعي يتحرك بسلاسة مع التصفح"
              : "Realistic 3D Molar Driven by Your Scroll"}
          </h2>
          <p className="text-text-secondary text-base sm:text-lg">
            {isAr
              ? "تحرّك للأسفل لتشاهد الضرس التشريحي يدور معك بانسيابية وتتناغم إضاءته مع كل مرحلة علاجية."
              : "Scroll down to glide around the sculpted anatomical molar as its studio lighting shifts through each treatment stage."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Mint.gg 3D Tooth Canvas */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 relative h-[380px] sm:h-[480px] rounded-3xl border border-border-subtle bg-gradient-to-b from-bg-elevated/90 to-bg-primary shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute inset-0 clinical-grid opacity-40" />
            <div className="absolute top-4 start-4 z-10 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-primary/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-text-secondary">
              <Sparkles className="h-3.5 w-3.5 text-accent-teal" />
              <span>{isAr ? "نموذج 3D متزامن مع الإسكرول" : "Scroll-Synced 3D"}</span>
            </div>
            <MintScrollToothCanvasDynamic
              scrollProgressRef={scrollProgressRef}
            />
          </div>

          {/* Scroll Narrative Cards */}
          <div className="lg:col-span-6 space-y-8 sm:space-y-14 py-2">
            {chapters.map((chapter) => (
              <motion.article
                key={chapter.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45 }}
                className={`min-h-[34vh] flex flex-col justify-center rounded-3xl p-7 sm:p-8 border transition-colors ${
                  chapter.highlight
                    ? "border-border-accent bg-accent-teal/8 shadow-[0_0_40px_rgba(45,212,191,0.08)]"
                    : "border-border-subtle bg-bg-elevated/60"
                }`}
              >
                <span
                  className={`text-xs font-bold mb-2 ${
                    chapter.highlight ? "text-accent-teal" : "text-accent-gold"
                  }`}
                >
                  {chapter.code} • {chapter.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3">
                  {chapter.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {chapter.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
