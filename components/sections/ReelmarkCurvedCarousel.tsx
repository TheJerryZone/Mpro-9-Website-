"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import type { Project } from "../../lib/content";
import { Preview } from "../Projects";
import { Arrow } from "../ui";

export default function ReelmarkCurvedCarousel({ items }: { items: Project[] }) {
  const { lang } = useLang();
  const t = useT();
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ x: number; base: number } | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused && !dragging) {
        setOffset((prev) => (prev + dt * 0.22) % items.length);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, dragging, items.length]);

  useEffect(() => {
    const n = items.length;
    if (!n) return;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    const mobile = vw < 768;
    const stepX = mobile ? 210 : 275;

    items.forEach((_, idx) => {
      const el = panelRefs.current[idx];
      if (!el) return;
      let rel = ((idx - offset) % n + n) % n;
      if (rel > n / 2) rel -= n;

      const absRel = Math.abs(rel);
      const tx = rel * stepX;
      const tz = -absRel * absRel * (mobile ? 28 : 42);
      const rotY = Math.max(-38, Math.min(38, -rel * 13));
      const scale = Math.max(0.74, 1.06 - absRel * 0.12);
      const opacity = Math.max(0.2, 1 - absRel * 0.26);

      el.style.transform = `translate3d(${tx}px, 0px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(Math.round((n - absRel) * 10));
    });
  }, [offset, items]);

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setDragging(false);
        dragRef.current = null;
      }}
      onPointerDown={(e) => {
        setDragging(true);
        dragRef.current = { x: e.clientX, base: offset };
      }}
      onPointerMove={(e) => {
        if (!dragging || !dragRef.current) return;
        const dx = e.clientX - dragRef.current.x;
        setOffset(dragRef.current.base - dx * 0.0045);
      }}
      onPointerUp={() => {
        setDragging(false);
        dragRef.current = null;
      }}
      className={`relative flex h-[430px] w-full items-center justify-center overflow-hidden select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ perspective: "1350px", transformStyle: "preserve-3d" }}
      aria-label={t("Curved sustainability showcase carousel", "عرض دائري منحني لمشاريع الاستدامة")}
    >
      {items.map((p, idx) => (
        <a
          key={p.id}
          ref={(el) => {
            panelRefs.current[idx] = el;
          }}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          className="group absolute flex h-[360px] w-[240px] flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-charcoal/95 p-4 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.75)] transition-colors hover:border-emerald/70 sm:w-[260px]"
          style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
        >
          <div>
            <Preview p={p} className="h-44 rounded-2xl" />
            <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-lime">
              {p.kind[lang]}
            </p>
            <h3 className="mt-1 text-base font-bold text-white group-hover:text-cyan">{p.name}</h3>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-silver">{p.text[lang]}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan">
            {t("Open record", "عرض السجل")} <Arrow />
          </span>
        </a>
      ))}
    </div>
  );
}
