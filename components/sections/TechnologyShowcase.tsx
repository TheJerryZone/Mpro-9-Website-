"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang, useT } from "../../lib/i18n";
import { IconArrow, IconCheck, IconCpu } from "../Icons";

gsap.registerPlugin(ScrollTrigger);

type AppTab = "wastraq" | "karbantraq";

const CODE_STREAM_LINES = [
  { ln: "01", text: "import { FacilityStream, WeighbridgeGate } from '@mpro9/wastraq-sdk';" },
  { ln: "02", text: "import { OpticalClassifier } from '@mpro9/sortiva-vision';" },
  { ln: "03", text: "import { CarbonLedger } from '@mpro9/karbantraq';" },
  { ln: "04", text: "" },
  { ln: "05", text: "const gate = WeighbridgeGate.connect('dubai-transfer-north');" },
  { ln: "06", text: "const vision = OpticalClassifier.attach({ belt: 'line-a', spectrum: 'NIR+RGB' });" },
  { ln: "07", text: "" },
  { ln: "08", text: "gate.onVehicleArrival(async (ticket) => {" },
  { ln: "09", text: "  const manifest = await FacilityStream.verifyOrigin(ticket.rfidTag);" },
  { ln: "10", text: "  const weightKg = ticket.grossWeight - ticket.tareWeight;" },
  { ln: "11", text: "  await FacilityStream.recordIntake({ manifestId: manifest.id, weightKg });" },
  { ln: "12", text: "});" },
  { ln: "13", text: "" },
  { ln: "14", text: "vision.onMaterialDetected(async (item) => {" },
  { ln: "15", text: "  if (item.confidence > 0.92 && item.fraction === 'PET_CLEAR') {" },
  { ln: "16", text: "    await vision.triggerRoboticPick({ chute: 'polymer-recovery', item });" },
  { ln: "17", text: "  }" },
  { ln: "18", text: "  await FacilityStream.updatePurityMetrics(item.batchId);" },
  { ln: "19", text: "});" },
  { ln: "20", text: "" },
  { ln: "21", text: "export async function syncClimateDisclosures(facilityId: string) {" },
  { ln: "22", text: "  const divertedMass = await FacilityStream.getDiversionTotal(facilityId);" },
  { ln: "23", text: "  const report = await CarbonLedger.prepareAuditTrail({" },
  { ln: "24", text: "    recoveredFractions: divertedMass," },
  { ln: "25", text: "    scopes: ['scope_1', 'scope_2', 'scope_3']," },
  { ln: "26", text: "  });" },
  { ln: "27", text: "  return report.publishReadySnapshot();" },
  { ln: "28", text: "}" },
];

export default function TechnologyShowcase() {
  const t = useT();
  const { lang } = useLang();
  const isRtl = lang === "ar";

  const sectionRef = useRef<HTMLDivElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const codeInnerRef = useRef<HTMLDivElement>(null);

  const [manualTab, setManualTab] = useState<AppTab | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (descriptionRef.current) gsap.from(descriptionRef.current.children, { x: -50, opacity: 0, filter: "blur(6px)", stagger: 0.18, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: descriptionRef.current, start: "top 72%", once: true } });
    }, sectionRef);
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        if (monitorRef.current) {
          const rotX = gsap.utils.interpolate(4, 0, Math.min(1, p * 1.4));
          const rotY = gsap.utils.interpolate(-3, 2, p);
          const scale = gsap.utils.interpolate(0.97, 1.01, Math.sin(p * Math.PI * 0.75));
          monitorRef.current.style.transform = `perspective(1400px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
        }

        if (codeInnerRef.current) {
          const maxShift = Math.max(0, codeInnerRef.current.scrollHeight - 260);
          codeInnerRef.current.style.transform = `translateY(-${p * maxShift}px)`;
        }
      },
    });

    return () => {
      st.kill();
      ctx.revert();
    };
  }, [reducedMotion]);

  const activeTab: AppTab =
    manualTab ?? (scrollProgress > 0.56 ? "karbantraq" : "wastraq");

  const activeCodeIndex = Math.min(
    CODE_STREAM_LINES.length - 1,
    Math.floor(scrollProgress * CODE_STREAM_LINES.length),
  );

  const activeStageLabel =
    scrollProgress < 0.34
      ? t("Gate Weighbridge Sync", "مزامنة بوابة الميزان")
      : scrollProgress < 0.68
        ? t("Optical Sorting & Recovery", "الفرز البصري واسترداد المواد")
        : t("Climate & Carbon Ledger", "سجل المناخ والكربون");

  return (
    <section
      id="technology"
      ref={sectionRef}
      aria-label={t("Interactive Software and Telemetry Workstation", "منصة البرمجيات والقياس التفاعلية")}
      className="technology-motion-section relative w-full bg-gradient-to-b from-white via-[#EFF5FF] to-white text-slate-950"
      style={{ height: reducedMotion ? "auto" : undefined }}
    >
      <div
        className={
          reducedMotion
            ? "wrap py-20"
            : "technology-motion-stage sticky top-0 flex min-h-[100svh] items-center py-16 overflow-hidden"
        }
      >
        <div className="wrap grid w-full items-center gap-10 lg:grid-cols-12">
          <div ref={descriptionRef} className="lg:col-span-5">
            <h2
              className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl"
              style={{ letterSpacing: "-0.025em" }}
            >
              {t(
                "Environmental Intelligence Platforms Built for Results.",
                "منصات الذكاء البيئي المصممة لتحقيق النتائج."
              )}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
              {t(
                "Watch the workstation evolve as you scroll: vehicle arrival manifests flow straight into WASTRAQ, optical recognition guides robotic recovery, and verified material logs prepare carbon disclosures inside KARBANTRAQ.",
                "شاهد محطة العمل تتفاعل مع تمريرك: تدخل بيانات الشاحنات مباشرة إلى واستراك، وتوجّه الرؤية الحاسوبية الفرز الروبوتي، وتُعدّ سجلات المواد تقارير الانبعاثات في كاربنتراك."
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setManualTab("wastraq")}
                className="rounded-full px-4 py-2 text-xs font-semibold transition"
                style={{
                  backgroundColor:
                    activeTab === "wastraq" ? "#1342B8" : "#E2E8F0",
                  color: activeTab === "wastraq" ? "#FFFFFF" : "#0F172A",
                }}
              >
                {t("WASTRAQ Live Operations", "واستراك للعمليات المباشرة")}
              </button>
              <button
                type="button"
                onClick={() => setManualTab("karbantraq")}
                className="rounded-full px-4 py-2 text-xs font-semibold transition"
                style={{
                  backgroundColor:
                    activeTab === "karbantraq" ? "#F28C38" : "#E2E8F0",
                  color: activeTab === "karbantraq" ? "#0B0E14" : "#0F172A",
                }}
              >
                {t("KARBANTRAQ (In Development)", "كاربنتراك (قيد التطوير)")}
              </button>
              {manualTab && (
                <button
                  type="button"
                  onClick={() => setManualTab(null)}
                  className="rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  {t("Follow Scroll", "مزامنة مع التمرير")}
                </button>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              {[
                t(
                  "Direct weighbridge, fleet, and sorting line integration",
                  "ربط مباشر بين الموازين والأسطول وخطوط الفرز"
                ),
                t(
                  "Real-time facility code pipelines running alongside operator screens",
                  "تدفقات برمجية متزامنة مع شاشات المشغلين الميدانيين"
                ),
                t(
                  "Audit-ready recovery records built for UAE & GCC standards",
                  "سجلات استرداد جاهزة للتدقيق وفق معايير الإمارات والخليج"
                ),
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/services" className="btn btn-solid">
                <span>{t("Explore Digital Platforms", "استكشف المنصات الرقمية")}</span>
                <IconArrow className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={monitorRef}
              className="rounded-[26px] border-2 border-slate-300 bg-gradient-to-b from-slate-200 to-slate-300 p-2.5 shadow-[0_36px_90px_-24px_rgba(15,23,42,0.38)] transition-transform duration-150"
            >
              <div className="overflow-hidden rounded-[18px] border border-slate-800 bg-[#070C16] text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0C1324] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F28C38]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#69B85A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#247BFF]" />
                    <span className="ms-2 flex items-center gap-1.5 text-xs font-medium text-slate-200">
                      <IconCpu className="h-3.5 w-3.5 text-[#247BFF]" />
                      <span>
                        {activeTab === "wastraq"
                          ? "WASTRAQ Facility Suite"
                          : "KARBANTRAQ Carbon Workspace"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5">
                      {activeStageLabel}
                    </span>
                    {activeTab === "karbantraq" && (
                      <span className="rounded-full bg-[#F28C38] px-2.5 py-0.5 font-semibold text-slate-950">
                        {t("In Development", "قيد التطوير")}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-12">
                  <div className="border-b border-white/10 p-5 md:col-span-6 md:border-b-0 md:border-e">
                    {activeTab === "wastraq" ? (
                      <div className="space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs text-slate-300">
                            <span>{t("Material Flow Sync", "مزامنة تدفق المواد")}</span>
                            <span className="font-semibold text-[#69B85A]">
                              {Math.round(45 + scrollProgress * 55)}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#247BFF] to-[#69B85A] transition-all duration-150"
                              style={{ width: `${Math.round(35 + scrollProgress * 65)}%` }}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                              <div className="text-[11px] text-slate-400">
                                {t("Weighbridge", "الميزان الأرضي")}
                              </div>
                              <div className="mt-0.5 text-xs font-semibold text-white">
                                {t("Gate Ticket Linked", "تذكرة الوزن مرتبطة")}
                              </div>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                              <div className="text-[11px] text-slate-400">
                                {t("Vision Cell", "خلية الرؤية")}
                              </div>
                              <div className="mt-0.5 text-xs font-semibold text-[#A9D5FF]">
                                {t("Sorting Active", "الفرز نشط")}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="rounded-xl border border-[#F28C38]/30 bg-[#F28C38]/10 p-3 text-xs leading-relaxed text-orange-100">
                          {t(
                            "Illustrative preview: KARBANTRAQ connects operational fuel, transport, and diverted recovery streams into unified Scope 1, 2, and 3 records.",
                            "معاينة توضيحية: يربط كاربنتراك بيانات الوقود والنقل والمواد المستردة في سجلات موحدة لنطاقات الانبعاثات."
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {[
                            t("Scope 1", "نطاق ١"),
                            t("Scope 2", "نطاق ٢"),
                            t("Scope 3", "نطاق ٣"),
                          ].map((sc) => (
                            <div
                              key={sc}
                              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-center text-xs font-medium text-slate-200"
                            >
                              {sc}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between bg-[#050810] p-4 md:col-span-6">
                    <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-slate-400">
                      <span>pipeline.ts</span>
                      <span className="text-[#69B85A]">
                        {isRtl ? "تدفق فوري" : "Live stream"}
                      </span>
                    </div>

                    <div
                      dir="ltr"
                      className="relative h-[265px] overflow-hidden font-mono text-[11px] leading-relaxed"
                    >
                      <div
                        ref={codeInnerRef}
                        className="space-y-1 transition-transform duration-75"
                      >
                        {CODE_STREAM_LINES.map((line, i) => {
                          const isFocused = i === activeCodeIndex;
                          return (
                            <div
                              key={line.ln}
                              className="flex gap-3 rounded px-1.5 py-0.5 transition-colors"
                              style={{
                                backgroundColor: isFocused
                                  ? "rgba(36,123,255,0.18)"
                                  : "transparent",
                                color: isFocused
                                  ? "#FFFFFF"
                                  : line.text.includes("import")
                                    ? "#93C5FD"
                                    : line.text.includes("vision") || line.text.includes("CarbonLedger")
                                      ? "#86EFAC"
                                      : "#94A3B8",
                              }}
                            >
                              <span className="w-5 shrink-0 select-none text-slate-500">
                                {line.ln}
                              </span>
                              <span className="whitespace-pre-wrap break-all">
                                {line.text || " "}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
                      <span>
                        {t("Scroll advances execution", "التمرير يقدّم مسار التنفيذ")}
                      </span>
                      <span className="font-mono text-slate-200">
                        {Math.round(scrollProgress * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mx-auto mt-2 h-2 w-24 rounded-full bg-slate-400/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
