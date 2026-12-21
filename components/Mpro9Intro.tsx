"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { createThe9Scene, type The9Controller } from "./entrance/the9Scene";

type Mpro9IntroProps = {
  onReveal: () => void;
  onDone: () => void;
};

export default function Mpro9Intro({ onReveal, onDone }: Mpro9IntroProps) {
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashBeamRef = useRef<HTMLDivElement>(null);
  const flashGlowRef = useRef<HTMLDivElement>(null);
  const seamFlashRef = useRef<HTMLDivElement>(null);
  const fallbackStageRef = useRef<HTMLDivElement>(null);
  const fallbackSculptRef = useRef<HTMLDivElement>(null);
  const logoStageRef = useRef<HTMLDivElement>(null);
  const emblemSheenRef = useRef<HTMLDivElement>(null);
  const wordmarkSheenGradRef = useRef<SVGLinearGradientElement>(null);
  const wordmarkSheenGroupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const canvas = canvasRef.current;
    const flashBeam = flashBeamRef.current;
    const flashGlow = flashGlowRef.current;
    const seamFlash = seamFlashRef.current;
    const fallbackStage = fallbackStageRef.current;
    const fallbackSculpt = fallbackSculptRef.current;
    const logoStage = logoStageRef.current;
    const emblemSheen = emblemSheenRef.current;
    const wordmarkSheenGrad = wordmarkSheenGradRef.current;
    const wordmarkSheenGroup = wordmarkSheenGroupRef.current;

    if (
      !root ||
      !backdrop ||
      !canvas ||
      !flashBeam ||
      !flashGlow ||
      !seamFlash ||
      !fallbackStage ||
      !fallbackSculpt ||
      !logoStage ||
      !emblemSheen ||
      !wordmarkSheenGrad ||
      !wordmarkSheenGroup
    ) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      callbacks.current.onReveal();
      callbacks.current.onDone();
      return;
    }

    let disposed = false;
    let revealed = false;
    let finished = false;
    let rafId = 0;
    let controller: The9Controller | null = null;

    const triggerReveal = () => {
      if (revealed || disposed) return;
      revealed = true;
      callbacks.current.onReveal();
    };

    const triggerDone = () => {
      if (finished || disposed) return;
      finished = true;
      triggerReveal();
      callbacks.current.onDone();
    };

    const isMobile = window.innerWidth < 768;
    try {
      controller = createThe9Scene(canvas, isMobile);
    } catch {
      controller = null;
    }

    const onResize = () => controller?.resize();
    window.addEventListener("resize", onResize);

    if (controller) {
      const renderLoop = () => {
        if (disposed || !controller) return;
        controller.renderFrame();
        rafId = window.requestAnimationFrame(renderLoop);
      };
      controller.renderFrame();
      rafId = window.requestAnimationFrame(renderLoop);
    }

    const tl = gsap.timeline({
      paused: true,
      defaults: { overwrite: "auto" },
      onComplete: triggerDone,
    });

    // Initial states
    gsap.set(backdrop, { opacity: 1 });
    gsap.set(canvas, { opacity: 0, scale: 1.03 });
    gsap.set(flashBeam, { opacity: 0, scaleX: 0.04, scaleY: 1, xPercent: -35 });
    gsap.set(flashGlow, { opacity: 0, xPercent: -55 });
    gsap.set(seamFlash, { opacity: 0, scaleY: 0.15, scaleX: 0.5 });
    gsap.set(logoStage, { opacity: 0, scale: 0.86, filter: "blur(6px)" });
    gsap.set(emblemSheen, { xPercent: -150, opacity: 0 });
    gsap.set(wordmarkSheenGroup, { opacity: 0 });

    // =========================================================================
    // PHASE 1: 0.00s - 0.60s — Blackout -> Electric-Blue Flash -> Metallic Structure
    // =========================================================================
    tl.to(flashBeam, { opacity: 1, scaleX: 1.25, xPercent: 8, duration: 0.18, ease: "expo.out" }, 0.03)
      .to(flashBeam, { opacity: 0, scaleY: 0.25, xPercent: 45, duration: 0.24, ease: "power2.in" }, 0.18)
      .to(flashGlow, { opacity: 0.92, xPercent: 0, duration: 0.22, ease: "power3.out" }, 0.05)
      .to(flashGlow, { opacity: 0.14, xPercent: 35, duration: 0.34, ease: "power2.out" }, 0.26);

    if (controller) {
      const s = controller.state;
      tl.to(canvas, { opacity: 1, scale: 1, duration: 0.26, ease: "power3.out" }, 0.06)
        .to(s, { flashX: 6.8, duration: 0.52, ease: "power2.inOut" }, 0.04)
        .to(s, { flashIntensity: 1.7, duration: 0.16, ease: "expo.out" }, 0.04)
        .to(s, { flashIntensity: 0.35, duration: 0.36, ease: "power2.out" }, 0.20)
        .to(s, { ambientLevel: 0.44, duration: 0.42, ease: "power2.out" }, 0.08)
        .to(
          s,
          {
            camX: -0.95,
            camY: -0.24,
            camZ: isMobile ? 7.3 : 5.95,
            camRoll: -0.05,
            duration: 0.54,
            ease: "expo.out",
          },
          0.05,
        );

      // =======================================================================
      // PHASE 2: 0.60s - 1.50s — Mechanical Transformation -> 3D Number 9
      // =======================================================================
      tl.to(s, { assemble: 1, duration: 0.82, ease: "power3.inOut" }, 0.60)
        .to(
          s,
          {
            camX: 0,
            camY: -0.1,
            camZ: isMobile ? 6.45 : 5.35,
            camRoll: 0,
            lookX: 0,
            lookY: -0.1,
            duration: 0.84,
            ease: "power4.inOut",
          },
          0.60,
        )
        .to(s, { sweepX: 6.4, duration: 0.8, ease: "power2.inOut" }, 0.68)
        .to(s, { lockPulse: 1, amberPulse: 1, duration: 0.1, ease: "expo.out" }, 1.34)
        .to(s, { lockPulse: 0.18, amberPulse: 0.22, duration: 0.14, ease: "power2.out" }, 1.44)
        .to(s, { camZ: isMobile ? 6.22 : 5.14, duration: 0.08, ease: "power2.out" }, 1.36)
        .to(s, { camZ: isMobile ? 6.4 : 5.32, duration: 0.1, ease: "power2.inOut" }, 1.44);

      // =======================================================================
      // PHASE 3: 1.50s - 2.30s — 3D 9 -> Official MPRO 9 Logo
      // =======================================================================
      tl.to(s, { morphToLogo: 1, duration: 0.32, ease: "power3.in" }, 1.48)
        .to(canvas, { opacity: 0, scale: 0.9, duration: 0.22, ease: "power3.in" }, 1.48);
    } else {
      // High-craft 3D-perspective multi-segment metallic fallback (instant <1ms startup)
      fallbackStage.style.display = "grid";
      const gantry = fallbackStage.querySelectorAll<SVGElement>("[data-gantry]");
      const segs = fallbackStage.querySelectorAll<SVGElement>("[data-seg]");
      const optical = fallbackStage.querySelector<SVGElement>("[data-optical]");

      gsap.set(fallbackStage, { opacity: 0 });
      gsap.set(fallbackSculpt, { rotateY: -28, rotateX: 14, rotateZ: -6, scale: 1.18 });
      gsap.set(gantry, { opacity: 0.85, scale: 1 });
      segs.forEach((seg, idx) => {
        const dx = (idx % 2 === 0 ? -1 : 1) * (58 + (idx % 3) * 26);
        const dy = ((idx % 4) - 1.5) * 44;
        const rot = (idx % 2 === 0 ? -1 : 1) * (22 + idx * 7);
        gsap.set(seg, { x: dx, y: dy, rotation: rot, transformOrigin: "50% 50%", opacity: 0.9 });
      });
      if (optical) gsap.set(optical, { opacity: 0.2, scale: 0.7, transformOrigin: "50% 50%" });

      // 0.06s - 0.60s: Reveal metallic industrial structure
      tl.to(fallbackStage, { opacity: 1, duration: 0.22, ease: "power3.out" }, 0.06)
        .to(fallbackSculpt, { rotateY: -14, rotateX: 7, rotateZ: -2, scale: 1.06, duration: 0.5, ease: "expo.out" }, 0.06)
        // 0.60s - 1.48s: Mechanical convergence into 3D number 9
        .to(
          segs,
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.03,
            ease: "power4.inOut",
          },
          0.60,
        )
        .to(
          gantry,
          {
            opacity: 0,
            scale: 1.45,
            transformOrigin: "50% 50%",
            duration: 0.58,
            ease: "power3.in",
          },
          0.72,
        )
        .to(
          fallbackSculpt,
          {
            rotateY: 0,
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.84,
            ease: "power4.inOut",
          },
          0.60,
        );

      if (optical) {
        tl.to(optical, { opacity: 1, scale: 1, duration: 0.42, ease: "expo.out" }, 0.96);
      }

      // 1.36s lock punch + 1.48s morph out
      tl.to(fallbackSculpt, { scale: 1.05, duration: 0.08, ease: "power2.out" }, 1.36)
        .to(fallbackSculpt, { scale: 1, duration: 0.08, ease: "power2.inOut" }, 1.44)
        .to(
          fallbackSculpt,
          { rotateY: 42, scale: 0.78, opacity: 0, duration: 0.24, ease: "power3.in" },
          1.48,
        )
        .to(fallbackStage, { opacity: 0, duration: 0.22, ease: "power2.in" }, 1.50);
    }

    // =========================================================================
    // PHASE 3 (cont.): 1.50s - 2.30s — Free-Floating Official MPRO 9 Logo + Silhouette Sweep
    // =========================================================================
    const sheenDriver = { pos: -0.45 };
    const updateWordmarkSheen = () => {
      const x1 = (sheenDriver.pos - 0.22) * 100;
      const x2 = (sheenDriver.pos + 0.22) * 100;
      wordmarkSheenGrad.setAttribute("x1", `${x1.toFixed(1)}%`);
      wordmarkSheenGrad.setAttribute("x2", `${x2.toFixed(1)}%`);
    };
    updateWordmarkSheen();

    tl.to(seamFlash, { opacity: 0.92, scaleY: 1.08, scaleX: 1, duration: 0.12, ease: "expo.out" }, 1.50)
      .to(seamFlash, { opacity: 0, scaleY: 1.4, scaleX: 0.2, duration: 0.18, ease: "power2.in" }, 1.62)
      .to(
        logoStage,
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.28,
          ease: "expo.out",
        },
        1.64,
      )
      // Silhouette-masked metallic light sweep on the emblem PNG (no box!)
      .to(emblemSheen, { opacity: 0.95, duration: 0.06, ease: "none" }, 1.76)
      .to(emblemSheen, { xPercent: 165, duration: 0.34, ease: "power2.inOut" }, 1.76)
      .to(emblemSheen, { opacity: 0, duration: 0.06, ease: "none" }, 2.06)
      // Vector-clipped metallic light sweep across MPRO 9 letterforms (no box!)
      .to(wordmarkSheenGroup, { opacity: 1, duration: 0.05, ease: "none" }, 1.84)
      .to(
        sheenDriver,
        {
          pos: 1.45,
          duration: 0.44,
          ease: "power2.inOut",
          onUpdate: updateWordmarkSheen,
        },
        1.84,
      )
      .to(wordmarkSheenGroup, { opacity: 0, duration: 0.08, ease: "none" }, 2.22);

    // =========================================================================
    // PHASE 4: 2.25s - 2.75s — Scale Forward & Seamless Transition to Hero
    // =========================================================================
    tl.call(triggerReveal, undefined, 2.25)
      .to(
        logoStage,
        {
          scale: 2.45,
          opacity: 0,
          filter: "blur(5px)",
          duration: 0.48,
          ease: "power3.in",
        },
        2.25,
      )
      .to(
        backdrop,
        {
          opacity: 0,
          duration: 0.44,
          ease: "power2.inOut",
        },
        2.30,
      );

    // Start timeline on the first clean frame so 0.00s-0.60s never skips
    const startRaf = window.requestAnimationFrame(() => {
      if (!disposed) tl.play(0);
    });

    // Strict 2.9s safety cap so total navigation-to-hero stays under 3.0s
    const watchdog = window.setTimeout(triggerDone, 2900);

    return () => {
      disposed = true;
      window.clearTimeout(watchdog);
      window.cancelAnimationFrame(startRaf);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      tl.kill();
      controller?.dispose();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="mpro9-intro"
      role="status"
      aria-label="MPRO 9 brand reveal"
      aria-live="polite"
    >
      <div ref={backdropRef} className="mpro9-intro__backdrop" aria-hidden="true">
        <div className="mpro9-intro__vignette" />
        <div ref={flashGlowRef} className="mpro9-intro__flash-glow" />
        <div ref={flashBeamRef} className="mpro9-intro__flash-beam" />
        <div ref={seamFlashRef} className="mpro9-intro__seam-flash" />
      </div>

      <canvas ref={canvasRef} className="mpro9-intro__canvas" aria-hidden="true" />

      <div
        ref={fallbackStageRef}
        className="mpro9-intro__fallback-stage"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <div ref={fallbackSculptRef} className="mpro9-intro__fallback-sculpt">
          <svg viewBox="0 0 320 380" fill="none">
            <defs>
              <linearGradient id="m9-ti-light" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="32%" stopColor="#CBD5E1" />
                <stop offset="68%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
              <linearGradient id="m9-steel-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="48%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="m9-blue-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="50%" stopColor="#2F63FF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>

            {/* Retracting industrial structural gantry beams */}
            <g data-gantry stroke="#334155" strokeWidth="5">
              <line x1="22" y1="48" x2="298" y2="48" />
              <line x1="22" y1="332" x2="298" y2="332" />
              <line x1="42" y1="24" x2="42" y2="356" />
              <line x1="278" y1="24" x2="278" y2="356" />
            </g>

            {/* Upper machined metallic ring segments of the 3D 9 */}
            <path
              data-seg
              d="M160 44 A92 92 0 0 1 252 136 L210 136 A50 50 0 0 0 160 86 Z"
              fill="url(#m9-ti-light)"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M68 136 A92 92 0 0 1 160 44 L160 86 A50 50 0 0 0 110 136 Z"
              fill="url(#m9-steel-dark)"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M160 228 A92 92 0 0 1 68 136 L110 136 A50 50 0 0 0 160 186 Z"
              fill="url(#m9-ti-light)"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M252 136 A92 92 0 0 1 160 228 L160 186 A50 50 0 0 0 210 136 Z"
              fill="url(#m9-steel-dark)"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />

            {/* Descending metallic stem & sweeping tail blocks */}
            <path
              data-seg
              d="M210 136 L252 136 L246 218 L202 208 Z"
              fill="url(#m9-ti-light)"
              stroke="#F8FAFC"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M202 208 L246 218 L216 292 L176 266 Z"
              fill="url(#m9-steel-dark)"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M176 266 L216 292 L148 338 L126 298 Z"
              fill="url(#m9-ti-light)"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <path
              data-seg
              d="M126 298 L148 338 L86 330 L96 290 Z"
              fill="url(#m9-steel-dark)"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />

            {/* Electric-blue inner optical ring + industrial amber markers */}
            <g data-optical>
              <circle cx="160" cy="136" r="46" stroke="url(#m9-blue-rim)" strokeWidth="4" />
              <rect x="78" y="132" width="18" height="7" rx="2" fill="#F59E0B" />
              <rect x="224" y="132" width="18" height="7" rx="2" fill="#F59E0B" />
              <rect x="184" y="274" width="22" height="5" rx="2" transform="rotate(-38 184 274)" fill="#F59E0B" />
            </g>
          </svg>
        </div>
      </div>

      <div className="mpro9-intro__stage">
        <div ref={logoStageRef} className="mpro9-intro__brand" aria-label="MPRO 9">
          <div className="mpro9-intro__lockup">
            <div className="mpro9-intro__emblem-wrap">
              <img
                src="/mpro9-intro-logo.png"
                alt="MPRO 9 emblem"
                className="mpro9-intro__emblem"
                draggable={false}
              />
              <div className="mpro9-intro__emblem-sheen-mask" aria-hidden="true">
                <div ref={emblemSheenRef} className="mpro9-intro__emblem-sheen" />
              </div>
            </div>

            <div className="mpro9-intro__wordmark-group" dir="ltr">
              <svg
                viewBox="0 0 218 40"
                className="mpro9-intro__wordmark"
                role="img"
                aria-label="MPRO 9"
              >
                <defs>
                  <linearGradient id="mpro9-titanium-type" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="48%" stopColor="#DCE6F2" />
                    <stop offset="100%" stopColor="#94A3B8" />
                  </linearGradient>
                  <linearGradient
                    ref={wordmarkSheenGradRef}
                    id="mpro9-wordmark-sheen"
                    x1="-45%"
                    y1="0%"
                    x2="-1%"
                    y2="18%"
                  >
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="28%" stopColor="#38BDF8" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="74%" stopColor="#F59E0B" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g fill="url(#mpro9-titanium-type)">
                  <path d="M2 38V3l19 16L40 3v35h-8.5V18.5L21 27.5l-10.5-9V38H2Z" />
                  <path d="M49 38V4h15.5c8.4 0 13.8 4.8 13.8 12s-5.4 12-13.8 12H57.5v10H49Zm8.5-17.2h6.4c3.8 0 6-1.8 6-4.8s-2.2-4.8-6-4.8h-6.4v9.6Z" />
                  <path d="M84 38V4h15.8c8.3 0 13.5 4.5 13.5 11.4 0 5.1-2.8 8.7-7.4 10.2L114.8 38h-9.6l-7.7-11.2h-5V38H84Zm8.5-18.2h6.6c3.7 0 5.8-1.6 5.8-4.4s-2.1-4.3-5.8-4.3h-6.6v8.7Z" />
                  <path d="M138.5 38.8c-10.7 0-18.3-7.4-18.3-17.8S127.8 3.2 138.5 3.2s18.3 7.4 18.3 17.8-7.6 17.8-18.3 17.8Zm0-7.7c5.8 0 9.6-4.3 9.6-10.1s-3.8-10.1-9.6-10.1-9.6 4.3-9.6 10.1 3.8 10.1 9.6 10.1Z" />
                  <path d="M189 38h-9.4l8.8-11.4c-1.4.5-3 .7-4.5.7-7.2 0-12.5-5-12.5-11.9 0-7.1 5.6-12.2 13.5-12.2 7.8 0 13.4 5.1 13.4 12.2 0 3.7-1.5 7.4-4.2 11.1L189 38Zm-4.1-17.6c3.1 0 5.2-2.1 5.2-5s-2.1-5-5.2-5-5.2 2.1-5.2 5 2.1 5 5.2 5Z" />
                </g>
                <g ref={wordmarkSheenGroupRef} fill="url(#mpro9-wordmark-sheen)">
                  <path d="M2 38V3l19 16L40 3v35h-8.5V18.5L21 27.5l-10.5-9V38H2Z" />
                  <path d="M49 38V4h15.5c8.4 0 13.8 4.8 13.8 12s-5.4 12-13.8 12H57.5v10H49Zm8.5-17.2h6.4c3.8 0 6-1.8 6-4.8s-2.2-4.8-6-4.8h-6.4v9.6Z" />
                  <path d="M84 38V4h15.8c8.3 0 13.5 4.5 13.5 11.4 0 5.1-2.8 8.7-7.4 10.2L114.8 38h-9.6l-7.7-11.2h-5V38H84Zm8.5-18.2h6.6c3.7 0 5.8-1.6 5.8-4.4s-2.1-4.3-5.8-4.3h-6.6v8.7Z" />
                  <path d="M138.5 38.8c-10.7 0-18.3-7.4-18.3-17.8S127.8 3.2 138.5 3.2s18.3 7.4 18.3 17.8-7.6 17.8-18.3 17.8Zm0-7.7c5.8 0 9.6-4.3 9.6-10.1s-3.8-10.1-9.6-10.1-9.6 4.3-9.6 10.1 3.8 10.1 9.6 10.1Z" />
                  <path d="M189 38h-9.4l8.8-11.4c-1.4.5-3 .7-4.5.7-7.2 0-12.5-5-12.5-11.9 0-7.1 5.6-12.2 13.5-12.2 7.8 0 13.4 5.1 13.4 12.2 0 3.7-1.5 7.4-4.2 11.1L189 38Zm-4.1-17.6c3.1 0 5.2-2.1 5.2-5s-2.1-5-5.2-5-5.2 2.1-5.2 5 2.1 5 5.2 5Z" />
                </g>
              </svg>
              <div className="mpro9-intro__accent-bar" aria-hidden="true" />
              <span className="mpro9-intro__tagline">ENGINEERING A CIRCULAR FUTURE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
