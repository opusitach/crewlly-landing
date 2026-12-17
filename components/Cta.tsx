import { LeadForm } from "./LeadForm";
import { site } from "@/lib/site";
import { getDict, type Locale } from "@/lib/i18n";

export function Cta({ locale }: { locale: Locale }) {
  const t = getDict(locale).cta;
  return (
    <section id={site.leadAnchor} className="section cta-section" aria-labelledby="form-title">
      <div className="container cta-grid">
        <div className="cta-copy">
          <h2 id="form-title" className="h2">
            {t.title}
          </h2>
          <p className="lead">{t.lead}</p>
          <a
            href={site.telegram}
            className="tg-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.telegramLabel}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#229ED9" />
              <path
                fill="#fff"
                d="M5.43 11.87c3.5-1.52 5.83-2.53 7-3.02 3.33-1.39 4.02-1.63 4.47-1.64.1 0 .32.02.47.14.12.1.15.23.17.33.02.1.04.31.02.48-.18 1.9-.96 6.5-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.22-.46-1.9-.9-1.05-.69-1.64-1.12-2.66-1.79-1.18-.78-.41-1.2.26-1.9.18-.18 3.23-2.96 3.29-3.21.01-.03.01-.15-.06-.21-.07-.06-.17-.04-.25-.02-.1.02-1.79 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.86-.44-.75-.24-1.35-.37-1.3-.79.03-.22.33-.44.9-.67z"
              />
            </svg>
          </a>
        </div>
        <LeadForm locale={locale} />
      </div>
    </section>
  );
}
