"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useT } from "../../lib/i18n";
import ProjectsRibbonShowcase from "../sections/ProjectsRibbonShowcase";
import { Cta } from "../ui";

const HEADER_OFFSET = 80;

export default function Work() {
  const t = useT();
  const heroRef = useRef<HTMLElement>(null);
  const circleWaveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    if (!heroRef.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = heroRef.current;
      if (!root) return;
      const copy = root.querySelector(".project-light-hero__copy");
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.fromTo(copy, { y: 28 }, { y: 0, duration: 0.75 });
      return () => {
        intro.kill();
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const wave = circleWaveRef.current;
    if (!hero || !wave) return;

    let revealTimer: number | undefined;
    let closeTimer: number | undefined;
    let raf = 0;
    let completed = false;
    let archiveRevealed = false;
    let exitedDown = false;
    let headerArmed = false;
    let pendingRadius = 0;

    const archiveTop = () => hero.offsetTop + hero.offsetHeight - HEADER_OFFSET;

    const paintRadius = () => {
      raf = 0;
      wave.style.setProperty("--circle-radius", `${pendingRadius}px`);
    };

    const setRadius = (radius: number) => {
      pendingRadius = radius;
      if (!raf) raf = requestAnimationFrame(paintRadius);
    };

    const setHeaderForScene = (on: boolean) => {
      if (on === headerArmed) return;
      headerArmed = on;
      window.dispatchEvent(new Event(on ? "mpro9-archive-ui-on" : "mpro9-archive-ui-off"));
    };

    const revealArchive = () => {
      if (archiveRevealed) return;
      archiveRevealed = true;
      window.clearTimeout(revealTimer);
      wave.classList.add("is-title-closing");
      closeTimer = window.setTimeout(() => {
        window.dispatchEvent(new Event("mpro9-lenis-lock"));
        window.scrollTo({ top: archiveTop(), left: 0, behavior: "auto" });
        window.dispatchEvent(new Event("mpro9-open-archive"));
        wave.classList.add("is-handoff");
        closeTimer = window.setTimeout(() => {
          wave.style.setProperty("--circle-radius", "0px");
          wave.classList.remove("is-title-closing", "is-circle-complete", "is-scroll-transition", "is-handoff");
        }, 560);
      }, 280);
    };

    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY;
      lastScrollY = currentY;

      if (archiveRevealed) return;
      if (exitedDown && currentY > 96) return;
      if (exitedDown && currentY <= 96) exitedDown = false;
      const travel = Math.max(560, Math.round(window.innerHeight * 0.85));
      const progress = Math.max(0, Math.min(1, (currentY - hero.offsetTop) / travel));
      const waveProgress = Math.min(1, progress / 0.48);
      const radius = Math.max(window.innerWidth, window.innerHeight) * 1.5 * waveProgress;
      setHeaderForScene(progress > 0.12);

      if (progress < 0.45) {
        if (completed) {
          completed = false;
          window.clearTimeout(revealTimer);
          wave.classList.remove("is-circle-complete");
        }
        setRadius(radius);
        wave.classList.toggle("is-scroll-transition", progress > 0.01);
        return;
      }

      if (!completed) {
        completed = true;
        wave.classList.add("is-scroll-transition", "is-circle-complete");
      }
      setRadius(Math.max(window.innerWidth, window.innerHeight) * 1.5);

      if (scrollingDown && progress >= 0.96) {
        revealArchive();
      }
    };

    const onArchiveClosed = (event: Event) => {
      const direction = (event as CustomEvent<{ direction?: number }>).detail?.direction;
      archiveRevealed = false;
      exitedDown = direction !== -1;

      if (direction === -1) {
        const travel = Math.max(560, Math.round(window.innerHeight * 0.85));
        const holdTop = hero.offsetTop + travel * 0.78;
        lastScrollY = holdTop;
        window.scrollTo({ top: holdTop, left: 0, behavior: "auto" });
        completed = true;
        wave.classList.add("is-scroll-transition", "is-circle-complete");
        setRadius(Math.max(window.innerWidth, window.innerHeight) * 1.5);
        setHeaderForScene(true);
      } else {
        completed = false;
        setHeaderForScene(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mpro9-archive-closed", onArchiveClosed);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mpro9-archive-closed", onArchiveClosed);
      window.clearTimeout(revealTimer);
      window.clearTimeout(closeTimer);
      if (raf) cancelAnimationFrame(raf);
      setHeaderForScene(false);
    };
  }, []);

  return (
    <>
      <section ref={heroRef} className="project-light-hero">
        <div className="project-light-hero__stage">
          <div className="project-light-hero__grid">
          <div className="project-light-hero__copy">
            <p className="project-light-hero__eyebrow">{t("PROJECTS / FIELD-READY SYSTEMS", "المشاريع / أنظمة جاهزة للميدان")}</p>
            <h1 className="display mt-5">{t("Proof of circular progress.", "دليل على التقدم الدائري.")}</h1>
            <p>{t("Explore the platforms, robotics and environmental intelligence systems moving from applied research into measurable operations.", "اكتشف المنصات والروبوتات وأنظمة الذكاء البيئي التي تنتقل من البحث التطبيقي إلى عمليات قابلة للقياس.")}</p>
            <div className="project-light-hero__stats" aria-label={t("Project portfolio highlights", "أبرز محفظة المشاريع")}>
              <span><strong>07</strong>{t("system tracks", "مسارات أنظمة")}</span>
              <span><strong>AI + IoT</strong>{t("connected intelligence", "ذكاء متصل")}</span>
              <span><strong>UAE → GCC</strong>{t("delivery horizon", "نطاق التنفيذ")}</span>
            </div>
          </div>
          </div>
          <div className="project-light-hero__handoff" aria-hidden="true">
            <span>SCROLL TO ENTER THE PROJECT ARCHIVE</span>
            <i />
          </div>
        </div>
      </section>

      <div ref={circleWaveRef} className="project-section-circle-wave" aria-hidden="true">
        <div className="project-section-circle-wave__content">
          <span className="project-section-circle-wave__eyebrow">MPRO9 / PROJECT ARCHIVE</span>
          <strong>Our Projects</strong>
          <span className="project-section-circle-wave__hint">08 works · scroll to explore</span>
        </div>
      </div>

      <ProjectsRibbonShowcase />
      <div id="projects-cta" className="project-cta-target">
        <Cta
          light
          title={t("Have an engineering or sustainability challenge?", "هل لديك تحدٍّ هندسي أو بيئي؟")}
          label={t("Book a Consultation", "احجز استشارة")}
          href="/contact?subject=consultation"
        />
      </div>
    </>
  );
}
