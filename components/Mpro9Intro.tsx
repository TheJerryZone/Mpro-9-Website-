"use client";

import { useEffect, useRef, useState } from "react";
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
  const fallbackNineRef = useRef<HTMLDivElement>(null);
  const logoStageRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const canvas = canvasRef.current;
    const flashBeam = flashBeamRef.current;
    const flashGlow = flashGlowRef.current;
    const seamFlash = seamFlashRef.current;
    const logoStage = logoStageRef.current;
    const sheen = sheenRef.current;

    if (!root || !backdrop || !canvas || !flashBeam || !flashGlow || !seamFlash || !logoStage || !sheen) {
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
      setWebglFallback(true);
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
    gsap.set(logoStage, { opacity: 0, scale: 0.84, filter: "blur(8px)" });
    gsap.set(sheen, { xPercent: -145, opacity: 0 });

    // =========================================================================
    // PHASE 1: 0.00s - 0.60s — Blackout -> Electric-Blue Flash -> Metallic Structure
    // =========================================================================
    tl.to(flashBeam, { opacity: 1, scaleX: 1.25, xPercent: 8, duration: 0.18, ease: "expo.out" }, 0.03)
      .to(flashBeam, { opacity: 0, scaleY: 0.25, xPercent: 45, duration: 0.24, ease: "power2.in" }, 0.18)
      .to(flashGlow, { opacity: 0.92, xPercent: 0, duration: 0.22, ease: "power3.out" }, 0.05)
      .to(flashGlow, { opacity: 0.16, xPercent: 35, duration: 0.34, ease: "power2.out" }, 0.26)
      .to(canvas, { opacity: 1, scale: 1, duration: 0.28, ease: "power3.out" }, 0.06);

    if (controller) {
      const s = controller.state;
      // 0.00s - 0.60s: Electric-blue light sweeps across industrial structure
      tl.to(s, { flashX: 6.8, duration: 0.54, ease: "power2.inOut" }, 0.04)
        .to(s, { flashIntensity: 1.65, duration: 0.16, ease: "expo.out" }, 0.04)
        .to(s, { flashIntensity: 0.35, duration: 0.38, ease: "power2.out" }, 0.20)
        .to(s, { ambientLevel: 0.42, duration: 0.44, ease: "power2.out" }, 0.08)
        .to(
          s,
          {
            camX: -0.95,
            camY: -0.24,
            camZ: isMobile ? 7.3 : 5.95,
            camRoll: -0.05,
            duration: 0.55,
            ease: "expo.out",
          },
          0.05,
        );

      // =======================================================================
      // PHASE 2: 0.60s - 1.50s — Mechanical Transformation -> 3D Number 9
      // =======================================================================
      tl.to(s, { assemble: 1, duration: 0.84, ease: "power3.inOut" }, 0.60)
        .to(
          s,
          {
            camX: 0,
            camY: -0.1,
            camZ: isMobile ? 6.45 : 5.35,
            camRoll: 0,
            lookX: 0,
            lookY: -0.1,
            duration: 0.86,
            ease: "power4.inOut",
          },
          0.60,
        )
        .to(s, { sweepX: 6.4, duration: 0.82, ease: "power2.inOut" }, 0.68)
        .to(s, { lockPulse: 1, amberPulse: 1, duration: 0.11, ease: "expo.out" }, 1.34)
        .to(s, { lockPulse: 0.18, amberPulse: 0.22, duration: 0.16, ease: "power2.out" }, 1.44)
        .to(s, { camZ: isMobile ? 6.22 : 5.14, duration: 0.08, ease: "power2.out" }, 1.36)
        .to(s, { camZ: isMobile ? 6.4 : 5.32, duration: 0.10, ease: "power2.inOut" }, 1.44);

      // =======================================================================
      // PHASE 3: 1.50s - 2.30s — 3D 9 -> Official MPRO 9 Logo + Metallic Sweep
      // =======================================================================
      tl.to(s, { morphToLogo: 1, duration: 0.36, ease: "power3.in" }, 1.50);
    } else if (fallbackNineRef.current) {
      // Crisp metallic 2D/3D fallback when WebGL is unavailable
      gsap.set(fallbackNineRef.current, { opacity: 0, scale: 1.32, rotation: -12 });
      tl.to(fallbackNineRef.current, { opacity: 1, scale: 1, rotation: 0, duration: 0.78, ease: "power4.out" }, 0.56)
        .to(fallbackNineRef.current, { opacity: 0, scale: 0.76, duration: 0.3, ease: "power3.in" }, 1.50);
    }

    // Handoff seam flash + Official MPRO 9 Logo reveal (1.50s - 2.30s)
    tl.to(canvas, { opacity: 0, scale: 0.9, duration: 0.22, ease: "power3.in" }, 1.48)
      .to(seamFlash, { opacity: 0.95, scaleY: 1.1, scaleX: 1, duration: 0.12, ease: "expo.out" }, 1.50)
      .to(seamFlash, { opacity: 0, scaleY: 1.45, scaleX: 0.25, duration: 0.2, ease: "power2.in" }, 1.62)
      .to(
        logoStage,
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.3,
          ease: "expo.out",
        },
        1.64,
      )
      // Premium metallic light sweep across the official MPRO 9 logo
      .to(sheen, { opacity: 1, duration: 0.06, ease: "none" }, 1.80)
      .to(sheen, { xPercent: 165, duration: 0.48, ease: "power2.inOut" }, 1.80)
      .to(sheen, { opacity: 0, duration: 0.08, ease: "none" }, 2.22);

    // =========================================================================
    // PHASE 4: 2.30s - 2.95s — Scale Forward & Seamless Transition to Hero
    // =========================================================================
    tl.call(triggerReveal, undefined, 2.30)
      .to(
        logoStage,
        {
          scale: 2.45,
          opacity: 0,
          filter: "blur(6px)",
          duration: 0.62,
          ease: "power3.in",
        },
        2.30,
      )
      .to(
        backdrop,
        {
          opacity: 0,
          duration: 0.56,
          ease: "power2.inOut",
        },
        2.36,
      );

    // Start timeline on the first clean post-compile frame so 0.00s-0.60s never skips
    const startRaf = window.requestAnimationFrame(() => {
      if (!disposed) tl.play(0);
    });

    // Hard safety cap so users are never delayed even if rAF is throttled
    const watchdog = window.setTimeout(triggerDone, 3300);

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

      {webglFallback && (
        <div ref={fallbackNineRef} className="mpro9-intro__fallback-nine" aria-hidden="true">
          <svg viewBox="0 0 220 280" fill="none">
            <defs>
              <linearGradient id="mpro9-metal-9" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="45%" stopColor="#94A3B8" />
                <stop offset="72%" stopColor="#2F63FF" />
                <stop offset="100%" stopColor="#D2DBE6" />
              </linearGradient>
            </defs>
            <path
              d="M110 24C61 24 26 58 26 105c0 46 34 79 81 79 18 0 34-5 47-14l-52 86h54l44-76c11-20 18-45 18-75 0-48-42-81-108-81Zm0 118c-22 0-38-15-38-37s16-38 38-38 38 16 38 38-16 37-38 37Z"
              fill="url(#mpro9-metal-9)"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      )}

      <div className="mpro9-intro__stage">
        <div ref={logoStageRef} className="mpro9-intro__brand" aria-label="MPRO 9">
          <div className="mpro9-intro__lockup">
            <img
              src="/mpro9-intro-logo.png"
              alt="MPRO 9 emblem"
              className="mpro9-intro__emblem"
              draggable={false}
            />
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
                </defs>
                <g fill="url(#mpro9-titanium-type)">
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

          <div className="mpro9-intro__sheen-mask" aria-hidden="true">
            <div ref={sheenRef} className="mpro9-intro__sheen" />
          </div>
        </div>
      </div>
    </div>
  );
}
