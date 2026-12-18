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
  /** Real number of cases treated so far in this specialty. */
  casesDone: number;
  precisionTag: string;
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
      casesLabel: string;
      fieldsLabel: string;
      graduation: string;
      graduationLabel: string;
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
    casesLabel: string;
    bookCta: string;
    items: SpecialtyItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    bio: string;
    clinicSoon: {
      badge: string;
      title: string;
      text: string;
    };
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    totalLabel: string;
    casesUnit: string;
    photosNote: string;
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
      phoneError: string;
      reopenBtn: string;
    };
    whatsapp: {
      greeting: string;
      name: string;
      phone: string;
      specialty: string;
      date: string;
      notes: string;
      noDate: string;
      floatingLabel: string;
    };
    info: {
      title: string;
      studyLabel: string;
      studyValue: string;
      clinicLabel: string;
      clinicValue: string;
      phoneLabel: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
    specialtiesTitle: string;
  };
}
