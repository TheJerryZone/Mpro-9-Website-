"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CREDITS } from "./data";
import { CreditCopy, CreditTabs } from "./HeroCopy";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const UNITS = ["MWH", "TONNES", "TCO2E", "KL"];
const WIDTH = 7;
const LABELS = ["Credit", "Class", "Unit"];
const PHOTOS = ["Solar & wind", "AI sorting line", "Blue carbon", "Water reuse"];
const photo = (name: string, shape: string) => `url(/credits/${name.toLowerCase()}-${shape}.webp)`;

function Flap({ ch, delay }: { ch: string; delay: number }) {
  const [shown, setShown] = useState(" ");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(ch);
      return;
    }
    const steps = 4 + Math.floor(Math.random() * 6);
    let n = 0;
    let id = setTimeout(function tick() {
      n += 1;
      setShown(n >= steps ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      if (n < steps) id = setTimeout(tick, 62);
    }, delay);
    return () => clearTimeout(id);
  }, [ch, delay]);
  return (
    <span className="hf-cell">
      <span key={shown} className="hf-ch">{shown === " " ? "\u00a0" : shown}</span>
    </span>
  );
}

export default function FlapHero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const range = box.height - innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -box.top / range)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      setActive(Math.min(CREDITS.length - 1, Math.floor(p * CREDITS.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const range = el.offsetHeight - innerHeight;
    const top = el.getBoundingClientRect().top + scrollY + ((i + 0.5) / CREDITS.length) * range;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };
  const c = CREDITS[active];
  const rows = [c.name.toUpperCase(), "CREDITS", UNITS[active]];
  return (
    <section ref={ref} className="hx hx--flap" aria-label="MPRO 9 environmental credits" style={{ "--c": c.color } as CSSProperties}>
      <div className="hx-pin">
        <div className="hf-bg" aria-hidden="true">
          <i
            key={active}
            style={{ "--wide": photo(c.name, "wide-bg"), "--tall": photo(c.name, "tall-bg") } as CSSProperties}
          />
        </div>
        <i className="hf-glow" aria-hidden="true" />
        <div className="hx-stage" aria-hidden="true">
          <div className="hf-board">
            <div className="hf-head">
              <span>MPRO9 · Credit Desk</span>
              <span><i />Live</span>
            </div>
            <div className="hf-photo">
              {CREDITS.map((x, i) => (
                <i key={x.name} className={i === active ? "is-on" : undefined} style={{ backgroundImage: photo(x.name, "wide") }} />
              ))}
              <span>Gate {String(active + 1).padStart(2, "0")} · {PHOTOS[active]}</span>
            </div>
            {rows.map((text, r) => (
              <div key={r} className={`hf-row hf-row--${r}`}>
                <span className="hf-label">{LABELS[r]}</span>
                <span className="hf-cells">
                  {text.padEnd(WIDTH).slice(0, WIDTH).split("").map((ch, i) => (
                    <Flap key={i} ch={ch} delay={r * 140 + i * 55} />
                  ))}
                </span>
              </div>
            ))}
            <div className="hf-foot">
              {CREDITS.map((x, i) => (
                <i key={x.name} className={i === active ? "is-on" : undefined} style={{ "--c": x.color } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>
        <i className="hx-shade" aria-hidden="true" />
        <CreditCopy active={active} />
        <CreditTabs active={active} onPick={pick} />
      </div>
    </section>
  );
}
