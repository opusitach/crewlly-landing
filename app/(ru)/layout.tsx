import type { Metadata, Viewport } from "next";
import "../globals.css";
import { CookieBanner } from "@/components/CookieBanner";
import { assertNoPlaceholdersInProduction } from "@/lib/legal/placeholders";
import { inter } from "@/lib/fonts";
import { layoutMetadata } from "@/lib/seo";

// Root layout of the Russian home page (/ru). The legal pages stay Czech only, under app/(cs).
export const metadata: Metadata = layoutMetadata("ru");

export const viewport: Viewport = {
  themeColor: "#FCFAF8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  assertNoPlaceholdersInProduction();
  return (
    <html lang="ru" className={inter.variable}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
