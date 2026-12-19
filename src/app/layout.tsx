import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/shared/i18n/language-context";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "د. أحمد بركات | طالب طب الأسنان – جامعة 6 أكتوبر - Dr. Ahmed Barakat",
  description:
    "بورتفوليو د. أحمد بركات، طالب السنة الخامسة بكلية طب الأسنان – جامعة 6 أكتوبر: حشو تجميلي، حشو عصب، تركيبات ثابتة ومتحركة، وخلع. احجز جلستك عبر واتساب.",
  keywords: [
    "أحمد بركات",
    "طالب طب أسنان",
    "جامعة 6 أكتوبر",
    "حشو تجميلي",
    "حشو عصب",
    "تركيبات ثابتة",
    "تركيبات متحركة",
    "خلع الأسنان",
    "Ahmed Barakat",
    "Dental Student",
    "October 6 University",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary selection:bg-accent-teal/30 selection:text-text-primary">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
