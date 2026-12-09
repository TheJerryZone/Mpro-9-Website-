"use client";
import Link from "next/link";
import { useLang, useT } from "../../lib/i18n";
import { projects, solutions } from "../../lib/content";
import { serviceExtras, serviceVisuals } from "../../lib/service-experience";
import { serviceHref } from "../../lib/service-navigation";
import { Arrow, Img } from "../ui";
import { ServiceHowWeWork, ServicesMotionBoundary, SdgReferences } from "./ServiceExperience";
import "./services.css";

export function ServiceNavigation({ current }: { current?: number }) {
  const t = useT();
  const { lang } = useLang();
  const links = <ol>{solutions.map((service, index) => <li key={service.id}><Link href={serviceHref(index)} aria-current={index === current ? "page" : undefined}><span>{service.num}</span><span>{service.title[lang]}</span></Link></li>)}</ol>;
  return <nav className="svc-service-nav" aria-label={t("Service navigation", "التنقل بين الخدمات")}><h2>{t("Sustainability Solutions", "حلول الاستدامة")}</h2><div className="svc-desktop-nav">{links}</div><details className="svc-mobile-nav"><summary style={{ padding: "12px", fontSize: "13px", cursor: "pointer" }}>{current === undefined ? t("Choose a service", "اختر خدمة") : solutions[current].title[lang]}</summary>{links}</details><Link href="/services/sustainability-solutions" className="svc-text-link" style={{ padding: 0, marginTop: 20 }}>{t("All solution areas", "جميع مجالات الحلول")} <Arrow /></Link></nav>;
}

export default function ServiceDetail({ index }: { index: number }) {
  const { lang } = useLang();
  const t = useT();
  const service = solutions[index];
  const extra = serviceExtras[index];
  const related = service.relatedProjects.map((id) => projects.find((project) => project.id === id)).filter((project): project is NonNullable<typeof project> => Boolean(project));
  const toolHref = `/contact?subject=${extra.subject}&service=${service.id}`;
  const consultationHref = `/contact?subject=consultation&service=${service.id}`;
  return <ServicesMotionBoundary>
    <section className="svc-detail-hero" id={service.id}>
      <div className="svc-inner">
        <nav className="svc-breadcrumbs" aria-label={t("Breadcrumb", "مسار التنقل")}>
          <Link href="/services">{t("Services", "الخدمات")}</Link><span aria-hidden="true">/</span>
          <Link href="/services/sustainability-solutions">{t("Sustainability Solutions", "حلول الاستدامة")}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{service.num}</span>
        </nav>
        <div className="svc-detail-hero-grid">
          <div>
            <p className="svc-kicker" data-service-reveal>{t("Solutions", "الحلول")} · {service.num} / 07</p>
            <h1 data-service-reveal="heading">{service.title[lang]}</h1>
            <p className="svc-copy" data-service-reveal>{service.summary[lang]}</p>
            <div className="svc-links" data-service-reveal>
              <Link className="svc-link svc-link-orange" href={consultationHref}>{t("Book a Consultation", "احجز استشارة")} <Arrow /></Link>
              <a className="svc-link" href="#what-we-deliver">{t("Explore deliverables", "استكشف المخرجات")} <Arrow /></a>
            </div>
          </div>
          <div className="svc-detail-hero-visual" data-logo={index === 1 || index === 4} data-service-reveal="depth">
            <Img src={serviceVisuals[index]} alt={service.title[lang]} fallback={<div className="grid h-full place-items-center p-10 text-center"><span className="svc-title">{service.num}<br />{service.title[lang]}</span></div>} />
          </div>
        </div>
      </div>
    </section>
    <section className="svc-section svc-light">
      <div className="svc-inner svc-detail-layout">
        <ServiceNavigation current={index} />
        <div className="svc-detail-content">
          <section className="svc-content-block" id="who-it-is-for" data-service-reveal>
            <h2>{t("Who it is for", "لمن هذه الخدمة")}</h2>
            <p>{extra.audience[lang]}</p>
            <SdgReferences index={index} />
          </section>
          <section className="svc-content-block" id="what-we-deliver" data-service-reveal>
            <h2>{t("What we deliver", "ما نقدمه")}</h2>
            <ul className="svc-bullet-list">{extra.deliverables.map((deliverable) => <li key={deliverable.en}>{deliverable[lang]}</li>)}</ul>
          </section>
          <section className="svc-content-block" id="expected-outcomes" data-service-reveal>
            <h2>{t("Expected outcomes", "النتائج المتوقعة")}</h2>
            <ul className="svc-bullet-list">{service.applications.map((outcome) => <li key={outcome.en}>{outcome[lang]}</li>)}</ul>
            {service.supportingNote && <p className="svc-note">{service.supportingNote[lang]}</p>}
          </section>
          <section className="svc-content-block" id="frameworks-notes" data-service-reveal>
            <h2>{t("Frameworks & notes", "الأطر والملاحظات")}</h2>
            {service.frameworks.map((framework) => <p className="svc-framework-note" key={framework.en}>{framework[lang]}</p>)}
            {service.creditStages && <div className="svc-credit-process">
              <h3>{t("From impact to issuance: five distinct stages", "من الأثر إلى الإصدار: خمس مراحل منفصلة")}</h3>
              <p>{t("We clearly distinguish between these stages in every assessment we deliver:", "نوضح الفروق بين هذه المراحل في كل تقييم نقدمه:")}</p>
              <ol className="svc-credit-flow">{service.creditStages.map((stage, step) => <li key={stage.title.en}><span className="svc-credit-number">0{step + 1}</span><strong>{stage.title[lang]}</strong><p>{stage.description[lang]}</p></li>)}</ol>
              {service.note && <p className="svc-note svc-important-disclaimer"><strong>{t("Important disclaimer", "إخلاء مسؤولية مهم")}</strong><br />{service.note[lang]}</p>}
              <Link className="svc-link svc-link-orange" href={toolHref}>{t("Try the Environmental Credits Opportunity tool", "جرّب أداة فرص الأرصدة البيئية")} <Arrow /></Link>
            </div>}
            {related.length > 0 && <div className="svc-related-context"><h3>{t("Related technologies & projects", "التقنيات والمشاريع ذات الصلة")}</h3><ul className="svc-bullet-list svc-tech-list">{service.tech.map((technology) => <li key={technology}>{technology}</li>)}</ul><div className="svc-related">{related.map((project) => <a href={project.url} target="_blank" rel="noopener noreferrer" key={project.id}><span>{project.name}</span><span style={{ fontWeight: 400, fontSize: 12 }}>{project.kind[lang]}</span><Arrow /></a>)}</div></div>}
          </section>
          {index !== 3 && <section className="svc-content-block" id="related-tool" data-service-reveal>
            <h2>{t("Related tool", "الأداة ذات الصلة")}</h2>
            <div className="svc-tool"><h3>{extra.tool[lang]}</h3><p>{t("Send our team an enquiry about this assessment.", "أرسل إلى فريقنا استفساراً حول هذا التقييم.")}</p><Link className="svc-link svc-link-orange" href={toolHref}>{t("Start now", "ابدأ الآن")} <Arrow /></Link></div>
          </section>}
          <section className="svc-content-block" id="how-we-work"><ServiceHowWeWork embedded /></section>
          <section className="svc-content-block" id="related-services" data-service-reveal>
            <h2>{t("Related services", "الخدمات ذات الصلة")}</h2>
            <div className="svc-related">{solutions.map((item, itemIndex) => itemIndex === index ? null : <Link key={item.id} href={serviceHref(itemIndex)}><span className="svc-practice-num" style={{ color: "#2457d6" }}>{item.num}</span><span>{item.title[lang]}</span><Arrow /></Link>)}</div>
          </section>
        </div>
      </div>
    </section>
    <section className="svc-section svc-cobalt"><div className="svc-inner" data-service-reveal><p className="svc-kicker">{t("Start a conversation", "ابدأ الحوار")}</p><h2 className="svc-title">{t("Let’s create measurable environmental and economic value together.", "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس.")}</h2><p className="svc-copy">{t("Speak with our team about your waste, sustainability and Net Zero challenges.", "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري.")}</p><div className="svc-links"><Link className="svc-link svc-link-orange" href={consultationHref}>{t("Schedule a Consultation", "حدد موعد استشارة")} <Arrow /></Link><Link className="svc-link" href="/services/sustainability-solutions">{t("Service portfolio", "مجموعة الخدمات")} <Arrow /></Link></div></div></section>
  </ServicesMotionBoundary>;
}