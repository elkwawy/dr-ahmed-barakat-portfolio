"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Eye,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import type {
  GlbModelId,
  XrayPulpStyle,
} from "@/features/dental-3d/GlbTestCanvas";
import {
  GlbTestCanvasDynamic,
  ScrollToothCanvasDynamic,
} from "@/features/dental-3d/TestCanvasDynamic";

interface ModelMeta {
  id: GlbModelId;
  fileName: string;
  sizeLabel: string;
  titleAr: string;
  titleEn: string;
  partsAr: string;
  partsEn: string;
  descAr: string;
  descEn: string;
}

const MODELS_META: ModelMeta[] = [
  {
    id: "molar",
    fileName: "01-molar-layered-xray.glb",
    sizeLabel: "2.16 MB",
    titleAr: "1. الضرس ذو الطبقات + X-Ray",
    titleEn: "1. Layered Molar + X-Ray",
    partsAr: "Enamel (مينا) • Dentin (عاج) • Pulp (عصب)",
    partsEn: "Enamel • Dentin • Pulp & Canals",
    descAr:
      "مقسم 3 طبقات مسماة؛ في وضع الـ X-Ray تصبح المينا والعاج شبه شفافة لإظهار القنوات العصبية.",
    descEn:
      "Split into 3 named layers; X-Ray mode turns Enamel and Dentin translucent to reveal the root canals.",
  },
  {
    id: "arch",
    fileName: "02-dental-arch-upper-lower.glb",
    sizeLabel: "0.83 MB",
    titleAr: "2. الفك العلوي والسفلي (28 سنة)",
    titleEn: "2. Upper & Lower Dental Arch",
    partsAr: "لثة + حنك + 28 سنة مرقمة بنظام FDI",
    partsEn: "Gingiva + Palate + 28 FDI-numbered teeth",
    descAr:
      "يمكن التحكم في كل سنة برقمها (مثل إبراز أو رفع الضرس Upper_16 لمحاكاة الخلع أو التركيب).",
    descEn:
      "Individual FDI tooth meshes allow isolating or lifting specific teeth (e.g. Upper_16).",
  },
  {
    id: "implant",
    fileName: "03-zirconia-crown-implant.glb",
    sizeLabel: "0.85 MB",
    titleAr: "3. تاج الزيركون والدعامة والغرسة",
    titleEn: "3. Zirconia Crown & Implant",
    partsAr: "ZirconiaCrown • Abutment • ImplantFixture",
    partsEn: "ZirconiaCrown • Abutment • ImplantFixture",
    descAr:
      "مقسوم لأجزاء مستقلة تسمح بتشغيل وضع التفكيك (Exploded View) لإظهار التاج والدعامة.",
    descEn:
      "Separated structural parts supporting smooth Exploded View animation.",
  },
];

export default function Test3DLabPage() {
  const { locale, toggleLocale } = useLanguage();
  const isAr = locale === "ar";

  const [activeModel, setActiveModel] = useState<GlbModelId>("molar");
  const [xrayMode, setXrayMode] = useState(true);
  const [xrayStyle, setXrayStyle] = useState<XrayPulpStyle>("teal");
  const [hideSampleTooth, setHideSampleTooth] = useState(false);
  const [explodedView, setExplodedView] = useState(false);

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

  const currentMeta =
    MODELS_META.find((item) => item.id === activeModel) ?? MODELS_META[0];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Compact Header */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-elevated/70 px-3.5 py-2 text-xs font-semibold text-text-secondary hover:border-border-accent hover:text-accent-teal transition-colors"
            >
              {isAr ? (
                <ArrowRight className="h-4 w-4" />
              ) : (
                <ArrowLeft className="h-4 w-4" />
              )}
              <span>{isAr ? "العودة للبورتفوليو" : "Back to Portfolio"}</span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border-accent bg-accent-teal/10 px-3 py-1 text-xs font-semibold text-accent-teal">
              <Box className="h-3.5 w-3.5" />
              {isAr ? "صفحة اختبار الـ 3D" : "3D Test Lab"}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-elevated/70 px-3 py-2 text-xs font-bold text-text-primary hover:border-border-accent hover:text-accent-teal transition-colors cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-accent-teal" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>
        </div>
      </header>

      {/* Section 1: 3 GLB Models Interactive Lab */}
      <section className="relative py-12 lg:py-16 border-b border-border-subtle">
        <div className="pointer-events-none absolute inset-0 clinical-grid opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-3.5 py-1 text-xs font-semibold text-accent-teal mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              {isAr
                ? "معاينة حية لملفات dental-3d-pack.zip"
                : "Live Preview of dental-3d-pack.zip"}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-text-primary mb-3">
              {isAr
                ? "اختبر العناصر الـ 3 الثلاثية الأبعاد على الموقع"
                : "Inspect All 3 GLB Models Live in Browser"}
            </h1>
            <p className="text-sm sm:text-base text-text-secondary">
              {isAr
                ? "اسحب للتدوير 360° واستخدم عجلة الماوس للتقريب وفحص تفاصيل النحت والخامات ووضع الـ X-Ray قبل الاعتماد النهائي."
                : "Drag to orbit 360° and scroll inside the viewport to zoom and inspect geometry, PBR lighting, and interactive modes."}
            </p>
          </div>

          {/* Model Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {MODELS_META.map((item) => {
              const selected = item.id === activeModel;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModel(item.id)}
                  className={`rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    selected
                      ? "border-accent-teal bg-accent-teal/15 text-accent-teal shadow-[0_0_20px_rgba(45,212,191,0.2)]"
                      : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-accent hover:text-text-primary"
                  }`}
                >
                  {isAr ? item.titleAr : item.titleEn}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Viewport */}
            <div className="lg:col-span-8 relative h-[440px] sm:h-[540px] rounded-3xl border border-border-subtle bg-gradient-to-b from-bg-elevated/90 to-bg-primary shadow-2xl overflow-hidden">
              <div className="absolute top-4 start-4 z-10 rounded-full border border-border-subtle bg-bg-primary/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-mono text-accent-teal">
                {currentMeta.fileName} ({currentMeta.sizeLabel})
              </div>

              <GlbTestCanvasDynamic
                modelId={activeModel}
                xrayMode={xrayMode}
                xrayStyle={xrayStyle}
                hideSampleTooth={hideSampleTooth}
                explodedView={explodedView}
              />

              <div className="pointer-events-none absolute bottom-4 inset-x-4 flex justify-center">
                <span className="rounded-full bg-bg-primary/80 backdrop-blur-md border border-border-subtle px-4 py-1.5 text-xs text-text-muted">
                  {isAr
                    ? "اسحب للدوران • عجلة الماوس للتقريب والابتعاد"
                    : "Drag to orbit • Scroll inside box to zoom"}
                </span>
              </div>
            </div>

            {/* Interactive Controls Panel */}
            <div className="lg:col-span-4 rounded-3xl border border-border-subtle bg-bg-secondary/80 p-6 flex flex-col justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold text-text-primary mb-2">
                  {isAr ? currentMeta.titleAr : currentMeta.titleEn}
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed mb-5">
                  {isAr ? currentMeta.descAr : currentMeta.descEn}
                </p>

                <div className="rounded-2xl border border-border-subtle bg-bg-primary/70 p-4 mb-6">
                  <span className="block text-[11px] font-semibold text-accent-gold mb-1">
                    {isAr ? "الطبقات / الأجزاء المسماة" : "Named Mesh Parts"}
                  </span>
                  <span className="text-xs text-text-primary">
                    {isAr ? currentMeta.partsAr : currentMeta.partsEn}
                  </span>
                </div>

                {/* Contextual Controls per Model */}
                {activeModel === "molar" && (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setXrayMode((prev) => !prev)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all cursor-pointer border ${
                        xrayMode
                          ? "border-accent-teal bg-accent-teal text-bg-primary"
                          : "border-border-accent bg-accent-teal/10 text-accent-teal"
                      }`}
                    >
                      <Eye className="h-4 w-4" />
                      {isAr
                        ? xrayMode
                          ? "وضع الـ X-Ray مُفعّل (اضغط للإغلاق)"
                          : "تفعيل وضع الـ X-Ray الشفاف"
                        : xrayMode
                        ? "X-Ray Mode ON (Click to disable)"
                        : "Enable Translucent X-Ray Mode"}
                    </button>

                    {xrayMode && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setXrayStyle("teal")}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold border cursor-pointer ${
                            xrayStyle === "teal"
                              ? "border-accent-teal bg-accent-teal/15 text-accent-teal"
                              : "border-border-subtle bg-bg-primary/60 text-text-secondary"
                          }`}
                        >
                          {isAr ? "عصب فيروزي (هوية الموقع)" : "Teal Hologram"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setXrayStyle("crimson")}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold border cursor-pointer ${
                            xrayStyle === "crimson"
                              ? "border-rose-400 bg-rose-500/15 text-rose-300"
                              : "border-border-subtle bg-bg-primary/60 text-text-secondary"
                          }`}
                        >
                          {isAr ? "عصب تشريحي أحمر" : "Anatomical Pulp"}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeModel === "arch" && (
                  <button
                    type="button"
                    onClick={() => setHideSampleTooth((prev) => !prev)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all cursor-pointer border ${
                      hideSampleTooth
                        ? "border-accent-teal bg-accent-teal text-bg-primary"
                        : "border-border-accent bg-accent-teal/10 text-accent-teal"
                    }`}
                  >
                    <Layers className="h-4 w-4" />
                    {isAr
                      ? hideSampleTooth
                        ? "إرجاع الضرس Upper_16 لمكانه"
                        : "محاكاة عزل/رفع الضرس Upper_16"
                      : hideSampleTooth
                      ? "Reset Upper_16 Tooth"
                      : "Simulate Upper_16 Isolation"}
                  </button>
                )}

                {activeModel === "implant" && (
                  <button
                    type="button"
                    onClick={() => setExplodedView((prev) => !prev)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all cursor-pointer border ${
                      explodedView
                        ? "border-accent-teal bg-accent-teal text-bg-primary"
                        : "border-border-accent bg-accent-teal/10 text-accent-teal"
                    }`}
                  >
                    <Layers className="h-4 w-4" />
                    {isAr
                      ? explodedView
                        ? "تجميع التاج والدعامة والغرسة"
                        : "تفكيك الأجزاء (Exploded View)"
                      : explodedView
                      ? "Assemble Crown & Implant"
                      : "Explode Layers (Exploded View)"}
                  </button>
                )}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-bg-primary/60 p-4 text-xs text-text-secondary leading-relaxed">
                {isAr
                  ? "ملاحظة: لو أعجبك شكل الضرس في وضع الـ X-Ray أو حركة الإسكرول بالأسفل، نقدر نستخدمه فوراً في الموقع أو نستبدل السطح الخارجي بضرس أنعم من Mint.gg."
                  : "Note: You can evaluate whether the layered molar works best in X-Ray / scroll mode or paired with a smoother sculpt from Mint.gg."}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Scroll-Driven 3D Tooth Demo */}
      <section
        ref={scrollContainerRef}
        className="relative bg-bg-secondary/40 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-accent-teal/10 px-3.5 py-1 text-xs font-semibold text-accent-teal mb-3">
              {isAr ? "تجربة الإسكرول التفاعلي" : "Scroll-Driven 3D Motion"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-text-primary mb-3">
              {isAr
                ? "سنة 3D تتحرك وتتحول بسلاسة مع التمرير"
                : "3D Tooth Driven Smoothly by Page Scroll"}
            </h2>
            <p className="text-sm sm:text-base text-text-secondary">
              {isAr
                ? "انزل بالصفحة لأسفل وشاهد الضرس يدور بسلاسة مع الإسكرول ويتحول تلقائياً لوضع الأشعة عند الوصول لقسم علاج العصب."
                : "Scroll down to watch the tooth rotate fluidly and smoothly transition into translucent X-Ray mode at the endodontic chapter."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky 3D Canvas */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 h-[380px] sm:h-[480px] rounded-3xl border border-border-subtle bg-gradient-to-b from-bg-elevated/90 to-bg-primary shadow-2xl overflow-hidden">
              <div className="pointer-events-none absolute inset-0 clinical-grid opacity-35" />
              <ScrollToothCanvasDynamic scrollProgressRef={scrollProgressRef} />
            </div>

            {/* Scroll Narrative Chapters */}
            <div className="lg:col-span-6 space-y-10 sm:space-y-16 py-4">
              <div className="min-h-[40vh] flex flex-col justify-center rounded-3xl border border-border-subtle bg-bg-elevated/60 p-7 sm:p-9">
                <span className="text-xs font-bold text-accent-gold mb-2">
                  01 • {isAr ? "الحشو التجميلي" : "Conservative Treatment"}
                </span>
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {isAr
                    ? "مينا طبيعية متناسقة مع الإضاءة"
                    : "Natural Enamel & Biomimetic Form"}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {isAr
                    ? "في بداية الإسكرول يظهر السن بسطحه الطبيعي المتكامل، ليعبّر عن الحفاظ على بنية السن وترميم التسوسات بلمسة غير مرئية."
                    : "At the start of the scroll, the tooth showcases its solid enamel surface, representing minimally invasive cosmetic restorations."}
                </p>
              </div>

              <div className="min-h-[45vh] flex flex-col justify-center rounded-3xl border border-border-accent bg-accent-teal/8 p-7 sm:p-9 shadow-[0_0_40px_rgba(45,212,191,0.08)]">
                <span className="text-xs font-bold text-accent-teal mb-2">
                  02 • {isAr ? "حشو العصب (X-Ray)" : "Endodontic Precision"}
                </span>
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {isAr
                    ? "كشف تلقائي للقنوات العصبية أثناء التمرير"
                    : "Seamless X-Ray Canal Reveal on Scroll"}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {isAr
                    ? "عند الوصول لهذه المرحلة يتحول السن تلقائياً إلى زجاج تشريحي شبه شفاف ليُظهر حجرة العصب والقنوات الجذرية المضيئة بوضوح."
                    : "Scrolling through this chapter smoothly fades the outer enamel into frosted glass, illuminating the inner pulp chamber and root canals."}
                </p>
              </div>

              <div className="min-h-[40vh] flex flex-col justify-center rounded-3xl border border-border-subtle bg-bg-elevated/60 p-7 sm:p-9">
                <span className="text-xs font-bold text-accent-gold mb-2">
                  03 • {isAr ? "التركيبات والجراحة" : "Prosthetics & Oral Surgery"}
                </span>
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {isAr
                    ? "استقرار وظيفي وجمالي متكامل"
                    : "Restored Function & Aesthetic Balance"}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {isAr
                    ? "مع نهاية الحركة يعود السن لحالته الصلبة الكاملة بزاوية دوران متكاملة، مما يعطي تجربة تصفح عصرية ومريحة للعين."
                    : "As the scroll completes, the tooth transitions back to its solid pearl finish with a fluid 360° perspective."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
