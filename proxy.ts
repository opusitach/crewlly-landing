import { NextResponse, type NextRequest } from "next/server";

// Sends a first-time visitor of the Czech home page (/) to the home page in their browser's language:
// Czech or Slovak stays on /, Russian goes to /ru, any other language goes to /en.
// A language picked in the header switcher is stored in the LOCALE_COOKIE cookie and always wins,
// so a visitor who chose CS on an English browser is not sent back to /en.
// Requests without an Accept-Language header (search engine crawlers, link previews) stay on /,
// so the Czech page keeps being indexed.

const LOCALE_COOKIE = "crewlly_locale";
const homePath = { cs: "/", en: "/en", ru: "/ru" } as const;
type Locale = keyof typeof homePath;

function isLocale(value: string | undefined): value is Locale {
  return value === "cs" || value === "en" || value === "ru";
}

/** The browser's preferred language: the Accept-Language entry with the highest q, e.g. "sk" for "sk-SK,sk;q=0.9,en;q=0.8". */
function primaryLanguage(header: string): string | undefined {
  let best: { lang: string; q: number } | undefined;
  for (const part of header.split(",")) {
    const [tag, ...params] = part.trim().split(";");
    const lang = tag.trim().toLowerCase().split("-")[0];
    if (!lang || lang === "*") continue;
    const qParam = params.find((p) => p.trim().startsWith("q="));
    const q = qParam ? Number(qParam.trim().slice(2)) : 1;
    if (Number.isNaN(q) || q <= 0) continue;
    if (!best || q > best.q) best = { lang, q };
  }
  return best?.lang;
}

function localeFor(lang: string): Locale {
  if (lang === "cs" || lang === "sk") return "cs";
  if (lang === "ru") return "ru";
  return "en";
}

export function proxy(request: NextRequest) {
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  let locale: Locale;
  if (isLocale(chosen)) {
    locale = chosen;
  } else {
    const lang = primaryLanguage(request.headers.get("accept-language") ?? "");
    if (!lang) return NextResponse.next();
    locale = localeFor(lang);
  }
  if (locale === "cs") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = homePath[locale];
  // 307: a temporary redirect, so browsers and caches do not remember / → /en for everyone.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Only the Czech home page; /en, /ru and the legal pages are opened as asked.
  matcher: "/",
};
