"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLang, useT } from "../../lib/i18n";
import { projects } from "../../lib/content";
import ProjectsRibbonShowcase from "../sections/ProjectsRibbonShowcase";
import { Arrow, Cta, H, Hero, Section } from "../ui";

const PROJECT_TRACKS = [
  { id: "all", en: "All Work & Concepts", ar: "كل المشاريع والمفاهيم" },
  { id: "municipal", en: "Municipal Sustainability", ar: "الاستدامة البلدية" },
  { id: "smart", en: "Smart Waste Management", ar: "إدارة النفايات الذكية" },
  { id: "recovery", en: "Material Recovery Infrastructure", ar: "البنية التحتية للاسترداد" },
  { id: "epr", en: "EPR & Traceability", ar: "مسؤولية المنتج والتتبع" },
  { id: "netzero", en: "Corporate Net Zero", ar: "الحياد الصفري للشركات" },
  { id: "env", en: "Environmental Intelligence", ar: "الذكاء البيئي" },
  { id: "digital", en: "Digital Sustainability Platforms", ar: "المنصات الرقمية المستدامة" },
] as const;

const TRACK_MAP: Record<string, string[]> = {
  municipal: ["wastraq", "namma", "watraq"],
  smart: ["wastraq", "sortiva", "pet", "bagflow"],
  recovery: ["robotic-arm", "segregation", "bsf", "tech-park"],
  epr: ["wastraq", "tech-park", "sortiva", "mudratraq"],
  netzero: ["karbantraq", "carbon-capture"],
  env: ["wastraq", "karbantraq", "watraq", "carbon-capture"],
  digital: ["wastraq", "karbantraq", "scanstory", "webpro9", "mudratraq", "ingeniouspark", "sirmv"],
};

export default function Work() {
  const { lang } = useLang();
  const t = useT();
  const [track, setTrack] = useState<string>("all");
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
      intro
        .fromTo(
          copy,
          { y: 28 },
          { y: 0, duration: 0.75 }
        );
      return () => {
        intro.kill();
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    const explorer = document.getElementById("portfolio-explorer");
    if (!explorer) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        explorer.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.16 });
    observer.observe(explorer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const wave = circleWaveRef.current;
    if (!hero || !wave) return;

    let revealTimer: number | undefined;
    let closeTimer: number | undefined;
    let completed = false;
    let archiveRevealed = false;
    let titleReadyAt = 0;
    const revealArchive = () => {
      if (archiveRevealed) return;
      archiveRevealed = true;
      window.clearTimeout(revealTimer);
      wave.classList.add("is-title-closing");
      closeTimer = window.setTimeout(() => {
        const archiveTop = hero.offsetTop + hero.offsetHeight;
        window.dispatchEvent(new Event("mpro9-open-archive"));
        window.scrollTo({ top: archiveTop, left: 0, behavior: "auto" });
        requestAnimationFrame(() => {
          wave.style.setProperty("--circle-radius", "0px");
          wave.classList.remove("is-title-closing", "is-circle-complete", "is-scroll-transition");
        });
      }, 320);
    };
    const onScroll = () => {
      const travel = Math.max(180, Math.min(320, window.innerHeight * 0.34));
      const progress = Math.max(0, Math.min(1, (window.scrollY - hero.offsetTop) / travel));
      const radius = Math.max(window.innerWidth, window.innerHeight) * 1.5 * progress;
      if (progress < 0.99) {
        completed = false;
        archiveRevealed = false;
        titleReadyAt = 0;
        window.clearTimeout(revealTimer);
        window.clearTimeout(closeTimer);
        wave.classList.remove("is-circle-complete");
        wave.style.setProperty("--circle-radius", `${radius}px`);
        if (progress > 0.01) wave.classList.add("is-scroll-transition");
        else wave.classList.remove("is-scroll-transition");
      } else if (!completed) {
        completed = true;
        wave.style.setProperty("--circle-radius", `${radius}px`);
        wave.classList.add("is-scroll-transition");
        revealTimer = window.setTimeout(() => {
          wave.classList.add("is-circle-complete");
          titleReadyAt = performance.now();
        }, 260);
      } else if (!archiveRevealed && wave.classList.contains("is-circle-complete") && performance.now() - titleReadyAt > 1200) {
        revealArchive();
      }
    };
    const onWheel = () => {
      if (completed && !archiveRevealed && wave.classList.contains("is-circle-complete") && performance.now() - titleReadyAt > 1200) revealArchive();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.clearTimeout(revealTimer);
      window.clearTimeout(closeTimer);
    };
  }, []);

  const shown =
    track === "all"
      ? projects
      : projects.filter((p) => TRACK_MAP[track]?.includes(p.id));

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

      <Section id="portfolio-explorer" tone="charcoal" className="portfolio-explorer-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan">
              {t("Portfolio Explorer", "مستكشف المشاريع")}
            </p>
            <H className="h3 mt-2">{t("Categorised by Environmental Impact Track.", "مصنفة حسب مسار الأثر البيئي.")}</H>
          </div>
          <p className="max-w-md text-xs text-silver">
            {t(
              "Note: Upcoming platforms (KARBANTRAQ) and research/concept initiatives (Sortiva AI, Sustainable Tech Park) are explicitly labelled below.",
              "ملاحظة: المنصات القادمة (KARBANTRAQ) والمفاهيم البحثية موضحة صراحة أدناه."
            )}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t("Filter by track", "تصفية حسب المسار")}>
          {PROJECT_TRACKS.map((tr) => {
            const on = track === tr.id;
            return (
              <button
                key={tr.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTrack(tr.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  on
                    ? "border-orange bg-orange text-ink font-bold shadow-sm"
                    : "border-white/15 bg-white/[0.03] text-silver hover:border-white/35 hover:text-paper"
                }`}
              >
                {tr[lang]}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => {
            const isConceptOrDev =
              p.id === "karbantraq" || p.id === "sortiva" || p.id === "tech-park";
            return (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-ink p-4 transition-all hover:border-cyan/60 hover:-translate-y-0.5"
              >
                <div>
                  <div className="project-image-placeholder grid h-28 place-items-center rounded-xl border border-dashed border-royal-blue/50 bg-royal-blue/10 px-3 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-royal-blue">
                    {t("Image / logo to be inserted", "سيتم إدراج الصورة / الشعار")}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-lime">{p.kind[lang]}</span>
                    {isConceptOrDev && (
                      <span className="rounded-full bg-amber/20 px-2.5 py-0.5 text-[10px] font-bold text-amber">
                        {p.id === "karbantraq" ? "UNDER DEVELOPMENT" : "DEMONSTRATION CONCEPT"}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-paper group-hover:text-royal-blue">{p.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-silver">{p.text[lang]}</p>

                  {p.problem && p.solution && (
                    <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-[11px]">
                      <p className="text-silver">
                        <strong className="text-orange">{t("Challenge:", "التحدي:")}</strong> {p.problem[lang]}
                      </p>
                      <p className="text-titanium">
                        <strong className="text-lime">{t("Approach:", "الحل:")}</strong> {p.solution[lang]}
                      </p>
                    </div>
                  )}

                  {p.techStack && (
                    <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
                      {p.techStack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-silver">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-royal-blue">
                  <span>{t("Open verified record", "عرض السجل الموثق")}</span>
                  <Arrow />
                </div>
              </a>
            );
          })}
        </div>
      </Section>

      <Cta
        light
        title={t("Have an engineering or sustainability challenge?", "هل لديك تحدٍّ هندسي أو بيئي؟")}
        label={t("Book a Consultation", "احجز استشارة")}
        href="/contact?subject=consultation"
      />
    </>
  );
}
