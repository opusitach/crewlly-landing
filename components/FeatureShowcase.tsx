"use client";

import { useMemo } from "react";
import Image from "next/image";
import { ContainerScroll, type ScrollSlide } from "@/components/ui/container-scroll-animation";
import { IconCalculator, IconCalendar, IconClipboard, IconCoins } from "./icons";
import { getDict, type Locale } from "@/lib/i18n";

// Put app screenshots into /public/screens and set the image, e.g. "/screens/shifts.png" (undefined = placeholder).
// A real screenshot fills the whole screen (incl. its own tab bar), so the mock tab bar is hidden for it.
// Texts come from the dictionary (features.showcase), in the same order.
const IMAGES: (string | undefined)[] = ["/screens/shifts.webp", "/screens/roles.webp", "/screens/payroll.webp"];

const TABS = [IconCalendar, IconClipboard, IconCoins, IconCalculator];

type Feature = { title: string; text: string; screenTitle: string; shot: string; image?: string };

const toSlides = (features: Feature[]): ScrollSlide[] =>
  features.map((f, i) => ({
  id: `feature-${i}`,
  title: f.title,
  description: f.text,
  screen: f.image ? (
    // Screenshots are pre-cut to the 9:19.5 screen (no iOS status bar); on other ratios any trim falls at the bottom.
    <div style={{ position: "absolute", inset: 0, background: "#fbf9f7" }}>
      <Image src={f.image} alt={f.title} fill sizes="300px" style={{ objectFit: "cover", objectPosition: "top" }} draggable={false} />
    </div>
  ) : (
    <div className="app-screen">
      <p className="phone-kicker">Crewlly</p>
      <p className="phone-title">{f.screenTitle}</p>
      <div className="shot-placeholder">{f.shot}</div>
    </div>
  ),
}));

export function FeatureShowcase({ locale }: { locale: Locale }) {
  const texts = getDict(locale).features.showcase;
  const features = useMemo<Feature[]>(() => texts.map((f, i) => ({ ...f, image: IMAGES[i] })), [texts]);
  const slides = useMemo(() => toSlides(features), [features]);
  return (
    <ContainerScroll
      id="funkce-showcase"
      slides={slides}
      screenOverlay={(active) =>
        features[active].image ? null : (
          <div className="tabbar cs-tabbar" aria-hidden="true">
            {TABS.map((Icon, i) => (
              <span key={i} className={i === active ? "is-active" : undefined}>
                <Icon size={20} sw={i === active ? 2 : 1.8} />
              </span>
            ))}
          </div>
        )
      }
    />
  );
}
