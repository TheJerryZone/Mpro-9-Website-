"use client";

import { useEffect, useRef, useState } from "react";

const PAPER_STROKES = [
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

export default function Mpro9Intro() {
  const [visible, setVisible] = useState(false);
  const effectStartedRef = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isRefresh = navigation?.type === "reload";
    const hasPlayed = window.sessionStorage.getItem("mpro9-intro-seen") === "1";
    if (hasPlayed && !isRefresh && !effectStartedRef.current) return;

    effectStartedRef.current = true;
    window.sessionStorage.setItem("mpro9-intro-seen", "1");
    setVisible(true);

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
      const shockwave = shockwaveRef.current;
      const flash = flashRef.current;

      if (
        !root ||
        !paper ||
        !row ||
        !leftWord ||
        !rightWord ||
        !pill ||
        !hairline ||
        !logoWrap ||
        !logo ||
        !shockwave ||
        !flash
      ) {
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setVisible(false);
        return;
      }

      // Wait briefly for fonts & logo to be ready without stalling on blank frame
      await Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        wait(350),
      ]);
      if (!logo.complete && logo.decode) {
        await Promise.race([logo.decode().catch(() => undefined), wait(350)]);
      }
      if (cancelled) return;

      // Type the wordmark one character at a time before opening the center pill.
      leftWord.textContent = "";
      rightWord.textContent = "";
      await wait(300);
      for (const character of "MPRO") {
        leftWord.textContent += character;
        await wait(170 + Math.random() * 90);
        if (cancelled) return;
      }
      await wait(220);
      rightWord.textContent = "9";
      await wait(700);
      if (cancelled) return;

      const isMobile = window.innerWidth <= 720;
      const fs = parseFloat(getComputedStyle(root).getPropertyValue("--fs")) || 140;

      // Phase 1: Wild-style 2.2s reveal (MPRO9 -> hairline -> slit -> circle -> stadium pill with logo)
      const REVEAL_MS = 2200;

      // 1a. Paper background & flowing white S-curves fade in (45% -> 78%)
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

      // 1b. Word gap starts tight (reads as MPRO9) then expands as the pill opens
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

      // 1c. Grey hairline overlay fades out between 14% and 30% as the logo inside appears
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

      // 1d. Logo gently scales into full presence inside the expanding pill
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

      // 1e. Pill geometry: hairline -> slit -> circle -> stadium (circle-bordered rectangle)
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

      // Subtle settle beat so the user registers the MPRO 9 + logo lockup
      await wait(320);
      if (cancelled) return;

      // Phase 2: Words glide apart & fade; circle charges up; logo hits the screen
      animateEl(
        leftWord,
        [
          { opacity: 1, transform: "translate3d(0,0,0)" },
          {
            opacity: 0,
            transform: isMobile ? "translate3d(0,-24px,0)" : "translate3d(-36px,0,0)",
          },
        ],
        { duration: 420, easing: "cubic-bezier(.4, 0, .2, 1)" },
      );
      animateEl(
        rightWord,
        [
          { opacity: 1, transform: "translate3d(0,0,0)" },
          {
            opacity: 0,
            transform: isMobile ? "translate3d(0,24px,0)" : "translate3d(36px,0,0)",
          },
        ],
        { duration: 420, easing: "cubic-bezier(.4, 0, .2, 1)" },
      );

      // Brief anticipation squeeze on the circle before impact
      await animateEl(
        pill,
        [
          { transform: "scale(1)" },
          { transform: "scale(0.92)" },
        ],
        { duration: 220, easing: "cubic-bezier(.4, 0, .6, 1)" },
      );
      if (cancelled) return;

      // Logo rockets forward to hit the screen!
      const IMPACT_MS = 680;
      animateEl(
        pill,
        [
          { transform: "scale(0.92)", opacity: 1 },
          { transform: "scale(1.65)", opacity: 0.95, offset: 0.55 },
          { transform: "scale(5.5)", opacity: 0, offset: 1 },
        ],
        { duration: IMPACT_MS, easing: "cubic-bezier(.72, 0, .18, 1)" },
      );

      animateEl(
        logoWrap,
        [
          { transform: "scale(1) rotate(0deg)", filter: "drop-shadow(0 12px 24px rgba(14,165,233,0.28))" },
          { transform: "scale(2.4) rotate(0deg)", filter: "drop-shadow(0 0 42px rgba(56,189,248,0.65))", offset: 0.55 },
          { transform: "scale(14)", filter: "drop-shadow(0 0 80px rgba(56,189,248,0.9))", offset: 1 },
        ],
        { duration: IMPACT_MS, easing: "cubic-bezier(.72, 0, .18, 1)" },
      );

      // Shockwave ring expands from the impact point
      animateEl(
        shockwave,
        [
          { opacity: 0, transform: "translate(-50%, -50%) scale(0.3)" },
          { opacity: 0.9, transform: "translate(-50%, -50%) scale(1.2)", offset: 0.35 },
          { opacity: 0, transform: "translate(-50%, -50%) scale(4.8)", offset: 1 },
        ],
        { duration: 760, delay: 180, easing: "cubic-bezier(.16, 1, .3, 1)" },
      );

      // Brief cyan-white impact flash as the logo hits the viewport
      animateEl(
        flash,
        [
          { opacity: 0 },
          { opacity: 0.35, offset: 0.45 },
          { opacity: 0, offset: 1 },
        ],
        { duration: 520, delay: 240, easing: "ease-out" },
      );

      // Intro bursts outward and dissolves to open the MPRO9 home page
      await animateEl(
        root,
        [
          { transform: "scale(1)", opacity: 1 },
          { transform: "scale(1.02)", opacity: 1, offset: 0.35 },
          { transform: "scale(1.12)", opacity: 0, offset: 1 },
        ],
        { duration: 760, delay: 160, easing: "cubic-bezier(.4, 0, .2, 1)" },
      );

      if (!cancelled) {
        setVisible(false);
      }
    };

    const startFrame = window.requestAnimationFrame(() => void run());
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startFrame);
      rootRef.current?.getAnimations().forEach((animation) => animation.cancel());
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="mpro9-intro"
      role="status"
      aria-label="MPRO 9 intro"
      aria-live="polite"
    >
      {/* Soft paper + flowing white S-curves layer */}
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

      {/* Main hero lockup: MPRO · [pill/circle with logo] · 9 */}
      <main className="mpro9-intro__stage">
        <div ref={rowRef} className="mpro9-intro__row" aria-label="MPRO 9">
          <span ref={leftWordRef} className="mpro9-intro__word">
            
          </span>

          <div ref={pillRef} className="mpro9-intro__pill">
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

        {/* Shockwave & impact flash for the home-page reveal */}
        <div ref={shockwaveRef} className="mpro9-intro__shockwave" aria-hidden="true" />
        <div ref={flashRef} className="mpro9-intro__flash" aria-hidden="true" />
      </main>
    </div>
  );
}
