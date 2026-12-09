"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { useLang, useT } from "../../lib/i18n";
import { IconArrow, IconCheck } from "../Icons";

type EcosystemCard = {
  id: string;
  titleEn: string;
  titleAr: string;
  domainEn: string;
  domainAr: string;
  summaryEn: string;
  summaryAr: string;
  detailEn: string;
  detailAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  href: string;
  ctaEn: string;
  ctaAr: string;
  statusEn?: string;
  statusAr?: string;
  image: string;
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  border: string;
};

const ECOSYSTEM_CARDS: EcosystemCard[] = [
  {
    id: "wastraq",
    titleEn: "WASTRAQ",
    titleAr: "واستراك",
    domainEn: "Operations Platform",
    domainAr: "منصة العمليات",
    summaryEn: "End-to-end digital tracking from fleet collection and weighbridges to material recovery.",
    summaryAr: "تتبع رقمي متكامل من جمع الأسطول وموازين الشاحنات حتى استرداد المواد.",
    detailEn:
      "WASTRAQ replaces fragmented spreadsheets with one unified operational ledger for municipalities, waste operators, and industrial parks—linking trucks, transfer stations, sorting lines, and diversion records in real time.",
    detailAr:
      "تستبدل واستراك الجداول المتفرقة بسجل تشغيلي موحد للبلديات ومشغلي النفايات والمناطق الصناعية لربط الشاحنات ومحطات التحويل وخطوط الفرز.",
    highlightsEn: [
      "Automated weighbridge capture and manifest verification",
      "Live fleet routing, bin-fill visibility, and collection proof",
      "Unified material recovery and landfill diversion reporting",
    ],
    highlightsAr: [
      "توثيق آلي لموازين الشاحنات وسجلات النقل",
      "توجيه مباشر للأسطول وإثبات عمليات الجمع",
      "تقارير موحدة لاسترداد المواد وتقليل الطمر",
    ],
    href: "/services",
    ctaEn: "Explore WASTRAQ",
    ctaAr: "استكشف واستراك",
    image: "/images/ecosystem-wastraq.webp",
    bg: "#1342B8",
    fg: "#FFFFFF",
    muted: "rgba(255,255,255,0.82)",
    accent: "#A9D5FF",
    border: "rgba(169,213,255,0.28)",
  },
  {
    id: "robotics",
    titleEn: "Robotics & Automation",
    titleAr: "الروبوتات والأتمتة",
    domainEn: "Facility Engineering",
    domainAr: "هندسة المنشآت",
    summaryEn: "Articulated picking cells and automated sorting lines engineered for high-throughput facilities.",
    summaryAr: "خلايا التقاط روبوتية وخطوط فرز آلية مصممة لمنشآت الفرز عالية الكثافة.",
    detailEn:
      "Custom robotic cells integrate smoothly onto existing conveyor infrastructure—combining pneumatic actuation, multi-joint wrist articulation, and optical guidance to sort complex streams safely and consistently.",
    detailAr:
      "تندمج الخلايا الروبوتية بسلاسة مع السيور الناقلة القائمة عبر أذرع مفصلية ورؤية بصرية لفرز التدفقات المعقدة بأمان وثبات.",
    highlightsEn: [
      "High-speed pneumatic gripping and gentle material release",
      "Modular retrofit design for existing MRF conveyor belts",
      "Continuous diagnostics with safety-interlocked cell envelopes",
    ],
    highlightsAr: [
      "التقاط هوائي عالي السرعة وتحرير دقيق للمواد",
      "تصميم معياري يندمج مع خطوط الفرز القائمة",
      "تشخيص مستمر مع أنظمة أمان مدمجة للخلايا",
    ],
    href: "/services",
    ctaEn: "View Engineering",
    ctaAr: "عرض الهندسة",
    image: "/images/ecosystem-robotics.webp",
    bg: "#0B0E14",
    fg: "#F8FAFC",
    muted: "rgba(226,232,240,0.78)",
    accent: "#247BFF",
    border: "rgba(36,123,255,0.34)",
  },
  {
    id: "sortiva",
    titleEn: "Sortiva Vision AI",
    titleAr: "رؤية سورتيفا بالذكاء الاصطناعي",
    domainEn: "Computer Vision",
    domainAr: "الرؤية الحاسوبية",
    summaryEn: "High-speed optical classification trained across polymers, fibres, metals, and contaminants.",
    summaryAr: "تصنيف بصري فائق السرعة مدرّب على البوليمرات والألياف والمعادن والشوائب.",
    detailEn:
      "Built for real-world conveyor speeds and mixed regional waste streams, Sortiva identifies polymer grades, cardboard, metals, and moisture contamination cleanly—feeding structured counts straight back to operators.",
    detailAr:
      "صُممت سورتيفا لسرعات السيور الفعلية، حيث تميز درجات البلاستيك والكرتون والمعادن والملوثات وترسل إحصاءات دقيقة للمشغلين فوراً.",
    highlightsEn: [
      "Multi-stream detection calibrated for regional packaging mixes",
      "Live belt composition analytics and purity alerts",
      "Direct signal handoff to air-jet and robotic actuators",
    ],
    highlightsAr: [
      "كشف متعدد التدفقات معاير حسب طبيعة التغليف الإقليمية",
      "تحليلات فورية لنقاء المواد وتكوين السير",
      "توجيه مباشر لوحدات النفث الهوائي والأذرع الروبوتية",
    ],
    href: "/projects",
    ctaEn: "See Sortiva Work",
    ctaAr: "استعرض سورتيفا",
    image: "/images/ecosystem-sortiva.webp",
    bg: "#15966A",
    fg: "#FFFFFF",
    muted: "rgba(255,255,255,0.86)",
    accent: "#D9F99D",
    border: "rgba(217,249,157,0.32)",
  },
  {
    id: "karbantraq",
    titleEn: "KARBANTRAQ",
    titleAr: "كاربنتراك",
    domainEn: "Carbon Intelligence",
    domainAr: "ذكاء الكربون",
    summaryEn: "Structured emissions accounting connecting facility operations with Scope 1, 2, and 3 reporting.",
    summaryAr: "محاسبة كربونية مهيكلة تربط تشغيل المنشآت بتقارير النطاقات الثلاثة.",
    detailEn:
      "Currently in active development alongside our field software suite, KARBANTRAQ turns raw recovery, transport, and energy logs into audit-ready climate disclosures without manual spreadsheet reconciliation.",
    detailAr:
      "تُطوّر منصة كاربنتراك حالياً لتكون جزءاً من منظومتنا البرمجية الميدانية، محوّلة سجلات النقل والطاقة والاسترداد إلى تقارير مناخية جاهزة للتدقيق.",
    highlightsEn: [
      "Activity-based emissions baselines linked to live operations",
      "Transparent audit trails for Scope 1, 2, and 3 disclosures",
      "Avoided-emissions modelling from material diversion",
    ],
    highlightsAr: [
      "حساب الانبعاثات استناداً إلى بيانات التشغيل الفعلية",
      "سجلات تدقيق واضحة لنطاقات الانبعاثات الأول والثاني والثالث",
      "نمذجة الانبعاثات المتجنبة عبر تحويل النفايات",
    ],
    href: "/services",
    ctaEn: "Preview Roadmap",
    ctaAr: "استعرض المسار",
    statusEn: "In Development",
    statusAr: "قيد التطوير",
    image: "/images/ecosystem-karbantraq.webp",
    bg: "#F28C38",
    fg: "#0B0E14",
    muted: "rgba(11,14,20,0.8)",
    accent: "#FFFFFF",
    border: "rgba(11,14,20,0.22)",
  },
  {
    id: "watraq",
    titleEn: "WATRAQ Telemetry",
    titleAr: "قياس واتراك للمياه",
    domainEn: "Water & Effluent",
    domainAr: "المياه والمعالجة",
    summaryEn: "Continuous sensors and operational dashboards protecting industrial water reuse loops.",
    summaryAr: "حساسات متصلة ولوحات متابعة تحمي دورات إعادة استخدام المياه الصناعية.",
    detailEn:
      "WATRAQ brings industrial IoT monitoring to treatment plants and utility loops—tracking turbidity, flow rate, pH balance, and pump health so facilities recycle process water with full regulatory confidence.",
    detailAr:
      "يوفر واتراك مراقبة مستمرة لمحطات المعالجة عبر متابعة التدفق والعكارة ودرجة الحموضة وحالة المضخات لدعم إعادة الاستخدام الآمن للمياه.",
    highlightsEn: [
      "Continuous water-quality and discharge compliance monitoring",
      "Early anomaly alerts for pumps, membranes, and dosing",
      "Digital compliance logs for utility and facility managers",
    ],
    highlightsAr: [
      "متابعة مستمرة لجودة المياه والالتزام بمعايير التصريف",
      "تنبيهات مبكرة لأعطال المضخات والأغشية",
      "سجلات امتثال رقمية لفرق التشغيل",
    ],
    href: "/projects",
    ctaEn: "Explore WATRAQ",
    ctaAr: "استكشف واتراك",
    image: "/images/ecosystem-water.webp",
    bg: "#312E81",
    fg: "#FFFFFF",
    muted: "rgba(255,255,255,0.82)",
    accent: "#C4B5FD",
    border: "rgba(196,181,253,0.4)",
  },
  {
    id: "bioconversion",
    titleEn: "Bio-Conversion Systems",
    titleAr: "أنظمة التحويل الحيوي",
    domainEn: "Organics Recovery",
    domainAr: "استرداد المواد العضوية",
    summaryEn: "Automated climate-controlled larvae bioconversion turning food waste into protein and frass.",
    summaryAr: "معالجة حيوية مؤتمتة تحوّل نفايات الغذاء إلى بروتين وسماد عضوي عالي القيمة.",
    detailEn:
      "Instead of sending wet organics to landfill where methane forms, MPRO9 engineers climate-regulated breeding and feeding automation that transforms clean organic streams into agricultural protein and soil enhancers.",
    detailAr:
      "بدلاً من طمر المخلفات العضوية، تصمم إم برو 9 أنظمة تحكم مناخي وتغذية آلية تحوّل مخلفات الغذاء إلى بروتين زراعي ومحسنات تربة.",
    highlightsEn: [
      "Automated environmental chamber and humidity regulation",
      "Closed-loop nutrient recovery from municipal food streams",
      "Measurable methane avoidance for agricultural and retail groups",
    ],
    highlightsAr: [
      "تحكم آلي بدرجات الحرارة والرطوبة داخل غرف المعالجة",
      "استرداد مغلق للمغذيات من مخلفات الغذاء",
      "خفض ملموس لانبعاثات الميثان لقطاعات الغذاء والزراعة",
    ],
    href: "/projects",
    ctaEn: "View Bio-Systems",
    ctaAr: "عرض الأنظمة الحيوية",
    image: "/images/ecosystem-bioconversion.webp",
    bg: "#0F3D2E",
    fg: "#F8FAFC",
    muted: "rgba(226,232,240,0.82)",
    accent: "#69B85A",
    border: "rgba(105,184,90,0.32)",
  },
  {
    id: "embedded",
    titleEn: "Edge & Weighbridge IoT",
    titleAr: "إنترنت الأشياء والموازين",
    domainEn: "Field Hardware",
    domainAr: "الأجهزة الميدانية",
    summaryEn: "Rugged controllers, RFID gate readers, and sensor nodes built for outdoor climates.",
    summaryAr: "وحدات تحكم صناعية وقارئات RFID وحساسات مصممة للعمل في المناخات القاسية.",
    detailEn:
      "From weighbridge gates in high summer heat to dusty transfer stations, MPRO9 hardware bridges physical infrastructure with cloud intelligence using reliable local buffering and open protocols.",
    detailAr:
      "من بوابات الموازين في درجات الحرارة المرتفعة إلى محطات التحويل، تربط أجهزة إم برو 9 البنية الميدانية بالمنصة السحابية بثبات عالٍ.",
    highlightsEn: [
      "Weather-hardened enclosures for GCC and industrial environments",
      "Offline store-and-forward sync so no weighbridge ticket is lost",
      "Direct RFID, ANPR, and PLC sensor integration",
    ],
    highlightsAr: [
      "هياكل محمية تتحمل ظروف المناخ القاسية",
      "تخزين محلي ومزامنة تلقائية لضمان عدم فقدان أي بيانات وزن",
      "تكامل مباشر مع قارئات البطاقات والكاميرات وأنظمة PLC",
    ],
    href: "/services",
    ctaEn: "See Hardware",
    ctaAr: "استعرض الأجهزة",
    image: "/images/ecosystem-embedded.webp",
    bg: "#0E7490",
    fg: "#FFFFFF",
    muted: "rgba(255,255,255,0.84)",
    accent: "#A5F3FC",
    border: "rgba(165,243,252,0.42)",
  },
  {
    id: "advisory",
    titleEn: "EPR & Circular Advisory",
    titleAr: "استشارات الاقتصاد الدائري",
    domainEn: "Policy & Strategy",
    domainAr: "السياسات والاستراتيجية",
    summaryEn: "Designing circular strategies, feasibility models, and national-scale EPR programmes.",
    summaryAr: "تصميم استراتيجيات الاستدامة ودراسات الجدوى وبرامج مسؤولية المنتج الممتدة.",
    detailEn:
      "Technology delivers lasting change when grounded in sound policy and unit economics. Our specialists advise municipalities, free zones, and enterprise producers from masterplan architecture to commissioning.",
    detailAr:
      "تحقق التقنية أثرها الكامل عندما ترتكز على سياسات واضحة وجدوى اقتصادية متينة، لذا يرافق فريقنا البلديات والمؤسسات من التخطيط حتى التشغيل.",
    highlightsEn: [
      "Extended Producer Responsibility (EPR) programme design",
      "MRF sizing, capital planning, and diversion target roadmaps",
      "Alignment with UAE and GCC circular economy mandates",
    ],
    highlightsAr: [
      "تصميم برامج مسؤولية المنتج الممتدة",
      "دراسات السعة والتخطيط الرأسمالي لمحطات الفرز",
      "المواءمة مع أولويات الاقتصاد الدائري في الإمارات والخليج",
    ],
    href: "/about",
    ctaEn: "Meet Our Team",
    ctaAr: "تعرّف علينا",
    image: "/images/ecosystem-advisory.webp",
    bg: "#091738",
    fg: "#FFFFFF",
    muted: "rgba(219,234,254,0.8)",
    accent: "#F28C38",
    border: "rgba(242,140,56,0.34)",
  },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (p: number, s: number, e: number) => clamp01((p - s) / (e - s));
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function ImagePlaceholder({ label, className }: { label: string; className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-dashed border-white/35 bg-white/[0.04] text-[10px] font-semibold uppercase tracking-[0.12em] text-white/55 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

export default function HelixRibbonShowcase() {
  const t = useT();
  const { lang } = useLang();
  const isRtl = lang === "ar";

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const headRef = useRef<HTMLDivElement>(null);
  const explorerGridRef = useRef<HTMLDivElement>(null);
  const explorerCardsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_CARDS[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);

  const selectedCard = useMemo(
    () => ECOSYSTEM_CARDS.find((c) => c.id === selectedId) ?? ECOSYSTEM_CARDS[0],
    [selectedId],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (min-height: 651px) and (prefers-reduced-motion: no-preference)", () => {
      const root = sectionRef.current, track = trackRef.current;
      if (!root || !track) return;
      const render = (p: number) => {
        if (headRef.current) {
          const title = easeOut(seg(p, 0.08, 0.23));
          headRef.current.style.opacity = String(title);
          headRef.current.style.transform = 'perspective(900px) translateZ(' + (1-title)*220 + 'px) scale(' + (1.32-title*0.32) + ')';
          headRef.current.style.filter = 'blur(' + (1-title)*10 + 'px)';
        }
        const vw = track.clientWidth, centerIndex = (ECOSYSTEM_CARDS.length-1)/2;
        const enter = easeOut(seg(p, 0.23, 0.42)), glide = easeSine(seg(p, 0.38, 0.95));
        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const angle=(idx-centerIndex)*0.44+(glide-0.5)*4.4, cos=Math.cos(angle), sin=Math.sin(angle), radius=Math.max(410,vw*0.34);
          const tx=sin*radius,ty=(idx-centerIndex)*32*(1-glide*0.65)+Math.sin(angle*0.8)*26,tz=(cos-1)*radius*0.82-(1-enter)*260;
          el.style.width='260px'; el.style.height='330px';
          el.style.opacity=String(clamp01(0.32+(cos+0.65)*0.75)*enter);
          el.style.zIndex=String(Math.round((cos+2)*100));
          el.style.transform='translate3d('+tx+'px,'+ty+'px,'+tz+'px) rotateY('+(-angle*180/Math.PI)+'deg) rotateZ('+(sin*-8)+'deg) scale('+(lerp(0.86,1.04,(cos+1)/2)*enter)+')';
          el.style.pointerEvents=cos>-0.15 && enter>0.8?'auto':'none';
        });
      };
      const story=ScrollTrigger.create({trigger:root,start:'top 65%',end:'bottom bottom',onUpdate:self=>render(self.progress),onRefresh:self=>render(self.progress)});render(story.progress);
      const grid=explorerGridRef.current;
      if(!grid) return ()=>story.kill();
      const cardAnimations = explorerCardsRef.current.map((el,index)=>el ? gsap.fromTo(el,
        { opacity: 0, y: 34, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, delay: index * 0.07, ease: 'power3.out', paused: true,
          scrollTrigger: { trigger: grid, start: 'top 68%', once: true } }) : null);
      return ()=>{story.kill();cardAnimations.forEach(animation=>animation?.kill());if(headRef.current){headRef.current.style.opacity='';headRef.current.style.transform='';headRef.current.style.filter='';}cardRefs.current.forEach(el=>{if(el){el.style.width='';el.style.height='';el.style.opacity='';el.style.zIndex='';el.style.transform='';el.style.pointerEvents='';}});explorerCardsRef.current.forEach(el=>{if(el){el.style.transform='';el.style.zIndex='';el.style.opacity='';}});};
    });
    return ()=>media.revert();
  }, []);

  const handleSelectAndScroll = (id: string) => {
    setSelectedId(id);
    const explorer = document.getElementById("ecosystem-explorer");
    if (explorer) {
      explorer.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="helix-story" className="relative w-full">
      <div
        aria-hidden="true"
        className="h-32 w-full"
        style={{
          background:
            "linear-gradient(180deg, #FAF9F6 0%, #DFECEF 32%, #0E343D 70%, #071921 100%)",
        }}
      />

      <section
        ref={sectionRef}
        aria-label={t("Interactive Ecosystem Journey", "رحلة منظومة إم برو 9 التفاعلية")}
        className="helix-motion-story relative w-full"
        style={{
          height: reducedMotion ? "auto" : undefined,
          background:
            "radial-gradient(ellipse 80% 65% at 50% 45%, #0B2A32 0%, #071921 52%, #050B11 100%)",
        }}
      >
        <div
          ref={trackRef}
          className={
            reducedMotion
              ? "relative py-16 px-6"
              : "helix-motion-track sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden"
          }
          style={{ perspective: "1450px" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 18% 28%, rgba(21,150,106,0.16), transparent 44%), radial-gradient(circle at 82% 72%, rgba(242,140,56,0.15), transparent 44%)",
            }}
          />

          <div
            ref={headRef}
            className="pointer-events-none relative z-30 mx-auto mb-8 max-w-3xl px-6 text-center"
          >
            <h2
              className="display text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)] md:text-5xl"
              style={{ letterSpacing: "-0.025em" }}
            >
              {t(
                "One Connected World Across Every Stream.",
                "منظومة واحدة متصلة عبر كل مسارات الاستدامة."
              )}
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200 md:text-base">
              {t(
                "Keep scrolling to watch our software platforms, robotics, vision AI, water sensing, and climate intelligence roll into focus—then click any card below to open its full story.",
                "تابع التمرير لتشاهد منصاتنا البرمجية والروبوتات والرؤية الحاسوبية واستشعار المياه وذكاء الكربون تنساب أمامك، ثم انقر على أي بطاقة بالأسفل لاستعراض تفاصيلها."
              )}
            </p>
          </div>

          {reducedMotion ? (
            <div className="relative z-10 mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ECOSYSTEM_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectAndScroll(card.id)}
                  className="group flex flex-col justify-between rounded-2xl p-5 text-start transition hover:-translate-y-1"
                  style={{
                    backgroundColor: "#10282d",
                    color: "#f7fbfc",
                    border: `1px solid ${card.accent}66`,
                  }}
                >
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider opacity-75">
                      {isRtl ? card.domainAr : card.domainEn}
                    </div>
                    <ImagePlaceholder
                      label={t("Image goes here", "الصورة هنا")}
                      className="mt-3 h-28"
                    />
                    <h3 className="mt-2 text-lg font-semibold">
                      {isRtl ? card.titleAr : card.titleEn}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: card.muted }}>
                      {isRtl ? card.summaryAr : card.summaryEn}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold">
                    <span>{t("Open details", "عرض التفاصيل")}</span>
                    <IconArrow className="h-3.5 w-3.5" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div
              className="helix-motion-cards relative flex h-[370px] w-full items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              {ECOSYSTEM_CARDS.map((card, i) => (
                <button
                  key={card.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectAndScroll(card.id)}
                  aria-label={isRtl ? card.titleAr : card.titleEn}
                  className="helix-motion-card absolute flex flex-col justify-between overflow-hidden rounded-[22px] p-5 text-start shadow-2xl transition-[box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{
                    backgroundColor: card.bg,
                    color: card.fg,
                    border: `1px solid ${card.border}`,
                    transformStyle: "preserve-3d",
                    willChange: "transform, opacity",
                    boxShadow: "0 28px 60px -18px rgba(0, 0, 0, 0.58)",
                  }}
                >
                  <div className="relative z-10 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-semibold tracking-wide"
                          style={{ color: card.accent }}
                        >
                          {isRtl ? card.domainAr : card.domainEn}
                        </span>
                        {card.statusEn && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{
                              backgroundColor: "rgba(255,255,255,0.22)",
                              color: card.fg,
                            }}
                          >
                            {isRtl ? card.statusAr : card.statusEn}
                          </span>
                        )}
                      </div>
                        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                        {isRtl ? card.titleAr : card.titleEn}
                      </h3>
                      <ImagePlaceholder
                        label={t("Image goes here", "الصورة هنا")}
                        className="mt-2.5 h-24"
                      />
                      <p
                        className="mt-2 line-clamp-2 text-xs leading-relaxed"
                        style={{ color: card.muted }}
                      >
                        {isRtl ? card.summaryAr : card.summaryEn}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-current/15 pt-2.5 text-xs font-semibold">
                      <span>{t("Inspect below", "استعرض التفاصيل")}</span>
                      <IconArrow className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="ecosystem-explorer"
        className="relative w-full py-20 text-slate-900"
        style={{
          background:
            "linear-gradient(180deg, #050B11 0%, #EAF3F6 8%, #FFFFFF 24%, #F8FAFC 100%)",
        }}
      >
        <div className="wrap pt-6">
          <div className="flex flex-col justify-between gap-4 py-3 md:flex-row md:items-end">
            <div>
              <h2
                className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl"
                style={{ letterSpacing: "-0.025em" }}
              >
                {t(
                  "Select Any System to Explore in Detail.",
                  "اختر أي منظومة لاستعراض تفاصيلها الكاملة."
                )}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
                {t(
                  "Every card that rolled across the ribbon above settles here so your team can compare software, robotics, hardware, and advisory capabilities at your own pace.",
                  "كل بطاقة شاهدتها في العرض الدوّار تستقر هنا لتتمكن من مقارنة الأنظمة البرمجية والروبوتات والأجهزة الميدانية والاستشارات بكل وضوح."
                )}
              </p>
            </div>
            <Link
              href="/contact"
              className="btn btn-solid shrink-0 self-start md:self-auto"
            >
              <span>{t("Discuss Your Site", "ناقش مشروعك")}</span>
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div ref={explorerGridRef} className="ecosystem-orbit-grid relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_CARDS.map((card, index) => {
              const active = card.id === selectedCard.id;
              return (
                <button
                  key={card.id}
                  ref={el => { explorerCardsRef.current[index] = el; }}
                  type="button"
                  onClick={() => setSelectedId(card.id)}
                  className={`group flex flex-col justify-between rounded-2xl p-5 text-start transition-all duration-200 hover:-translate-y-1 ${
                    active ? "ring-2 ring-orange ring-offset-2 ring-offset-white" : ""
                  }`}
                  style={{
                    backgroundColor: card.bg,
                    color: card.fg,
                    border: `2px solid ${card.accent}B0`,
                    boxShadow: active
                      ? "0 24px 48px -16px rgba(15,23,42,0.42), inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -4px 0 rgba(0,0,0,0.3), inset 1px 0 0 rgba(255,255,255,0.16), inset -1px 0 0 rgba(0,0,0,0.2)"
                      : "0 12px 28px -16px rgba(15,23,42,0.28), inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -4px 0 rgba(0,0,0,0.28), inset 1px 0 0 rgba(255,255,255,0.13), inset -1px 0 0 rgba(0,0,0,0.18)",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: card.accent }}
                      >
                        {isRtl ? card.domainAr : card.domainEn}
                      </span>
                      {card.statusEn && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            backgroundColor: "rgba(255,255,255,0.24)",
                            color: card.fg,
                          }}
                        >
                          {isRtl ? card.statusAr : card.statusEn}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-snug">
                      {isRtl ? card.titleAr : card.titleEn}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: card.muted }}
                    >
                      {isRtl ? card.summaryAr : card.summaryEn}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-current/15 pt-3 text-xs font-semibold">
                    <span>
                      {active
                        ? t("Selected", "مختارة الآن")
                        : t("Read more", "عرض المزيد")}
                    </span>
                    <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="mx-auto mt-8 max-w-6xl overflow-hidden rounded-2xl border-2 shadow-lg"
            style={{
              backgroundColor: "#0B2A32",
              borderColor: `${selectedCard.accent}B0`,
              boxShadow: "0 32px 72px -30px rgba(0,0,0,0.86), inset 0 1px 0 rgba(255,255,255,0.34), inset 0 -5px 0 rgba(0,0,0,0.42), inset 1px 0 0 rgba(255,255,255,0.12), inset -1px 0 0 rgba(0,0,0,0.24)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="p-5 md:p-7">
                <ImagePlaceholder
                  label={t("Image goes here", "الصورة هنا")}
                  className="h-56 md:h-[420px]"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {isRtl ? selectedCard.titleAr : selectedCard.titleEn}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/75">
                  {isRtl ? selectedCard.detailAr : selectedCard.detailEn}
                </p>

                <ul className="mt-6 grid gap-3">
                  {(isRtl ? selectedCard.highlightsAr : selectedCard.highlightsEn).map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10"
                          style={{ color: selectedCard.accent }}
                        >
                          <IconCheck className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
                  <Link href={selectedCard.href} className="btn btn-solid">
                    <span>{isRtl ? selectedCard.ctaAr : selectedCard.ctaEn}</span>
                    <IconArrow className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="btn btn-ghost"
                    style={{ color: "#FFFFFF", borderColor: "rgba(255,255,255,0.35)" }}
                  >
                    <span>{t("Book a Consultation", "احجز استشارة")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
