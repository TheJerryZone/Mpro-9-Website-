"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang, useT } from "../../lib/i18n";
import { useAboutMotion } from "./useAboutMotion";
import styles from "../views/About.module.css";

gsap.registerPlugin(ScrollTrigger);

type PillarItem = {
  id: string;
  num: string;
  titleEn: string;
  titleAr: string;
  detailEn: string;
  detailAr: string;
  summaryEn: string;
  summaryAr: string;
  pointsEn: string[];
  pointsAr: string[];
  metricEn: string;
  metricAr: string;
  bg: string;
  fg: string;
  accent: string;
};

const PILLARS: PillarItem[] = [
  {
    id: "circular",
    num: "01",
    titleEn: "Circular Economy",
    titleAr: "الاقتصاد الدائري",
    detailEn:
      "Through material recovery engineering, sorting automation, and feedstock traceability, we help municipalities and producers keep valuable materials circulating in the economy rather than losing them to landfill.",
    detailAr:
      "من خلال هندسة استرداد المواد وأتمتة الفرز وتتبع المواد الأولية، نساعد البلديات والمنتجين على إبقاء الموارد قيد التداول بدلاً من طمرها.",
    summaryEn: "Transforming linear waste streams into closed-loop industrial and biological resources.",
    summaryAr: "تحويل مسارات النفايات الخطية إلى موارد صناعية وحيوية مغلقة الحلقة.",
    pointsEn: ["Closed-loop polymer, fibre, and organic recovery", "Extended Producer Responsibility programme design", "Verifiable landfill diversion accounting"],
    pointsAr: ["استرداد مغلق للبوليمرات والألياف والمواد العضوية", "تصميم برامج مسؤولية المنتج الممتدة", "توثيق قابل للتحقق لنسب التحويل عن المكبات"],
    metricEn: "Closed-Loop Recovery",
    metricAr: "استرداد مغلق الحلقة",
    bg: "#123F35",
    fg: "#F3F8EE",
    accent: "#F6C453",
  },
  {
    id: "intelligence",
    num: "02",
    titleEn: "Environmental Intelligence",
    titleAr: "الذكاء البيئي",
    detailEn:
      "Platforms such as WASTRAQ and KARBANTRAQ connect weighbridges, optical vision sensors, and utility monitoring into unified operational intelligence for decision-makers.",
    detailAr:
      "تربط منصات مثل WASTRAQ وKARBANTRAQ الموازين الأرضية وحساسات الرؤية الحاسوبية بمراقبة المرافق في ذكاء تشغيلي موحد.",
    summaryEn: "Data-driven environmental monitoring, fleet telemetry, and emissions accounting.",
    summaryAr: "مراقبة بيئية قائمة على البيانات وقياس الأسطول ومحاسبة الانبعاثات.",
    pointsEn: ["Real-time facility and fleet telemetry", "Optical material stream classification", "Structured Scope 1, 2 and 3 data readiness"],
    pointsAr: ["قياس فوري للمنشآت والأسطول", "تصنيف بصري لتدفقات المواد", "جاهزية مهيكلة لبيانات النطاقات الثلاثة"],
    metricEn: "Real-Time Telemetry",
    metricAr: "قياس تشغيلي فوري",
    bg: "#103B4A",
    fg: "#E8F4FA",
    accent: "#70B9FF",
  },
  {
    id: "esg",
    num: "03",
    titleEn: "Sustainability & ESG",
    titleAr: "الاستدامة والحوكمة البيئية",
    detailEn:
      "We bridge boardroom climate commitments with operational reality—building evidence-backed ESG disclosures, CSR programmes, and UAE/GCC regulatory alignment.",
    detailAr:
      "نربط التزامات المناخ الاستراتيجية بالواقع التشغيلي عبر تقارير حوكمة بيئية موثقة وبرامج مسؤولية مجتمعية متوافقة مع معايير الإمارات والخليج.",
    summaryEn: "Practical sustainability consulting, Net Zero roadmaps, and audit-ready reporting.",
    summaryAr: "استشارات الاستدامة العملية وخرائط طريق الحياد الصفري والتقارير الجاهزة للتدقيق.",
    pointsEn: ["Corporate Net Zero and decarbonisation pathways", "ESG, CSR and sustainability reporting frameworks", "Environmental credits and carbon project advisory"],
    pointsAr: ["مسارات الحياد الصفري وخفض الانبعاثات", "أطر تقارير الاستدامة والحوكمة البيئية", "استشارات الأرصدة البيئية ومشاريع الكربون"],
    metricEn: "Audit-Ready Disclosures",
    metricAr: "إفصاحات جاهزة للتدقيق",
    bg: "#1E3A2A",
    fg: "#F1F7EC",
    accent: "#69B85A",
  },
  {
    id: "waste",
    num: "04",
    titleEn: "Smart Waste Management",
    titleAr: "إدارة النفايات الذكية",
    detailEn:
      "From RFID-equipped collection fleets and ruggedised weighbridge gates to robotic sorting cells, our systems bring measurable efficiency and transparency to daily operations.",
    detailAr:
      "من أساطيل الجمع المزودة بـ RFID وبوابات الموازين المتينة إلى خلايا الفرز الروبوتية، تضيف أنظمتنا كفاءة وشفافية قابلة للقياس.",
    summaryEn: "Connected collection, automated sorting infrastructure, and field IoT hardware.",
    summaryAr: "الجمع المتصل وبنية الفرز المؤتمتة وأجهزة إنترنت الأشياء الميدانية.",
    pointsEn: ["Automated weighbridge and manifest capture", "Robotic and optical sorting integration", "Municipal and industrial park deployments"],
    pointsAr: ["توثيق آلي للموازين وسجلات النقل", "تكامل الفرز الروبوتي والبصري", "نشر في البلديات والمناطق الصناعية"],
    metricEn: "Connected Infrastructure",
    metricAr: "بنية تحتية متصلة",
    bg: "#4A2E1C",
    fg: "#FFF1E2",
    accent: "#F28C38",
  },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function FourPillarsSequence() {
  const t = useT();
  const { lang } = useLang();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { immersive } = useAboutMotion();

  useEffect(() => {
    if (!immersive || !wrapperRef.current) return;
    const st = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        const idx = Math.min(PILLARS.length - 1, Math.round(self.progress * (PILLARS.length - 1)));
        setActiveIdx(idx);
      },
    });
    return () => st.kill();
  }, [immersive]);

  useEffect(() => {
    if (!immersive) return;
    const vw = window.innerWidth;
    const mobile = vw < 768;
    const centerPos = progress * (PILLARS.length - 1);
    const spacing = mobile ? Math.min(280, vw * 0.78) : 440;

    PILLARS.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const rel = idx - centerPos; // 0 = center, -1 = left, +1 = right
      const absRel = Math.abs(rel);

      const tx = rel * spacing;
      const tz = -absRel * (mobile ? 90 : 170);
      const rotY = Math.max(-28, Math.min(28, -rel * 16));
      const scale = lerp(1.04, 0.78, clamp01(absRel));
      const opacity = clamp01(1.12 - absRel * 0.45);

      el.style.transform = `translate3d(${tx}px, ${absRel * 10}px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(Math.round((4 - absRel) * 20));
    });
  }, [progress, immersive]);

  const jumpTo = (idx: number) => {
    if (!immersive || !wrapperRef.current) {
      setActiveIdx(idx);
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const max = wrapperRef.current.offsetHeight - window.innerHeight;
    const targetP = idx / (PILLARS.length - 1);
    window.scrollTo({ top: top + max * targetP, behavior: "smooth" });
  };

  if (!immersive) {
    return (
      <section className={`${styles.pillars} ${styles.pillarStatic} wrap border-t border-black/10`}>
        <h2 className={`${styles.pillarsTitle} display text-3xl sm:text-4xl`}>
          {t("Four Pillars of Transformation", "أربع ركائز للتحول")}
        </h2>
        <div className={`${styles.pillarStaticGrid} mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {PILLARS.map((p) => (
            <div key={p.id} className={`${styles.pillarCard} rounded-2xl p-6`} style={{ backgroundColor: p.bg, color: p.fg }}>
              <span className="font-mono text-xs font-bold" style={{ color: p.accent }}>{p.num}</span>
              <h3 className="display mt-3 text-xl">{t(p.titleEn, p.titleAr)}</h3>
              <p className="mt-2 text-sm font-semibold opacity-90">{t(p.summaryEn, p.summaryAr)}</p>
              <p className="mt-2 text-sm leading-relaxed">{t(p.detailEn, p.detailAr)}</p>
              <ul className="mt-3 space-y-1 text-xs opacity-80">
                {(lang === "ar" ? p.pointsAr : p.pointsEn).map((point) => <li key={point}>• {point}</li>)}
              </ul>
              <div className="mt-5 border-t border-white/15 pt-4 text-xs font-semibold" style={{ color: p.accent }}>
                {t(p.metricEn, p.metricAr)}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      aria-label={t("Four Pillars 3D Sequence", "تسلسل الركائز الأربع")}
      className={`${styles.pillars} relative w-full`}
      style={{ height: "250svh" }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-28 pb-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={`${styles.pillarsKicker} font-mono text-xs font-bold uppercase tracking-widest`}>
              {t("FOUR PILLARS · INTERACTIVE 3D SEQUENCE", "الركائز الأربع · تسلسل تفاعلي")}
            </span>
            <h2 className={`${styles.pillarsTitle} display mt-2 text-2xl sm:text-4xl`}>
              {t("Core Capabilities in Motion", "القدرات الأساسية في حركة متكاملة")}
            </h2>
            <p className={`${styles.pillarsIntro} mt-2 max-w-xl text-xs leading-relaxed sm:text-sm`}>
              {t(
                "Four pillars connected around one core — circular economy, environmental intelligence, ESG advisory and smart waste infrastructure.",
                "أربع ركائز مترابطة حول نواة واحدة — الاقتصاد الدائري والذكاء البيئي واستشارات الاستدامة وبنية النفايات الذكية."
              )}
            </p>
          </div>

          <div className={`${styles.pillarTabs} flex gap-1.5`} role="group" aria-label={t("Select pillar", "اختر ركيزة")}>
            {PILLARS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={activeIdx === idx}
                onClick={() => jumpTo(idx)}
                className="rounded-full border px-4 py-2 font-mono text-xs font-bold transition-all"
              >
                {p.num}
              </button>
            ))}
          </div>
        </div>

        {}
        <div
          className="relative flex flex-1 items-center justify-center"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {PILLARS.map((p, idx) => (
            <div
              key={p.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => jumpTo(idx)}
              role="button"
              tabIndex={activeIdx === idx ? 0 : -1}
              aria-label={t(p.titleEn, p.titleAr)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  jumpTo(idx);
                }
              }}
              className={`${styles.pillarCard} absolute w-[min(84vw,420px)] cursor-pointer rounded-3xl p-7 sm:p-9`}
              style={{
                backgroundColor: p.bg,
                color: p.fg,
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-bold" style={{ color: p.accent }}>
                  {t("PILLAR", "الركيزة")} {p.num}
                </span>
                <span
                  className="rounded-full border px-3 py-0.5 text-[11px] font-semibold"
                  style={{ borderColor: `${p.accent}55`, color: p.accent }}
                >
                  {t(p.metricEn, p.metricAr)}
                </span>
              </div>

              <h3 className="display mt-5 text-2xl sm:text-3xl">
                {t(p.titleEn, p.titleAr)}
              </h3>
              <p className="mt-3 text-sm font-semibold opacity-90">{t(p.summaryEn, p.summaryAr)}</p>
              <p className="mt-4 text-sm leading-relaxed sm:text-base">
                {t(p.detailEn, p.detailAr)}
              </p>
              <ul className="mt-3 space-y-1 text-xs opacity-80">
                {(lang === "ar" ? p.pointsAr : p.pointsEn).map((point) => <li key={point}>• {point}</li>)}
              </ul>

              <div className={`${styles.pillarFooter} mt-7 flex items-center gap-2 border-t pt-4`}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.accent }} />
                <span className="font-mono text-[11px]">
                  {t("Scroll or click to navigate pillars", "مرّر أو انقر للتنقل بين الركائز")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
