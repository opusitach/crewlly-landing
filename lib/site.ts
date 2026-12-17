// Company details shown in the footer and in the legal documents (content/legal/*).
// Values in [SQUARE BRACKETS] are placeholders: a production build fails until they are filled in
// (see lib/legal/placeholders.ts).
export const site = {
  name: "Crewlly",
  /**
   * Public address of the site, without a trailing slash: canonical URLs, hreflang, sitemap, Open Graph, JSON-LD.
   * Set NEXT_PUBLIC_SITE_URL on the server if the site lives elsewhere.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://crewlly.com").replace(/\/+$/, ""),
  /** Public Telegram channel; shown next to the lead form and listed in the Organization schema. */
  telegram: "https://t.me/crewlly",
  /** Contact e-mail of the site; also used as the controller's contact in the privacy policy. */
  email: "crewllyy@gmail.com",
  phone: "[TELEFON]",
  company: "[NÁZEV SPOLEČNOSTI]",
  ico: "[IČO]",
  address: "[ADRESA SÍDLA]",
  /** Lead form section (components/Cta.tsx); every CTA scrolls here. */
  leadAnchor: "vyzkouset",
  leadHref: "#vyzkouset",
};
