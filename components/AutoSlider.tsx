"use client";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n";

interface AutoSliderProps {
  children: React.ReactNode[];
  direction?: "left" | "right";
  speedPxPerSec?: number;
  ariaLabel?: string;
}


export default function AutoSlider({
  children,
  direction = "left",
  speedPxPerSec = 42,
  ariaLabel = "Gallery",
}: AutoSliderProps) {
  const t = useT();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const half = el.scrollWidth / 2;
      if (half > 0 && !pausedRef.current && !draggingRef.current) {
        const delta = (direction === "left" ? -1 : 1) * speedPxPerSec * dt;
        let next = offsetRef.current + delta;
        if (next <= -half) next += half;
        if (next > 0) next -= half;
        offsetRef.current = next;
        el.style.transform = `translate3d(${next}px, 0, 0)`;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [direction, speedPxPerSec]);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2 || 1;
    let next = offsetRef.current + dir * 320;
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    offsetRef.current = next;
    el.style.transform = `translate3d(${next}px, 0, 0)`;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    dragStartX.current = e.clientX;
    dragStartOffset.current = offsetRef.current;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current || !trackRef.current) return;
    const half = trackRef.current.scrollWidth / 2 || 1;
    let next = dragStartOffset.current + (e.clientX - dragStartX.current);
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    offsetRef.current = next;
    trackRef.current.style.transform = `translate3d(${next}px, 0, 0)`;
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  return (
    <div
      className="relative"
      dir="ltr"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        endDrag();
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label={t("Previous slide", "الشريحة السابقة")}
          className="border border-current/25 px-3 py-1 text-xs font-bold hover:bg-current/10"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="border border-current/25 px-3 py-1 text-xs font-semibold uppercase"
        >
          {paused ? t("Play", "تشغيل") : t("Pause", "إيقاف")}
        </button>
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label={t("Next slide", "الشريحة التالية")}
          className="border border-current/25 px-3 py-1 text-xs font-bold hover:bg-current/10"
        >
          →
        </button>
      </div>

      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
          {children.map((child, idx) => (
            <div key={`a-${idx}`} className="w-[min(82vw,22rem)] shrink-0">
              {child}
            </div>
          ))}
          {children.map((child, idx) => (
            <div key={`b-${idx}`} className="w-[min(82vw,22rem)] shrink-0" aria-hidden="true">
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
