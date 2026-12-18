import type { Dictionary } from "./types";

export const enDictionary: Dictionary = {
  nav: {
    brand: "Dr. Ahmed Barakat",
    brandSub: "Dental & Oral Surgery",
    home: "Home",
    studio3d: "3D Studio",
    services: "Specialties",
    cases: "Cases",
    about: "About",
    bookNow: "Book Visit",
    langToggle: "عربي",
  },
  intro: {
    badge: "Dr. Ahmed Barakat • Dental & Oral Surgery",
    headline: "Your smile deserves",
    headlineAccent: "the care it's worth",
    subtitle: "Scroll down and explore the treatment journey step by step.",
    scrollCue: "Scroll down",
    chapters: [
      {
        code: "01",
        tag: "Cosmetic Fillings",
        title: "We keep your natural tooth",
        desc: "Nano composites matched to the shade and translucency of your enamel.",
      },
      {
        code: "02",
        tag: "Root Canal Treatment",
        title: "Precision down to the roots",
        desc: "Digital diagnosis and thorough canal cleaning for pain-free treatment.",
      },
      {
        code: "03",
        tag: "Prosthetics & Surgery",
        title: "Stable, lasting smiles",
        desc: "Precisely designed crowns and gentle surgery with quick recovery.",
      },
    ],
    finale: {
      title: "Ready for your new smile?",
      subtitle: "Meet Dr. Ahmed Barakat and book your consultation.",
      cta: "Book a consultation",
    },
  },
  hero: {
    badge: "Digital Precision Care • Cosmetic & Restorative Dentistry",
    titlePrefix: "Crafted Smiles Guided by",
    doctorName: "Dr. Ahmed Barakat",
    titleSuffix: "Dental & Oral Surgery",
    subtitle:
      "Combining 3D clinical diagnostics with refined artistry across Conservative Restorations, Endodontics, Fixed & Removable Prosthetics, and Atraumatic Oral Surgery.",
    ctaPrimary: "Book Your Consultation",
    ctaSecondary: "Watch the treatments",
    dragHint: "Dr. Ahmed Barakat • Clinical Precision & Care",
    stats: {
      cases: "2,500+",
      casesLabel: "Successful Procedures",
      precision: "99.4%",
      precisionLabel: "Digital Diagnostic Precision",
      experience: "8+",
      experienceLabel: "Years Clinical Experience",
    },
  },
  studio3d: {
    eyebrow: "Interactive Treatment Cinema",
    title: "Watch Each Clinical Procedure in Motion",
    subtitle:
      "Select any specialty below to preview a focused clinical visualization and understand your treatment before your visit.",
    interactiveBadge: "Interactive Treatment Video",
    controlsHint: "Select a specialty to preview its treatment video",
    xrayLabel: "Anatomical View",
    bookServiceCta: "Book This Specialty",
  },
  services: {
    eyebrow: "Clinical Specialties",
    title: "Comprehensive Care for Health & Aesthetics",
    subtitle:
      "Five specialized disciplines delivered by Dr. Ahmed Barakat using evidence-based protocols and premium biocompatible materials.",
    durationLabel: "Estimated Time",
    bookCta: "Book Appointment",
    items: [
      {
        id: "conservative",
        title: "Conservative Treatment",
        clinicalSubtitle: "Cosmetic Fillings",
        shortDesc:
          "Biomimetic nano-hybrid composite restorations seamlessly matched to your natural enamel shade and translucency.",
        fullDesc:
          "Multi-layered aesthetic composite restorations performed under full rubber-dam isolation to preserve healthy tooth structure and restore natural anatomy invisibly.",
        highlights: [
          "Exact shade & translucency matching",
          "Full rubber-dam isolation for longevity",
          "Minimally invasive tooth preservation",
        ],
        duration: "30 - 45 min",
        precisionTag: "Biomimetic",
      },
      {
        id: "endodontic",
        title: "Endodontic Treatment",
        clinicalSubtitle: "Root Canal Therapy",
        shortDesc:
          "Modern rotary instrumentation and electronic apex localization for comfortable, often single-visit root canal care.",
        fullDesc:
          "Precision cleaning, ultrasonic disinfection, and 3D warm gutta-percha obturation to eliminate pain and protect the tooth against reinfection.",
        highlights: [
          "Pain-free profound local anesthesia",
          "Electronic apex locator precision",
          "3D thermoplasticized canal sealing",
        ],
        duration: "45 - 60 min",
        precisionTag: "Micro-Endo",
      },
      {
        id: "fixed",
        title: "Fixed Prosthetics",
        clinicalSubtitle: "Crowns & Bridges",
        shortDesc:
          "High-strength Zirconia and E-max crowns & bridges engineered for natural biting force and lifelike aesthetics.",
        fullDesc:
          "Metal-free ceramic crowns and bridges crafted with micro-accurate margins to protect gingival health and deliver harmonious smile aesthetics.",
        highlights: [
          "Translucent Zirconia & E-max ceramics",
          "Gingiva-friendly precision margins",
          "Balanced occlusal force distribution",
        ],
        duration: "2 - 3 visits",
        precisionTag: "Prosthodontics",
      },
      {
        id: "removable",
        title: "Removable Prosthetics",
        clinicalSubtitle: "Partial & Full Dentures",
        shortDesc:
          "Lightweight, flexible partial and complete dentures designed for natural speech, comfort, and confident chewing.",
        fullDesc:
          "Custom-fitted flexible or cast-metal framework prostheses engineered for soft-tissue comfort, stable retention, and natural facial support.",
        highlights: [
          "Lightweight, irritation-free flexible bases",
          "Stable retention during speech & chewing",
          "Dedicated follow-up adjustments",
        ],
        duration: "3 - 4 visits",
        precisionTag: "Removable Care",
      },
      {
        id: "surgery",
        title: "Oral Surgery",
        clinicalSubtitle: "Atraumatic Extractions",
        shortDesc:
          "Simple and surgical extractions including impacted wisdom teeth using atraumatic techniques for faster healing.",
        fullDesc:
          "Gentle surgical removal of non-restorable teeth and impacted wisdom molars under strict surgical sterilization to minimize swelling and preserve bone.",
        highlights: [
          "Atraumatic bone-preserving technique",
          "Safe impacted wisdom tooth surgery",
          "Strict sterilization & post-op care",
        ],
        duration: "20 - 45 min",
        precisionTag: "Atraumatic",
      },
    ],
  },
  about: {
    eyebrow: "About Dr. Ahmed Barakat",
    title: "Where Clinical Precision Meets Gentle Care",
    bio: "Dr. Ahmed Barakat believes modern dentistry goes beyond relieving pain—it is about restoring function, protecting natural tooth structure, and delivering calm, transparent care.",
    philosophyTitle: "Clinical Standards",
    philosophyText:
      "Every treatment begins with thorough diagnostics and clear communication, backed by internationally certified materials and hospital-grade sterilization.",
    pillars: [
      {
        title: "Pain-Free Experience",
        desc: "Gentle, progressive anesthesia protocols for calm, stress-free visits.",
      },
      {
        title: "Digital Diagnostics",
        desc: "Clear pre-treatment planning for predictable, long-lasting outcomes.",
      },
      {
        title: "Hospital-Grade Sterilization",
        desc: "Automated autoclave cycles and single-use disposables for every patient.",
      },
      {
        title: "Dedicated Follow-Up",
        desc: "Direct post-procedure check-ins to ensure smooth healing and comfort.",
      },
    ],
  },
  cases: {
    eyebrow: "Clinical Case Gallery",
    title: "Documented Treatment Outcomes",
    subtitle:
      "Explore real-world clinical transformations across all five dental specialties.",
    allFilter: "All Specialties",
    beforeLabel: "Before",
    afterLabel: "After",
    visitsLabel: "Visits",
    items: [
      {
        id: "case-1",
        specialtyId: "conservative",
        title: "Anterior Fractured Tooth Composite Build-Up",
        categoryLabel: "Conservative Treatment",
        summary: "Layered nano-hybrid restoration replicating natural incisal halo.",
        beforeNote: "Incisal edge fracture disrupting smile harmony",
        afterNote: "Seamless invisible restoration matching adjacent teeth",
        visits: "1 Visit",
      },
      {
        id: "case-2",
        specialtyId: "endodontic",
        title: "4-Canal Molar Endodontic Therapy",
        categoryLabel: "Endodontic Treatment",
        summary: "Ultrasonic disinfection and 3D warm obturation of curved canals.",
        beforeNote: "Acute pulpitis with severe chewing pain",
        afterNote: "Hermetic canal seal and complete pain resolution",
        visits: "1 Visit",
      },
      {
        id: "case-3",
        specialtyId: "fixed",
        title: "Anterior Layered Zirconia Crowns",
        categoryLabel: "Fixed Prosthetics",
        summary: "Full aesthetic rehabilitation with biocompatible translucent zirconia.",
        beforeNote: "Deep discoloration and worn old restorations",
        afterNote: "Natural smile contour with healthy pink gingiva",
        visits: "2 Visits",
      },
      {
        id: "case-4",
        specialtyId: "removable",
        title: "Flexible Partial Prosthesis Rehabilitation",
        categoryLabel: "Removable Prosthetics",
        summary: "Clasp-free flexible denture restoring bilateral posterior support.",
        beforeNote: "Impaired chewing efficiency and posterior tooth loss",
        afterNote: "Comfortable retention and balanced bite",
        visits: "3 Visits",
      },
      {
        id: "case-5",
        specialtyId: "surgery",
        title: "Horizontal Impacted Wisdom Molar Extraction",
        categoryLabel: "Oral Surgery",
        summary: "Atraumatic surgical sectioning with minimal swelling and fast recovery.",
        beforeNote: "Impacted third molar causing recurrent pericoronitis",
        afterNote: "Clean socket healing within days",
        visits: "1 Visit",
      },
    ],
  },
  booking: {
    eyebrow: "Schedule Your Visit",
    title: "Book with Dr. Ahmed Barakat",
    subtitle:
      "Select your desired specialty and our clinic coordinator will confirm your preferred slot.",
    form: {
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Sarah Ahmed",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "+20 1xx xxx xxxx",
      specialtyLabel: "Select Specialty",
      dateLabel: "Preferred Date",
      datePlaceholder: "Pick a day",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "Briefly describe your concern or question...",
      submitBtn: "Request Appointment",
      successTitle: "Appointment Request Received!",
      successDesc:
        "Thank you for contacting Dr. Ahmed Barakat's clinic. We will confirm your time shortly via phone or WhatsApp.",
      resetBtn: "Submit Another Request",
    },
    info: {
      clinicTitle: "Clinic Information",
      addressLabel: "Location",
      addressValue: "Cairo — Medical Specialists Tower, 4th Floor (Editable)",
      hoursLabel: "Working Hours",
      hoursValue: "Sat – Thu: 2:00 PM — 10:00 PM",
      phoneLabel: "Direct Phone",
      emailLabel: "Email",
    },
  },
  footer: {
    tagline:
      "Comprehensive oral healthcare built on clinical precision, aesthetics, and patient comfort.",
    rights: "All rights reserved © Dr. Ahmed Barakat",
    quickLinks: "Quick Links",
    specialtiesTitle: "Specialties",
  },
};
