export type Locale = "ar" | "en";

export type SpecialtyId =
  | "conservative"
  | "endodontic"
  | "removable"
  | "fixed"
  | "surgery";

export interface SpecialtyItem {
  id: SpecialtyId;
  title: string;
  clinicalSubtitle: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  duration: string;
  precisionTag: string;
}

export interface CaseStudyItem {
  id: string;
  specialtyId: SpecialtyId;
  title: string;
  categoryLabel: string;
  summary: string;
  beforeNote: string;
  afterNote: string;
  visits: string;
}

export interface IntroChapter {
  code: string;
  tag: string;
  title: string;
  desc: string;
}

export interface Dictionary {
  nav: {
    brand: string;
    brandSub: string;
    home: string;
    studio3d: string;
    services: string;
    cases: string;
    about: string;
    bookNow: string;
    langToggle: string;
  };
  intro: {
    badge: string;
    headline: string;
    headlineAccent: string;
    subtitle: string;
    scrollCue: string;
    chapters: IntroChapter[];
    finale: {
      title: string;
      subtitle: string;
      cta: string;
    };
  };
  hero: {
    badge: string;
    titlePrefix: string;
    doctorName: string;
    titleSuffix: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    dragHint: string;
    stats: {
      cases: string;
      casesLabel: string;
      precision: string;
      precisionLabel: string;
      experience: string;
      experienceLabel: string;
    };
  };
  studio3d: {
    eyebrow: string;
    title: string;
    subtitle: string;
    interactiveBadge: string;
    controlsHint: string;
    xrayLabel: string;
    bookServiceCta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    durationLabel: string;
    bookCta: string;
    items: SpecialtyItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    bio: string;
    philosophyTitle: string;
    philosophyText: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    beforeLabel: string;
    afterLabel: string;
    visitsLabel: string;
    items: CaseStudyItem[];
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      specialtyLabel: string;
      dateLabel: string;
      datePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      resetBtn: string;
    };
    info: {
      clinicTitle: string;
      addressLabel: string;
      addressValue: string;
      hoursLabel: string;
      hoursValue: string;
      phoneLabel: string;
      emailLabel: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
    specialtiesTitle: string;
  };
}
