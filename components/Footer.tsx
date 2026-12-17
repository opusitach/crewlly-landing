"use client";

import { LogoMark } from "./Logo";
import { consentEnabled, openCookieSettings } from "@/lib/consent";
import { site } from "@/lib/site";
import { getDict, type Locale } from "@/lib/i18n";

/** Legal pages are Czech only, so they render the Czech footer (the default locale). */
export function Footer({ locale = "cs" }: { locale?: Locale }) {
  const t = getDict(locale).footer;
  // On the English page the links lead to the Czech legal documents.
  const legalLang = locale === "cs" ? undefined : "cs";
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <span className="footer-brand">
            <LogoMark size={26} />
            Crewlly
          </span>
          <p>
            © {new Date().getFullYear()} {site.company}
            <br />
            {t.ico}: {site.ico}
            <br />
            {t.address}: {site.address}
          </p>
          <p className="footer-contacts">
            <span>
              {t.email}:{" "}
              <a className="lnk" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </span>
          </p>
        </div>
        <nav className="footer-nav" aria-label={t.legalNav}>
          <a className="lnk" href="/privacy-policy" hrefLang={legalLang}>
            {t.privacy}
          </a>
          <a className="lnk" href="/cookies" hrefLang={legalLang}>
            {t.cookies}
          </a>
          {consentEnabled && (
            <button className="lnk" type="button" onClick={openCookieSettings}>
              {t.cookieSettings}
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}
