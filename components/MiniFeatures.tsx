"use client";

import { useEffect, useRef, useState } from "react";
import { IconBell, IconCalculator, IconScale, IconWallet } from "./icons";
import { getDict, type Locale } from "@/lib/i18n";

/** Icon and animation per card; titles and texts come from the dictionary (features.extras), in the same order. */
const EXTRAS = [
  { Icon: IconWallet, anim: "pop" },
  { Icon: IconBell, anim: "ring" },
  { Icon: IconScale, anim: "tilt" },
  { Icon: IconCalculator, anim: "bounce" },
];

/**
 * Cards light up one after another as the grid scrolls through the viewport.
 * Progress = how far the grid top has moved past an anchor line, divided by a scroll span.
 */
export function MiniFeatures({ locale }: { locale: Locale }) {
  const texts = getDict(locale).features.extras;
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Desktop: one short row, so stretch the sequence over most of the viewport (~200px of scroll per card).
      // Stacked (mobile): each card lights up roughly as it passes the anchor line.
      const singleRow = r.height < vh * 0.5;
      const anchor = vh * (singleRow ? 0.8 : 0.65);
      const span = singleRow ? vh * 0.8 : Math.max(r.height, vh * 0.5);
      const p = (anchor - r.top) / span;
      const idx = p < 0 ? -1 : Math.min(EXTRAS.length - 1, Math.floor(p * EXTRAS.length));
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul ref={listRef} className="mini-grid">
      {EXTRAS.map(({ Icon, anim }, i) => {
        const { title, text } = texts[i];
        return (
        <li key={title} className={`mini-card rv${i === active ? " is-active" : ""}`} data-anim={anim}>
          <span className="round-icon">
            <Icon size={22} />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
        );
      })}
    </ul>
  );
}
