import { site } from "@/lib/site";
import { privacyPolicy } from "@/content/legal/privacy-policy";
import { cookiesPolicy } from "@/content/legal/cookies";
import type { LegalDocument } from "@/content/legal/types";

/** A [PLACEHOLDER]: square brackets with an upper-case word inside, not the text of a [link](url). */
export const PLACEHOLDER_RE = /\[[^\]]*[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{3,}[^\]]*\](?!\()/g;

function docStrings(doc: LegalDocument): string[] {
  return [
    doc.title,
    doc.updated,
    ...(doc.intro ?? []),
    ...doc.sections.flatMap((s) => [
      s.title,
      ...s.blocks.flatMap((b) =>
        typeof b === "string" ? [b] : "list" in b ? b.list : [...b.table.head, ...b.table.rows.flat()]
      ),
    ]),
  ];
}

export function findPlaceholders(): string[] {
  const texts = [
    ...Object.values(site).map(String),
    ...docStrings(privacyPolicy),
    ...docStrings(cookiesPolicy()),
  ];
  return [...new Set(texts.flatMap((t) => t.match(PLACEHOLDER_RE) ?? []))];
}

/**
 * Unfinished legal templates must not go live: `next build` fails while placeholders remain.
 * For a staging/preview build set ALLOW_LEGAL_PLACEHOLDERS=1.
 */
export function assertNoPlaceholdersInProduction() {
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_LEGAL_PLACEHOLDERS === "1") return;
  const found = findPlaceholders();
  if (found.length) {
    throw new Error(
      `Legal texts still contain placeholders – fill them in (lib/site.ts, lib/legal/config.ts, content/legal/*) ` +
        `or build with ALLOW_LEGAL_PLACEHOLDERS=1 for a non-public preview:\n  ${found.join("\n  ")}`
    );
  }
}
