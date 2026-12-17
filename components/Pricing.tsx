import { IconCheck } from "./icons";
import { site } from "@/lib/site";
import { fill, getDict, type Locale } from "@/lib/i18n";

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.pricing;
  return (
    <section id="cena" className="section" aria-labelledby="cena-title">
      <div className="container pricing">
        <h2 id="cena-title" className="h2 rv" style={{ textAlign: "center" }}>
          {p.title}
        </h2>
        <div className="price-card rv">
          <div className="price-head">
            <p>
              {p.from} <span className="price-value">{t.values.priceFrom}</span> {p.perMonth}
            </p>
          </div>
          <ul className="price-list">
            {p.included.map((item) => (
              <li key={item}>
                <IconCheck size={20} sw={2.4} />
                {item}
              </li>
            ))}
          </ul>
          <div className="price-note">
            <p>{p.note}</p>
            <p>{fill(p.trial, t.values)}</p>
          </div>
          <a className="btn btn-primary" href={site.leadHref}>
            {p.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
