import type { Dictionary } from "@/shared/i18n/types";

export interface BookingRequest {
  name: string;
  phone: string;
  specialty: string;
  /** Preferred date, already formatted for display; empty when not chosen. */
  date: string;
  notes: string;
}

type WhatsAppTexts = Dictionary["booking"]["whatsapp"];

/** Egyptian mobile (01xxxxxxxxx) or an international number with 10–15 digits. */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()]/g, "");
  return /^01[0125]\d{8}$/.test(digits) || /^\+?\d{10,15}$/.test(digits);
}

export function buildBookingMessage(request: BookingRequest, texts: WhatsAppTexts): string {
  const lines = [
    texts.greeting,
    "",
    `${texts.name}: ${request.name.trim()}`,
    `${texts.phone}: ${request.phone.trim()}`,
    `${texts.specialty}: ${request.specialty}`,
    `${texts.date}: ${request.date || texts.noDate}`,
  ];
  if (request.notes.trim()) lines.push(`${texts.notes}: ${request.notes.trim()}`);
  return lines.join("\n");
}

/** `number` is in international format without "+", e.g. 201102190797. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
