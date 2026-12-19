import type { Dictionary } from "./types";

export const enDictionary: Dictionary = {
  nav: {
    brand: "Dr. Ahmed Barakat",
    brandSub: "Dental Student • 5th Year",
    home: "Home",
    studio3d: "Treatments",
    services: "Fields",
    cases: "Case Log",
    about: "About",
    bookNow: "Book a Visit",
    langToggle: "عربي",
  },
  intro: {
    badge: "Dr. Ahmed Barakat • Dentistry – October 6 University",
    headline: "Your smile deserves",
    headlineAccent: "the care it's worth",
    subtitle: "Scroll down and explore the treatment journey step by step.",
    scrollCue: "Scroll down",
    chapters: [
      {
        code: "01",
        tag: "Cosmetic Fillings",
        title: "We keep your natural tooth",
        desc: "Tooth-colored fillings that restore its shape with no visible trace.",
      },
      {
        code: "02",
        tag: "Root Canal Treatment",
        title: "Treatment that reaches the root",
        desc: "Careful cleaning and filling of the canals to end the pain.",
      },
      {
        code: "03",
        tag: "Prosthetics & Extraction",
        title: "A stable, comfortable smile",
        desc: "Replacing missing teeth, and gentle extractions with easy recovery.",
      },
    ],
    finale: {
      title: "Ready for your new smile?",
      subtitle: "Meet Dr. Ahmed Barakat and book your visit.",
      cta: "Book a visit",
    },
  },
  hero: {
    badge: "Dental Student • 5th Year • October 6 University",
    titlePrefix: "Passion for detail",
    doctorName: "Dr. Ahmed Barakat",
    titleSuffix: "Dental & Oral Surgery Student",
    subtitle:
      "A fifth-year student at the Faculty of Dentistry, October 6 University, treating real cases in cosmetic fillings, root canals, prosthetics and extractions with care for every detail.",
    ctaPrimary: "Book Your Visit",
    ctaSecondary: "Watch the treatments",
    dragHint: "Dr. Ahmed Barakat • Dental Student",
    stats: {
      casesLabel: "Cases treated so far",
      fieldsLabel: "Treatment fields",
      graduation: "2028",
      graduationLabel: "Graduation year",
    },
  },
  studio3d: {
    eyebrow: "Treatments on Video",
    title: "Watch Each Treatment Step by Step",
    subtitle:
      "Pick any field to watch a short video of the treatment steps before your visit.",
    interactiveBadge: "Interactive Treatment Video",
    controlsHint: "Pick a field to watch its treatment video",
    xrayLabel: "Anatomical View",
    bookServiceCta: "Book a visit",
  },
  services: {
    eyebrow: "Treatment Fields",
    title: "Fields He Works In",
    subtitle:
      "Five fields where Dr. Ahmed treats real cases during his fifth year, following evidence-based steps and infection-control standards.",
    casesLabel: "Cases done",
    bookCta: "Book a visit",
    items: [
      {
        id: "conservative",
        title: "Cosmetic Fillings",
        clinicalSubtitle: "Conservative Treatment",
        shortDesc:
          "Restoring decay and fractures with tooth-colored cosmetic fillings.",
        fullDesc:
          "Complete caries removal and layered composite restorations that preserve as much healthy tooth structure as possible.",
        highlights: [
          "Shade matched to the natural tooth",
          "Preserves healthy tooth structure",
          "Restores natural shape and function",
        ],
        casesDone: 11,
        precisionTag: "Conservative",
      },
      {
        id: "endodontic",
        title: "Root Canal",
        clinicalSubtitle: "Endodontic Treatment",
        shortDesc:
          "Treating an inflamed nerve to end the pain and save the tooth instead of extracting it.",
        fullDesc:
          "Cleaning, shaping and disinfecting the root canals, then sealing them tightly to prevent reinfection.",
        highlights: [
          "Local anesthesia for comfort",
          "Canal cleaning and disinfection",
          "Tight seal against reinfection",
        ],
        casesDone: 1,
        precisionTag: "Root Treatment",
      },
      {
        id: "fixed",
        title: "Fixed Prosthetics",
        clinicalSubtitle: "Fixed Prosthetics",
        shortDesc:
          "Crowns and bridges that bring back the tooth's strength and natural look.",
        fullDesc:
          "Careful tooth preparation and accurate impressions for a crown or bridge that restores chewing and a natural appearance.",
        highlights: [
          "Careful tooth preparation",
          "Accurate impressions for tight margins",
          "Natural look that blends in",
        ],
        casesDone: 1,
        precisionTag: "Crowns & Bridges",
      },
      {
        id: "removable",
        title: "Removable Prosthetics",
        clinicalSubtitle: "Removable Prosthetics",
        shortDesc:
          "Partial and complete dentures that replace missing teeth and restore chewing and smile.",
        fullDesc:
          "Designing and fitting a comfortable removable denture, with adjustments and follow-up until it fits well.",
        highlights: [
          "Replaces missing teeth",
          "Stable while chewing and speaking",
          "Adjusted until fully comfortable",
        ],
        casesDone: 1,
        precisionTag: "Dentures",
      },
      {
        id: "surgery",
        title: "Extraction & Oral Surgery",
        clinicalSubtitle: "Oral Surgery",
        shortDesc:
          "Extracting broken-down teeth and retained roots with as little pain as possible.",
        fullDesc:
          "Calm, careful extraction that preserves the surrounding bone, with clear aftercare instructions for a faster recovery.",
        highlights: [
          "Effective anesthesia before extraction",
          "Preserves the surrounding bone",
          "Aftercare instructions and follow-up",
        ],
        casesDone: 9,
        precisionTag: "Gentle Extraction",
      },
    ],
  },
  about: {
    eyebrow: "About Dr. Ahmed Barakat",
    title: "A Dental Student with a Doctor's Passion",
    bio: "Dr. Ahmed Barakat is a fifth-year student at the Faculty of Dentistry, October 6 University, expected to graduate in 2028. He treats real cases in cosmetic fillings, root canals, prosthetics and extractions, and believes good treatment starts with a clear explanation and attention to every detail.",
    clinicSoon: {
      badge: "Coming 2028",
      title: "Private Clinic",
      text: "After graduating, Dr. Ahmed is preparing to open his own clinic in 2028, bringing the same care to every patient.",
    },
    pillars: [
      {
        title: "Patient Comfort First",
        desc: "Every step is explained beforehand, with comfortable anesthesia throughout.",
      },
      {
        title: "Evidence-Based Steps",
        desc: "Each treatment follows the scientific principles he studies and applies daily.",
      },
      {
        title: "Sterilization & Safety",
        desc: "Sterile instruments and infection-control standards in every session.",
      },
      {
        title: "Always Learning",
        desc: "Building his skills with every new case.",
      },
    ],
  },
  cases: {
    eyebrow: "Real Cases",
    title: "Case Log",
    subtitle: "How many cases Dr. Ahmed has treated in each field so far.",
    totalLabel: "Total cases",
    casesUnit: "cases",
    photosNote: "Before-and-after photos coming soon.",
  },
  booking: {
    eyebrow: "Book a Visit",
    title: "Book a Visit with Dr. Ahmed Barakat",
    subtitle:
      "Send your request on WhatsApp and Dr. Ahmed will contact you to arrange the time and place.",
    form: {
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Mohamed Ali",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "01xxxxxxxxx",
      specialtyLabel: "Treatment Field",
      dateLabel: "Preferred Date",
      datePlaceholder: "Pick a day",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "Briefly describe your concern or question...",
      submitBtn: "Send Request on WhatsApp",
      successTitle: "Your message is ready on WhatsApp",
      successDesc:
        "Tap “Send” in WhatsApp so your request reaches Dr. Ahmed, who will contact you to confirm the appointment.",
      resetBtn: "Submit Another Request",
      phoneError: "Enter a valid phone number, e.g. 01012345678",
      reopenBtn: "Open WhatsApp again",
    },
    whatsapp: {
      greeting: "Hello Dr. Ahmed, I'd like to book a visit:",
      name: "Name",
      phone: "Phone",
      specialty: "Field",
      date: "Preferred date",
      notes: "Notes",
      noDate: "Not specified",
      floatingLabel: "Chat with Dr. Ahmed on WhatsApp",
    },
    info: {
      title: "Contact Details",
      studyLabel: "Studies",
      studyValue: "Faculty of Dentistry – October 6 University (5th year)",
      clinicLabel: "Private Clinic",
      clinicValue: "Coming 2028",
      phoneLabel: "Phone / WhatsApp",
    },
  },
  footer: {
    tagline: "Portfolio of Dr. Ahmed Barakat — Dental student at October 6 University.",
    rights: "All rights reserved © Dr. Ahmed Barakat",
    quickLinks: "Quick Links",
    specialtiesTitle: "Fields",
  },
};
