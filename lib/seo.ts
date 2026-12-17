import type { Metadata } from "next";
import { site } from "@/lib/site";
import { getDict, homePath, locales, type Locale } from "@/lib/i18n";

/**
 * hreflang links shared by the three home pages: each language version points at all of them.
 * x-default is / because proxy.ts sends a visitor of / to the home page in their browser's language.
 */
export const homeLanguages: Record<string, string> = {
  ...Object.fromEntries(locales.map((l) => [l, homePath[l]])),
  "x-default": homePath.cs,
};

/** Metadata shared by the root layouts: app/(cs), app/(en) and app/(ru). */
export function layoutMetadata(locale: Locale): Metadata {
  const t = getDict(locale).meta;
  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
    icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
    manifest: "/manifest.webmanifest",
    openGraph: {
      siteName: site.name,
      title: t.ogTitle,
      description: t.ogDescription,
      locale: t.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.ogTitle,
      description: t.ogDescription,
    },
  };
}

/** Metadata of a home page (/, /en, /ru): its canonical URL and hreflang links to the other languages. */
export function homeMetadata(locale: Locale): Metadata {
  const t = getDict(locale).meta;
  return {
    alternates: { canonical: homePath[locale], languages: homeLanguages },
    openGraph: {
      siteName: site.name,
      title: t.ogTitle,
      description: t.ogDescription,
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => getDict(l).meta.ogLocale),
      url: homePath[locale],
      type: "website",
    },
  };
}
