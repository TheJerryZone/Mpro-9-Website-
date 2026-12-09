"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Lang, LangContext } from "../lib/i18n";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  const path = usePathname();
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", l); } catch {} };
  useEffect(() => { try { if (localStorage.getItem("lang") === "ar") set("ar"); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; }, [lang]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [path]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").filter(el => !el.closest("[data-reveal-group], [data-choreo]")).forEach((el) =>
        gsap.from(el, { y: 24, opacity: 0, filter: "blur(6px)", duration: 0.7, ease: "power3.out", immediateRender: false, scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach(group => {
        const targets = Array.from(group.children).filter(el => el instanceof HTMLElement);
        gsap.from(targets, { y: 42, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: group, start: "top 85%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-choreo]").filter(el => !el.closest("[data-reveal-group]")).forEach((el) => {
        const mode = el.dataset.choreo;
        const fromVars: gsap.TweenVars =
          mode === "left"
            ? { x: -56, opacity: 0, filter: "blur(6px)" }
            : mode === "right"
            ? { x: 56, opacity: 0, filter: "blur(6px)" }
            : mode === "depth"
            ? { scale: 0.9, opacity: 0, filter: "blur(10px)" }
            : mode === "rotate"
            ? { y: 34, rotation: -3, scale: 0.96, opacity: 0, filter: "blur(6px)" }
            : { y: 36, opacity: 0, filter: "blur(8px)" };
        gsap.from(el, {
          ...fromVars,
          duration: 0.85,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    const id = setTimeout(refresh, 300);
    const fontsReady = document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => { clearTimeout(id); void fontsReady; ctx.revert(); };
  }, [path, lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <MotionConfig reducedMotion="user">
        <Nav />
        <main>{children}</main>
        <Footer />
      </MotionConfig>
    </LangContext.Provider>
  );
}
