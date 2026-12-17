import type { Metadata, Viewport } from "next";
import "../globals.css";
import { CookieBanner } from "@/components/CookieBanner";
import { assertNoPlaceholdersInProduction } from "@/lib/legal/placeholders";
import { inter } from "@/lib/fonts";
import { layoutMetadata } from "@/lib/seo";

// Root layout of the Czech site: the home page and the (Czech-only) legal pages.
// The English and Russian home pages have their own root layouts in app/(en) and app/(ru), so <html lang> is right on both.
export const metadata: Metadata = layoutMetadata("cs");

export const viewport: Viewport = {
  themeColor: "#FCFAF8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  assertNoPlaceholdersInProduction();
  return (
    <html lang="cs" className={inter.variable}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
