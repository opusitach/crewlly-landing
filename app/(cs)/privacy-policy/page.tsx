import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LegalDocument } from "@/components/LegalDocument";
import { privacyPolicy } from "@/content/legal/privacy-policy";

const title = "Zásady ochrany osobních údajů – Crewlly";
const description =
  "Jak Crewlly zpracovává osobní údaje z kontaktního formuláře: jaké údaje sbíráme, proč, jak dlouho je uchováváme a jaká máte práva podle GDPR.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, url: "/privacy-policy", siteName: "Crewlly", locale: "cs_CZ", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return (
    <div className="page">
      <Header />
      <main>
        <LegalDocument doc={privacyPolicy} />
      </main>
      <Footer />
    </div>
  );
}
