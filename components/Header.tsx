"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { IconClose, IconMenu } from "./icons";
import { site } from "@/lib/site";
import { getDict, homePath, locales, type Locale } from "@/lib/i18n";

/**
 * Legal pages are Czech only, so they render the Czech header (the default locale).
 * The section links (#faq, …) are in-page anchors on the home page; on any other page they point
 * at the home page (/#faq, /en#faq), so a click there opens the home page on that section.
 */
export function Header({ locale = "cs", onHome = false }: { locale?: Locale; onHome?: boolean }) {
  const t = getDict(locale).header;
  const NAV = t.nav;
  const section = (hash: string) => (onHome ? hash : homePath[locale] + hash);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1000 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-bar">
        <a href={section("#hero")} className="brand" aria-label={t.brandLabel} onClick={close}>
          <LogoMark size={30} />
          <span className="brand-name">Crewlly</span>
        </a>

        <nav className="nav-links" aria-label={t.mainNav}>
          {NAV.map((l) => (
            <a key={l.href} className="lnk" href={section(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitch locale={locale} label={t.languageLabel} />
          <a className="header-cta btn btn-sm btn-primary" href={section(site.leadHref)}>
            {t.cta}
          </a>
          <button
            className="burger"
            type="button"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <div className="container">
            <nav aria-label={t.mobileNav}>
              {NAV.map((l) => (
                <a key={l.href} className="lnk" href={section(l.href)} onClick={close}>
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu-actions">
              <a className="btn btn-primary" href={section(site.leadHref)} onClick={close}>
                {t.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * CS / EN / RU toggle. Each language is its own home page (/, /en, /ru); switching keeps the section
 * the visitor is on (the #hash), so they land on the same part of the page in the other language.
 */
function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <nav className="lang-switch" aria-label={label}>
      {locales.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={homePath[l]}
            hrefLang={l}
            lang={l}
            aria-current={current ? "page" : undefined}
            className={current ? "is-active" : undefined}
            onClick={(e) => {
              if (current) {
                e.preventDefault();
                return;
              }
              // Remember the choice for a year, so proxy.ts stops sending / to the browser's language.
              // A strictly necessary preference cookie: it stores only the language, so it needs no consent.
              document.cookie = `crewlly_locale=${l}; path=/; max-age=31536000; samesite=lax`;
              // Only the home page has sections to keep; the legal pages have no hash worth carrying over.
              const onHome = Object.values(homePath).includes(window.location.pathname);
              if (onHome && window.location.hash) e.currentTarget.href = homePath[l] + window.location.hash;
            }}
          >
            {l.toUpperCase()}
          </a>
        );
      })}
    </nav>
  );
}
