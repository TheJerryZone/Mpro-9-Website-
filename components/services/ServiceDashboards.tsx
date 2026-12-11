"use client";
import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useT } from "../../lib/i18n";
import "./services.css";

export const wastraqInflow = (() => {
  const weeks = [72, 84, 91, 97, 104, 108, 112, 118, 122, 127, 119];
  return [...weeks, 1284 - weeks.reduce((sum, value) => sum + value, 0)];
})();
const materialMix = [
  { en: "Polymers", ar: "البوليمرات", share: 40, color: "#f39a45" },
  { en: "Paper & board", ar: "الورق والكرتون", share: 30, color: "#42a5ff" },
  { en: "Organics", ar: "المواد العضوية", share: 20, color: "#a5c598" },
  { en: "Other", ar: "أخرى", share: 10, color: "#aeb9c8" },
];
const emissions = [15300, 14800, 14200, 13200, 11900, 10500];
const target = [15300, 13800, 12000, 10000, 8000, 6000];
const points = (values: number[], max: number) => values.map((value, index) => `${42 + index * 440 / (values.length - 1)},${190 - value / max * 150}`).join(" ");

export default function ServiceDashboard({ kind }: { kind: "wastraq" | "karbantraq" }) {
  const t = useT();
  const carbon = kind === "karbantraq";
  const root = useRef<HTMLDivElement>(null);
  const id = useId().replaceAll(":", "");
  const metrics = carbon ? [
    { label: t("Scope 1", "النطاق 1"), value: 2100, display: "2.1k", unit: "tCO₂e" },
    { label: t("Scope 2", "النطاق 2"), value: 3400, display: "3.4k", unit: "tCO₂e" },
    { label: t("Scope 3", "النطاق 3"), value: 9800, display: "9.8k", unit: "tCO₂e" },
    { label: t("Trees monitored", "الأشجار المراقبة"), value: 5200, display: "5,200", unit: t("demo", "توضيحي") },
  ] : [
    { label: t("Collected (t)", "المجموع (طن)"), value: 1284, display: "1,284", unit: t("▲ demo", "▲ توضيحي") },
    { label: t("Diverted", "المحوّل"), value: 62, display: "62%", unit: t("▲ demo", "▲ توضيحي") },
    { label: t("Fleet live", "الأسطول النشط"), value: 38, display: "38", unit: "GPS" },
    { label: t("Avoided tCO₂e", "طن مكافئ CO₂ متجنب"), value: 412, display: "412", unit: "est." },
  ];
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const nodes = root.current!.querySelectorAll<HTMLElement>("[data-kpi]");
        const restoreCounters = () => nodes.forEach((node) => { node.textContent = node.dataset.final ?? ""; });
        const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 82%", once: true } });
        timeline.call(() => nodes.forEach((node) => { node.textContent = "0"; }), [], 0);
        timeline.from(".svc-dash-kpi", { y: 12, opacity: 0, stagger: 0.07, duration: 0.4, immediateRender: false }, 0);
        nodes.forEach((node) => {
          const value = Number(node.dataset.kpi);
          const counter = { value: 0 };
          timeline.to(counter, { value, duration: 1.2, ease: "power2.out", onStart: () => { node.textContent = "0"; }, onUpdate: () => {
            const final = node.dataset.final ?? "";
            node.textContent = final.endsWith("k") ? `${(counter.value / 1000).toFixed(1)}k` : `${Math.round(counter.value).toLocaleString("en-US")}${final.endsWith("%") ? "%" : ""}`;
          }, onComplete: () => { node.textContent = node.dataset.final ?? ""; } }, 0.15);
        });
        timeline.from(".svc-dash-panel, .svc-dash-feed > div", { y: 14, opacity: 0, duration: 0.45, stagger: 0.12, immediateRender: false }, 0.3);
        root.current!.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((path) => {
          const length = path.getTotalLength();
          timeline.set(path, { strokeDasharray: length, strokeDashoffset: length }, 0);
          timeline.to(path, { strokeDashoffset: 0, duration: 1.15, ease: "power2.out" }, 1.35);
        });
        timeline.set("[data-chart-bar]", { scaleY: 0, svgOrigin: "0 190" }, 0);
        timeline.to("[data-chart-bar]", { scaleY: 1, duration: 0.8, stagger: 0.045 }, 1.4);
        timeline.set("[data-map-marker]", { opacity: 0, scale: 0.7, transformOrigin: "center" }, 0);
        timeline.to("[data-map-marker]", { opacity: 1, scale: 1, duration: 0.35, stagger: 0.12 }, 2);
        return restoreCounters;
      }, root.current!);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, [kind, t("en", "ar")]);
  return <div className="svc-tablet">
    <div className="svc-tablet-screen">
      <span className="svc-tablet-camera" aria-hidden="true" />
      <div ref={root} className="svc-dash" data-product={kind}>
    <header className="svc-dash-head"><div className="svc-dash-brand"><span className="svc-dash-logo">{carbon ? "KARBANTRAQ" : "WASTRAQ"}</span><div><h3>{carbon ? t("karbantraq · Carbon Intelligence (concept)", "karbantraq · ذكاء الكربون (مفهوم)") : t("app.wastraq · Municipal Dashboard (demo)", "app.wastraq · لوحة البلدية (عرض توضيحي)")}</h3><p>{t("Illustrative software workspace", "مساحة عمل برمجية توضيحية")}</p></div></div><span className={`svc-status ${carbon ? "svc-status-dev" : ""}`}>{carbon ? t("UNDER DEVELOPMENT", "قيد التطوير") : t("AVAILABLE / FLAGSHIP", "متاح / المنصة الرائدة")}</span></header>
    <div className="svc-dash-body"><aside className="svc-dash-side" aria-hidden="true"><span>{t("Overview", "نظرة عامة")}</span><span>{carbon ? t("Emissions", "الانبعاثات") : t("Collection", "الجمع")}</span><span>{carbon ? t("Nature monitoring", "مراقبة الطبيعة") : t("Fleet & routing", "الأسطول والمسارات")}</span><span>{t("Activity records", "سجلات النشاط")}</span><span>{t("Reporting", "التقارير")}</span><span style={{ marginTop: "auto", fontSize: 9 }}>DEMO WORKSPACE</span></aside><div className="svc-dash-main">
      <div className="svc-dash-toolbar"><strong>{carbon ? t("Carbon & nature overview", "نظرة عامة على الكربون والطبيعة") : t("Waste operations overview", "نظرة عامة على عمليات النفايات")}</strong><span>{carbon ? t("Illustrative baseline & pathway", "خط أساس ومسار توضيحيان") : t("Reporting period · Last 12 weeks", "فترة التقرير · آخر 12 أسبوعاً")}</span></div>
      <dl className="svc-dash-kpis">{metrics.map((metric) => <div className="svc-dash-kpi" key={metric.label}><dt>{metric.label}</dt><dd><span aria-hidden="true" data-kpi={metric.value} data-final={metric.display}>{metric.display}</span><span className="sr-only">{metric.display}</span><small>{metric.unit}</small></dd></div>)}</dl>
      <div className="svc-dash-charts">
        <section className="svc-dash-panel"><h4>{carbon ? t("Emissions pathway vs. target (illustrative)", "مسار الانبعاثات مقابل الهدف (توضيحي)") : t("Chart 02: Weighbridge inflow · last 12 weeks", "الرسم 02: تدفق الميزان الأرضي · آخر 12 أسبوعاً")}</h4><p>{carbon ? t("Illustrative trajectory · baseline 15.3k tCO₂e", "مسار توضيحي · خط أساس 15.3 ألف طن مكافئ CO₂") : t("Net collected weight · total 1,284 tonnes", "الوزن الصافي المجموع · الإجمالي 1,284 طن")}</p>
          <svg viewBox="0 0 510 235" role="img" aria-labelledby={`${id}-chart`}><title id={`${id}-chart`}>{carbon ? t("Emissions and target values are available in the data table below", "قيم الانبعاثات والهدف متاحة في جدول البيانات أدناه") : t("Twelve weekly collected weights sum to 1,284 tonnes", "مجموع الأوزان الأسبوعية خلال اثني عشر أسبوعاً يساوي 1,284 طن")}</title>
            {[40, 90, 140, 190].map((y, index) => <g key={y}><line x1="40" y1={y} x2="490" y2={y} stroke="#ffffff16" /><text x="32" y={y + 4} textAnchor="end" fill="#aeb9c8" fontSize="9">{carbon ? `${18 - index * 6}k` : 150 - index * 50}</text></g>)}
            {carbon ? <><polyline data-draw points={points(emissions, 18000)} fill="none" stroke="#42a5ff" strokeWidth="3" /><polyline data-draw points={points(target, 18000)} fill="none" stroke="#a5c598" strokeWidth="2" />{emissions.map((value, index) => <circle data-map-marker key={index} cx={42 + index * 88} cy={190 - value / 18000 * 150} r="4" fill="#f39a45" />)}{emissions.map((_, index) => <text key={index} x={42 + index * 88} y="220" textAnchor="middle" fill="#aeb9c8" fontSize="9">{2026 + index}</text>)}</> : <>{wastraqInflow.map((value, index) => <g key={index}><rect data-chart-bar x={44 + index * 38} y={190 - value} width="21" height={value} fill={index === 11 ? "#f39a45" : "#2457d6"} /><text x={54 + index * 38} y="219" textAnchor="middle" fill="#aeb9c8" fontSize="9">{String(index + 1).padStart(2, "0")}</text></g>)}<polyline data-draw points={wastraqInflow.map((value, index) => `${54 + index * 38},${190 - value}`).join(" ")} fill="none" stroke="#42a5ff" strokeWidth="2" /></>}
          </svg><div className="svc-dash-legend"><span><i style={{ background: "#42a5ff" }} />{carbon ? t("Emissions pathway", "مسار الانبعاثات") : t("Weekly inflow (tonnes)", "التدفق الأسبوعي (طن)")}</span>{carbon && <span><i style={{ background: "#a5c598" }} />{t("Target", "الهدف")}</span>}</div>
          <details style={{ marginTop: 18, fontSize: 10, color: "#c9d5e6" }}><summary style={{ cursor: "pointer" }}>{t("View chart data", "عرض بيانات الرسم")}</summary><table style={{ width: "100%", marginTop: 14, borderCollapse: "collapse" }}><caption className="sr-only">{t("Illustrative chart figures", "أرقام الرسم التوضيحية")}</caption><thead><tr><th scope="col">{carbon ? t("Year", "السنة") : t("Week", "الأسبوع")}</th><th scope="col">{carbon ? "tCO₂e" : t("Tonnes", "طن")}</th>{carbon && <th scope="col">{t("Target tCO₂e", "الهدف طن مكافئ CO₂")}</th>}</tr></thead><tbody>{(carbon ? emissions : wastraqInflow).map((value, index) => <tr key={index}><th scope="row">{carbon ? 2026 + index : index + 1}</th><td style={{ textAlign: "center" }}>{value.toLocaleString("en-US")}</td>{carbon && <td style={{ textAlign: "center" }}>{target[index].toLocaleString("en-US")}</td>}</tr>)}</tbody></table></details>
        </section>
        <section className="svc-dash-panel"><h4>{carbon ? t("Scope composition", "توزيع النطاقات") : t("Chart 01: Material mix (AI identified)", "الرسم 01: مزيج المواد (محدد بالذكاء الاصطناعي)")}</h4><p>{carbon ? t("Baseline total: 15.3k tCO₂e · illustrative", "إجمالي خط الأساس: 15.3 ألف طن مكافئ CO₂ · توضيحي") : t("Material allocation of the 1,284 tonnes collected", "توزيع المواد من إجمالي 1,284 طن مجموع")}</p>
          {carbon ? <div style={{ display: "grid", gap: 24, marginTop: 28 }}>{metrics.slice(0, 3).map((metric, index) => <div key={metric.label}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 10 }}><span>{metric.label}</span><span>{metric.display} tCO₂e</span></div><svg viewBox="0 0 300 14" aria-hidden="true"><rect width="300" height="14" fill="#ffffff12" /><path data-draw d={`M0 7 H${metric.value / 15300 * 300}`} stroke={["#f39a45", "#42a5ff", "#a5c598"][index]} strokeWidth="14" /></svg></div>)}</div> : <div className="svc-dash-material"><svg className="svc-dash-donut" viewBox="0 0 140 140" role="img" aria-label={t("Material shares: polymers 40%, paper 30%, organics 20%, other 10%", "نسب المواد: بوليمرات 40%، ورق 30%، مواد عضوية 20%، أخرى 10%")}>{materialMix.map((item, index) => {
            const start = materialMix.slice(0, index).reduce((sum, material) => sum + material.share, 0) / 100 * Math.PI * 2 - Math.PI / 2;
            const end = start + item.share / 100 * Math.PI * 2;
            return <path data-draw key={item.en} d={`M${70 + 52 * Math.cos(start)} ${70 + 52 * Math.sin(start)} A52 52 0 0 1 ${70 + 52 * Math.cos(end)} ${70 + 52 * Math.sin(end)}`} fill="none" stroke={item.color} strokeWidth="16" />;
          })}<text x="70" y="70" textAnchor="middle" fill="#eaf1fa" fontSize="18" fontWeight="700">1,284</text><text x="70" y="86" textAnchor="middle" fill="#aeb9c8" fontSize="8">{t("tonnes", "طن")}</text></svg><ul>{materialMix.map((item) => <li key={item.en}><span style={{ color: item.color }}>{t(item.en, item.ar)}</span><span>{item.share}%</span></li>)}</ul></div>}
          {!carbon && <><div style={{ borderTop: "1px solid #ffffff20", paddingTop: 20, marginTop: 24, display: "flex", justifyContent: "space-between", fontSize: 11 }}><span>{t("Diversion / residual", "التحويل / المتبقي")}</span><strong>62% / 38%</strong></div><svg viewBox="0 0 300 14" style={{ marginTop: 14 }} aria-hidden="true"><rect width="300" height="14" fill="#ffffff12" /><path data-draw d="M0 7 H186" stroke="#a5c598" strokeWidth="14" /></svg><p style={{ marginTop: 14 }}>{t("Avoided emissions indicator: 412 tCO₂e. This is dummy data, not a calculated or verified emissions claim.", "مؤشر الانبعاثات المتجنبة: 412 طن مكافئ CO₂. هذه بيانات وهمية وليست مطالبة بانبعاثات محسوبة أو متحقق منها.")}</p></>}
        </section>
      </div>
      {!carbon && <section className="svc-dash-panel" style={{marginTop: 16}}><h4>{t("Fleet & collection corridor", "الأسطول ومسار الجمع")}</h4><p>{t("38 live vehicles · illustrative operational corridor, not geographic data", "38 مركبة نشطة · مسار تشغيلي توضيحي وليس بيانات جغرافية")}</p><svg viewBox="0 0 700 160" role="img" aria-label={t("Illustrative source, collection and recovery route", "مسار توضيحي للمصدر والجمع والاسترداد")}>
        <rect width="700" height="160" fill="#101d35" />
        {[30, 76, 122].map((y) => <path key={y} d={`M0 ${y} H700`} stroke="#aeb9c8" strokeOpacity=".12" strokeWidth="7" />)}
        {[70, 155, 250, 360, 460, 550, 640].map((x) => <path key={x} d={`M${x} 0 V160`} stroke="#aeb9c8" strokeOpacity=".12" strokeWidth="7" />)}
        <path d="M0 136 C170 122 260 150 370 115 S580 95 700 111" fill="none" stroke="#42a5ff" strokeOpacity=".17" strokeWidth="18" />
        <path data-draw d="M70 122 L155 122 L155 76 L360 76 L360 30 L640 30 L640 76" fill="none" stroke="#a5c598" strokeWidth="3" />
        {[{x: 70, y: 122, label: t("Source", "المصدر")}, {x: 155, y: 76, label: t("Collection", "الجمع")}, {x: 360, y: 30, label: t("Weighbridge", "الميزان")}, {x: 640, y: 76, label: "MRF"}].map((node) => <g data-map-marker key={node.x}><circle cx={node.x} cy={node.y} r="11" fill="#f39a45" fillOpacity=".2" /><circle cx={node.x} cy={node.y} r="4" fill="#f39a45" /><text x={node.x} y={node.y + 24} textAnchor="middle" fill="#f1f5fa" fontSize="10">{node.label}</text></g>)}
      </svg></section>}
      <div className="svc-dash-feed">{(carbon ? [
        [t("Nature monitoring", "مراقبة الطبيعة"), t("5,200 tree records · illustrative", "5,200 سجل أشجار · توضيحي")],
        [t("Reporting workspace", "مساحة التقارير"), t("Concept record structure", "هيكل سجلات تصوري")],
        [t("Project assessment", "تقييم المشروع"), t("Independent registry decisions", "قرارات السجلات المستقلة")],
      ] : [
        [t("Fleet tracking", "تتبع الأسطول"), t("38 vehicles · illustrative", "38 مركبة · توضيحي")],
        [t("Weighbridge records", "سجلات الموازين"), t("12 weeks · 1,284 tonnes", "12 أسبوعاً · 1,284 طن")],
        [t("Traceability", "التتبع"), t("Source → recovery → reporting", "المصدر ← الاسترداد ← التقارير")],
      ]).map(([label, description]) => <div key={label}><strong>{label}</strong><span>{description}</span></div>)}</div>
    </div></div>
    <footer className="svc-dash-disclaimer">{carbon ? t("Interface concept under development – dummy figures.", "تصور واجهة قيد التطوير – أرقام وهمية.") : t("Illustrative interface with dummy figures – not actual data.", "واجهة توضيحية بأرقام وهمية – ليست بيانات فعلية.")}</footer>
      </div>
    </div>
  </div>;
}

export function WastraqDataFlow({ includePlatform = true }: { includePlatform?: boolean } = {}) {
  const t = useT();
  const stages = [
    [t("Source", "المصدر"), t("Bins, sites, generators", "الحاويات والمواقع ومصادر النفايات")],
    [t("Fleet", "الأسطول"), t("GPS, geofences, routes", "GPS والنطاقات الجغرافية والمسارات")],
    [t("Weighbridge", "الميزان الأرضي"), t("Real-time IoT weights", "أوزان آنية عبر إنترنت الأشياء")],
    [t("AI vision", "الرؤية بالذكاء الاصطناعي"), t("Material & brand ID", "تحديد المواد والعلامات التجارية")],
    ["MRF", t("Outputs & quality", "المخرجات والجودة")],
    [t("Platform", "المنصة"), t("Analytics & reports", "التحليلات والتقارير")],
  ];
  const visibleStages = includePlatform ? stages : stages.slice(0, 5);
  return <ol className="svc-data-flow" aria-label={t("WASTRAQ data flow", "تدفق بيانات WASTRAQ")}>{visibleStages.map(([stage, description], index) => <li key={stage} data-service-reveal data-service-order={index}><small>0{index + 1}</small><strong>{stage}</strong><p>{description}</p>{index < visibleStages.length - 1 && <span className="svc-flow-connector" data-service-line aria-hidden="true"><svg viewBox="0 0 32 12"><path d="M0 6 H29 M24 1 L29 6 L24 11" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></span>}</li>)}</ol>;
}
