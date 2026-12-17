"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";

/**
 * "How it works": numbered steps joined by a line, with a call to action under them
 * (adapted from the "HowItWorks09" block).
 *
 * While the list scrolls through the viewport the joining line fills in and the numbers
 * light up in the accent colour one after another (scrolling back reverses it).
 *
 * Styles live in app/globals.css (.hiw-*); the project doesn't use Tailwind.
 */

export type HowItWorksStep = {
  title: string;
  body: ReactNode;
};

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  steps: HowItWorksStep[];
  cta?: { label: string; href: string };
};

/** Where the list's top edge sits (as a share of viewport height) when progress is 0 and 1. */
const START = 0.85;
const END = 0.4;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function HowItWorks09({ id, eyebrow, title, steps, cta }: Props) {
  const titleId = id ? `${id}-title` : undefined;
  const listRef = useRef<HTMLOListElement>(null);
  // -1: not reached yet (nothing lit); 0..1: how far along the steps the highlight is
  const [progress, setProgress] = useState(-1);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const raw = (START * vh - top) / ((START - END) * vh);
      setProgress(raw < 0 ? -1 : clamp01(raw));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const segments = Math.max(1, steps.length - 1);
  // position of the highlight measured in steps: 0 = first number, segments = last
  const pos = progress < 0 ? -1 : progress * segments;

  return (
    <section id={id} className="section hiw" aria-labelledby={titleId}>
      <div className="container hiw-inner">
        <div className="hiw-head rv">
          {eyebrow && <p className="hiw-eyebrow">{eyebrow}</p>}
          <h2 id={titleId} className="h2">
            {title}
          </h2>
        </div>

        <ol
          ref={listRef}
          className="hiw-steps"
          style={{ "--hiw-p": clamp01(progress) } as CSSProperties}
        >
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`hiw-step rv${pos >= i - 0.001 ? " is-on" : ""}`}
              style={{ "--hiw-seg": clamp01(pos - i) } as CSSProperties}
            >
              <span className="hiw-num tnum" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="hiw-title">{step.title}</h3>
              <p className="hiw-body">{step.body}</p>
            </li>
          ))}
        </ol>

        {cta && (
          <div className="hiw-cta rv">
            <a href={cta.href} className="btn btn-primary">
              {cta.label}
              <IconArrowRight size={20} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
