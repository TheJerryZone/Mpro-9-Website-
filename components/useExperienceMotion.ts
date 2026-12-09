"use client";
import { useEffect, useState, type RefObject } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}


export function useViewportAutoplay<T extends HTMLElement>(ref: RefObject<T | null>, enabled: boolean, advance: () => void, interval = 4200) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(ref.current);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility); onVisibility();
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, [ref]);
  const running = enabled && visible && tabVisible && !reduced;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(advance, interval);
    return () => window.clearInterval(timer);
  }, [advance, interval, running]);
  return { running, reduced };
}
