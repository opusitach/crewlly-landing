import Image from "next/image";
import { LogoMark } from "./Logo";
import {
  IconArrowRight,
  IconCheck,
} from "./icons";
import { site } from "@/lib/site";
import { getDict, type Locale } from "@/lib/i18n";

// Background blobs that trail down the page behind all sections.
const TRAIL_COUNT = 12;

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale).hero;
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <LogoMark className="blob blob-hero" />
      <div className="blob-trail" aria-hidden="true">
        {Array.from({ length: TRAIL_COUNT }, (_, i) => (
          <LogoMark key={i} className={`blob ${i % 2 === 0 ? "blob-left" : "blob-right"}`} />
        ))}
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title hin">
            {t.titleStart} <span>{t.titleAccent}</span>
          </h1>
          <p className="lead hero-lead hin">{t.lead}</p>
          <ul className="checklist hin">
            {t.bullets.map((b) => (
              <li key={b}>
                <span className="check-dot">
                  <IconCheck size={15} sw={2.8} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="hero-ctas hin">
            <a className="btn btn-primary" href={site.leadHref}>
              {t.cta}
              <IconArrowRight size={20} sw={2.2} />
            </a>
          </div>
        </div>

        <div className="hero-visual hin hin2">
          <PhoneMockup alt={t.imageAlt} />
        </div>
      </div>
    </section>
  );
}

// Same frame as the scroll showcase below (.cs-phone), static here.
function PhoneMockup({ alt }: { alt: string }) {
  return (
    <div className="cs-phone hero-phone">
      <div className="cs-phone-screen">
        <Image
          src="/screens/hero-dashboard.png"
          alt={alt}
          fill
          sizes="300px"
          preload
          fetchPriority="high"
          style={{ objectFit: "cover", objectPosition: "top" }}
          draggable={false}
        />
      </div>
    </div>
  );
}
