"use client";
import { useCallback, useEffect, useState } from "react";
import Mpro9Intro from "../Mpro9Intro";
import Entrance from "./Entrance";
import { useT } from "../../lib/i18n";

export default function EntranceSequence() {
  const t = useT();
  const [active, setActive] = useState(false);
  const [intro, setIntro] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [skipping, setSkipping] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const gate = window as Window & { __mpro9Gate?: number };
    if (!root.classList.contains("mpro9-gate") && !gate.__mpro9Gate) return;
    gate.__mpro9Gate = 0;
    root.classList.add("mpro9-gate", "mpro9-gate-hold");
    try {
      sessionStorage.setItem("mpro9-intro-seen", "1");
    } catch {}
    setActive(true);
  }, []);

  const release = useCallback(() => {
    document.documentElement.classList.remove("mpro9-gate-hold");
    window.scrollTo(0, 0);
  }, []);
  const home = useCallback(() => window.dispatchEvent(new Event("mpro9-entrance-done")), []);
  const finish = useCallback(() => {
    document.documentElement.classList.remove("mpro9-gate", "mpro9-gate-hold");
    window.dispatchEvent(new Event("mpro9-lenis-unlock"));
    setActive(false);
  }, []);
  const skip = useCallback(() => {
    if (skipping) return;
    setSkipping(true);
    release();
    home();
    window.setTimeout(finish, 480);
  }, [skipping, release, home, finish]);

  useEffect(() => {
    if (!active) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [active, skip]);

  if (!active) return null;

  return (
    <div className={`mpro9-gate-layer${skipping ? " is-skipping" : ""}`}>
      <Entrance revealed={revealed} onDiveStart={release} onHome={home} onDone={finish} />
      {intro && <Mpro9Intro onReveal={() => setRevealed(true)} onDone={() => setIntro(false)} />}
      <button type="button" className="mpro9-gate-skip" onClick={skip}>
        {t("Skip intro", "تخطي المقدمة")}
      </button>
    </div>
  );
}
