"use client";

import { routing } from "@/i18n/routing";
import { useLocalizedPath } from "@/lib/get-localized-path";
import { socialLinks } from "@/lib/social-links";
import { useTranslations } from "next-intl";

export function FooterMeta() {
  const t = useTranslations("Footer.meta");
  const { locale, getLocalizedPath } = useLocalizedPath();
  const otherLocale = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;

  return (
    <div className="mt-16 border-t border-white/10 py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col items-center gap-2 text-sm text-neutral-400 sm:flex-row sm:gap-6">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} Rayforce. {t("rights")}
        </p>
        {/* La misma pagina en el otro idioma. Un <a> comun y no el Link de
            next-intl: cambia el idioma de toda la app, conviene la recarga. */}
        <a
          href={getLocalizedPath(otherLocale)}
          hrefLang={otherLocale}
          lang={otherLocale}
          className="underline-offset-4 transition-colors hover:text-neutral-200 hover:underline"
        >
          {t("otherLanguage")}
        </a>
      </div>

      <div
        className="flex justify-center gap-5"
        role="group"
        aria-label={t("socialLinks")}
      >
        {socialLinks.map(({ href, label, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-neutral-400 transition-colors hover:text-neutral-200"
          >
            {icon}
          </a>
        ))}
      </div>
    </div>
  );
}
