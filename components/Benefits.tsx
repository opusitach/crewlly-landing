"use client";

import { useMemo } from "react";
import { CardDeal, type DealCard } from "./ui/card-deal";
import { IconClipboard, IconCrown, IconUsers } from "./icons";
import { getDict, type Locale } from "@/lib/i18n";

/** One icon per card; titles and texts come from the dictionary (benefits.items), in the same order. */
const ICONS = [IconCrown, IconClipboard, IconUsers];

const toCards = (items: { title: string; text: string }[]): DealCard[] =>
  items.map(({ title, text }, i) => {
    const Icon = ICONS[i];
    return {
      label: `${title}: ${text}`,
      // Coloured through the --deal-* variables, so the copy filled with the light gets white type on orange.
      content: (
        <div className="deal-card">
          <div className="deal-card-inner">
            <span className="deal-card-icon">
              <Icon size={22} />
            </span>
            <div>
              <h3 className="deal-card-title">{title}</h3>
              <p className="deal-card-text">{text}</p>
            </div>
          </div>
        </div>
      ),
    };
  });

export function Benefits({ locale }: { locale: Locale }) {
  const t = getDict(locale).benefits;
  const cards = useMemo(() => toCards(t.items), [t]);
  return (
    <CardDeal
      cards={cards}
      columns={3}
      aspect={0.95}
      radius={24}
      length={2.8}
      tint="#e26500"
      tintInk="#ffffff"
      shade="#3a1606"
      curl={90}
      headroom={0.26}
      footroom={0.1}
      className="benefits-deal"
      aria-labelledby="pro-koho-title"
    >
      <div className="cd-fill benefits-deal-bg" />
      <div className="benefits-deal-head">
        <h2 id="pro-koho-title" className="h2">
          {t.title}
        </h2>
      </div>
      <div className="benefits-scroll-hint" aria-hidden="true">
        <span>{t.scrollHint}</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </CardDeal>
  );
}
