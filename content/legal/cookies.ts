// Zásady používání cookies – text stránky /cookies a texty cookie lišty.
// Seznam kategorií v provozu je v lib/legal/config.ts (optionalCategories).

import { site } from "@/lib/site";
import { CONSENT_KEY, COOKIES_POLICY_UPDATED, optionalCategories, type OptionalCategory } from "@/lib/legal/config";
import type { LegalDocument } from "./types";

export type CookieCategory = "necessary" | OptionalCategory;

export type CookieRow = {
  /** Cookie / localStorage key. A trailing * means "every name starting with this" (used when consent is withdrawn). */
  name: string;
  provider: string;
  purpose: string;
  expiry: string;
  category: CookieCategory;
  /** Where it is stored; "localStorage" keys are also removed when consent is withdrawn. */
  storage?: "cookie" | "localStorage";
};

export const categoryInfo: Record<CookieCategory, { label: string; description: string; bannerPurpose?: string }> = {
  necessary: {
    label: "Nezbytné cookies",
    description: "zajišťují základní funkce a bezpečnost webových stránek.",
  },
  functional: {
    label: "Funkční cookies",
    description: "umožňují doplňkové funkce a personalizaci.",
    bannerPurpose: "personalizaci",
  },
  analytics: {
    label: "Analytické cookies",
    description: "slouží k měření návštěvnosti a analýze používání webových stránek.",
    bannerPurpose: "analýzu návštěvnosti",
  },
  marketing: {
    label: "Marketingové cookies",
    description: "slouží k personalizaci reklamy a měření její účinnosti.",
    bannerPurpose: "marketing",
  },
};

/**
 * Every cookie, localStorage key and tracking pixel used on the site.
 *
 * Technical analysis (12/2026): the site's own code sets one cookie, the language picked in the header
 * switcher (read by proxy.ts), and loads no third-party scripts, pixels or iframes (the Inter font is
 * self-hosted by next/font). The hosting provider may also set its own technical cookies – fill them in
 * below, or delete that row if there are none.
 */
export const cookies: CookieRow[] = [
  {
    name: "crewlly_locale",
    provider: site.company,
    purpose: "Zapamatování jazyka webu, který jste zvolili v přepínači jazyků",
    expiry: "1 rok",
    category: "necessary",
  },
  {
    name: "[NÁZEV COOKIE NASTAVOVANÉ HOSTINGEM – POKUD ŽÁDNÁ NENÍ, ŘÁDEK SMAŽTE]",
    provider: "[POSKYTOVATEL HOSTINGU]",
    purpose: "[ÚČEL]",
    expiry: "[DOBA PLATNOSTI]",
    category: "necessary",
  },
];

/** Rows shown on /cookies: the list above plus the consent record itself when the banner is active. */
export function cookieTableRows(): CookieRow[] {
  const consentRow: CookieRow = {
    name: `${CONSENT_KEY} (localStorage)`,
    provider: site.company,
    purpose: "Uložení vašeho výběru v nastavení cookies, data a verze souhlasu",
    expiry: "Do změny nastavení nebo smazání dat prohlížeče",
    category: "necessary",
    storage: "localStorage",
  };
  return optionalCategories.length > 0 ? [consentRow, ...cookies] : cookies;
}

/** Categories actually in use: "necessary" only if some necessary cookie is listed. */
const usedCategories = (rows: CookieRow[]): CookieCategory[] => [
  ...(rows.some((r) => r.category === "necessary") ? (["necessary"] as const) : []),
  ...optionalCategories,
];

const hasOptional = optionalCategories.length > 0;

export function cookiesPolicy(): LegalDocument {
  const rows = cookieTableRows();
  const cats = usedCategories(rows);
  return {
    title: "Zásady používání cookies",
    updated: COOKIES_POLICY_UPDATED,
    sections: [
      {
        title: "1. Co jsou soubory cookie",
        blocks: [
          "Soubory cookie jsou malé textové soubory, které mohou být ukládány do vašeho zařízení při návštěvě webových stránek. Slouží například k zajištění fungování webu, zapamatování nastavení nebo měření návštěvnosti. Obdobně mohou fungovat i jiné technologie, například úložiště prohlížeče (localStorage) nebo sledovací pixely.",
        ],
      },
      {
        title: "2. Jaké soubory cookie používáme",
        blocks:
          cats.length > 0
            ? [{ list: cats.map((c) => `${categoryInfo[c].label} – ${categoryInfo[c].description}`) }]
            : [
                "Naše webové stránky v současnosti nepoužívají žádné soubory cookie ani obdobné technologie (localStorage, sledovací pixely).",
              ],
      },
      {
        title: "3. Přehled používaných cookies",
        blocks:
          rows.length > 0
            ? [
                {
                  table: {
                    head: ["Název cookie", "Poskytovatel", "Účel", "Doba platnosti", "Kategorie"],
                    rows: rows.map((r) => [r.name, r.provider, r.purpose, r.expiry, categoryInfo[r.category].label]),
                  },
                },
              ]
            : ["Žádné soubory cookie nepoužíváme."],
      },
      {
        title: "4. Správa souhlasu",
        blocks: hasOptional
          ? [
              "Nezbytné cookies používáme bez vašeho souhlasu, pokud jsou nutné pro fungování webových stránek. Ostatní cookies používáme pouze na základě vašeho předchozího souhlasu.",
              "Svůj souhlas můžete kdykoli změnit nebo odvolat prostřednictvím odkazu „Nastavení cookies“ v zápatí webových stránek. Po odvolání souhlasu příslušné cookies přestaneme používat a ty, které jsme uložili, odstraníme.",
            ]
          : [
              "Nezbytné cookies používáme bez vašeho souhlasu, pokud jsou nutné pro fungování webových stránek (§ 89 odst. 3 zákona č. 127/2005 Sb., o elektronických komunikacích). Jiné cookies nepoužíváme, a proto od vás souhlas nevyžadujeme. Pokud bychom v budoucnu začali používat další cookies, vyžádáme si předem váš souhlas.",
              "Soubory cookie můžete kdykoli smazat nebo zablokovat v nastavení svého prohlížeče.",
            ],
      },
      {
        title: "5. Další informace",
        blocks: [
          "Podrobné informace o zpracování osobních údajů, příjemcích údajů, právních základech a vašich právech naleznete v dokumentu [Zásady ochrany osobních údajů](/privacy-policy).",
        ],
      },
    ],
  };
}

/** Cookie banner copy (components/CookieBanner.tsx). */
export function bannerText(): string {
  const purposes = optionalCategories.map((c) => categoryInfo[c].bannerPurpose!);
  const joined =
    purposes.length > 1 ? `${purposes.slice(0, -1).join(", ")} a ${purposes[purposes.length - 1]}` : purposes[0];
  return `Používáme nezbytné soubory cookie k zajištění správného fungování webových stránek. S vaším souhlasem můžeme používat také další cookies pro ${joined}. Svůj souhlas můžete kdykoli změnit nebo odvolat.`;
}
