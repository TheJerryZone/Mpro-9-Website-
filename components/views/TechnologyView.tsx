"use client";
import Link from "next/link";
import { useT } from "../../lib/i18n";
import WastraqShowcase from "../sections/WastraqShowcase";
import KarbantraqShowcase from "../sections/KarbantraqShowcase";
import { Arrow } from "../ui";
import { IconArrow } from "../Icons";
import { ServicesMotionBoundary } from "../services/ServiceExperience";
import { TechnologyPrinciples, WaterResourceIntelligence } from "../services/TechnologyExperience";
import "../services/services.css";

export default function TechnologyView() {
  const t = useT();
  return (
    <ServicesMotionBoundary>
      <section className="svc-detail-hero svc-technology-hero">
        <div className="svc-inner svc-tech-hero-inner">
          <div>
          <nav className="svc-breadcrumbs" aria-label={t("Breadcrumb", "مسار التنقل")}>
            <Link href="/services">{t("Services", "الخدمات")}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t("Technology & Innovation", "التكنولوجيا والابتكار")}</span>
          </nav>
          <p className="svc-kicker" data-service-reveal>{t("Technology", "التكنولوجيا")}</p>
          <h1 className="svc-title" data-service-reveal="heading">{t("Our environmental intelligence portfolio", "محفظتنا للذكاء البيئي")}</h1>
          <p className="svc-copy" data-service-reveal>
            {t(
              "Digital platforms that connect waste and resource operations to data and turn environmental impact into reliable intelligence for decision-makers.",
              "منصات رقمية تربط عمليات النفايات والموارد بالبيانات وتحول الأثر البيئي إلى معلومات موثوقة لصنّاع القرار."
            )}
          </p>
          <div className="svc-availability-row" data-service-reveal aria-label={t("Product availability indicators", "مؤشرات توفر المنتجات")}>
            <a className="svc-status" href="#wastraq">{t("Available / flagship", "متاح / المنصة الرائدة")}</a>
            <a className="svc-status svc-status-dev" href="#karbantraq">{t("Under development", "قيد التطوير")}</a>
            <a className="svc-status svc-status-future" href="#water-resource-intelligence">{t("Future concept", "مفهوم مستقبلي")}</a>
          </div>
          <div className="svc-links" data-service-reveal>
            <a className="svc-link svc-link-orange" href="#wastraq">{t("Explore WASTRAQ", "استكشف WASTRAQ")} <Arrow /></a>
            <a className="svc-link" href="#karbantraq">{t("Discover KARBANTRAQ", "اكتشف KARBANTRAQ")} <Arrow /></a>
            <a className="svc-link" href="#water-resource-intelligence">{t("Water & Resource Intelligence", "ذكاء المياه والموارد")} <Arrow /></a>
          </div>
          </div>
          <figure className="svc-tech-hero-image" data-service-reveal="depth">
            <img src="/images/services/technology-innovation-hero.jpg" alt={t("Environmental intelligence operations center and recovery facility", "مركز عمليات الذكاء البيئي ومنشأة استرداد الموارد")} />
            <figcaption>{t("Concept visual · data, operations and environmental evidence", "صورة مفاهيمية · البيانات والعمليات والأدلة البيئية")}</figcaption>
          </figure>
        </div>
      </section>
      <WastraqShowcase standalone />
      <KarbantraqShowcase standalone light />
      <WaterResourceIntelligence />
      <TechnologyPrinciples />
      <section data-reveal-group className="relative overflow-hidden border-t border-black/10 bg-[linear-gradient(180deg,#f6faf5_0%,#eef6f1_55%,#e6f0ea_100%)] pb-12 pt-20 text-ink lg:pb-16 lg:pt-24">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 20% 78%, rgba(21, 150, 106, 0.09) 0%, transparent 45%), radial-gradient(circle at 80% 24%, rgba(242, 140, 56, 0.09) 0%, transparent 50%)" }} aria-hidden="true" />
        <div className="svc-inner svc-cta-box relative text-center">
          <span className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white/60 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-forest" data-service-reveal>
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            {t("PARTNER WITH MPRO9", "تعاون مع MPRO9")}
          </span>
          <h2 className="display mx-auto mt-4 text-ink" data-service-reveal="heading">
            {t("Let’s create measurable environmental and economic value together", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70" data-service-reveal>
            {t("Speak with our team about your waste, sustainability and Net Zero challenges.", "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري.")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3" data-service-reveal>
            <Link href="/contact?subject=consultation" className="btn btn-orange px-6 py-3 text-xs font-bold shadow-lg">
              {t("Schedule a Consultation", "حدد موعد استشارة")}
              <IconArrow className="h-4 w-4" />
            </Link>
            <Link href="/#impact-simulator" className="btn border-ink/20 bg-white/60 px-5 py-3 text-xs font-semibold text-ink hover:bg-ink hover:text-paper">
              {t("Try our interactive tools", "جرّب أدواتنا التفاعلية")}
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </ServicesMotionBoundary>
  );
}
