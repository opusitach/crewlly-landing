"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LogoMark } from "./Logo";
import {
  IconBook,
  IconCalculator,
  IconCalendar,
  IconChat,
  IconClipboard,
  IconCoins,
  IconGrid,
  IconMessage,
  IconPhone,
  IconReceipt,
  IconStore,
} from "./icons";
import { getDict, type Dict, type Locale } from "@/lib/i18n";

/** x/y: desktop position in % of the figure; mx/my: phone position (taller figure, see .fig-without in globals.css). */
type Chip = { x: number; y: number; mx: number; my: number; rot: number; Icon: typeof IconChat; badge?: number };

const CHIPS: Chip[] = [
  // Labels: pain.chips in the dictionary, same order (WhatsApp, Excel, notebook, scrap paper, phone, SMS).
  { x: 20, y: 22, mx: 27, my: 21, rot: -4, Icon: IconChat, badge: 47 },
  { x: 51, y: 14, mx: 76, my: 11, rot: 3, Icon: IconGrid },
  { x: 82, y: 25, mx: 75, my: 27, rot: -3, Icon: IconBook },
  { x: 18, y: 82, mx: 24, my: 81, rot: 4, Icon: IconReceipt },
  { x: 50, y: 89, mx: 55, my: 91, rot: -2, Icon: IconPhone },
  { x: 83, y: 80, mx: 80, my: 79.5, rot: 3, Icon: IconMessage },
];

/** [x, y, mx, my]: desktop and phone positions, as for chips. Texts: pain.questions in the dictionary, same order. */
const QUESTIONS: [number, number, number, number][] = [
  [29, 37, 30, 36.5],
  [71, 37, 72, 41],
  [29, 67, 28, 68],
  [71, 67, 69, 71],
];

const CENTER = { x: 50, y: 52 };
const CENTER_M = { x: 50, y: 54.5 };
const CROSS_LINKS: [number, number][] = [
  [0, 4],
  [1, 5],
  [2, 3],
  [0, 2],
  [3, 5],
];

/** Labels: pain.modules in the dictionary, same order (shifts, duties, tips, payroll). */
const MODULES = [IconCalendar, IconClipboard, IconCoins, IconCalculator];

/**
 * Scroll-driven stage: "wide" (desktop) slides "S Crewlly" in from the right, "tall" (phones in portrait)
 * slides it down from the top. On short landscape screens and with reduced motion the figures simply stack.
 */
const WIDE_QUERY = "(min-width: 768px) and (min-height: 640px)";
const TALL_QUERY = "(max-width: 767px) and (min-height: 600px)";
type Stage = "wide" | "tall" | null;
/** Size of the collapsed tab and the gap before it, per stage; keep in sync with --pain-tab / --pain-gap in globals.css. */
const TAB = { wide: 40, tall: 48 };
const GAP = 12;

function useStage(): Stage {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>(null);
  useEffect(() => {
    const wide = window.matchMedia(WIDE_QUERY);
    const tall = window.matchMedia(TALL_QUERY);
    const update = () => setStage(wide.matches ? "wide" : tall.matches ? "tall" : null);
    update();
    wide.addEventListener("change", update);
    tall.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      tall.removeEventListener("change", update);
    };
  }, []);
  return reduceMotion ? null : stage;
}

/** Dashed links from the venue to every tool, plus a few between tools. */
function ChaosLines({
  className,
  pos,
  center,
}: {
  className: string;
  pos: (c: Chip) => [number, number];
  center: { x: number; y: number };
}) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      {CHIPS.map((c, i) => {
        const [x, y] = pos(c);
        return (
          <line
            key={i}
            x1={center.x}
            y1={center.y}
            x2={x}
            y2={y}
            stroke="#B3ADAA"
            strokeWidth={1.6}
            strokeDasharray="5 6"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {CROSS_LINKS.map(([a, b]) => {
        const [x1, y1] = pos(CHIPS[a]);
        const [x2, y2] = pos(CHIPS[b]);
        return (
          <line
            key={`${a}-${b}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#C4BFBC"
            strokeWidth={1.2}
            strokeDasharray="2 6"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

export function Pain({ locale }: { locale: Locale }) {
  const stage = useStage();
  // Remount the figures when the stage changes, so no inline transform or clip-path from the old one sticks.
  return <PainSection key={stage ?? "static"} stage={stage} copy={getDict(locale).pain} />;
}

function PainSection({ stage, copy }: { stage: Stage; copy: Dict["pain"] }) {
  const tall = stage === "tall";
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  // 0 → track top reaches viewport top (stage pins), 1 → track bottom reaches viewport bottom (stage unpins).
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  // Stage size in px along the slide axis, so the push distance follows resizes.
  const compareRef = useRef<HTMLDivElement>(null);
  const stageSize = useMotionValue(0);
  useEffect(() => {
    const el = compareRef.current;
    if (!stage || !el) return;
    const ro = new ResizeObserver(([e]) => stageSize.set(tall ? e.contentRect.height : e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [stage, tall, stageSize]);

  const tab = TAB[stage ?? "wide"];
  // 0 → "S Crewlly" is a thin tab (right on desktop, top on phones); 1 → it fills the stage except a thin
  // "Bez Crewlly" tab (left on desktop, bottom on phones).
  const t = useTransform(scrollYProgress, tall ? [0.1, 0.8] : [0.12, 0.78], [0, 1]);
  const withoutShift = useTransform([t, stageSize], ([v, w]: number[]) => v * (w - 2 * tab - GAP));
  const withoutX = useTransform(withoutShift, (d) => -d);
  const withClip = useTransform(t, (v) => {
    const k = 1 - v;
    const edge = `calc(${k * 100}% + ${-k * tab + v * (tab + GAP)}px)`;
    return tall ? `inset(0 0 ${edge} 0 round 28px)` : `inset(0 0 0 ${edge} round 28px)`;
  });
  const withContentOpacity = useTransform(t, [0.03, 0.25], [0, 1]);
  const tabLabelOpacity = useTransform(t, [0, 0.12], [1, 0]);
  const stageClass = tall ? " compare-stage compare-stage-tall" : stage ? " compare-stage" : "";

  const intro = (
    <div className={`pain-intro${stage === "wide" ? "" : " rv"}`}>
      <h2 id="pain-title" className="h2">
        {copy.title}
      </h2>
      <p className="lead">{copy.lead}</p>
    </div>
  );

  return (
    <section className={`section pain${stage ? ` pain-staged pain-staged-${stage}` : ""}`} aria-labelledby="pain-title">
      {/* On phones only the figures pin; the heading scrolls by first so they get the whole screen. */}
      {tall && <div className="container">{intro}</div>}
      <div ref={trackRef} className="pain-track">
      <div className="pain-sticky">
      <div className="container">
        {!tall && intro}

        <div ref={compareRef} className={`compare${stageClass}`}>
          <motion.figure
            className={`fig fig-without${stage ? "" : " rv"}`}
            style={stage ? (tall ? { y: withoutShift } : { x: withoutX }) : undefined}
            aria-label={copy.withoutLabel}
          >
            <ChaosLines className="fig-lines fig-lines-wide" pos={(c) => [c.x, c.y]} center={CENTER} />
            <ChaosLines className="fig-lines fig-lines-narrow" pos={(c) => [c.mx, c.my]} center={CENTER_M} />

            <figcaption className="fig-caption">
              <i aria-hidden="true" />
              {copy.without}
            </figcaption>

            {CHIPS.map(({ x, y, mx, my, rot, Icon, badge }, i) => (
              <div
                key={i}
                className="chaos-chip fig-pos"
                style={{ "--x": `${x}%`, "--y": `${y}%`, "--mx": `${mx}%`, "--my": `${my}%`, transform: `translate(-50%, -50%) rotate(${rot}deg)` } as CSSProperties}
              >
                <Icon stroke="#8F8986" />
                {copy.chips[i]}
                {badge !== undefined && <b>{badge}</b>}
              </div>
            ))}

            {QUESTIONS.map(([x, y, mx, my], i) => (
              <div
                key={i}
                className="abs-center fig-pos"
                style={{ "--x": `${x}%`, "--y": `${y}%`, "--mx": `${mx}%`, "--my": `${my}%` } as CSSProperties}
              >
                {/* Nervous wobble the first time the questions come into view. */}
                <motion.div
                  className="question"
                  whileInView={reduceMotion ? undefined : { rotate: [0, -5, 4.5, -4, 3, -2, 1, 0] }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.8, delay: 0.25 + i * 0.18, ease: "easeInOut" }}
                >
                  {copy.questions[i]}
                </motion.div>
              </div>
            ))}

            <div
              className="venue-chip abs-center fig-pos"
              style={{ "--x": `${CENTER.x}%`, "--y": `${CENTER.y}%`, "--mx": `${CENTER_M.x}%`, "--my": `${CENTER_M.y}%` } as CSSProperties}
            >
              <IconStore stroke="#7D7978" />
              {copy.venue}
            </div>
          </motion.figure>

          <motion.figure
            className={`fig fig-with${stage ? "" : " rv"}`}
            style={stage ? { clipPath: withClip } : undefined}
            aria-label={copy.withLabel}
          >
            {tall && (
              <motion.span className="with-tab-label" style={{ opacity: tabLabelOpacity }} aria-hidden="true">
                <i />
                {copy.with}
              </motion.span>
            )}
            <motion.div className="with-inner" style={stage ? { opacity: withContentOpacity } : undefined}>
            <div className="with-disc" aria-hidden="true" />
            <figcaption className="fig-caption">
              <i aria-hidden="true" />
              {copy.with}
            </figcaption>

            <div className="with-row">
              <div className="venue-chip-on">
                <IconStore stroke="var(--accent-600)" />
                {copy.venue}
              </div>
              <div className="with-link">
                <span className="with-node" aria-hidden="true" />
                <span className="with-bar" aria-hidden="true" />
                <span className="with-node" aria-hidden="true" />
                <span className="with-tag">{copy.link}</span>
              </div>
              <div className="crewlly-card">
                <span className="crewlly-card-title">
                  <LogoMark />
                  Crewlly
                </span>
                <span className="module-grid">
                  {MODULES.map((Icon, i) => (
                    <span key={i} className="module">
                      <Icon stroke="var(--accent-600)" sw={2} />
                      {copy.modules[i]}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <p className="with-note">
              {copy.noteStart} <b>{copy.noteBold}</b>
            </p>
            </motion.div>
          </motion.figure>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}
