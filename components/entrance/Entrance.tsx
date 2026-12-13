"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "../Logo";
import { PAPER_STROKES } from "../Mpro9Intro";
import { useT } from "../../lib/i18n";
import { createEntranceWorld } from "./entranceWorld";

type World = ReturnType<typeof createEntranceWorld>;
type Props = { revealed: boolean; onDiveStart: () => void; onHome: () => void; onDone: () => void };

const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(Math.max((t - a) / (b - a), 0), 1);
  return x * x * (3 - 2 * x);
};

function Words({ text, start }: { text: string; start: number }) {
  return text.split(" ").map((word, i) => (
    <span key={`${word}-${i}`} className="mpro9-entrance__word">
      <span style={{ "--i": start + i } as React.CSSProperties}>{word}</span>
    </span>
  ));
}

export default function Entrance({ revealed, onDiveStart, onHome, onDone }: Props) {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const worldRef = useRef<World | null>(null);
  const leavingRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pill = pillRef.current;
    if (!canvas || !pill) return;
    let world: World;
    try {
      world = createEntranceWorld(canvas, window.innerWidth < 768);
    } catch {
      setFallback(true);
      return;
    }
    worldRef.current = world;
    const measure = () => {
      const r = pill.getBoundingClientRect();
      world.setRect({ x: r.left, y: r.top, w: r.width, h: r.height });
    };
    measure();
    void document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(pill);
    window.addEventListener("resize", measure);
    const move = (e: PointerEvent) => world.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    window.addEventListener("pointermove", move);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", move);
      world.dispose();
      worldRef.current = null;
    };
  }, []);

  const enter = useCallback(async () => {
    if (leavingRef.current || !revealed) return;
    leavingRef.current = true;
    setLeaving(true);
    onDiveStart();
    const root = rootRef.current;
    const world = worldRef.current;
    if (!world || !root) {
      onHome();
      root?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "ease-out", fill: "forwards" });
      window.setTimeout(onDone, 700);
      return;
    }
    let home = false;
    await world.dive((k) => {
      root.style.setProperty("--paper", String(1 - smooth(0.4, 0.55, k)));
      root.style.opacity = String(1 - smooth(0.74, 1, k));
      if (!home && k > 0.72) {
        home = true;
        onHome();
      }
    });
    onDone();
  }, [revealed, onDiveStart, onHome, onDone]);

  useEffect(() => {
    if (!revealed) return;
    enterRef.current?.focus({ preventScroll: true });
    let touchY = 0;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 12) void enter();
    };
    const touchStart = (e: TouchEvent) => (touchY = e.touches[0]?.clientY ?? 0);
    const touchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (touchY - (e.touches[0]?.clientY ?? touchY) > 40) void enter();
    };
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("button") && (e.key === " " || e.key === "Enter")) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        void enter();
      }
    };
    const root = rootRef.current;
    root?.addEventListener("wheel", wheel, { passive: false });
    root?.addEventListener("touchstart", touchStart, { passive: true });
    root?.addEventListener("touchmove", touchMove, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      root?.removeEventListener("wheel", wheel);
      root?.removeEventListener("touchstart", touchStart);
      root?.removeEventListener("touchmove", touchMove);
      window.removeEventListener("keydown", key);
    };
  }, [revealed, enter]);

  return (
    <div
      ref={rootRef}
      className={`mpro9-entrance${revealed ? " is-revealed" : ""}${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mpro9-entrance-title"
    >
      <div className="mpro9-entrance__paper" aria-hidden="true">
        <svg viewBox="0 0 1440 960" preserveAspectRatio="none">
          {PAPER_STROKES.map((d, i) => (
            <path key={i} d={d} stroke="#ffffff" strokeWidth={1.3 + ((i * 7) % 25) / 10} strokeOpacity={0.58 + ((i * 3) % 27) / 100} fill="none" strokeLinecap="round" />
          ))}
        </svg>
      </div>
      <canvas ref={canvasRef} className="mpro9-entrance__world" aria-hidden="true" />

      <div className="mpro9-entrance__frame">
        <div className="mpro9-entrance__bar">
          <Logo light className="h-9 w-auto sm:h-11" />
        </div>
        <div ref={pillRef} data-entrance-pill className={`mpro9-entrance__pill${fallback ? " is-fallback" : ""}`} onClick={() => void enter()}>
          <button ref={enterRef} type="button" className="mpro9-entrance__cue" onClick={() => void enter()}>
            {t("Scroll to enter", "مرّر للدخول")}
            <svg viewBox="0 0 12 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
              <rect x="1" y="1" width="10" height="16" rx="5" />
              <path d="M6 5v3" className="mpro9-entrance__cue-dot" />
            </svg>
          </button>
        </div>
        <h1 id="mpro9-entrance-title" className="mpro9-entrance__title">
          <Words text={t("From waste", "من النفايات")} start={0} />{" "}
          <span className="mpro9-entrance__accent">
            <Words text={t("to value.", "إلى القيمة.")} start={2} />
          </span>
        </h1>
      </div>
    </div>
  );
}
