"use client";
import Link from "next/link";
import { useT, useLang } from "../../lib/i18n";
import { solutions } from "../../lib/content";
import { serviceExtras } from "../../lib/service-experience";
import { serviceHref } from "../../lib/service-navigation";
import { Arrow } from "../ui";
import { IconArrow } from "../Icons";
import { ServicesMotionBoundary } from "./ServiceExperience";
import "./services.css";

export default function SustainabilityOverview() {
  const t = useT();
  const { lang } = useLang();
  const cardDescriptions = [
    t("Integrated solid waste systems, efficient collection and segregation, and city-wide sustainability roadmaps.", "أنظمة متكاملة للنفايات الصلبة وجمع وفرز فعّالان وخرائط طريق للاستدامة على مستوى المدينة."),
    t("Net Zero strategies and roadmaps, Scope 1, 2 and 3 accounting, and decarbonisation.", "استراتيجيات وخرائط طريق للحياد الصفري ومحاسبة النطاقات 1 و2 و3 وخفض الانبعاثات."),
    t("EPR compliance, plastic waste traceability, recycling partner verification and digital monitoring.", "الامتثال لمتطلبات EPR وتتبع النفايات البلاستيكية والتحقق من شركاء إعادة التدوير والمراقبة الرقمية."),
    t("Assessing whether eligible projects could generate additional economic value through environmental and carbon credits.", "تقييم إمكانية تحقيق المشاريع المؤهلة قيمة اقتصادية إضافية من خلال الأرصدة البيئية والكربونية."),
    t("Structured, credible sustainability reports backed by dashboards and measurable KPIs.", "تقارير استدامة منظمة وموثوقة مدعومة بلوحات معلومات ومؤشرات أداء قابلة للقياس."),
    t("AI waste identification, digital traceability, fleet tracking, connected weighbridges and real-time dashboards.", "تحديد النفايات بالذكاء الاصطناعي والتتبع الرقمي ومتابعة الأسطول والموازين المتصلة ولوحات المعلومات الآنية."),
    t("Advanced MRFs, Dark MRF concepts, robotic segregation, upcycling and resource recovery.", "مرافق MRF متقدمة ومفاهيم Dark MRF والفرز الروبوتي وإعادة التدوير النوعي واسترداد الموارد."),
  ];
  return <ServicesMotionBoundary>
    <section className="svc-detail-hero">
      <div className="svc-inner">
        <nav className="svc-breadcrumbs" aria-label={t("Breadcrumb", "مسار التنقل")}><Link href="/services">{t("Services", "الخدمات")}</Link><span aria-hidden="true">/</span><span aria-current="page">{t("Sustainability Solutions", "حلول الاستدامة")}</span></nav>
        <p className="svc-kicker" data-service-reveal>{t("Solutions", "الحلول")}</p>
        <h1 className="svc-title" data-service-reveal="heading">{t("Seven specialist practices, one goal: measurable value", "سبعة تخصصات متخصصة، وهدف واحد: قيمة قابلة للقياس")}</h1>
        <p className="svc-copy" data-service-reveal>{t("Integrated solutions for governments and organisations across waste management, Net Zero, EPR, environmental credits, ESG reporting, technology and infrastructure.", "حلول متكاملة للحكومات والمؤسسات في إدارة النفايات والحياد الصفري وEPR والأرصدة البيئية وتقارير ESG والتكنولوجيا والبنية التحتية.")}</p>
        <div className="svc-links" data-service-reveal><a href="#solution-overview" className="svc-link svc-link-orange">{t("Explore our solutions", "استكشف حلولنا")} <Arrow /></a><Link href="/contact?subject=consultation" className="svc-link">{t("Schedule a Consultation", "حدد موعد استشارة")} <Arrow /></Link></div>
      </div>
    </section>
    <section className="svc-section svc-light" id="solution-overview">
      <div className="svc-inner">
        <div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Our Sustainability Solutions", "حلول الاستدامة لدينا")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Seven connected solution areas.", "سبعة مجالات مترابطة للحلول.")}</h2></div><p className="svc-copy" data-service-reveal>{t("Explore each specialist practice and the teams it serves.", "استكشف كل تخصص والجهات التي يخدمها.")}</p></div>
        <div className="svc-card-grid">{solutions.map((service, index) => <article className="svc-card svc-overview-card svc-card-dark" key={service.id} id={service.id} data-service-reveal data-service-order={index % 3}>
          <div className="svc-overview-image">
            <div className="svc-image-placeholder svc-image-placeholder-dark">
              <span className="svc-placeholder-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M21 15l-5-5-6 6-2-2-5 5" /></svg>
              </span>
              <strong>{t("Image to be added", "سيتم إضافة الصورة")}</strong>
              <small>{service.num} · {service.title[lang]}</small>
            </div>
          </div>
          <span className="svc-practice-num" style={{ color: "#70b9ff" }}>{service.num}</span>
          <h3>{service.title[lang]}</h3>
          <p>{cardDescriptions[index]}</p>
          <Link className="svc-text-link" href={serviceHref(index)}>{t("View details", "عرض التفاصيل")} <Arrow /></Link>
        </article>)}</div>
      </div>
    </section>
    <section className="svc-section svc-sage" id="solution-quick-guide"><div className="svc-inner">
      <div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Quick guide", "دليل سريع")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Which solution fits you?", "أي الحلول يناسبك؟")}</h2></div><p className="svc-copy" data-service-reveal>{t("Compare the intended audiences and related Sustainable Development Goals.", "قارن بين الجهات المستفيدة وأهداف التنمية المستدامة ذات الصلة.")}</p></div>
      <div className="svc-quick-table-wrap" data-service-reveal><table className="svc-quick-table"><thead><tr><th scope="col">{t("Solution", "الحل")}</th><th scope="col">{t("Who it is for", "الجهات المستفيدة")}</th><th scope="col">{t("Related SDGs", "أهداف التنمية المستدامة ذات الصلة")}</th></tr></thead><tbody>{solutions.map((service, index) => <tr key={service.id}><th scope="row"><Link href={serviceHref(index)}>{service.title[lang]}</Link></th><td>{serviceExtras[index].audience[lang]}</td><td>{serviceExtras[index].sdgs.join(", ")}</td></tr>)}</tbody></table></div>
    </div></section>
    <section data-reveal-group className="relative overflow-hidden border-t border-black/10 bg-[linear-gradient(180deg,#f6faf5_0%,#eef6f1_55%,#e6f0ea_100%)] pb-12 pt-20 text-ink lg:pb-16 lg:pt-24">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 20% 78%, rgba(21, 150, 106, 0.09) 0%, transparent 45%), radial-gradient(circle at 80% 24%, rgba(242, 140, 56, 0.09) 0%, transparent 50%)" }} aria-hidden="true" />
      <div className="svc-inner svc-cta-box relative text-center">
        <span className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white/60 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-forest" data-service-reveal><span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />{t("PARTNER WITH MPRO9", "تعاون مع MPRO9")}</span>
        <h2 className="display mx-auto mt-4 text-ink" data-service-reveal="heading">{t("Let’s create measurable environmental and economic value together", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/70" data-service-reveal>{t("Speak with our team about your waste, sustainability and Net Zero challenges.", "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري.")}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3" data-service-reveal><Link href="/contact?subject=consultation" className="btn btn-orange px-6 py-3 text-xs font-bold shadow-lg">{t("Schedule a Consultation", "حدد موعد استشارة")}<IconArrow className="h-4 w-4" /></Link><Link href="/#impact-simulator" className="btn border-ink/20 bg-white/60 px-5 py-3 text-xs font-semibold text-ink hover:bg-ink hover:text-paper">{t("Try our interactive tools", "جرّب أدواتنا التفاعلية")}<IconArrow className="h-4 w-4" /></Link></div>
      </div>
    </section>
  </ServicesMotionBoundary>;
}
