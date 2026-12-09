"use client";
import { useState } from "react";
import { useT } from "../../lib/i18n";
import { ServiceHero, SevenPractices, ServiceSelection, ServiceHowWeWork, ServicesMotionBoundary } from "../services/ServiceExperience";
import { TechnologyPortfolio } from "../services/TechnologyExperience";
import ServiceDashboard, { WastraqDataFlow } from "../services/ServiceDashboards";
import EngineeringWorkflow from "../sections/EngineeringWorkflow";
import {
  IotTelemetrySim,
  MaterialRecoverySim,
  RoboticArmSim,
  VisionDetectionSim,
} from "../sections/ServiceSimulations";
import { Arrow, Cta, H, Section } from "../ui";

export default function Services() {
  const t = useT();
  const [compareMode, setCompareMode] = useState<"split" | "traditional" | "intelligent">("split");

  const comparisonRows = [
    {
      aspect: t("Operations", "العمليات"),
      traditional: t("Conventional waste collection processes", "عمليات جمع نفايات تقليدية"),
      intelligent: t("Data-driven waste intelligence", "ذكاء نفايات قائم على البيانات"),
    },
    {
      aspect: t("Visibility", "الرؤية التشغيلية"),
      traditional: t("Limited visibility into operations", "رؤية محدودة للعمليات الميدانية"),
      intelligent: t("Improved operational visibility", "رؤية تشغيلية محسّنة ومتصلة"),
    },
    {
      aspect: t("Reporting", "التقارير"),
      traditional: t("Manual reporting where applicable", "تقارير يدوية عند الحاجة"),
      intelligent: t("Digital reporting", "تقارير رقمية منظمة"),
    },
    {
      aspect: t("Information Flow", "تدفق المعلومات"),
      traditional: t("Fragmented information", "معلومات متفرقة وغير مترابطة"),
      intelligent: t("Connected environmental information", "معلومات بيئية متصلة وموحدة"),
    },
  ];

  return (
    <ServicesMotionBoundary>
      <ServiceHero />
      <section className="svc-section svc-light">
        <div className="svc-inner svc-intro-grid">
          <div className="svc-intro-card svc-overview-card" data-service-reveal="left">
            <p className="svc-kicker">{t("Sustainability Solutions", "حلول الاستدامة")}</p>
            <h3>{t("Strategy grounded in operations.", "استراتيجية ترتكز على العمليات.")}</h3>
            <p className="svc-copy">{t("Integrated solutions for governments and organisations across waste management, Net Zero, EPR, environmental credits, ESG reporting, technology and infrastructure.", "حلول متكاملة للحكومات والمؤسسات في إدارة النفايات والحياد الصفري ومسؤولية المنتج الممتدة والأرصدة البيئية وتقارير الاستدامة والتكنولوجيا والبنية التحتية.")}</p>
            <a className="svc-text-link" href="/services/sustainability-solutions">{t("Explore sustainability solutions", "استكشف حلول الاستدامة")} <Arrow /></a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="right">
            <p className="svc-kicker">{t("Technology & Innovation", "التكنولوجيا والابتكار")}</p>
            <h3>{t("Environmental intelligence, connected.", "ذكاء بيئي متصل.")}</h3>
            <p className="svc-copy">{t("Digital platforms that connect waste and resource operations to data and turn environmental impact into reliable intelligence for decision-makers.", "منصات رقمية تربط عمليات النفايات والموارد بالبيانات وتحول الأثر البيئي إلى معلومات موثوقة لصناع القرار.")}</p>
            <a className="svc-text-link" href="/services/technology-innovation">{t("Explore technology & innovation", "استكشف التكنولوجيا والابتكار")} <Arrow /></a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="left">
            <p className="svc-kicker">{t("Industries We Serve", "القطاعات التي نخدمها")}</p>
            <h3>{t("Solutions for the sectors shaping a circular future.", "حلول للقطاعات التي تصنع مستقبلاً دائرياً.")}</h3>
            <p className="svc-copy">{t("We work with government and municipalities, infrastructure and industrial parks, FMCG, hospitality, retail, healthcare, education, logistics, waste and recycling organisations.", "نعمل مع الجهات الحكومية والبلديات والبنية التحتية والمناطق الصناعية والسلع الاستهلاكية والضيافة والتجزئة والرعاية الصحية والتعليم واللوجستيات ومؤسسات النفايات والتدوير.")}</p>
            <a className="svc-text-link" href="/projects">{t("Explore industry project examples", "استكشف أمثلة المشاريع حسب القطاع")} <Arrow /></a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="right">
            <p className="svc-kicker">{t("Sustainability Calculators & Assessments", "حاسبات وتقييمات الاستدامة")}</p>
            <h3>{t("Turn a first question into a practical next step.", "حوّل سؤالك الأول إلى خطوة عملية.")}</h3>
            <p className="svc-copy">{t("Use the interactive waste-diversion impact simulator or request a tailored Net Zero readiness assessment for your organisation.", "استخدم محاكي أثر تحويل النفايات التفاعلي أو اطلب تقييماً مخصصاً لجاهزية مؤسستك للحياد الصفري.")}</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a className="svc-text-link" href="/contact?subject=net-zero-readiness-assessment">{t("Request a Net Zero Readiness Assessment", "اطلب تقييم الجاهزية للحياد الصفري")} <Arrow /></a>
              <a className="svc-text-link" href="/#impact-simulator">{t("Open the Waste Diversion Impact Simulator", "افتح محاكي أثر تحويل النفايات")} <Arrow /></a>
            </div>
          </div>
        </div>
      </section>
      <SevenPractices />
      <ServiceSelection />
      <TechnologyPortfolio />
      <section className="svc-section svc-light" id="platform-dashboards">
        <div className="svc-inner">
          <p className="svc-kicker" data-service-reveal>{t("Illustrative platform workspaces", "مساحات عمل توضيحية للمنصات")}</p>
          <h2 className="svc-title" data-service-reveal="heading">{t("From field activity to decision-ready data.", "من النشاط الميداني إلى بيانات تدعم القرار.")}</h2>
          <ServiceDashboard kind="wastraq" />
          <div className="svc-dark" style={{padding: "24px", marginTop: "20px"}}><WastraqDataFlow /></div>
          <div style={{marginTop: "56px"}}><ServiceDashboard kind="karbantraq" /></div>
        </div>
      </section>
      <Section id="simulations" tone="paper">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-mproblue">
            {t("Interactive Engineering Environments", "بيئات الهندسة التفاعلية")}
          </p>
          <H className="h2 mt-2 !text-[clamp(1.35rem,2.45vw,2.15rem)]">
            {t("Inspect how MPRO9 systems operate.", "استكشف آلية عمل أنظمة MPRO9.")}
          </H>
        </div>

        <div data-choreo="depth" className="mt-10 space-y-8">
          <MaterialRecoverySim />
          <RoboticArmSim />
          <VisionDetectionSim />
          <IotTelemetrySim />
        </div>
      </Section>

      <EngineeringWorkflow tone="dark" compact />
      <ServiceHowWeWork />

      {}
      <Section tone="charcoal">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-lime">
              {t("Operational Paradigm", "نموذج التشغيل")}
            </span>
            <H className="h2 mt-2 !text-[clamp(1.45rem,2.8vw,2.55rem)]">
              {t("Traditional vs Intelligent Waste Management", "إدارة النفايات التقليدية مقابل الذكية")}
            </H>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-ink p-1" role="group" aria-label={t("Comparison view", "عرض المقارنة")}>
            {(
              [
                ["split", t("Side by Side", "جنباً إلى جنب")],
                ["traditional", t("Traditional", "التقليدي")],
                ["intelligent", t("Intelligent", "الذكي")],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setCompareMode(m)}
                aria-pressed={compareMode === m}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                  compareMode === m ? "bg-emerald text-white" : "text-silver hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div data-choreo="depth" className="mt-10 grid gap-6 lg:grid-cols-2">
          {compareMode !== "intelligent" && (
            <div className="rounded-2xl border border-white/12 bg-ink/80 p-7 transition-all">
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-xs font-semibold text-silver">
                {t("Traditional Approach", "النهج التقليدي")}
              </span>
              <ul className="mt-6 space-y-4">
                {comparisonRows.map((row) => (
                  <li key={row.aspect} className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0">
                    <span className="block font-mono text-[11px] uppercase text-silver/70">{row.aspect}</span>
                    <span className="mt-1 block text-sm font-medium text-paper/80">{row.traditional}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {compareMode !== "traditional" && (
            <div className="rounded-2xl border border-emerald/45 bg-gradient-to-br from-ink via-[#0A1E1B] to-[#08171D] p-7 shadow-xl transition-all">
              <span className="inline-flex rounded-full bg-emerald/20 px-3 py-0.5 text-xs font-bold text-lime">
                {t("Intelligent Approach", "النهج الذكي")}
              </span>
              <ul className="mt-6 space-y-4">
                {comparisonRows.map((row) => (
                  <li key={row.aspect} className="border-b border-white/12 pb-3.5 last:border-b-0 last:pb-0">
                    <span className="block font-mono text-[11px] uppercase text-cyan">{row.aspect}</span>
                    <span className="mt-1 block text-sm font-semibold text-white">{row.intelligent}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="mt-6 text-xs text-silver">
          {t(
            "Illustrative architectural comparison showing how digital environmental intelligence connects operational workflows.",
            "مقارنة توضيحية توضح كيف يربط الذكاء البيئي الرقمي مسارات العمل التشغيلية."
          )}
        </p>
      </Section>

      <Cta
        light
        title={t("Need an integrated engineering and sustainability programme?", "هل تحتاج إلى برنامج متكامل للهندسة والاستدامة؟")}
        label={t("Book a Consultation", "احجز استشارة")}
        href="/contact?subject=consultation"
        secondaryLabel={t("Impact Dashboard", "لوحة الأثر")}
        secondaryHref="/#impact-simulator"
      />
    </ServicesMotionBoundary>
  );
}
