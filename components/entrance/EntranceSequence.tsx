"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Mpro9Intro from "../Mpro9Intro";
import { useT } from "../../lib/i18n";

export default function EntranceSequence() {
  const t = useT();
  const [active, setActive] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const finishedRef = useRef(false);

  const releaseHold = useCallback(() => {
    document.documentElement.classList.remove("mpro9-gate-hold");
    window.scrollTo(0, 0);
  }, []);

  const notifyHome = useCallback(() => {
    window.dispatchEvent(new Event("mpro9-entrance-done"));
  }, []);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.documentElement.classList.remove("mpro9-gate", "mpro9-gate-hold");
    window.dispatchEvent(new Event("mpro9-lenis-unlock"));
    setActive(false);
  }, []);

  const handleReveal = useCallback(() => {
    releaseHold();
    notifyHome();
  }, [releaseHold, notifyHome]);

  const skip = useCallback(() => {
    if (skipping || finishedRef.current) return;
    setSkipping(true);
    releaseHold();
    notifyHome();
    window.setTimeout(finish, 180);
  }, [skipping, releaseHold, notifyHome, finish]);

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("mpro9-gate", "mpro9-gate-hold");
      window.dispatchEvent(new Event("mpro9-entrance-done"));
      window.dispatchEvent(new Event("mpro9-lenis-unlock"));
      return;
    }
    if (!root.classList.contains("mpro9-gate") && !(window as Window & { __mpro9Gate?: number }).__mpro9Gate) return;
    root.classList.add("mpro9-gate", "mpro9-gate-hold");
    try {
      sessionStorage.setItem("mpro9-intro-seen", "1");
    } catch {}
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, skip]);

  if (!active) return null;

  return (
    <div className={`mpro9-gate-layer${skipping ? " is-skipping" : ""}`}>
      <Mpro9Intro onReveal={handleReveal} onDone={finish} />
      <button type="button" className="mpro9-gate-skip" onClick={skip}>
        {t("Skip intro", "تخطي المقدمة")}
      </button>
    </div>
  );
}
