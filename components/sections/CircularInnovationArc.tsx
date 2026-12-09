"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "../../lib/i18n";
import { IconArrow, IconCheck } from "../Icons";
import { useAboutMotion } from "./useAboutMotion";
import styles from "../views/About.module.css";

type ArcCard = {
  id: string;
  num: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  detailEn: string;
  detailAr: string;
  pointsEn: string[];
  pointsAr: string[];
  accent: string;
};

const ARC_CARDS: ArcCard[] = [
  {
    id: "circular",
    num: "01",
    titleEn: "Circular Economy",
    titleAr: "الاقتصاد الدائري",
    summaryEn: "Transforming linear waste streams into closed-loop industrial and biological resources.",
    summaryAr: "تحويل مسارات النفايات الخطية إلى موارد صناعية وحيوية مغلقة الحلقة.",
    detailEn:
      "Through material recovery engineering, sorting automation, and feedstock traceability, we help municipalities and producers keep valuable materials circulating in the economy rather than losing them to landfill.",
    detailAr:
      "من خلال هندسة استرداد المواد وأتمتة الفرز وتتبع المواد الأولية، نساعد البلديات والمنتجين على إبقاء الموارد قيد التداول بدلاً من طمرها.",
    pointsEn: [
      "Closed-loop polymer, fibre, and organic recovery",
      "Extended Producer Responsibility (EPR) programme design",
      "Verifiable landfill diversion accounting",
    ],
    pointsAr: [
      "استرداد مغلق للبوليمرات والألياف والمواد العضوية",
      "تصميم برامج مسؤولية المنتج الممتدة (EPR)",
      "توثيق قابل للتحقق لنسب التحويل عن المكبات",
    ],
    accent: "#137452",
  },
  {
    id: "intelligence",
    num: "02",
    titleEn: "Environmental Intelligence",
    titleAr: "الذكاء البيئي",
    summaryEn: "Data-driven environmental monitoring, fleet telemetry, and emissions accounting.",
    summaryAr: "مراقبة بيئية قائمة على البيانات وقياس الأسطول ومحاسبة الانبعاثات.",
    detailEn:
      "Platforms such as WASTRAQ and KARBANTRAQ connect weighbridges, optical vision sensors, and utility monitoring into unified operational intelligence for decision-makers.",
    detailAr:
      "تربط منصات مثل WASTRAQ وKARBANTRAQ الموازين الأرضية وحساسات الرؤية الحاسوبية بمراقبة المرافق في ذكاء تشغيلي موحد.",
    pointsEn: [
      "Real-time facility & fleet telemetry",
      "Optical material stream classification",
      "Structured Scope 1, 2 & 3 data readiness",
    ],
    pointsAr: [
      "قياس فوري للمنشآت والأسطول",
      "تصنيف بصري لتدفقات المواد",
      "جاهزية مهيكلة لبيانات النطاقات الثلاثة",
    ],
    accent: "#166A9E",
  },
  {
    id: "esg",
    num: "03",
    titleEn: "Sustainability & ESG",
    titleAr: "الاستدامة والحوكمة البيئية",
    summaryEn: "Practical sustainability consulting, Net Zero roadmaps, and audit-ready reporting.",
    summaryAr: "استشارات الاستدامة العملية وخرائط طريق الحياد الصفري والتقارير الجاهزة للتدقيق.",
    detailEn:
      "We bridge boardroom climate commitments with operational reality—building evidence-backed ESG disclosures, CSR programmes, and UAE/GCC regulatory alignment.",
    detailAr:
      "نربط التزامات المناخ الاستراتيجية بالواقع التشغيلي عبر تقارير حوكمة بيئية موثقة وبرامج مسؤولية مجتمعية متوافقة مع معايير الإمارات والخليج.",
    pointsEn: [
      "Corporate Net Zero & decarbonisation pathways",
      "ESG, CSR & sustainability reporting frameworks",
      "Environmental credits & carbon project advisory",
    ],
    pointsAr: [
      "مسارات الحياد الصفري وخفض الانبعاثات",
      "أطر تقارير الاستدامة والحوكمة البيئية",
      "استشارات الأرصدة البيئية ومشاريع الكربون",
    ],
    accent: "#476C35",
  },
  {
    id: "waste",
    num: "04",
    titleEn: "Smart Waste Management",
    titleAr: "إدارة النفايات الذكية",
    summaryEn: "Connected collection, automated sorting infrastructure, and field IoT hardware.",
    summaryAr: "الجمع المتصل وبنية الفرز المؤتمتة وأجهزة إنترنت الأشياء الميدانية.",
    detailEn:
      "From RFID-equipped collection fleets and ruggedised weighbridge gates to robotic sorting cells, our systems bring measurable efficiency and transparency to daily operations.",
    detailAr:
      "من أساطيل الجمع المزودة بـ RFID وبوابات الموازين المتينة إلى خلايا الفرز الروبوتية، تضيف أنظمتنا كفاءة وشفافية قابلة للقياس.",
    pointsEn: [
      "Automated weighbridge & manifest capture",
      "Robotic & optical sorting integration",
      "Municipal and industrial park deployments",
    ],
    pointsAr: [
      "توثيق آلي للموازين وسجلات النقل",
      "تكامل الفرز الروبوتي والبصري",
      "نشر في البلديات والمناطق الصناعية",
    ],
    accent: "#9E5220",
  },
];

export default function CircularInnovationArc() {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ArcCard | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const { reducedMotion, immersive } = useAboutMotion();

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.querySelector<HTMLButtonElement>("button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelected(null);
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea, [tabindex='0']"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [selected]);

  useEffect(() => {
    if (!immersive) return;
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const w = host.clientWidth || 640;
    const h = host.clientHeight || 360;
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.set(0, 1.4, 8.2);
    camera.lookAt(0, 0.4, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.setClearColor("#E7F3FF", 0);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#F6FBFF", "#B7CFDE", 2.0));
    const key = new THREE.DirectionalLight("#FFFFFF", 1.8);
    key.position.set(4, 6, 5);
    scene.add(key);

    const tealLight = new THREE.PointLight("#15966A", 10, 20);
    tealLight.position.set(-3, 2, 3);
    scene.add(tealLight);
    const arcGroup = new THREE.Group();
    const outerGeo = new THREE.TorusGeometry(2.6, 0.14, 24, 72, Math.PI);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: "#32698D",
      metalness: 0.28,
      roughness: 0.28,
      clearcoat: 1,
    });
    const outerArc = new THREE.Mesh(outerGeo, outerMat);
    arcGroup.add(outerArc);

    const innerGeo = new THREE.TorusGeometry(2.05, 0.07, 18, 64, Math.PI);
    const innerMat = new THREE.MeshStandardMaterial({
      color: "#8FAABC",
      metalness: 0.35,
      roughness: 0.3,
    });
    const innerArc = new THREE.Mesh(innerGeo, innerMat);
    arcGroup.add(innerArc);

    const nodeGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: "#CB7C3A",
      emissive: new THREE.Color("#F28C38"),
      emissiveIntensity: 0.1,
    });
    [0.2, 0.4, 0.6, 0.8].forEach((frac) => {
      const a = frac * Math.PI;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0);
      arcGroup.add(node);
    });

    arcGroup.position.y = -0.6;
    scene.add(arcGroup);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(host);

    const ro = new ResizeObserver(() => {
      if (!host) return;
      const nw = host.clientWidth || 640;
      const nh = host.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const tSec = clock.getElapsedTime();
      arcGroup.rotation.y = Math.sin(tSec * 0.45) * 0.22;
      arcGroup.rotation.x = Math.cos(tSec * 0.35) * 0.06;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [immersive]);

  return (
    <section className={`${styles.arc} relative overflow-hidden border-t py-20 lg:py-28`}>
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <span className={`${styles.arcBadge} inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold tracking-[0.1em]`}>
            {t("CIRCULAR INNOVATION ARC", "قوس الابتكار الدائري")}
          </span>
          <h2 className={`${styles.arcTitle} display mt-4 text-3xl sm:text-4xl lg:text-5xl`}>
            {t("Four Pillars Connected Around One Core.", "أربع ركائز مترابطة حول نواة واحدة.")}
          </h2>
          <p className={`${styles.arcCopy} mt-3 text-sm leading-relaxed sm:text-base`}>
            {t(
              "Explore how circular economy, environmental intelligence, ESG advisory, and smart waste infrastructure interlock—click any node below to inspect.",
              "استكشف كيف يتكامل الاقتصاد الدائري والذكاء البيئي واستشارات الاستدامة وإدارة النفايات الذكية — انقر على أي بطاقة أدناه للتفاصيل."
            )}
          </p>
        </div>

        {}
        <div className="relative mt-10">
          <div
            ref={hostRef}
            className="mx-auto h-52 w-full max-w-3xl sm:h-64"
            aria-hidden="true"
          >
            {!immersive && (
              <svg className={styles.staticArc} viewBox="0 0 700 250" fill="none" aria-hidden="true">
                <path d="M115 228a235 205 0 0 1 470 0" stroke="#32698D" strokeWidth="8" />
                <path d="M166 228a184 158 0 0 1 368 0" stroke="#8FAABC" strokeWidth="3" />
                <g fill="#CB7C3A" stroke="#fff" strokeWidth="4">
                  <circle cx="156" cy="112" r="11" /><circle cx="278" cy="35" r="11" />
                  <circle cx="422" cy="35" r="11" /><circle cx="544" cy="112" r="11" />
                </g>
              </svg>
            )}
          </div>

          <div className="relative z-10 -mt-10 grid gap-4 sm:grid-cols-2 lg:-mt-14 lg:grid-cols-4">
            {ARC_CARDS.map((card, idx) => {
              const isHovered = hoveredId === card.id;
              const isSelected = selected?.id === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(card.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setSelected(card);
                  }}
                  className={`${styles.arcCard} group relative flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-300 ${immersive && (isSelected || isHovered) ? "-translate-y-1.5" : ""}`}
                  style={{
                    borderColor: isSelected || isHovered ? card.accent : "#A9C3D5",
                    marginTop: idx === 1 || idx === 2 ? "0px" : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold" style={{ color: card.accent }}>
                        {t("CARD", "البطاقة")} {card.num}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-125"
                        style={{ backgroundColor: card.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="display mt-3 text-lg">
                      {t(card.titleEn, card.titleAr)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed">
                      {t(card.summaryEn, card.summaryAr)}
                    </p>
                  </div>
                  <div className={`${styles.arcInspect} mt-4 inline-flex items-center gap-1.5 text-xs font-semibold`}>
                    <span>{t("Inspect capability", "استعراض القدرة")}</span>
                    <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              ref={dialogRef}
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`${styles.arcModal} w-full max-w-xl rounded-3xl border p-7 shadow-2xl sm:p-9`}
              role="dialog"
              aria-modal="true"
              aria-label={t(selected.titleEn, selected.titleAr)}
            >
              <header className="flex items-start justify-between gap-4 border-b pb-4">
                <div>
                  <span className="font-mono text-xs font-bold" style={{ color: selected.accent }}>
                    {selected.num} · {t("CIRCULAR INNOVATION ARC", "قوس الابتكار الدائري")}
                  </span>
                  <h3 className="display mt-1 text-2xl">
                    {t(selected.titleEn, selected.titleAr)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className={`${styles.arcClose} rounded-full border px-3.5 py-2 text-xs font-semibold`}
                >
                  {t("Close", "إغلاق")}
                </button>
              </header>
              <p className="mt-5 text-sm leading-relaxed sm:text-base">
                {t(selected.detailEn, selected.detailAr)}
              </p>
              <ul className="mt-5 space-y-2.5">
                {(t("en", "ar") === "ar" ? selected.pointsAr : selected.pointsEn).map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald/10 text-forest">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
