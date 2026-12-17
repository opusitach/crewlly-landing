import { CONSENT_KEY, CONSENT_VERSION, optionalCategories, type OptionalCategory } from "@/lib/legal/config";
import { cookies } from "@/content/legal/cookies";

export type Choices = Record<OptionalCategory, boolean>;

/** Stored in localStorage as the record of the visitor's choice (what, when, under which version). */
export type Consent = {
  id: string;
  version: number;
  categories: Choices;
  date: string;
  method: "accept_all" | "reject_all" | "custom";
};

export const OPEN_SETTINGS_EVENT = "crewlly:cookie-settings";
export const CONSENT_CHANGE_EVENT = "crewlly:cookie-consent";

export const consentEnabled = optionalCategories.length > 0;

export const noChoices = (): Choices => ({ functional: false, analytics: false, marketing: false });

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    const c = raw ? (JSON.parse(raw) as Consent) : null;
    // Consent given for another set of cookies is no longer valid: ask again.
    return c && c.version === CONSENT_VERSION && c.categories ? c : null;
  } catch {
    return null;
  }
}

export function hasConsent(category: OptionalCategory): boolean {
  return readConsent()?.categories[category] === true;
}

/** Deletes the cookies / localStorage keys listed for a category in content/legal/cookies.ts. */
function purge(category: OptionalCategory) {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  const cookieNames = document.cookie.split(";").map((c) => c.split("=")[0].trim());
  for (const row of cookies.filter((r) => r.category === category)) {
    const prefix = row.name.endsWith("*") ? row.name.slice(0, -1) : null;
    const matches = (n: string) => (prefix !== null ? n.startsWith(prefix) : n === row.name);
    if (row.storage === "localStorage") {
      Object.keys(localStorage).filter(matches).forEach((k) => localStorage.removeItem(k));
      continue;
    }
    for (const name of cookieNames.filter(matches))
      for (const d of domains)
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
  }
}

export function saveConsent(categories: Choices, method: Consent["method"]) {
  const prev = readConsent();
  const value: Consent = {
    id: prev?.id ?? crypto.randomUUID(),
    version: CONSENT_VERSION,
    categories,
    date: new Date().toISOString(),
    method,
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {}

  const revoked = optionalCategories.filter((c) => prev?.categories[c] && !categories[c]);
  if (revoked.length) {
    // Already-running trackers can't be unloaded: remove their data and reload without them.
    revoked.forEach(purge);
    location.reload();
    return;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: value }));
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
