import { IconPlus } from "./icons";
import { getDict, type Locale } from "@/lib/i18n";

export function Faq({ locale }: { locale: Locale }) {
  const t = getDict(locale).faq;
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <h2 id="faq-title" className="h2 rv">
          {t.title}
        </h2>
        <div className="faq-list rv">
          {t.items.map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary>
                <h3>{q}</h3>
                <IconPlus className="chev" size={22} sw={2} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
