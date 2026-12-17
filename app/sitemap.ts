import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { homePath, locales } from "@/lib/i18n";
import { homeLanguages } from "@/lib/seo";

const abs = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(Object.entries(homeLanguages).map(([l, p]) => [l, abs(p)]));
  const homes = locales.map((l) => ({
    url: abs(homePath[l]),
    changeFrequency: "monthly" as const,
    priority: l === "cs" ? 1 : 0.8,
    alternates: { languages },
  }));
  const legal = ["/privacy-policy", "/cookies"].map((p) => ({
    url: abs(p),
    changeFrequency: "yearly" as const,
    priority: 0.2,
  }));
  return [...homes, ...legal];
}
