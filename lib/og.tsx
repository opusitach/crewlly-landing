import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";
import { getDict, type Locale } from "@/lib/i18n";

// Shared Open Graph / Twitter card image (1200×630) of the three home pages, generated at build time:
// app/(cs)/opengraph-image.tsx, app/(en)/en/opengraph-image.tsx, app/(ru)/ru/opengraph-image.tsx.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Inter from Google Fonts, cut down to the characters drawn. The font bundled with next/og has no Czech
 * diacritics or Cyrillic, so they would come out as empty boxes.
 */
async function loadInter(weight: 600 | 700, text: string): Promise<ArrayBuffer> {
  const url = `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`Inter ${weight} not found in Google Fonts CSS`);
  return (await fetch(src)).arrayBuffer();
}

export async function ogImage(locale: Locale) {
  const t = getDict(locale).meta;
  const [brand, ...rest] = t.ogTitle.split(" – ");
  const tail = rest.join(" – ") || t.ogTitle;
  const headline = tail.charAt(0).toLocaleUpperCase(locale) + tail.slice(1);
  const logo = await readFile(join(process.cwd(), "public/icon.svg"), "base64");
  const allText = `${brand}${headline}${t.ogDescription}${site.url}`;
  const [semi, bold] = await Promise.all([loadInter(600, allText), loadInter(700, allText)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FCFAF8",
          fontFamily: "Inter",
          color: "#1A1514",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/svg+xml;base64,${logo}`} width={72} height={72} alt="" />
          <div style={{ fontSize: 44, fontWeight: 700 }}>{brand}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, color: "#E26500", maxWidth: 1000 }}>
            {headline}
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.35, color: "#514C4A", maxWidth: 980 }}>
            {t.ogDescription}
          </div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 600, color: "#8A7F77" }}>{site.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: semi, weight: 600, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
