import { site } from "@/lib/site";
import { getDict, homePath, type Locale } from "@/lib/i18n";

/**
 * schema.org structured data of a home page: the company (Organization), the product (SoftwareApplication)
 * and the FAQ section (FAQPage), in the page's language.
 */
export function JsonLd({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pageUrl = homePath[locale] === "/" ? site.url : `${site.url}${homePath[locale]}`;
  const orgId = `${site.url}/#organization`;
  const price = t.values.priceFrom.replace(/\D/g, "");

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      email: site.email,
      sameAs: [site.telegram],
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      url: pageUrl,
      description: t.meta.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: locale,
      publisher: { "@id": orgId },
      offers: {
        "@type": "Offer",
        price,
        priceCurrency: "CZK",
        url: `${pageUrl}${site.leadHref}`,
      },
    },
    {
      "@type": "FAQPage",
      url: pageUrl,
      inLanguage: locale,
      mainEntity: t.faq.items.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // Escape < so text in the copy can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
