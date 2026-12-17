"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

const LEAD_ANCHOR = site.leadAnchor;

const DURATION_MS = 900;
/** How long a page opened on /#section keeps re-aiming at it while the layout settles. */
const SETTLE_MS = 1500;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Scrolls every in-page anchor link (`<a href="#id">`: CTAs, nav links, the header logo → #hero)
 * to its section.
 *
 * The native smooth anchor scroll stops short on this page: the pinned scroll stages (Pain,
 * FeatureShowcase) swap slides and reveal animations shift the layout while it runs, which aborts
 * or misplaces the browser's scroll in either direction. Here the target is re-measured on every
 * frame, so the scroll always ends exactly on the section. After scrolling to the lead form, its
 * first field gets focus on devices with a mouse (not on touch, to avoid popping the keyboard).
 */
export function LeadScroll() {
  useEffect(() => {
    let raf = 0;
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const targetY = (el: HTMLElement) => {
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(max, Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad));
    };

    const focusForm = (section: HTMLElement) => {
      if (section.id !== LEAD_ANCHOR || !window.matchMedia("(pointer: fine)").matches) return;
      section.querySelector<HTMLElement>("input, textarea, select")?.focus({ preventScroll: true });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link ? decodeURIComponent(link.getAttribute("href")!.slice(1)) : "";
      const section = id ? document.getElementById(id) : null;
      if (!section) return;

      e.preventDefault();
      stop();
      history.replaceState(null, "", `#${id}`);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: targetY(section), behavior: "instant" });
        focusForm(section);
        return;
      }

      const startY = window.scrollY;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / DURATION_MS);
        const y = startY + (targetY(section) - startY) * easeInOutCubic(t);
        // "instant" overrides `scroll-behavior: smooth` on <html>, which would otherwise restart a smooth scroll every frame.
        window.scrollTo({ top: y, behavior: "instant" });
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          raf = 0;
          focusForm(section);
        }
      };
      raf = requestAnimationFrame(step);
    };

    // Arriving with a hash (/#faq from the legal pages' header, or a shared link): the browser jumps
    // to the section before images and reveal animations settle, and the layout growing afterwards
    // leaves it short. Keep re-aiming at the section for a moment while the page settles. Not on
    // back/forward: there the browser restores where the visitor actually was.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const hashId = decodeURIComponent(window.location.hash.slice(1));
    const landing = hashId ? document.getElementById(hashId) : null;
    if (landing && nav?.type !== "back_forward") {
      const t0 = performance.now();
      const settle = (now: number) => {
        window.scrollTo({ top: targetY(landing), behavior: "instant" });
        raf = now - t0 < SETTLE_MS ? requestAnimationFrame(settle) : 0;
      };
      raf = requestAnimationFrame(settle);
    }

    // The user taking over the scroll cancels the animation.
    const cancelEvents = ["wheel", "touchstart", "keydown"] as const;
    document.addEventListener("click", onClick);
    cancelEvents.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
    return () => {
      stop();
      document.removeEventListener("click", onClick);
      cancelEvents.forEach((ev) => window.removeEventListener(ev, stop));
    };
  }, []);

  return null;
}
