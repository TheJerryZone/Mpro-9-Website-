"use client";
import { useRef } from "react";
import { useT } from "../../lib/i18n";
import { Arrow } from "../ui";
import { IconChart, IconCheck, IconCpu, IconLeaf, IconPin, IconRadar, IconScale, IconTerminal } from "../Icons";
import ServiceDashboard, { WastraqDataFlow } from "../services/ServiceDashboards";
import { useServiceMotion } from "../services/useServiceMotion";
import "../services/services.css";
type ModuleKey = "ops" | "fleet" | "routing" | "collection" | "weighbridge" | "recovery" | "analytics";
export default function WastraqShowcase({ standalone = false, light = false }: { standalone?: boolean; light?: boolean }) {
  const t = useT();
  const root = useRef<HTMLElement>(null);
  useServiceMotion(root, t("en", "ar"));
  const modules: {
    id: ModuleKey;
    title: string;
    subtitle: string;
    desc: string;
    tag: string;
  }[] = [
    {
      id: "ops",
      title: t("Waste Operations", "عمليات النفايات"),
      subtitle: t("End-to-end site orchestration", "إدارة شاملة للمواقع"),
      desc: t(
        "Centralises stream classifications, shift activity and facility readiness across municipal and industrial sites.",
        "توحّد تصنيفات النفايات ونشاط الورديات وجاهزية المرافق عبر المواقع البلدية والصناعية."
      ),
      tag: t("Core Ops", "العمليات الأساسية"),
    },
    {
      id: "fleet",
      title: t("Fleet Tracking", "تتبع الأسطول"),
      subtitle: t("GPS & geofenced movement", "تتبع GPS والنطاقات الجغرافية"),
      desc: t(
        "Monitors active collection vehicles, entry-exit timestamps and corridor compliance across districts.",
        "تراقب مركبات الجمع النشطة وأوقات الدخول والخروج والالتزام بالمسارات."
      ),
      tag: t("Live GPS", "تتبع حي"),
    },
    {
      id: "routing",
      title: t("Route Optimisation", "تحسين المسارات"),
      subtitle: t("Dynamic pickup sequencing", "ترتيب ديناميكي للجمع"),
      desc: t(
        "Generates shorter, cleaner dispatch loops to cut idle fuel burn and eliminate missed bins.",
        "تنشئ مسارات جمع أقصر وأكثر كفاءة لخفض استهلاك الوقود وتفادي الحاويات الفائتة."
      ),
      tag: t("Dispatch", "التوجيه"),
    },
    {
      id: "collection",
      title: t("Collection Monitoring", "مراقبة الجمع"),
      subtitle: t("Checkpoint verification", "توثيق نقاط الاستلام"),
      desc: t(
        "Confirms bin clearance with timestamped manifests as collection vehicles pass each pickup node.",
        "تؤكد تفريغ الحاويات بسجلات رقمية موثقة بالوقت عند مرور المركبات بكل نقطة."
      ),
      tag: t("Checkpoints", "نقاط التحقق"),
    },
    {
      id: "weighbridge",
      title: t("Weighbridge Records", "سجلات الموازين الأرضية"),
      subtitle: t("Automated gate scale sync", "مزامنة آلية عند البوابة"),
      desc: t(
        "Captures gross, tare and net tonnages straight from connected weighbridges with zero manual re-entry.",
        "تسجّل الأوزان الإجمالية والصافية مباشرة من الموازين الأرضية دون إدخال يدوي."
      ),
      tag: t("Scale API", "ربط الموازين"),
    },
    {
      id: "recovery",
      title: t("Material Recovery", "استرداد المواد"),
      subtitle: t("AI polymer & brand ID", "تحديد البوليمرات والعلامات"),
      desc: t(
        "Links sorted MRF output streams and EPR packaging recovery directly to verified recyclers.",
        "تربط مخرجات الفرز واسترداد العبوات ضمن مسؤولية المنتج بجهات التدوير المعتمدة."
      ),
      tag: t("EPR Custody", "تتبع EPR"),
    },
    {
      id: "analytics",
      title: t("Operational Analytics", "التحليلات التشغيلية"),
      subtitle: t("Audit-ready ESG disclosures", "تقارير استدامة جاهزة للتدقيق"),
      desc: t(
        "Compiles landfill diversion indicators and operational trends for city leaders and compliance teams.",
        "تجمع مؤشرات التحويل عن المكبات والاتجاهات التشغيلية للإدارات وفرق الامتثال."
      ),
      tag: t("ESG Reports", "تقارير ESG"),
    },
  ];


  const features = [
    { label: t("AI-based waste identification", "تحديد النفايات بالذكاء الاصطناعي"), icon: <IconCpu /> },
    { label: t("Brand-wise plastic segregation", "فرز البلاستيك حسب العلامة التجارية"), icon: <IconRadar /> },
    { label: t("GPS and geofencing", "نظام GPS والنطاقات الجغرافية"), icon: <IconPin /> },
    { label: t("Digital waste tracking", "التتبع الرقمي للنفايات"), icon: <IconTerminal /> },
    { label: t("EPR credit monitoring", "مراقبة أرصدة EPR"), icon: <IconChart /> },
    { label: t("IoT weighment integration", "تكامل الوزن بإنترنت الأشياء"), icon: <IconScale /> },
    { label: t("Environmental impact analytics", "تحليلات الأثر البيئي"), icon: <IconChart /> },
    { label: t("Carbon emissions tracking", "تتبع انبعاثات الكربون"), icon: <IconLeaf /> },
    { label: t("Automated ESG and sustainability reporting", "إعداد تقارير ESG والاستدامة آلياً"), icon: <IconTerminal /> },
    { label: t("Municipal and enterprise dashboards", "لوحات معلومات للبلديات والمؤسسات"), icon: <IconCheck /> },
  ];  return <section ref={root} id="wastraq" className={`svc ${light ? "svc-light" : "svc-dark"} ${standalone ? "svc-section" : ""}`}>
    <div className={standalone ? "svc-inner" : ""}>
      <div className="svc-section-head"><div data-service-reveal="left"><span className="svc-status">{t("AVAILABLE / FLAGSHIP", "متاح / المنصة الرائدة")}</span><p className="svc-kicker" style={{ marginTop: 24 }}>WASTRAQ PLATFORM</p><h2 className="svc-title">{t("Circular Economy Intelligence Platform", "منصة ذكاء الاقتصاد الدائري")}</h2></div><div data-service-reveal="right"><p className="svc-copy">{t("An AI-powered environmental intelligence and waste traceability platform giving municipalities, enterprises, waste companies and EPR-obligated entities complete visibility from source to final destination.", "منصة للذكاء البيئي وتتبع النفايات بالذكاء الاصطناعي تمنح البلديات والمؤسسات وشركات النفايات والجهات الملزمة بـEPR رؤية كاملة من المصدر إلى الوجهة النهائية.")}</p><div className="svc-links"><a className="svc-link svc-link-orange" href="/contact?subject=wastraq-demo">{t("Explore WASTRAQ – request a demo", "استكشف WASTRAQ – اطلب عرضاً")} <Arrow /></a><a className="svc-link svc-link-blue" href="https://wastraq.com/" target="_blank" rel="noopener noreferrer">{t("Visit WASTRAQ", "زيارة WASTRAQ")} <Arrow /></a></div></div></div>
      <ServiceDashboard kind="wastraq" />
      <div style={{ marginTop: 56 }}><p className="svc-kicker" data-service-reveal>{t("Key features", "الميزات الرئيسية")}</p><div className="svc-feature-grid">{features.map((feature, index) => <article className="svc-feature" key={feature.label} data-service-reveal data-service-order={index}><span className="svc-feature-icon">{feature.icon}</span><h3>{feature.label}</h3></article>)}</div></div>
      <div style={{ marginTop: 52 }}><p className="svc-kicker" data-service-reveal>{t("How the data flows", "كيف تتدفق البيانات")}</p><WastraqDataFlow /></div>
      <div style={{ marginTop: 56 }}><p className="svc-kicker" data-service-reveal>{t("Connected capabilities", "القدرات المتصلة")}</p><h3 style={{ fontSize: 28, letterSpacing: "-.04em", marginBottom: 30 }} data-service-reveal>{t("Inspect the platform modules.", "استكشف وحدات المنصة.")}</h3><div className="svc-module-grid">{modules.map((module) => <details className="svc-module" key={module.id} open={module.id === "fleet"} data-service-reveal><summary><span className="svc-module-tag">{module.tag}</span><strong>{module.title}</strong><span aria-hidden="true">+</span></summary><div><p style={{ fontSize: 12, color: "#f39a45", marginBottom: 12 }}>{module.subtitle}</p><p style={{ fontSize: 13, color: "#aeb9c8", lineHeight: 1.9 }}>{module.desc}</p></div></details>)}</div></div>
    </div>
  </section>;
}
