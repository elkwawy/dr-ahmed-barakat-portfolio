"use client";

import { useLanguage } from "@/shared/i18n/language-context";
import { SocialLinks } from "@/shared/ui/SocialLinks";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border-subtle bg-bg-primary py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-border-subtle">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-teal to-accent-teal-deep text-bg-primary font-extrabold text-sm">
                AB
              </div>
              <span className="text-base font-bold text-text-primary">
                {t.nav.brand}
              </span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <SocialLinks className="mt-4" />
          </div>

          <div>
            <h4 className="text-sm font-bold text-text-primary mb-3">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a href="#hero" className="hover:text-accent-teal transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#studio-3d"
                  className="hover:text-accent-teal transition-colors"
                >
                  {t.nav.studio3d}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-accent-teal transition-colors"
                >
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-accent-teal transition-colors">
                  {t.nav.cases}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-text-primary mb-3">
              {t.footer.specialtiesTitle}
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              {t.services.items.map((item) => (
                <li key={item.id}>
                  <a
                    href="#services"
                    className="hover:text-accent-teal transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-text-muted">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
