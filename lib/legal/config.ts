// What the site actually uses. Keep this in sync with reality: the legal pages, the cookie banner
// and the footer link "Nastavení cookies" are all driven by these values.

export type OptionalCategory = "functional" | "analytics" | "marketing";

/**
 * Optional (non-essential) cookie categories the site uses.
 *
 * Empty = the site uses no optional cookies, localStorage or tracking pixels, so under § 89 odst. 3
 * zákona č. 127/2005 Sb. no consent is needed: the cookie banner and the "Nastavení cookies" link
 * are not shown.
 *
 * When you add e.g. Google Analytics or a Meta Pixel:
 *   1. add its category here (e.g. ["analytics"]),
 *   2. load its script only inside <ConsentGate category="analytics"> (components/ConsentGate.tsx),
 *   3. list its cookies in content/legal/cookies.ts,
 *   4. bump CONSENT_VERSION so every visitor is asked again.
 */
export const optionalCategories: OptionalCategory[] = [];

/** localStorage key holding the visitor's cookie choice. */
export const CONSENT_KEY = "crewlly-cookie-consent";

/** Bump whenever the categories or the cookies used change: stored consents of older versions are discarded. */
export const CONSENT_VERSION = 1;

/**
 * Set to true only if you actually send a newsletter / commercial e-mails. The lead form then shows
 * a separate, unticked opt-in checkbox. Note: the form currently does not collect an e-mail address.
 */
export const marketingEmailsOptIn = false;

/** True when any processing on the site is based on consent (Art. 6(1)(a) GDPR). */
export const usesConsent = optionalCategories.length > 0 || marketingEmailsOptIn;

/** "Poslední aktualizace" on the legal pages. */
export const PRIVACY_POLICY_UPDATED = "[DATUM]";
export const COOKIES_POLICY_UPDATED = "[DATUM]";
