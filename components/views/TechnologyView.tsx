"use client";
import Link from "next/link";
import { useLang, useT } from "../../lib/i18n";
import { projects } from "../../lib/content";
import WastraqShowcase from "../sections/WastraqShowcase";
import KarbantraqShowcase from "../sections/KarbantraqShowcase";
import { Arrow, Img } from "../ui";
import { ServicesMotionBoundary } from "../services/ServiceExperience";
import { TechnologyPortfolio, TechnologyPrinciples, WaterResourceIntelligence } from "../services/TechnologyExperience";
import "../services/services.css";

export default function TechnologyView() {
  const { lang } = useLang();
  const t = useT();
  const fieldSystems = ["sortiva", "robotic-arm", "pet", "segregation", "watraq", "bsf", "carbon-capture"]
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  return <ServicesMotionBoundary>
    <section className="svc-detail-hero"><div className="svc-inner"><nav className="svc-breadcrumbs" aria-label={t("Breadcrumb", "مسار التنقل")}><Link href="/services">{t("Services", "الخدمات")}</Link><span aria-hidden="true">/</span><span aria-current="page">{t("Technology & Innovation", "التكنولوجيا والابتكار")}</span></nav><p className="svc-kicker" data-service-reveal>{t("Technology", "التكنولوجيا")}</p><h1 className="svc-title" data-service-reveal="heading">{t("Our environmental intelligence portfolio.", "محفظتنا للذكاء البيئي.")}</h1><p className="svc-copy" data-service-reveal>{t("Digital platforms that connect waste and resource operations to data and turn environmental impact into reliable intelligence for decision-makers.", "منصات رقمية تربط عمليات النفايات والموارد بالبيانات وتحول الأثر البيئي إلى معلومات موثوقة لصنّاع القرار.")}</p><div className="svc-links" data-service-reveal><a className="svc-link svc-link-orange" href="#wastraq">{t("Explore WASTRAQ", "استكشف WASTRAQ")} <Arrow /></a><a className="svc-link" href="#karbantraq">{t("Discover KARBANTRAQ", "اكتشف KARBANTRAQ")} <Arrow /></a><a className="svc-link" href="#water-resource-intelligence">{t("Water & Resource Intelligence", "ذكاء المياه والموارد")} <Arrow /></a></div></div></section>
    <TechnologyPortfolio />
    <WastraqShowcase standalone light />
    <KarbantraqShowcase standalone light />
    <WaterResourceIntelligence />
    <section className="svc-section svc-light"><div className="svc-inner"><div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Applied Field Systems & R&D", "الأنظمة الميدانية والبحث التطبيقي")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Engineering behind the platforms.", "الهندسة التي تدعم المنصات.")}</h2></div><Link className="svc-text-link" href="/projects" data-service-reveal>{t("View all projects", "عرض جميع المشاريع")} <Arrow /></Link></div><div className="svc-card-grid">{fieldSystems.map((project) => <article className="svc-card" key={project.id} data-service-reveal><div style={{ height: 180, overflow: "hidden", background: "#e6ece3" }}><Img src={project.image} alt={project.name} className={`h-full w-full ${project.image?.includes("/Projects/") && !project.image.endsWith(".jpg") ? "bg-white object-contain p-4" : "object-cover"}`} fallback={<div className="grid h-full place-items-center p-8 text-center text-lg font-semibold">{project.name}</div>} /></div><p style={{ color: "#2457d6", fontSize: 11, fontWeight: 700 }}>{project.kind[lang]}</p><h3 style={{ marginTop: 12 }}>{project.name}</h3><p>{project.text[lang]}</p><a className="svc-text-link" href={project.url} target="_blank" rel="noopener noreferrer">{t("Inspect", "استعراض")} <Arrow /></a></article>)}</div></div></section>
    <section className="svc-section svc-cobalt" id="development-partners"><div className="svc-inner" data-service-reveal><p className="svc-kicker">{t("Development Partners", "شركاء التطوير")}</p><h2 className="svc-title">{t("Connect engineering, data and implementation.", "اربط الهندسة والبيانات والتنفيذ.")}</h2><p className="svc-copy">{t("Discuss environmental intelligence integration and development opportunities with our team.", "ناقش فرص تطوير وتكامل الذكاء البيئي مع فريقنا.")}</p><div className="svc-links"><Link className="svc-link svc-link-orange" href="/contact?subject=technology-partnership">{t("Discuss a development partnership", "ناقش شراكة تطوير")} <Arrow /></Link></div></div></section>
    <TechnologyPrinciples />
    <section className="svc-section svc-sage"><div className="svc-inner" data-service-reveal><p className="svc-kicker">{t("Call to action", "دعوة لاتخاذ إجراء")}</p><h2 className="svc-title">{t("Let’s create measurable environmental and economic value together", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس")}</h2><p className="svc-copy">{t("Speak with our team about your waste, sustainability and Net Zero challenges.", "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري.")}</p><div className="svc-links"><Link className="svc-link svc-link-orange" href="/contact?subject=consultation">{t("Schedule a Consultation", "حدد موعد استشارة")} <Arrow /></Link><Link className="svc-link" href="/#impact-simulator">{t("Try our interactive tools", "جرّب أدواتنا التفاعلية")} <Arrow /></Link></div></div></section>
  </ServicesMotionBoundary>;
}
