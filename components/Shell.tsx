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
import EntranceSequence from "./entrance/EntranceSequence";
import Chatbot from "./Chatbot";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  const path = usePathname();
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", l); } catch {} };
  useEffect(() => { try { if (localStorage.getItem("lang") === "ar") set("ar"); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; }, [lang]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (path === "/") {
      const jump = (event: Event) => {
        const top = (event as CustomEvent<{ top?: number }>).detail?.top;
        if (typeof top === "number") window.scrollTo({ top, behavior: "smooth" });
      };
      window.addEventListener("mpro9-smooth-scroll", jump);
      return () => window.removeEventListener("mpro9-smooth-scroll", jump);
    }
    const lenis = new Lenis({ anchors: true, duration: 1.05 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    const lock = () => lenis.stop();
    const unlock = () => lenis.start();
    if (document.documentElement.classList.contains("mpro9-gate")) lenis.stop();
    const scrollTo = (event: Event) => {
      const detail = (event as CustomEvent<{ top?: number; duration?: number }>).detail;
      if (typeof detail?.top !== "number") return;
      lenis.scrollTo(detail.top, { duration: detail.duration ?? 1.1, immediate: false });
    };
    window.addEventListener("mpro9-lenis-lock", lock);
    window.addEventListener("mpro9-lenis-unlock", unlock);
    window.addEventListener("mpro9-smooth-scroll", scrollTo);
    return () => {
      window.removeEventListener("mpro9-lenis-lock", lock);
      window.removeEventListener("mpro9-lenis-unlock", unlock);
      window.removeEventListener("mpro9-smooth-scroll", scrollTo);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [path]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Blur reveals dominate scroll cost on the long home page, so they are skipped there only.
    const blur = (px: number) => (path === "/" ? {} : { filter: `blur(${px}px)` });
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").filter(el => !el.closest("[data-reveal-group], [data-choreo]")).forEach((el) =>
        gsap.from(el, { y: 24, opacity: 0, ...blur(6), duration: 0.7, ease: "power3.out", immediateRender: false, scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach(group => {
        const targets = Array.from(group.children).filter(el => el instanceof HTMLElement);
        const rows = group.dataset.revealGroup === "rows";
        gsap.from(targets, {
          x: rows ? (group.matches(":dir(rtl)") ? 28 : -28) : 0,
          y: rows ? 0 : 32, opacity: 0, stagger: rows ? 0.16 : 0.1, duration: 0.8, ease: "power3.out",
          immediateRender: false, clearProps: "transform,opacity",
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-choreo]").filter(el => !el.closest("[data-reveal-group]")).forEach((el) => {
        const mode = el.dataset.choreo;
        if (mode === "unfold") gsap.set(el, { clipPath: "inset(0 0 0% 0)" });
        const fromVars: gsap.TweenVars =
          mode === "left"
            ? { x: -56, opacity: 0, ...blur(6) }
            : mode === "right"
            ? { x: 56, opacity: 0, ...blur(6) }
            : mode === "depth"
            ? { scale: 0.9, opacity: 0, ...blur(10) }
            : mode === "unfold"
            ? { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
            : mode === "rotate"
            ? { y: 34, rotation: -3, scale: 0.96, opacity: 0, ...blur(6) }
            : { y: 36, opacity: 0, ...blur(8) };
        gsap.from(el, {
          ...fromVars,
          duration: 0.85,
          ease: "power3.out",
          clearProps: mode === "unfold" ? "clipPath,opacity" : "transform,opacity,filter",
          immediateRender: false,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      if (path === "/") {
        const home = document.querySelector<HTMLElement>("[data-home-page]");
        if (home) {
          const sections = Array.from(home.children).filter((el): el is HTMLElement => el instanceof HTMLElement);
          sections.forEach((section, index) => {
            if (index <= 1 || section.hasAttribute("data-reveal-group") || section.querySelector("[data-reveal-group]")) return;
            const variant = section.dataset.homeAnimation;
            if (variant === "journey") return;
            const targets = Array.from(section.children).filter((el): el is HTMLElement => el instanceof HTMLElement);
            if (!targets.length) return;
            const fromVars: gsap.TweenVars =
              window.innerWidth < 768 && (variant === "impact" || variant === "solutions" || variant === "journey")
                ? { y: 28, scale: 0.98 }
                : variant === "pillars"
                ? { y: 34, rotationX: -3, transformPerspective: 900, transformOrigin: "50% 0" }
                : variant === "solutions"
                ? { x: -48, rotation: -1.2 }
                : variant === "journey"
                ? { x: -34, rotationY: -6, transformPerspective: 1000, transformOrigin: "0 50%" }
                : variant === "impact"
                ? { x: 48, rotation: 1.2 }
                : variant === "insights"
                ? { y: 28, scale: 0.95, rotation: -1.8, transformOrigin: "50% 100%" }
                : { y: 24 };
            gsap.from(targets, {
              ...fromVars,
              duration: 0.7,
              stagger: targets.length > 1 ? 0.06 : 0,
              ease: "power3.out",
              clearProps: "transform,filter,transformOrigin",
              scrollTrigger: { trigger: section, start: "top 90%", once: true },
            });
          });
        }
      } else if (path !== "/about") {
        const aboutPresets: gsap.TweenVars[] = [
          { x: -56, y: 0, rotation: -3, scale: 0.96, filter: "blur(6px)" },
          { x: 56, y: 0, rotation: 3, scale: 0.96, filter: "blur(6px)" },
          { x: 0, y: 24, rotation: 0, scale: 0.9, filter: "blur(8px)" },
          { x: 0, y: 40, rotation: -2, scale: 0.95, filter: "blur(6px)" },
        ];
        const mainSections = gsap.utils.toArray<HTMLElement>("main section");
        mainSections.forEach((section, index) => {
          if (
            section.classList.contains("svc-integrated-chain") ||
            section.hasAttribute("data-reveal-group") ||
            section.querySelector("[data-service-reveal], [data-reveal-group], [data-choreo], .reveal")
          ) {
            return;
          }
          const inner = section.querySelector<HTMLElement>(".wrap, .svc-inner") ?? section;
          const targets = Array.from(inner.children).filter((el): el is HTMLElement => el instanceof HTMLElement);
          if (!targets.length) return;
          const preset = aboutPresets[index % aboutPresets.length];
          gsap.from(targets, {
            ...preset,
            opacity: 0,
            duration: 0.8,
            stagger: targets.length > 1 ? 0.08 : 0,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity,filter",
            scrollTrigger: { trigger: section, start: "top 86%", once: true },
          });
        });
      }

      const footerEl = document.querySelector<HTMLElement>("footer.footer-shell");
      if (footerEl) {
        gsap.from(footerEl.children, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: footerEl, start: "top 92%", once: true },
        });
      }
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
        <Chatbot />
        {path === "/" && <EntranceSequence />}
      </MotionConfig>
    </LangContext.Provider>
  );
}
