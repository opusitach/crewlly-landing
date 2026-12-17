import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Pain } from "@/components/Pain";
import { Features } from "@/components/Features";
import { Benefits } from "@/components/Benefits";
import { Steps } from "@/components/Steps";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { LeadScroll } from "@/components/LeadScroll";
import { JsonLd } from "@/components/JsonLd";
import type { Locale } from "@/lib/i18n";

/** The landing page in either language: app/(cs)/page.tsx (/) and app/(en)/en/page.tsx (/en). */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <div className="page">
      <JsonLd locale={locale} />
      <Header locale={locale} onHome />
      <main>
        <Hero locale={locale} />
        <Pain locale={locale} />
        <Features locale={locale} />
        <Benefits locale={locale} />
        <Steps locale={locale} />
        <Pricing locale={locale} />
        <Faq locale={locale} />
        <Cta locale={locale} />
      </main>
      <Footer locale={locale} />
      <MobileCtaBar locale={locale} />
      <LeadScroll />
    </div>
  );
}
