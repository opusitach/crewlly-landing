"use client";

import { useEffect, useState } from "react";
import {
  OPEN_SETTINGS_EVENT,
  consentEnabled,
  noChoices,
  readConsent,
  saveConsent,
  type Choices,
} from "@/lib/consent";
import { CONSENT_KEY, optionalCategories } from "@/lib/legal/config";
import { bannerText, categoryInfo } from "@/content/legal/cookies";

/**
 * Consent dialog. Rendered only when lib/legal/config.ts lists optional cookie categories;
 * a site with necessary cookies only needs no banner (§ 89 odst. 3 zák. č. 127/2005 Sb.).
 */
export function CookieBanner() {
  return consentEnabled ? <Banner /> : <ForgetStaleConsent />;
}

/** No consent mechanism in use: drop a choice stored by an earlier version of the site. */
function ForgetStaleConsent() {
  useEffect(() => {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {}
  }, []);
  return null;
}

function Banner() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [choices, setChoices] = useState<Choices>(noChoices);

  useEffect(() => {
    if (!readConsent()) setVisible(true);
    const open = () => {
      setChoices(readConsent()?.categories ?? noChoices());
      setSettings(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-cookie-open", visible);
  }, [visible]);

  if (!visible) return null;

  const all = (value: boolean) =>
    Object.fromEntries(Object.keys(noChoices()).map((k) => [k, value && optionalCategories.includes(k as never)])) as Choices;

  const done = (c: Choices, method: "accept_all" | "reject_all" | "custom") => {
    setVisible(false);
    setSettings(false);
    saveConsent(c, method);
  };

  return (
    <div className="cookie" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-text">
      <p id="cookie-title" className="cookie-title">
        Nastavení souborů cookie
      </p>
      <p id="cookie-text" className="cookie-text">
        {bannerText()} <a href="/cookies">Zásady používání cookies</a>
      </p>

      {settings && (
        <div>
          <label className="cookie-option">
            <input type="checkbox" checked disabled />
            <span>
              Nezbytné
              <small>Potřebné pro fungování webu. Nelze vypnout</small>
            </span>
          </label>
          {optionalCategories.map((c) => (
            <label className="cookie-option" key={c}>
              <input
                type="checkbox"
                checked={choices[c]}
                onChange={(e) => setChoices((prev) => ({ ...prev, [c]: e.target.checked }))}
              />
              <span>
                {categoryInfo[c].label.replace(" cookies", "")}
                <small>{categoryInfo[c].description.replace(/^./, (ch) => ch.toUpperCase())}</small>
              </span>
            </label>
          ))}
        </div>
      )}

      {/* Accept and reject: same style and size, so neither is favoured. */}
      <div className="cookie-actions">
        <div className="cookie-actions-main">
          <button className="btn btn-primary" type="button" onClick={() => done(all(true), "accept_all")}>
            Přijmout vše
          </button>
          <button className="btn btn-primary" type="button" onClick={() => done(all(false), "reject_all")}>
            Odmítnout vše
          </button>
        </div>
        {settings ? (
          <button className="btn btn-secondary" type="button" onClick={() => done(choices, "custom")}>
            Uložit výběr
          </button>
        ) : (
          <button className="btn btn-ghost" type="button" onClick={() => setSettings(true)}>
            Nastavení cookies
          </button>
        )}
      </div>
    </div>
  );
}
