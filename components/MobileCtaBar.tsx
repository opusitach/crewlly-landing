"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { getDict, type Locale } from "@/lib/i18n";

/** Sticky bottom bar for phones: appears after the hero, hides over the phone showcase and near the lead form. */
export function MobileCtaBar({ locale }: { locale: Locale }) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [showcaseVisible, setShowcaseVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const form = document.getElementById(site.leadAnchor);
    const showcase = document.getElementById("funkce-showcase");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      observers.push(io);
    }
    if (form) {
      const io = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { rootMargin: "0px 0px -20% 0px" });
      io.observe(form);
      observers.push(io);
    }
    // The pinned phone showcase needs the full screen height.
    if (showcase) {
      const io = new IntersectionObserver(([e]) => setShowcaseVisible(e.isIntersecting), {
        rootMargin: "-40% 0px -40% 0px",
      });
      io.observe(showcase);
      observers.push(io);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  if (!pastHero || formVisible || showcaseVisible) return null;

  return (
    <div className="mobile-cta">
      <a className="btn btn-primary" href={site.leadHref}>
        {getDict(locale).mobileCta}
      </a>
    </div>
  );
}
