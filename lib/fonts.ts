import { Inter } from "next/font/google";

// Shared by all root layouts: app/(cs), app/(en) and app/(ru). Cyrillic is for the Russian page.
export const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
