"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Scroll-driven phone showcase (adapted from Aceternity "ContainerScroll").
 *
 * 1. Lift: while the section scrolls in, the phone starts tilted away from the
 *    viewer (rotateX 28°), lower and slightly bigger, and rises up to face the
 *    user as the stage pins to the screen.
 * 2. Slides: the stage stays pinned (position: sticky) and every further
 *    ~80vh of scrolling pushes the next app screen in, like iOS navigation.
 *
 * Styles live in app/globals.css (.cs-*); the project doesn't use Tailwind.
 */

export type ScrollSlide = {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Content of the phone screen for this slide. */
  screen: React.ReactNode;
};

/** Extra scroll distance per slide, in viewport heights. */
const SLIDE_VH = 0.8;

export const ContainerScroll = ({
  slides,
  screenOverlay,
  id,
}: {
  slides: ScrollSlide[];
  /** Static UI drawn above the sliding screens (e.g. app tab bar). */
  screenOverlay?: (activeIndex: number) => React.ReactNode;
  id?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);

  const n = slides.length;
  // Share of the whole scroll range spent before the stage gets pinned.
  const enter = 1 / (1 + n * SLIDE_VH);

  // 0 → container top touches viewport bottom, 1 → container bottom touches viewport bottom.
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end end"] });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 860);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Lift runs from when the phone becomes visible until a bit after the stage is pinned.
  const lift = [enter * 0.25, enter * 1.2];
  const rotate = useTransform(scrollYProgress, lift, reduceMotion ? [0, 0] : [28, 0]);
  const scale = useTransform(scrollYProgress, lift, reduceMotion ? [1, 1] : isMobile ? [0.82, 1] : [1.08, 1]);
  const y = useTransform(scrollYProgress, lift, reduceMotion ? [0, 0] : [120, 0]);
  const textY = useTransform(scrollYProgress, lift, reduceMotion ? [0, 0] : [60, 0]);
  const textOpacity = useTransform(scrollYProgress, [enter * 0.4, enter], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const t = (p - enter) / (1 - enter);
    const next = Math.min(n - 1, Math.max(0, Math.floor(t * n)));
    setSlide((prev) => (prev[0] === next ? prev : [next, next > prev[0] ? 1 : -1]));
  });

  const goTo = (i: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const p = enter + ((1 - enter) * (i + 0.35)) / n;
    window.scrollTo({ top: top + p * el.offsetHeight - window.innerHeight, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div
      id={id}
      ref={containerRef}
      className="cs-track"
      style={{ height: `${100 + n * SLIDE_VH * 100}svh` }}
    >
      <div className="cs-sticky">
        <div className="container cs-layout">
          <Header
            slides={slides}
            index={index}
            onSelect={goTo}
            translate={textY}
            opacity={textOpacity}
          />
          <div className="cs-stage">
            <Card rotate={rotate} scale={scale} translate={y}>
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={slides[index].id}
                  className="cs-slide"
                  custom={direction}
                  variants={screenVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 }}
                >
                  {slides[index].screen}
                </motion.div>
              </AnimatePresence>
              {screenOverlay?.(index)}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Push navigation: forward slides in from the right over the old screen, back reverses it.
const screenVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-30%", zIndex: dir > 0 ? 2 : 1, filter: "brightness(1)" }),
  center: { x: "0%", filter: "brightness(1)" },
  exit: (dir: number) => ({ x: dir > 0 ? "-30%" : "100%", zIndex: dir > 0 ? 1 : 2, filter: dir > 0 ? "brightness(0.9)" : "brightness(1)" }),
};

export const Header = ({
  slides,
  index,
  onSelect,
  translate,
  opacity,
}: {
  slides: ScrollSlide[];
  index: number;
  onSelect: (i: number) => void;
  translate: MotionValue<number>;
  opacity: MotionValue<number>;
}) => {
  return (
    <motion.div style={{ translateY: translate, opacity }} className="cs-header">
      <ol className="cs-steps">
        {slides.map((s, i) => (
          <li key={s.id} className={i === index ? "is-active" : undefined}>
            <button type="button" onClick={() => onSelect(i)} aria-current={i === index ? "step" : undefined}>
              <span className="cs-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="cs-title">{s.title}</span>
            </button>
            <AnimatePresence initial={false}>
              {i === index && s.description && (
                <motion.div
                  key="d"
                  className="cs-desc"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p>{s.description}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ol>
      <div className="cs-dots" aria-hidden="true">
        {slides.map((s, i) => (
          <span key={s.id} className={i === index ? "is-active" : undefined} />
        ))}
      </div>
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  translate,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div style={{ rotateX: rotate, scale, y: translate }} className="cs-phone">
      <div className="cs-phone-screen">{children}</div>
    </motion.div>
  );
};
