"use client";

import { useState, useCallback } from "react";
import { Navbar } from "@/shared/ui/Navbar";
import { Footer } from "@/shared/ui/Footer";
import { HeroSection } from "@/features/hero/HeroSection";
import { ToothIntroSection } from "@/features/tooth-intro/ToothIntroSection";
import { TreatmentCinemaSection } from "@/features/dental-3d/TreatmentCinemaSection";
import { ServicesSection } from "@/features/services/ServicesSection";
import { AboutSection } from "@/features/about/AboutSection";
import { CasesSection } from "@/features/cases/CasesSection";
import { BookingSection } from "@/features/booking/BookingSection";
import { WhatsAppFloatingButton } from "@/features/booking/WhatsAppFloatingButton";
import type { SpecialtyId } from "@/shared/i18n/types";

export default function HomePage() {
  const [selectedSpecialty, setSelectedSpecialty] =
    useState<SpecialtyId>("endodontic");

  const handleBookSpecialty = useCallback((id: SpecialtyId) => {
    setSelectedSpecialty(id);
    const bookingEl = document.getElementById("booking");
    bookingEl?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <Navbar />
      <main className="flex-1">
        <ToothIntroSection />
        <HeroSection />
        <TreatmentCinemaSection onBookSpecialty={handleBookSpecialty} />
        <ServicesSection onBookSpecialty={handleBookSpecialty} />
        <AboutSection />
        <CasesSection />
        <BookingSection
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
        />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
