"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Menu, X, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/shared/i18n/language-context";

export function Navbar() {
  const { t, toggleLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#intro", label: t.nav.home },
    { href: "#studio-3d", label: t.nav.studio3d },
    { href: "#services", label: t.nav.services },
    { href: "#cases", label: t.nav.cases },
    { href: "#about", label: t.nav.about },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        isScrolled || mobileOpen
          ? "border-border-subtle bg-bg-primary/75 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#intro" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-teal to-accent-teal-deep text-bg-primary font-extrabold text-lg shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-transform group-hover:scale-105">
            AB
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold text-text-primary leading-tight">
              {t.nav.brand}
            </span>
            <span className="text-[11px] text-accent-teal font-medium">
              {t.nav.brandSub}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-accent-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-elevated/70 px-3 py-2 text-xs font-bold text-text-primary transition-colors hover:border-border-accent hover:text-accent-teal cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-accent-teal" />
            <span>{t.nav.langToggle}</span>
          </button>

          <a
            href="#booking"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-accent-teal px-4 py-2 text-xs sm:text-sm font-bold text-bg-primary shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>{t.nav.bookNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-border-subtle bg-bg-elevated/70 p-2 text-text-primary cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border-subtle bg-bg-secondary/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-bg-elevated hover:text-accent-teal"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent-teal px-4 py-3 text-sm font-bold text-bg-primary"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>{t.nav.bookNow}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
