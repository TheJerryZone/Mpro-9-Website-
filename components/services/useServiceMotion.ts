"use client";
import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useServiceMotion(rootRef: RefObject<HTMLElement | null>, dependency?: string) {
  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        let heroOrder = 0;
        gsap.utils.toArray<HTMLElement>("[data-service-reveal]").filter((el) => el.closest(".svc") === rootRef.current).forEach((el) => {
          const mode = el.dataset.serviceReveal;
          const hero = el.closest(".svc-hero, .svc-detail-hero");
          gsap.from(el, {
            y: mode === "left" || mode === "right" ? 0 : 24,
            x: mode === "left" ? -30 : mode === "right" ? 30 : 0,
            scale: mode === "depth" ? 0.97 : 1,
            opacity: 0,
            filter: mode === "heading" ? "blur(5px)" : "blur(0px)",
            duration: hero ? 0.9 : 0.7,
            delay: hero ? heroOrder++ * 0.1 : Math.min(Number(el.dataset.serviceOrder ?? 0) * 0.09, 0.54),
            ease: "power3.out",
            immediateRender: !!hero,
            clearProps: "transform,opacity,filter",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-service-line]").filter((el) => el.closest(".svc") === rootRef.current).forEach((el) => {
          gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 1, immediateRender: false,
            scrollTrigger: { trigger: el.parentElement, start: "top 85%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>(".svc > .svc-section").filter((el) => el.closest(".svc") === rootRef.current).forEach((section) => {
          gsap.from(section, {
            y: 22,
            opacity: 0.35,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
        });
      }, rootRef.current!);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, [rootRef, dependency]);
}
