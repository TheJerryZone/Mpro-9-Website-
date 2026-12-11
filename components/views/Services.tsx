"use client";
import { useT } from "../../lib/i18n";
import { ServiceHero, ServiceSelection, ServiceHowWeWork, ServicesMotionBoundary } from "../services/ServiceExperience";
import { TechnologyPortfolio } from "../services/TechnologyExperience";
import { Arrow, Cta } from "../ui";

export default function Services() {
  const t = useT();

  return (
    <ServicesMotionBoundary>
      <ServiceHero />
      <section className="svc-section svc-light">
        <div className="svc-inner svc-intro-grid">
          <div className="svc-intro-card svc-overview-card" data-service-reveal="left">
            <p className="svc-kicker">{t("Sustainability Solutions", "حلول الاستدامة")}</p>
            <h3>{t("Strategy grounded in operations.", "استراتيجية ترتكز على العمليات.")}</h3>
            <p className="svc-copy">
              {t(
                "Integrated solutions for governments and organisations across waste management, Net Zero, EPR, environmental credits, ESG reporting, technology and infrastructure.",
                "حلول متكاملة للحكومات والمؤسسات في إدارة النفايات والحياد الصفري ومسؤولية المنتج الممتدة والأرصدة البيئية وتقارير الاستدامة والتكنولوجيا والبنية التحتية."
              )}
            </p>
            <a className="svc-text-link" href="/services/sustainability-solutions">
              {t("Explore sustainability solutions", "استكشف حلول الاستدامة")} <Arrow />
            </a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="right">
            <p className="svc-kicker">{t("Technology & Innovation", "التكنولوجيا والابتكار")}</p>
            <h3>{t("Environmental intelligence, connected.", "ذكاء بيئي متصل.")}</h3>
            <p className="svc-copy">
              {t(
                "Digital platforms that connect waste and resource operations to data and turn environmental impact into reliable intelligence for decision-makers.",
                "منصات رقمية تربط عمليات النفايات والموارد بالبيانات وتحول الأثر البيئي إلى معلومات موثوقة لصناع القرار."
              )}
            </p>
            <a className="svc-text-link" href="/services/technology-innovation">
              {t("Explore technology & innovation", "استكشف التكنولوجيا والابتكار")} <Arrow />
            </a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="left">
            <p className="svc-kicker">{t("Industries We Serve", "القطاعات التي نخدمها")}</p>
            <h3>{t("Solutions for the sectors shaping a circular future.", "حلول للقطاعات التي تصنع مستقبلاً دائرياً.")}</h3>
            <p className="svc-copy">
              {t(
                "We work with government and municipalities, infrastructure and industrial parks, FMCG, hospitality, retail, healthcare, education, logistics, waste and recycling organisations.",
                "نعمل مع الجهات الحكومية والبلديات والبنية التحتية والمناطق الصناعية والسلع الاستهلاكية والضيافة والتجزئة والرعاية الصحية والتعليم واللوجستيات ومؤسسات النفايات والتدوير."
              )}
            </p>
            <a className="svc-text-link" href="/projects">
              {t("Explore industry project examples", "استكشف أمثلة المشاريع حسب القطاع")} <Arrow />
            </a>
          </div>
          <div className="svc-intro-card svc-overview-card" data-service-reveal="right">
            <p className="svc-kicker">{t("Sustainability Calculators & Assessments", "حاسبات وتقييمات الاستدامة")}</p>
            <h3>{t("Turn a first question into a practical next step.", "حوّل سؤالك الأول إلى خطوة عملية.")}</h3>
            <p className="svc-copy">
              {t(
                "Use the interactive waste-diversion impact simulator or request a tailored Net Zero readiness assessment for your organisation.",
                "استخدم محاكي أثر تحويل النفايات التفاعلي أو اطلب تقييماً مخصصاً لجاهزية مؤسستك للحياد الصفري."
              )}
            </p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a className="svc-text-link" href="/contact?subject=net-zero-readiness-assessment">
                {t("Request a Net Zero Readiness Assessment", "اطلب تقييم الجاهزية للحياد الصفري")} <Arrow />
              </a>
              <a className="svc-text-link" href="/#impact-simulator">
                {t("Open the Waste Diversion Impact Simulator", "افتح محاكي أثر تحويل النفايات")} <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>
      <ServiceSelection />
      <TechnologyPortfolio />
      <ServiceHowWeWork />
      <Cta
        light
        title={t("Let’s create measurable environmental and economic value together", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس")}
        sub={t("Speak with our team about your waste, sustainability and Net Zero challenges.", "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري.")}
        label={t("Schedule a Consultation", "حدد موعد استشارة")}
        href="/contact?subject=consultation"
        secondaryLabel={t("Try our interactive tools", "جرّب أدواتنا التفاعلية")}
        secondaryHref="/#impact-simulator"
      />
    </ServicesMotionBoundary>
  );
}
