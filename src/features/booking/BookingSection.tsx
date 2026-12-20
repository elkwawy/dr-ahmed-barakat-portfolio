"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, GraduationCap, Phone, Send } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { ThemedSelect } from "@/shared/ui/ThemedSelect";
import { DatePicker } from "@/shared/ui/DatePicker";
import { CLINIC_CONFIG } from "@/shared/config/clinic";
import { SocialLinks } from "@/shared/ui/SocialLinks";
import { fromIsoDate } from "@/shared/lib/calendar";
import type { SpecialtyId } from "@/shared/i18n/types";
import { buildBookingMessage, buildWhatsAppUrl, isValidPhone } from "./whatsappBooking";

interface BookingSectionProps {
  selectedSpecialty: SpecialtyId;
  onSelectSpecialty: (id: SpecialtyId) => void;
}

export function BookingSection({
  selectedSpecialty,
  onSelectSpecialty,
}: BookingSectionProps) {
  const { locale, t } = useLanguage();
  const isAr = locale === "ar";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  // Set once the WhatsApp message is built; doubles as the "submitted" state.
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const dateLocale = isAr ? "ar-EG-u-nu-latn" : "en-GB";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    if (!isValidPhone(phone)) {
      setPhoneError(true);
      return;
    }

    const specialty =
      t.services.items.find((item) => item.id === selectedSpecialty)?.title ?? "";
    const chosenDate = fromIsoDate(date);
    const message = buildBookingMessage(
      {
        name,
        phone,
        specialty,
        date: chosenDate
          ? new Intl.DateTimeFormat(dateLocale, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(chosenDate)
          : "",
        notes,
      },
      t.booking.whatsapp
    );
    const url = buildWhatsAppUrl(CLINIC_CONFIG.whatsappNumber, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setDate("");
    setNotes("");
    setPhoneError(false);
    setWhatsappUrl(null);
  };

  return (
    <section
      id="booking"
      className="relative py-20 lg:py-28 bg-bg-secondary/60 border-t border-border-subtle"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.booking.eyebrow}
          title={t.booking.title}
          subtitle={t.booking.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl border border-border-subtle bg-bg-elevated/70 p-6 sm:p-8"
          >
            {whatsappUrl ? (
              <div className="flex flex-col items-center text-center py-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-teal/15 text-accent-teal mb-5">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {t.booking.form.successTitle}
                </h3>
                <p className="text-text-secondary max-w-md mb-7">
                  {t.booking.form.successDesc}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 inline-flex items-center gap-2 rounded-xl bg-accent-teal px-5 py-2.5 text-sm font-bold text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  {t.booking.form.reopenBtn}
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-xl border border-border-accent bg-accent-teal/10 px-5 py-2.5 text-sm font-semibold text-accent-teal hover:bg-accent-teal hover:text-bg-primary transition-colors cursor-pointer"
                >
                  {t.booking.form.resetBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold text-text-secondary mb-2"
                    >
                      {t.booking.form.nameLabel}
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.booking.form.namePlaceholder}
                      className="w-full rounded-xl border border-border-subtle bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-semibold text-text-secondary mb-2"
                    >
                      {t.booking.form.phoneLabel}
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setPhoneError(false);
                      }}
                      aria-invalid={phoneError}
                      aria-describedby={phoneError ? "patient-phone-error" : undefined}
                      placeholder={t.booking.form.phonePlaceholder}
                      className="w-full rounded-xl border border-border-subtle aria-[invalid=true]:border-danger bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none"
                    />
                    {phoneError && (
                      <p id="patient-phone-error" role="alert" className="mt-2 text-xs text-danger">
                        {t.booking.form.phoneError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-specialty"
                      className="block text-xs font-semibold text-text-secondary mb-2"
                    >
                      {t.booking.form.specialtyLabel}
                    </label>
                    <ThemedSelect
                      id="patient-specialty"
                      value={selectedSpecialty}
                      onChange={onSelectSpecialty}
                      options={t.services.items.map((item) => ({
                        value: item.id,
                        label: item.title,
                        hint: item.clinicalSubtitle,
                      }))}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-date"
                      className="block text-xs font-semibold text-text-secondary mb-2"
                    >
                      {t.booking.form.dateLabel}
                    </label>
                    <DatePicker
                      id="patient-date"
                      value={date}
                      onChange={setDate}
                      locale={dateLocale}
                      placeholder={t.booking.form.datePlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-notes"
                    className="block text-xs font-semibold text-text-secondary mb-2"
                  >
                    {t.booking.form.notesLabel}
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.booking.form.notesPlaceholder}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-accent-teal px-6 py-3.5 text-sm sm:text-base font-bold text-bg-primary shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {t.booking.form.submitBtn}
                </button>
              </form>
            )}
          </motion.div>

          {/* Clinic Info Card with Doctor Greeting Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl border border-border-subtle bg-bg-elevated/60 p-6 sm:p-8 space-y-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-accent/40">
              <Image
                src="/images/dr-ahmed-mirror.png"
                alt={isAr ? "د. أحمد بركات بابتسامة ترحيب" : "Dr. Ahmed Barakat with a welcoming smile"}
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 start-3 rounded-full bg-bg-primary/85 backdrop-blur-md border border-border-subtle px-3 py-1 text-xs font-semibold text-accent-teal">
                {t.nav.brand}
              </span>
            </div>

            <h3 className="text-xl font-bold text-text-primary">
              {t.booking.info.title}
            </h3>

            <div className="space-y-4">
              {[
                { icon: GraduationCap, label: t.booking.info.studyLabel, value: t.booking.info.studyValue },
                { icon: Building2, label: t.booking.info.clinicLabel, value: t.booking.info.clinicValue },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-teal/12 text-accent-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-text-muted">{label}</span>
                    <span className="text-sm font-medium text-text-primary">{value}</span>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-teal/12 text-accent-teal">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs text-text-muted">
                    {t.booking.info.phoneLabel}
                  </span>
                  <a
                    href={`tel:${CLINIC_CONFIG.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="text-sm font-medium text-text-primary hover:text-accent-teal transition-colors"
                  >
                    {CLINIC_CONFIG.phone}
                  </a>
                </div>
              </div>
            </div>

            <SocialLinks className="pt-2" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
