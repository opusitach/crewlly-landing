import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LegalDocument } from "@/components/LegalDocument";
import { cookiesPolicy } from "@/content/legal/cookies";

const title = "Zásady používání cookies – Crewlly";
const description =
  "Jaké cookies web Crewlly používá, k čemu slouží, jak dlouho se ukládají a jak je můžete spravovat ve svém prohlížeči.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookies" },
  openGraph: { title, description, url: "/cookies", siteName: "Crewlly", locale: "cs_CZ", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return (
    <div className="page">
      <Header />
      <main>
        <LegalDocument doc={cookiesPolicy()} />
      </main>
      <Footer />
    </div>
  );
}
