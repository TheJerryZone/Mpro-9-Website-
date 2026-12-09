"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { animate } from "animejs";
import { useT } from "../../lib/i18n";
import { IconCheck, IconCpu, IconLeaf, IconTerminal } from "../Icons";

type DisciplineIndex = 0 | 1 | 2 | 3;

const AUTO_INTERVAL_MS = 5600;
const MANUAL_PAUSE_MS = 8500;

export default function CapabilitiesExperience() {
  const t = useT();

  const [active, setActive] = useState<DisciplineIndex>(0);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [progressPct, setProgressPct] = useState(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const aiLaserRef = useRef<HTMLDivElement>(null);
  const gearLargeRef = useRef<SVGGElement>(null);
  const gearSmallRef = useRef<SVGGElement>(null);
  const robotUpperRef = useRef<SVGGElement>(null);
  const robotForeRef = useRef<SVGGElement>(null);
  const gripperJawLRef = useRef<SVGRectElement>(null);
  const gripperJawRRef = useRef<SVGRectElement>(null);
  const sortPacket1Ref = useRef<SVGRectElement>(null);
  const sortPacket2Ref = useRef<SVGCircleElement>(null);
  const diverterBladeRef = useRef<SVGRectElement>(null);
  const apiPulseRef = useRef<SVGCircleElement>(null);
  const [wsStep, setWsStep] = useState(1);

  const disciplines = [
    {
      num: "01",
      key: "ai",
      title: t("ARTIFICIAL INTELLIGENCE", "الذكاء الاصطناعي"),
      headline: t("Optical neural perception at conveyor velocity.", "إدراك بصري عصبي بسرعة خطوط النقل."),
      desc: t(
        "Real-time vision architectures detect polymer composition, geometry, contamination and brand identifiers across high-throughput industrial lines.",
        "تتعرف نماذج الرؤية اللحظية على تركيب البوليمرات والشكل الهندسي والتلوث والعلامات التجارية عبر خطوط الإنتاج السريعة."
      ),
      metrics: [
        { k: t("Pipeline", "المسار"), v: "NIR + RGB Inference" },
        { k: t("Detection", "الكشف"), v: "Multi-Object Tracking" },
        { k: t("Output", "المخرج"), v: "Chute Route Vectors" },
      ],
      accent: "#247BFF",
    },
    {
      num: "02",
      key: "robotics",
      title: t("ROBOTICS & AUTOMATION", "الروبوتات والأتمتة"),
      headline: t("Synchronized mechanical kinematics and pick-and-place.", "حركية ميكانيكية متزامنة للالتقاط والفرز."),
      desc: t(
        "Articulated multi-axis arms, precision gear trains, servo-controlled wrists and adaptive grippers automate high-repeatability physical material handling.",
        "أذرع صناعية متعددة المحاور وتروس دقيقة ومعاصم مؤازرة ومقابض تكيفية تؤتمت مناولة المواد بدقة واستمرارية."
      ),
      metrics: [
        { k: t("Kinematics", "الحركية"), v: "6-Axis Inverse Solver" },
        { k: t("End Effector", "المقبض"), v: "Force-Sensed Parallel Jaw" },
        { k: t("Drive", "الدفع"), v: "Closed-Loop Gear Servo" },
      ],
      accent: "#F28C38",
    },
    {
      num: "03",
      key: "sustainability",
      title: t("SUSTAINABILITY & CIRCULARITY", "الاستدامة والاقتصاد الدائري"),
      headline: t("Automated material triage toward verified recovery.", "فرز آلي للمواد نحو استرداد دائري موثق."),
      desc: t(
        "Integrated sorting divert gates route polymers, paper fibre and organics out of landfill streams directly into traceable circular value chains.",
        "توجّه بوابات الفرز الآلي البوليمرات والألياف والمواد العضوية بعيداً عن المكبات إلى سلاسل قيمة دائرية موثقة."
      ),
      metrics: [
        { k: t("Triage", "الفرز"), v: "Multi-Stream Pneumatic" },
        { k: t("Traceability", "التتبع"), v: "Lot & Custody Logs" },
        { k: t("Impact", "الأثر"), v: "Verified Diversion Feed" },
      ],
      accent: "#69B85A",
    },
    {
      num: "04",
      key: "digital",
      title: t("DIGITAL TRANSFORMATION", "التحول الرقمي"),
      headline: t("Cloud APIs, edge telemetry and automated deployment.", "واجهات سحابية وقياس طرفي ونشر آلي."),
      desc: t(
        "Uniting facility scales, edge sensors, validation microservices and cloud dashboards into one resilient, auditable software backbone.",
        "توحيد موازين المرافق ومستشعرات الطرفية وخدمات التحقق ولوحات السحابة في بنية برمجية متكاملة قابلة للتدقيق."
      ),
      metrics: [
        { k: t("Protocol", "البروتوكول"), v: "MQTT / REST Custody API" },
        { k: t("Validation", "التحقق"), v: "Automated Schema Gate" },
        { k: t("State", "الحالة"), v: "Production Deployment" },
      ],
      accent: "#A9D5FF",
    },
  ];
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!autoPlaying || reduced) {
      setProgressPct(autoPlaying ? 100 : 35);
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const frac = Math.min(1, elapsed / AUTO_INTERVAL_MS);
      setProgressPct(frac * 100);
      if (frac >= 1) {
        setActive((prev) => ((prev + 1) % 4) as DisciplineIndex);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, autoPlaying]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleManualSelect = (idx: DisciplineIndex) => {
    setActive(idx);
    setAutoPlaying(false);
    setProgressPct(100);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setAutoPlaying(true);
    }, MANUAL_PAUSE_MS);
  };
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const cleanups: Array<{ pause: () => void }> = [];

    if (active === 0 && aiLaserRef.current) {
      cleanups.push(
        animate(aiLaserRef.current, {
          translateX: ["0%", "310%"],
          duration: 1800,
          alternate: true,
          loop: true,
          ease: "inOutSine",
        })
      );
    }

    if (active === 1) {
      if (gearLargeRef.current) {
        cleanups.push(
          animate(gearLargeRef.current, {
            rotate: 360,
            duration: 5000,
            loop: true,
            ease: "linear",
          })
        );
      }
      if (gearSmallRef.current) {
        cleanups.push(
          animate(gearSmallRef.current, {
            rotate: -360,
            duration: 2500,
            loop: true,
            ease: "linear",
          })
        );
      }
      if (robotUpperRef.current) {
        cleanups.push(
          animate(robotUpperRef.current, {
            rotate: [-16, 12],
            duration: 2100,
            alternate: true,
            loop: true,
            ease: "inOutQuad",
          })
        );
      }
      if (robotForeRef.current) {
        cleanups.push(
          animate(robotForeRef.current, {
            rotate: [28, -14],
            duration: 2100,
            alternate: true,
            loop: true,
            ease: "inOutQuad",
          })
        );
      }
      if (gripperJawLRef.current && gripperJawRRef.current) {
        cleanups.push(
          animate(gripperJawLRef.current, {
            translateX: [-4, 2],
            duration: 1050,
            alternate: true,
            loop: true,
            ease: "inOutSine",
          }),
          animate(gripperJawRRef.current, {
            translateX: [4, -2],
            duration: 1050,
            alternate: true,
            loop: true,
            ease: "inOutSine",
          })
        );
      }
    }

    if (active === 2) {
      if (sortPacket1Ref.current) {
        cleanups.push(
          animate(sortPacket1Ref.current, {
            keyframes: [
              { translateX: 0, translateY: 0, duration: 0 },
              { translateX: 150, translateY: 0, duration: 1100 },
              { translateX: 312, translateY: -46, duration: 1500 },
            ],
            loop: true,
            ease: "inOutSine",
          })
        );
      }
      if (sortPacket2Ref.current) {
        cleanups.push(
          animate(sortPacket2Ref.current, {
            keyframes: [
              { translateX: 0, translateY: 0, duration: 0 },
              { translateX: 145, translateY: 0, duration: 1200 },
              { translateX: 312, translateY: 48, duration: 1600 },
            ],
            delay: 450,
            loop: true,
            ease: "inOutSine",
          })
        );
      }
      if (diverterBladeRef.current) {
        cleanups.push(
          animate(diverterBladeRef.current, {
            rotate: [-18, 20],
            duration: 1300,
            alternate: true,
            loop: true,
            ease: "inOutSine",
          })
        );
      }
    }

    if (active === 3) {
      if (apiPulseRef.current) {
        cleanups.push(
          animate(apiPulseRef.current, {
            translateX: [0, 125],
            duration: 1200,
            alternate: true,
            loop: true,
            ease: "inOutQuad",
          })
        );
      }
      const id = setInterval(() => {
        setWsStep((s) => (s >= 6 ? 1 : s + 1));
      }, 650);
      return () => {
        clearInterval(id);
        cleanups.forEach((a) => a.pause());
      };
    }

    return () => {
      cleanups.forEach((a) => a.pause());
    };
  }, [active]);

  const current = disciplines[active];

  const wsLines = [
    "import { VisionStream, Weighbridge } from '@mpro9/edge';",
    "const frame = await VisionStream.read('conveyor-line-a');",
    "const polymers = await frame.classify(['PET', 'HDPE', 'ALU']);",
    "const custody = await Weighbridge.sealWeight(polymers, 'gate-01');",
    "await wastraqClient.post('/api/v2/recovery/batches', custody);",
    "deploy.verifySchema(custody) && status.mark('SYNCED_ACTIVE');",
  ];

  return (
    <section
      id="capabilities"
      className="relative border-t border-white/10 bg-gradient-to-b from-[#05070B] via-charcoal to-[#05070B] py-20 text-paper lg:py-28"
    >
      <div className="wrap">
        {}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-ice">
              <IconCpu className="h-3.5 w-3.5 text-mproblue" />
              {t("CORE ENGINEERING CAPABILITIES", "القدرات الهندسية الأساسية")}
            </span>
            <h2 className="display h2 mt-3 text-paper">
              {t("Four disciplines. Engineered as one living system.", "أربعة تخصصات. مصممة كمنظومة واحدة متكاملة.")}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 rounded-full border border-white/12 bg-midnight/80 px-3.5 py-1.5 text-xs">
            <span
              className={`h-2 w-2 rounded-full ${autoPlaying ? "bg-freshgreen animate-pulse" : "bg-orange"}`}
              aria-hidden="true"
            />
            <span className="font-medium text-silver">
              {autoPlaying
                ? t("Auto-cycling systems", "تبديل تلقائي للأنظمة")
                : t("Manual inspection · Auto-resumes", "فحص يدوي · يستأنف تلقائياً")}
            </span>
          </div>
        </div>

        {}
        <div
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label={t("Four engineering disciplines", "التخصصات الهندسية الأربعة")}
        >
          {disciplines.map((d, idx) => {
            const on = active === idx;
            return (
              <button
                key={d.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => handleManualSelect(idx as DisciplineIndex)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-start transition-all duration-300 ${
                  on
                    ? "border-mproblue bg-midnight shadow-[0_14px_34px_-14px_rgba(36,123,255,0.45)]"
                    : "border-white/10 bg-[#080F20] hover:border-white/25 hover:bg-midnight/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: on ? d.accent : "#AEBBCC" }}
                  >
                    {d.num}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full transition-transform duration-300"
                    style={{
                      backgroundColor: d.accent,
                      transform: on ? "scale(1.25)" : "scale(0.8)",
                      opacity: on ? 1 : 0.4,
                    }}
                  />
                </div>
                <p className={`mt-2 text-xs font-bold tracking-[0.06em] ${on ? "text-paper" : "text-silver"}`}>
                  {d.title}
                </p>

                {}
                <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-none"
                    style={{
                      width: on ? `${progressPct}%` : "0%",
                      backgroundColor: d.accent,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {}
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/12 bg-[#080F20] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.92fr_1.18fr] lg:items-center"
            >
              {}
              <div>
                <span
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-midnight px-3 py-1 text-xs font-bold tracking-wider"
                  style={{ color: current.accent }}
                >
                  {current.num} · {current.title}
                </span>

                <h3 className="display mt-4 text-2xl text-paper sm:text-3xl">
                  {current.headline}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-silver sm:text-base">
                  {current.desc}
                </p>

                <dl className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                  {current.metrics.map((m) => (
                    <div key={m.k} className="rounded-xl border border-white/8 bg-[#05070B]/70 p-3">
                      <dt className="text-[10.5px] font-semibold text-silver/70">{m.k}</dt>
                      <dd className="mt-1 text-xs font-bold text-paper">{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {}
              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#05070B] p-5 shadow-inner" dir="ltr">
                {}
                {active === 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-[11px] text-ice">
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-mproblue animate-pulse" />
                        OPTICAL VISION ENGINE · SORTIVA CORE
                      </span>
                      <span className="text-silver">FPS: 60 · NIR-1450nm</span>
                    </div>

                    <div className="relative h-56 overflow-hidden rounded-xl border border-mproblue/30 bg-[#080F20]">
                      {}
                      <div className="absolute inset-x-0 bottom-0 h-16 border-t border-white/12 bg-midnight/60" />

                      {}
                      <div
                        ref={aiLaserRef}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-mproblue/35 to-transparent"
                      />

                      {}
                      {[
                        { left: "14%", top: "24%", w: "24%", h: "48%", tag: "PET_CLEAR · 0.98", col: "#247BFF", cls: "Polymer Grade A" },
                        { left: "44%", top: "30%", w: "22%", h: "42%", tag: "HDPE_RIGID · 0.96", col: "#F28C38", cls: "Divert Chute B" },
                        { left: "72%", top: "34%", w: "18%", h: "38%", tag: "ALU_ALLOY · 0.99", col: "#69B85A", cls: "Eddy Recovery" },
                      ].map((obj) => (
                        <div
                          key={obj.tag}
                          style={{ left: obj.left, top: obj.top, width: obj.w, height: obj.h, borderColor: obj.col }}
                          className="absolute flex flex-col justify-between rounded-lg border-2 bg-white/[0.03] p-2 shadow-[0_0_24px_rgba(36,123,255,0.18)]"
                        >
                          <span
                            className="self-start rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-white"
                            style={{ backgroundColor: obj.col }}
                          >
                            {obj.tag}
                          </span>
                          <span className="font-mono text-[9.5px] font-semibold text-silver">{obj.cls}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-2 font-mono text-[10.5px]">
                      <div className="rounded-lg bg-[#080F20] px-3 py-2 text-ice">Polymers Indexed</div>
                      <div className="rounded-lg bg-[#080F20] px-3 py-2 text-orange">Chute Triggered</div>
                      <div className="rounded-lg bg-[#080F20] px-3 py-2 text-freshgreen">EPR Logged</div>
                    </div>
                  </div>
                )}

                {}
                {active === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-orange">
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-orange animate-pulse" />
                        KINEMATIC WORKCELL · 6-AXIS ACTUATION
                      </span>
                      <span className="text-silver">TORQUE LOCK: NOMINAL</span>
                    </div>

                    <svg viewBox="0 0 440 230" className="w-full rounded-xl border border-white/10 bg-[#080F20]">
                      {}
                      <g ref={gearLargeRef} style={{ transformOrigin: "345px 90px" }} opacity="0.28">
                        <circle cx="345" cy="90" r="38" fill="none" stroke="#247BFF" strokeWidth="8" strokeDasharray="10 6" />
                        <circle cx="345" cy="90" r="22" fill="none" stroke="#AEBBCC" strokeWidth="2" />
                      </g>
                      <g ref={gearSmallRef} style={{ transformOrigin: "392px 134px" }} opacity="0.35">
                        <circle cx="392" cy="134" r="22" fill="none" stroke="#F28C38" strokeWidth="6" strokeDasharray="7 5" />
                        <circle cx="392" cy="134" r="9" fill="#101D3A" />
                      </g>

                      {}
                      <rect x="44" y="196" width="352" height="12" rx="4" fill="#101D3A" stroke="#247BFF" strokeOpacity="0.4" />
                      <rect x="86" y="162" width="68" height="34" rx="5" fill="#1746A2" />
                      <rect x="96" y="150" width="48" height="12" rx="3" fill="#F28C38" />

                      {}
                      <g ref={robotUpperRef} style={{ transformOrigin: "120px 150px" }}>
                        <rect x="108" y="60" width="24" height="90" rx="7" fill="#247BFF" />
                        <circle cx="120" cy="150" r="14" fill="#F28C38" stroke="#F5F7FC" strokeWidth="2.5" />

                        {}
                        <g ref={robotForeRef} style={{ transformOrigin: "120px 64px" }}>
                          <rect x="116" y="54" width="128" height="20" rx="7" fill="#AEBBCC" />
                          <circle cx="120" cy="64" r="12" fill="#05070B" stroke="#F28C38" strokeWidth="3" />
                          <circle cx="242" cy="64" r="10" fill="#247BFF" stroke="#F5F7FC" strokeWidth="2" />

                          {}
                          <rect x="252" y="53" width="16" height="22" rx="4" fill="#15966A" />
                          <rect ref={gripperJawLRef} x="268" y="54" width="24" height="5" rx="2" fill="#F5F7FC" />
                          <rect ref={gripperJawRRef} x="268" y="69" width="24" height="5" rx="2" fill="#F5F7FC" />
                        </g>
                      </g>

                      {}
                      <rect x="275" y="170" width="96" height="26" rx="5" fill="#101D3A" stroke="#69B85A" strokeWidth="1.5" />
                      <text x="323" y="187" textAnchor="middle" fill="#69B85A" fontSize="9" fontWeight="700">
                        SORT CHUTE
                      </text>
                    </svg>
                  </div>
                )}

                {}
                {active === 2 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono text-[11px] text-freshgreen">
                      <span className="flex items-center gap-2">
                        <IconLeaf className="h-3.5 w-3.5" />
                        AUTOMATED MATERIAL TRIAGE &amp; RECOVERY
                      </span>
                      <span className="text-orange">GREEN + ORANGE STREAMS</span>
                    </div>

                    <svg viewBox="0 0 440 230" className="w-full rounded-xl border border-emerald/25 bg-[#080F20]">
                      {}
                      <path d="M24 115 L178 115" stroke="#1746A2" strokeWidth="12" strokeLinecap="round" />
                      {}
                      <path d="M178 115 C240 115, 255 68, 345 68" fill="none" stroke="#F28C38" strokeOpacity="0.45" strokeWidth="10" strokeLinecap="round" />
                      {}
                      <path d="M178 115 C240 115, 255 162, 345 162" fill="none" stroke="#69B85A" strokeOpacity="0.45" strokeWidth="10" strokeLinecap="round" />

                      {}
                      <rect
                        ref={diverterBladeRef}
                        x="170"
                        y="108"
                        width="32"
                        height="12"
                        rx="4"
                        fill="#F5F7FC"
                        style={{ transformOrigin: "174px 114px" }}
                      />

                      {}
                      <rect ref={sortPacket1Ref} x="30" y="103" width="22" height="22" rx="4" fill="#F28C38" stroke="#F5F7FC" strokeWidth="1.5" />
                      <circle ref={sortPacket2Ref} cx="42" cy="114" r="10" fill="#69B85A" stroke="#F5F7FC" strokeWidth="1.5" />

                      {}
                      <rect x="342" y="42" width="84" height="48" rx="8" fill="#101D3A" stroke="#F28C38" strokeWidth="1.8" />
                      <text x="384" y="64" textAnchor="middle" fill="#F28C38" fontSize="9" fontWeight="700">POLYMERS</text>
                      <text x="384" y="78" textAnchor="middle" fill="#AEBBCC" fontSize="8">Sorted &amp; Baled</text>

                      <rect x="342" y="138" width="84" height="48" rx="8" fill="#0B1E18" stroke="#69B85A" strokeWidth="1.8" />
                      <text x="384" y="160" textAnchor="middle" fill="#69B85A" fontSize="9" fontWeight="700">ORGANICS</text>
                      <text x="384" y="174" textAnchor="middle" fill="#AEBBCC" fontSize="8">Recovered</text>
                    </svg>
                  </div>
                )}

                {}
                {active === 3 && (
                  <div className="space-y-3 font-mono text-[11px]">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="flex items-center gap-2 text-ice">
                        <IconTerminal className="h-3.5 w-3.5 text-mproblue" />
                        custody_pipeline.ts
                      </span>
                      <span className="rounded-full bg-emerald/20 px-2.5 py-0.5 text-[10px] font-bold text-freshgreen">
                        {wsStep >= 6 ? "DEPLOYED · ACTIVE" : "EXECUTING PIPELINE"}
                      </span>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/8 bg-[#080F20] p-3.5">
                      {wsLines.map((line, i) => {
                        const on = i < wsStep;
                        const cur = i === wsStep - 1;
                        return (
                          <div
                            key={line}
                            className={`flex items-center gap-2.5 rounded px-2 py-0.5 transition-all duration-200 ${
                              cur ? "bg-mproblue/20 text-paper" : on ? "text-ice/90" : "text-silver/30"
                            }`}
                          >
                            <span className="select-none text-[10px] text-silver/40">0{i + 1}</span>
                            <code className="truncate">{line}</code>
                          </div>
                        );
                      })}
                    </div>

                    {}
                    <div className="rounded-xl border border-white/8 bg-[#080F20] p-3">
                      <svg viewBox="0 0 360 44" className="w-full">
                        <rect x="6" y="8" width="96" height="28" rx="6" fill="#101D3A" stroke="#247BFF" />
                        <text x="54" y="25" textAnchor="middle" fill="#F5F7FC" fontSize="9" fontWeight="700">EDGE GATEWAY</text>
                        <line x1="108" y1="22" x2="246" y2="22" stroke="#1746A2" strokeWidth="2.5" />
                        <circle ref={apiPulseRef} cx="112" cy="22" r="5" fill="#F28C38" />
                        <rect x="252" y="8" width="102" height="28" rx="6" fill="#0B1E18" stroke="#69B85A" />
                        <text x="303" y="25" textAnchor="middle" fill="#69B85A" fontSize="9" fontWeight="700">WASTRAQ CLOUD</text>
                      </svg>
                      <div className="mt-2 flex items-center justify-between text-[10.5px]">
                        <span className="text-silver">
                          <span className="text-orange">REQ</span> POST /v2/recovery/batches →{" "}
                          <span className="text-freshgreen">200 OK</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-freshgreen">
                          <IconCheck className="h-3.5 w-3.5" /> Schema Validated
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
