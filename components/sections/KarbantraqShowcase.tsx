"use client";
import { useRef } from "react";
import { useT } from "../../lib/i18n";
import { Arrow } from "../ui";
import { IconChart, IconLeaf, IconPin, IconRadar, IconScale, IconTerminal } from "../Icons";
import ServiceDashboard from "../services/ServiceDashboards";
import { useServiceMotion } from "../services/useServiceMotion";
import "../services/services.css";
type ZoneKey = "plantation" | "watershed" | "carbon";
export default function KarbantraqShowcase({ standalone = false, light = false }: { standalone?: boolean; light?: boolean }) {
  const t = useT();
  const root = useRef<HTMLElement>(null);
  useServiceMotion(root, t("en", "ar"));
  const zones: Record<
    ZoneKey,
    {
      badge: string;
      title: string;
      geospatial: string;
      records: string;
      reporting: string;
      color: string;
    }
  > = {
    plantation: {
      badge: "Zone A · Plantation",
      title: t("Tree & Plantation Monitoring", "مراقبة الأشجار ومشاريع التشجير"),
      geospatial: t("Geotagged parcels & survival checks", "مواقع محددة جغرافياً ومتابعة النمو"),
      records: t("Species inventory & age logs", "سجلات الأنواع وأعمار الغرس"),
      reporting: t("Structured seasonal assessment summaries", "ملخصات تقييم موسمية منظمة"),
      color: "#69B85A",
    },
    watershed: {
      badge: "Zone B · Nature Plot",
      title: t("Environmental Activity Records", "سجلات الأنشطة البيئية"),
      geospatial: t("Parcel boundary & moisture indicators", "حدود المواقع ومؤشرات الرطوبة"),
      records: t("Field maintenance & ecological logs", "سجلات الصيانة والأنشطة البيئية"),
      reporting: t("Verification documentation readiness", "جاهزية وثائق الرصد والتحقق"),
      color: "#F28C38",
    },
    carbon: {
      badge: "Zone C · MRV Scope",
      title: t("Carbon Project Assessment", "تقييم مشاريع الكربون"),
      geospatial: t("Multi-site baseline boundary mapping", "رسم حدود خط الأساس عبر المواقع"),
      records: t("Scope 1–3 & nature-based data inputs", "مدخلات النطاقات 1–3 والطبيعة"),
      reporting: t("Methodology-aligned evaluation schema", "هيكلة التقييم وفق المنهجيات المعتمدة"),
      color: "#247BFF",
    },
  };


  return <section ref={root} id="karbantraq" className={`svc ${light ? "svc-sage" : "svc-dark"} ${standalone ? "svc-section" : ""}`}><div className={standalone ? "svc-inner" : ""}>
    <div className="svc-section-head"><div data-service-reveal="left"><span className="svc-status svc-status-dev">{t("UNDER DEVELOPMENT", "قيد التطوير")}</span><p className="svc-kicker" style={{marginTop: 24}}>KARBANTRAQ PLATFORM</p><h2 className="svc-title">{t("Carbon & Environmental Intelligence", "الذكاء الكربوني والبيئي")}</h2></div><div data-service-reveal="right"><p className="svc-copy">{t("An emerging solution for carbon and environmental impact measurement, monitoring and management. It is currently under development, with early-engagement opportunities for interested organisations.", "حل ناشئ لقياس ومراقبة وإدارة الكربون والأثر البيئي. وهو قيد التطوير حالياً، مع فرص للتواصل المبكر للمؤسسات المهتمة.")}</p><div className="svc-links"><a className="svc-link svc-link-orange" href="/contact?subject=technology-partnership">{t("Register early-access interest", "سجّل اهتمامك بالوصول المبكر")} <Arrow /></a><a className="svc-link" href="https://karbantraq.com/" target="_blank" rel="noopener noreferrer">{t("Explore KARBANTRAQ", "استكشف KARBANTRAQ")} <Arrow /></a></div></div></div>
    <ServiceDashboard kind="karbantraq" />
    <div style={{ marginTop: 52 }}><p className="svc-kicker" data-service-reveal>{t("Product capabilities", "قدرات المنتج")}</p><div className="svc-feature-grid">
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconChart /></span><h3>{t("Carbon footprint intelligence", "ذكاء البصمة الكربونية")}</h3></article>
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconRadar /></span><h3>{t("Carbon project assessment", "تقييم مشاريع الكربون")}</h3></article>
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconLeaf /></span><h3>{t("Environmental impact measurement", "قياس الأثر البيئي")}</h3></article>
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconPin /></span><h3>{t("Plantation and nature-based project monitoring", "مراقبة التشجير والمشاريع القائمة على الطبيعة")}</h3></article>
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconScale /></span><h3>{t("Carbon data management", "إدارة بيانات الكربون")}</h3></article>
      <article className="svc-feature" data-service-reveal><span className="svc-feature-icon"><IconTerminal /></span><h3>{t("Climate impact reporting", "إعداد تقارير الأثر المناخي")}</h3></article></div></div>
    <div style={{marginTop: 55}}><p className="svc-kicker" data-service-reveal>{t("Upcoming platform capabilities", "قدرات المنصة القادمة")}</p><div className="svc-module-grid">{(Object.keys(zones) as ZoneKey[]).map((key) => <article key={key} className="svc-module svc-module-static" data-service-reveal><span className="svc-module-tag">{zones[key].badge}</span><h3 style={{fontSize: 21, letterSpacing: "-.04em", margin: "20px 0"}}>{zones[key].title}</h3><dl style={{fontSize: 12, lineHeight: 1.8, display: "grid", gap: 18}}><div><dt>{t("Geospatial Layer", "الطبقة الجغرافية")}</dt><dd>{zones[key].geospatial}</dd></div><div><dt>{t("Field Records", "السجلات الميدانية")}</dt><dd>{zones[key].records}</dd></div><div><dt>{t("Reporting Output", "مخرجات التقارير")}</dt><dd>{zones[key].reporting}</dd></div></dl></article>)}</div></div>
    <p className="svc-note" data-service-reveal>{t("Organises project assessment and verification documentation against recognised frameworks; credit issuance is subject to independent registries.", "تنظم تقييم المشاريع ووثائق التحقق وفق أطر معترف بها؛ ويخضع إصدار الأرصدة لقرارات السجلات المستقلة.")}</p>
  </div></section>;
}
