"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Cards dealt into a grid on the wind (adapted from the "CardDeal" component).
 *
 * As you scroll, one card after another rises from the lower corner on its side of the grid, curled like a sheet of
 * paper, filled with the light, then flattens into its cell while the light drains out of it. The light behind the
 * grid grows as the cards land and follows the pointer.
 *
 * Styles live in app/globals.css (.cd-*); the project doesn't use Tailwind.
 */

export type DealCard = {
  /** The card's face. It fills the card (a size container, so cqw units work). It's drawn twice: plain, and filled
   *  with the light while it flies. Colour it with var(--deal-bg), var(--deal-ink) and var(--deal-mute). */
  content: ReactNode;
  /** What screen readers hear for this card. */
  label: string;
};

type Props = {
  cards: DealCard[];
  /** Grid columns on wider screens. Phones get one, full width, and scroll through it. */
  columns?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** The light: cards fill with it in flight; it glows through the gaps after them. */
  tint?: string;
  /** Text colour on a card while it's filled with the light. */
  tintInk?: string;
  /** Colour of the shading on turned cards. */
  shade?: string;
  /** How far the cards curl in flight, in degrees across the card. */
  curl?: number;
  /** Share of the screen kept free above and below the grid. */
  headroom?: number;
  footroom?: number;
  /** Layers inside the pinned screen, under the cards. They can read --p (scroll progress), --form (how many have
   *  landed, 0 to 1) and --pan (how far a phone's stack has scrolled up, in pixels). */
  children?: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
};

// Strips per card, so the curl reads as one smooth bend. Every strip paints the whole face twice, so phones and
// touch devices get far fewer: in flight the facets don't show, and it's what keeps them at full frame rate.
const SEG_FINE = 24;
const SEG_LITE = 10;
const LITE_QUERY = "(max-width: 640px), (pointer: coarse)";
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** A card's face: plain, the same face filled with the light under a soft mask, and the shading. */
function Face({ card }: { card: DealCard }) {
  return (
    <>
      <div className="cd-fill">{card.content}</div>
      <div className="cd-fill cd-lit">{card.content}</div>
      <span className="cd-fill cd-shade" />
      <span className="cd-fill cd-edge-r" />
      <span className="cd-fill cd-edge-l" />
    </>
  );
}

/** One strip of a card: its slice of the face, and the next strip hinged on its far edge. */
function Strip({ card, side, k, seg }: { card: DealCard; side: 1 | -1; k: number; seg: number }) {
  const a = side > 0 ? 0.5 + k / seg : 0.5 - (k + 1) / seg;
  const b = 1 - a - 1 / seg;
  // Each strip overlaps its neighbours by a pixel, so no hairline shows between them.
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  // Turned by the animation loop, which writes each strip's rotateY itself: this hinge's share of the bend on its side.
  return (
    <div
      className="cd-strip cd-3d"
      data-hinge={side > 0 ? "r" : "l"}
      data-mult={side > 0 ? (k === 0 ? 0.5 : 1) : k === 0 ? -0.5 : -1}
      style={{
        width: k === 0 ? `${100 / seg}%` : "100%",
        ...(side > 0
          ? { left: k === 0 ? "50%" : "100%", transformOrigin: "0 50%" }
          : { right: k === 0 ? "50%" : "100%", transformOrigin: "100% 50%" }),
      }}
    >
      <div
        className="cd-slice"
        style={{
          left: `${(-a * seg * 100).toFixed(3)}%`,
          width: `${seg * 100}%`,
          clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})`,
        }}
      >
        <Face card={card} />
      </div>
      {k + 1 < seg / 2 && (
        <div className="cd-fill cd-3d">
          <Strip card={card} side={side} k={k + 1} seg={seg} />
        </div>
      )}
    </div>
  );
}

export function CardDeal({
  cards,
  columns = 2,
  aspect = 0.6,
  radius = 24,
  length = 3.6,
  tint = "#0a45ff",
  tintInk = "#ffffff",
  shade = "#040a26",
  curl = 100,
  headroom = 0.16,
  footroom = 0.12,
  children,
  className = "",
  ...rest
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const settings = useRef({ columns, aspect, length, curl, headroom, footroom });
  useEffect(() => {
    settings.current = { columns, aspect, length, curl, headroom, footroom };
  });
  // Decided on the client only (the strips are decoration, hidden from screen readers), so the server sends none
  // and a phone never builds the fine set just to throw it away.
  const [seg, setSeg] = useState(0);
  const segRef = useRef(SEG_FINE);
  useEffect(() => {
    const mq = matchMedia(LITE_QUERY);
    const pick = () => {
      segRef.current = mq.matches ? SEG_LITE : SEG_FINE;
      setSeg(segRef.current);
    };
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    const sec = section.current!;
    const pane = panel.current!;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-card]")];
    const light = pane.querySelector<HTMLDivElement>("[data-light]")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;
    // Layers under the cards that read --p, --form and --pan. The variables go on them, not on the panel: set on the
    // panel, every frame would restyle all the strips under it too.
    const decor = [...pane.children].filter((c): c is HTMLElement => !c.classList.contains("cd-origin"));
    // Only write what changed: a card that hasn't started or has landed costs nothing per frame.
    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const put = (el: HTMLElement, name: string, value: string) => {
      let m = last.get(el);
      if (!m) last.set(el, (m = {}));
      if (m[name] === value) return;
      m[name] = value;
      if (name.startsWith("--")) el.style.setProperty(name, value);
      else (el.style as unknown as Record<string, string>)[name] = value;
    };
    const putDecor = (name: string, value: string) => decor.forEach((el) => put(el, name, value));
    const putAll = (list: HTMLElement[], name: string, value: string) => list.forEach((el) => put(el, name, value));
    // Each card's moving parts, written one by one. Variables set on the card would be inherited by every node of
    // every copy of its face (hundreds), and the browser would restyle all of them each frame; plain properties on
    // these elements restyle only them. The bent strips and the flat face are kept apart, since only one shows.
    const lite = segRef.current === SEG_LITE;
    const partsOf = (root: Element) => {
      const all = <T extends HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
      return { lit: all(".cd-lit"), shade: all(".cd-shade"), edgeR: all(".cd-edge-r"), edgeL: all(".cd-edge-l") };
    };
    const parts = els.map((el) => ({
      bent: partsOf(el.children[0]),
      flat: partsOf(el.children[1]),
      strips: [...el.children[0].querySelectorAll<HTMLElement>(".cd-strip")].map((st) => ({
        el: st,
        right: st.dataset.hinge === "r",
        mult: Number(st.dataset.mult),
      })),
    }));
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid: { x: number; y: number }[] = [];
    let overflow = 0;
    let side: number[] = []; // which corner each card comes from: -1 lower left, 1 lower right
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { columns, aspect, length, headroom, footroom } = settings.current;
      // Phones get one column at full width; when that's taller than the screen the section grows and the stack
      // scrolls up as the cards land, so every card is seen arriving.
      const phone = W < 640;
      const cols = phone ? 1 : Math.min(columns, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.9, 1100);
      const availH = H * (1 - headroom - footroom);
      const w = phone
        ? Math.min(availW, 520)
        : Math.min((availW - gap * (cols - 1)) / cols, (availH - gap * (rows - 1)) / rows / aspect);
      size = { w, h: w * aspect };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * headroom + Math.max(0, (availH - totalH) / 2) - H / 2;
      // Cards in the left half of the grid rise from the lower left corner, the rest from the lower right; in one
      // column they take turns.
      side = els.map((_, i) => (cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1));
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${length} * 100svh + ${Math.round(overflow * 1.6)}px)`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curl } = settings.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced ? 1 : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      putDecor("--p", P.toFixed(4));

      // One card after another: each starts STEP after the last and takes FLIGHT to land.
      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp((P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8)));
      const pan = overflow * smooth(pt);
      putDecor("--pan", pan.toFixed(1));

      let landed = 0;
      els.forEach((el, i) => {
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);
        // Rising from below its own corner, almost straight up into the cell, fast then settling.
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const from = { x: g.x + s * W * 0.2, y: H / 2 + size.h * 0.75 + H * 0.08 };
        const via = { x: g.x + s * W * 0.03, y: g.y + H * 0.3 };
        const x = u * u * from.x + 2 * u * e * via.x + e * e * g.x;
        const y = u * u * from.y + 2 * u * e * via.y + e * e * g.y;
        const z = Math.sin(Math.PI * t) * 140;
        const v = (1 - t) ** 1.5;
        const rx = 28 * v;
        const ry = -s * 62 * v ** 1.3;
        const rz = -s * 58 * v ** 1.2;
        put(
          el,
          "transform",
          `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`,
        );
        put(el, "visibility", t <= 0 ? "hidden" : "visible");

        // Curled on its inner edge, and still a little curled until it's down.
        const half = segRef.current / 2;
        const bend = reduced ? 0 : curl * (1 - t) ** 1.2;
        const inner = bend / half;
        const outer = (bend * 0.08) / half;
        const flat = bend < 0.25;
        // Landed, the strips are taken out altogether, so their 3D layers don't stay alive on the GPU.
        put(el.children[0] as HTMLElement, "display", flat ? "none" : "");
        put(el.children[1] as HTMLElement, "visibility", flat ? "" : "hidden");
        const part = parts[i];
        const shown = flat ? part.flat : part.bent;
        if (!flat) {
          const r = s < 0 ? inner : outer;
          const l = s < 0 ? outer : inner;
          part.strips.forEach((st) => put(st.el, "transform", `rotateY(${((st.right ? r : l) * st.mult).toFixed(2)}deg)`));
        }
        const face = Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        putAll(shown.shade, "opacity", (0.35 * (1 - face * face)).toFixed(3));
        const edge = Math.min(0.32, bend / 320).toFixed(3);
        putAll(shown.edgeR, "opacity", s < 0 ? edge : "0");
        putAll(shown.edgeL, "opacity", s < 0 ? "0" : edge);
        // Filled with the light from the top right corner as it rises, drained back about as the next card lands.
        // Phones fade it in (no repaint); wider screens grow it from the corner through a mask.
        const fill = reduced ? 0 : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)));
        if (lite || fill <= 0) {
          putAll(shown.lit, "opacity", lite ? fill.toFixed(3) : "0");
        } else {
          const mask = `radial-gradient(circle at 100% 0%, #000 ${(fill * 150 - 40).toFixed(1)}%, transparent ${(fill * 150).toFixed(1)}%)`;
          putAll(shown.lit, "webkitMaskImage", mask);
          putAll(shown.lit, "maskImage", mask);
          putAll(shown.lit, "opacity", "1");
        }
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });
      putDecor("--form", landed.toFixed(3));

      // The light behind the grid follows the pointer, and rests in the middle of the grid when it's away.
      const k = 1 - Math.exp(-dt * 6);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      put(light, "--gx", `${(W / 2 + glow.x).toFixed(0)}px`);
      put(light, "--gy", `${(H / 2 + glow.y).toFixed(0)}px`);

      // Rest once the scroll has eased in and the light has caught up, or when off screen.
      const moving =
        Math.abs(target - P) > 1e-4 || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);
    addEventListener("scroll", wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e: PointerEvent) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("scroll", wake);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [cards.length, seg]);

  return (
    <section
      ref={section}
      className={`cd-section ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
      {...rest}
    >
      <div
        ref={panel}
        className="cd-panel"
        style={
          {
            "--tint": tint,
            "--tint-ink": tintInk,
            "--shade": shade,
            "--radius": `${radius}px`,
            "--p": 0,
            "--form": 0,
            "--pan": 0,
          } as CSSProperties
        }
      >
        {children}
        <div data-light aria-hidden="true" className="cd-fill cd-light" />
        <div className="cd-origin cd-3d" aria-hidden="true">
          {cards.map((card, i) => (
            <div key={i} data-card className="cd-card cd-3d" style={{ visibility: "hidden" }}>
              {/* Bent, the card is a chain of strips; flat, it's one face, so no seam shows along its edges. */}
              <div className="cd-fill cd-3d" style={{ display: "none" }}>
                {seg > 0 && (
                  <>
                    <Strip card={card} side={1} k={0} seg={seg} />
                    <Strip card={card} side={-1} k={0} seg={seg} />
                  </>
                )}
              </div>
              <div className="cd-fill cd-flat" style={{ visibility: "hidden" }}>
                <Face card={card} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CardDeal;
