"use client";

import { useEffect, useRef } from "react";

export const PAPER_STROKES = [
  "M -80 860 C 240 760, 420 580, 740 480 S 1220 260, 1560 80",
  "M -60 790 C 280 710, 480 510, 810 410 S 1260 190, 1580 30",
  "M -100 940 C 190 830, 390 670, 690 560 S 1180 340, 1540 160",
  "M 40 990 C 310 850, 520 690, 840 570 S 1290 360, 1600 190",
  "M -90 680 C 210 610, 430 440, 760 340 S 1210 140, 1520 -40",
  "M -40 590 C 260 520, 470 360, 790 260 S 1240 80, 1550 -80",
  "M 140 1020 C 420 880, 630 720, 940 600 S 1340 400, 1620 240",
  "M 280 1040 C 540 900, 750 740, 1040 620 S 1390 440, 1640 290",
  "M -120 480 C 170 420, 390 270, 710 180 S 1140 20, 1460 -120",
  "M 420 1050 C 680 920, 880 770, 1150 650 S 1440 490, 1660 350",
  "M -70 360 C 200 310, 410 180, 720 100 S 1120 -30, 1410 -140",
  "M 560 1060 C 810 940, 990 800, 1240 680 S 1490 540, 1680 410",
  "M -50 730 C 250 640, 460 470, 780 370 S 1230 170, 1550 -10",
  "M 90 1000 C 370 860, 580 700, 890 580 S 1310 380, 1610 210",
  "M -110 890 C 180 790, 380 620, 680 510 S 1150 290, 1500 110",
];

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

function animateEl(
  element: Element,
  frames: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions,
) {
  const animation = element.animate(frames, { ...options, fill: "forwards" });
  const duration = typeof options.duration === "number" ? options.duration : 1000;
  const delay = typeof options.delay === "number" ? options.delay : 0;
  return Promise.race([
    animation.finished.catch(() => animation),
    wait(duration + delay + 150),
  ]);
}

export default function Mpro9Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };
  const rootRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const root = rootRef.current;
      const paper = paperRef.current;
      const row = rowRef.current;
      const leftWord = leftWordRef.current;
      const rightWord = rightWordRef.current;
      const pill = pillRef.current;
      const hairline = hairlineRef.current;
      const logoWrap = logoWrapRef.current;
      const logo = logoRef.current;

      if (
        !root ||
        !paper ||
        !row ||
        !leftWord ||
        !rightWord ||
        !pill ||
        !hairline ||
        !logoWrap ||
        !logo
      ) {
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        callbacks.current.onReveal();
        callbacks.current.onDone();
        return;
      }

      const characters = [leftWord, rightWord].flatMap((word, index) => {
        const spans = Array.from(index ? "9" : "MPRO", (character) => {
          const span = document.createElement("span");
          span.className = "mpro9-intro__ch";
          span.textContent = character;
          return span;
        });
        word.replaceChildren(...spans);
        return spans;
      });
      await wait(260);
      for (const [index, span] of characters.entries()) {
        if (cancelled) return;
        characters[index - 1]?.classList.remove("is-caret");
        span.classList.add("is-on", "is-caret");
        await wait(index === 3 ? 340 : 150 + Math.random() * 70);
      }
      await wait(420);
      characters.at(-1)?.classList.remove("is-caret");
      if (cancelled) return;

      const isMobile = window.innerWidth <= 720;
      const fs = parseFloat(getComputedStyle(root).getPropertyValue("--fs")) || 140;

      const REVEAL_MS = 2200;

      animateEl(
        paper,
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.45 },
          { opacity: 1, offset: 0.78 },
          { opacity: 1, offset: 1 },
        ],
        { duration: REVEAL_MS, easing: "linear" },
      );

      animateEl(
        row,
        [
          { gap: "0.012em", offset: 0 },
          { gap: "0.012em", offset: 0.14 },
          { gap: "0.055em", offset: 0.58 },
          { gap: "0.085em", offset: 1 },
        ],
        { duration: REVEAL_MS, easing: "cubic-bezier(.4, 0, .2, 1)" },
      );

      animateEl(
        hairline,
        [
          { opacity: 1, offset: 0 },
          { opacity: 1, offset: 0.14 },
          { opacity: 0, offset: 0.3 },
          { opacity: 0, offset: 1 },
        ],
        { duration: REVEAL_MS, easing: "linear" },
      );

      animateEl(
        logoWrap,
        [
          { opacity: 0, transform: "scale(0.78)", offset: 0 },
          { opacity: 0, transform: "scale(0.78)", offset: 0.16 },
          { opacity: 1, transform: "scale(0.95)", offset: 0.58 },
          { opacity: 1, transform: "scale(1)", offset: 1 },
        ],
        { duration: REVEAL_MS, easing: "cubic-bezier(.4, 0, .2, 1)" },
      );

      if (isMobile) {
        const finalWidth = Math.min(window.innerWidth - 40, fs * 2.9);
        const finalHeight = finalWidth / 1.75;
        await animateEl(
          pill,
          [
            {
              width: `${finalWidth}px`,
              height: "1.5px",
              clipPath: "inset(0 50%)",
              borderRadius: "999px",
              offset: 0,
            },
            {
              width: `${finalWidth}px`,
              height: "1.5px",
              clipPath: "inset(0 0%)",
              borderRadius: "999px",
              offset: 0.14,
              easing: "cubic-bezier(.5, 0, .3, 1)",
            },
            {
              width: `${finalWidth}px`,
              height: `${finalHeight * 0.14}px`,
              clipPath: "inset(0 0%)",
              borderRadius: "999px",
              offset: 0.3,
              easing: "cubic-bezier(.45, 0, .3, 1)",
            },
            {
              width: `${finalWidth}px`,
              height: `${finalHeight * 0.65}px`,
              clipPath: "inset(0 0%)",
              borderRadius: "999px",
              offset: 0.58,
              easing: "cubic-bezier(.4, 0, .2, 1)",
            },
            {
              width: `${finalWidth}px`,
              height: `${finalHeight}px`,
              clipPath: "inset(0 0%)",
              borderRadius: "999px",
              offset: 1,
            },
          ],
          { duration: REVEAL_MS, easing: "linear" },
        );
      } else {
        const pillHeight = 1.75 * fs;
        const stadiumWidth = 3.15 * fs;
        await animateEl(
          pill,
          [
            {
              width: `${0.014 * fs}px`,
              height: `${pillHeight}px`,
              clipPath: "inset(50% 0)",
              borderRadius: "999px",
              offset: 0,
            },
            {
              width: `${0.014 * fs}px`,
              height: `${pillHeight}px`,
              clipPath: "inset(0% 0)",
              borderRadius: "999px",
              offset: 0.14,
              easing: "cubic-bezier(.5, 0, .3, 1)",
            },
            {
              width: `${0.16 * fs}px`,
              height: `${pillHeight}px`,
              clipPath: "inset(0% 0)",
              borderRadius: "999px",
              offset: 0.3,
              easing: "cubic-bezier(.45, 0, .3, 1)",
            },
            {
              width: `${pillHeight}px`,
              height: `${pillHeight}px`,
              clipPath: "inset(0% 0)",
              borderRadius: "999px",
              offset: 0.58,
              easing: "cubic-bezier(.4, 0, .2, 1)",
            },
            {
              width: `${stadiumWidth}px`,
              height: `${pillHeight}px`,
              clipPath: "inset(0% 0)",
              borderRadius: "999px",
              offset: 1,
            },
          ],
          { duration: REVEAL_MS, easing: "linear" },
        );
      }
      if (cancelled) return;

      await wait(320);
      if (cancelled) return;

      const glide = (el: HTMLElement, dir: 1 | -1) =>
        animateEl(
          el,
          [
            { opacity: 1, transform: "translate3d(0,0,0)", filter: "blur(0px)" },
            {
              opacity: 0,
              transform: isMobile ? `translate3d(0,${dir * 28}px,0)` : `translate3d(${dir * 48}px,0,0)`,
              filter: "blur(6px)",
            },
          ],
          { duration: 520, easing: "cubic-bezier(.4, 0, .2, 1)" },
        );
      glide(leftWord, -1);
      glide(rightWord, 1);

      const from = pill.getBoundingClientRect();
      const spacer = document.createElement("div");
      spacer.style.cssText = `flex:none;width:${from.width}px;height:${from.height}px`;
      pill.before(spacer);
      Object.assign(pill.style, {
        position: "fixed",
        left: `${from.left}px`,
        top: `${from.top}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
        margin: "0",
      });
      pill.getAnimations().forEach((animation) => animation.cancel());

      // The logo flies to its place in the nav bar while the blue floods the screen, then the home page fades in.
      await wait(540);
      if (cancelled) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mark = document.querySelector('header a[aria-label="MPRO 9 Home"] img')?.getBoundingClientRect();
      const logoFrom = logoWrap.getBoundingClientRect();
      logoWrap.getAnimations().forEach((animation) => animation.cancel());
      Object.assign(logoWrap.style, {
        position: "fixed",
        left: `${logoFrom.left}px`,
        top: `${logoFrom.top}px`,
        width: `${logoFrom.width}px`,
        height: `${logoFrom.height}px`,
        opacity: "1",
        zIndex: "5",
      });
      root.append(logoWrap);
      const cover = (Math.hypot(vw, vh) / Math.min(from.width, from.height)) * 1.03;
      const flood = animateEl(pill, [{ transform: "scale(1)" }, { transform: `scale(${cover})` }], {
        duration: 950,
        easing: "cubic-bezier(.7, 0, .2, 1)",
      });
      if (mark?.height) {
        // The header mark has transparent padding around the cube; match the artwork, not the box.
        const k = (mark.height * 0.7625) / (logoFrom.height * 0.948);
        const dx = mark.left + mark.width * 0.527 - (logoFrom.left + logoFrom.width / 2);
        const dy = mark.top + mark.height * 0.508 - (logoFrom.top + logoFrom.height / 2);
        await animateEl(
          logoWrap,
          [
            { transform: "translate3d(0,0,0) scale(1)" },
            { transform: `translate3d(${dx * 0.12}px,${dy * 0.12 + 14}px,0) scale(1.06)`, offset: 0.22 },
            { transform: `translate3d(${dx}px,${dy}px,0) scale(${k})` },
          ],
          { duration: 1150, easing: "cubic-bezier(.65, 0, .2, 1)" },
        );
      }
      await flood;
      if (cancelled) return;
      await wait(180);
      if (cancelled) return;
      root.classList.add("is-window");
      callbacks.current.onReveal();
      animateEl(logoWrap, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 420, easing: "ease-out" });
      await animateEl(pill, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "cubic-bezier(.4, 0, .2, 1)" });
      if (cancelled) return;
      if (!cancelled) callbacks.current.onDone();
    };

    const startFrame = window.requestAnimationFrame(() => void run());
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startFrame);
      rootRef.current?.getAnimations().forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="mpro9-intro"
      role="status"
      aria-label="MPRO 9 intro"
      aria-live="polite"
    >
      <div ref={paperRef} className="mpro9-intro__paper" aria-hidden="true">
        <svg
          className="mpro9-intro__curves"
          viewBox="0 0 1440 960"
          preserveAspectRatio="none"
        >
          {PAPER_STROKES.map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke="#ffffff"
              strokeWidth={1.3 + ((idx * 7) % 25) / 10}
              strokeOpacity={0.58 + ((idx * 3) % 27) / 100}
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </div>

      <main className="mpro9-intro__stage">
        <div ref={rowRef} className="mpro9-intro__row" aria-label="MPRO 9">
          <span ref={leftWordRef} className="mpro9-intro__word">
            
          </span>

          <div ref={pillRef} className="mpro9-intro__pill">
            <div className="mpro9-intro__fill" aria-hidden="true" />
            <div ref={logoWrapRef} className="mpro9-intro__logo-wrap">
              <img
                ref={logoRef}
                src="/mpro9-intro-logo.png"
                alt="MPRO 9 company logo"
                draggable={false}
              />
            </div>
            <div ref={hairlineRef} className="mpro9-intro__hairline" aria-hidden="true" />
          </div>

          <span ref={rightWordRef} className="mpro9-intro__word">
            
          </span>
        </div>

      </main>
    </div>
  );
}
