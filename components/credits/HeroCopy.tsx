"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CREDITS, CREDITS_HREF, CreditIcon } from "./data";

export function CreditTabs({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  return (
    <div
      className="hx-tabs"
      role="tablist"
      aria-label="Environmental credits"
      onKeyDown={(e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = (active + step + CREDITS.length) % CREDITS.length;
        (e.currentTarget.children[next] as HTMLElement).focus();
        onPick(next);
      }}
    >
      {CREDITS.map((c, i) => (
        <button
          key={c.name}
          type="button"
          role="tab"
          aria-selected={i === active}
          tabIndex={i === active ? 0 : -1}
          style={{ "--c": c.color, "--n": i } as CSSProperties}
          onClick={() => onPick(i)}
        >
          <i><b /></i>
          <span><CreditIcon paths={c.icon} />{c.name}</span>
        </button>
      ))}
    </div>
  );
}

export function CreditCopy({ active, className = "" }: { active: number; className?: string }) {
  const c = CREDITS[active];
  return (
    <div className={`hx-copy ${className}`} style={{ "--c": c.color } as CSSProperties}>
      <div className="hjp-brand"><i aria-hidden="true" />MPRO9</div>
      <h1 className="hx-h1">Engineering a <span>Sustainable Future</span></h1>
      <div key={c.name} className="hx-credit" aria-live="polite">
        <p className="hx-credit__name">
          {`${c.name} Credits`.split("").map((ch, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>{ch === " " ? "\u00a0" : ch}</span>
          ))}
        </p>
        <p className="hx-credit__text">{c.text} <b>{c.unit}</b></p>
      </div>
      <div className="hjp-actions">
        <Link href={CREDITS_HREF} className="hjp-btn hjp-btn--primary">Explore Credits</Link>
        <Link href="/services/sustainability-solutions" className="hjp-btn hjp-btn--ghost">Our Solutions</Link>
      </div>
    </div>
  );
}
