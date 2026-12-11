"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang, useT } from "../../lib/i18n";
import { solutions } from "../../lib/content";
import { serviceExtras, sdgLabels } from "../../lib/service-experience";
import { serviceHref } from "../../lib/service-navigation";
import { Img, Arrow } from "../ui";
import { useServiceMotion } from "./useServiceMotion";
import "./services.css";

const industrialFallback = "https://mpro9.com/assets/images/Robotics%26Automation/industrial%20integration.jpeg";

export function ServiceHero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.to(".svc-hero-image", { yPercent: 7, scale: 1.06, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.5 } });
      }, ref.current!);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  return <section ref={ref} className="svc-hero">
    <img className="svc-hero-image" src={fallback ? industrialFallback : "/images/services-industrial-hero.jpg"} alt={t("Illustrative industrial material recovery environment", "بيئة صناعية توضيحية لاسترداد المواد")} fetchPriority="high" onError={(event) => { if (!fallback) setFallback(true); else event.currentTarget.style.opacity = "0"; }} />
    <div className="svc-hero-shade" aria-hidden="true" />
    <div className="svc-inner svc-hero-content">
      <p className="svc-kicker svc-hero-badge" data-service-reveal="heading"><span aria-hidden="true" />{t("MPRO9 Solutions & Capabilities", "حلول وقدرات MPRO9")}</p>
      <h1 data-service-reveal="heading">{t("Engineering Solutions", "نهندس الحلول")}<br /><em>{t("for a Circular Future.", "لمستقبل دائري.")}</em></h1>
      <p className="svc-copy" data-service-reveal>{t("From environmental strategy to intelligent infrastructure, MPRO9 connects sustainability ambitions with practical implementation.", "من الاستراتيجية البيئية إلى البنية التحتية الذكية، تربط MPRO9 طموحات الاستدامة بالتنفيذ العملي.")}</p>
      <div className="svc-links" data-service-reveal><Link className="svc-link svc-link-orange" href="/services/sustainability-solutions">{t("Sustainability Solutions", "حلول الاستدامة")} <Arrow /></Link><Link className="svc-link" href="/services/technology-innovation">{t("Technology & Innovation", "التكنولوجيا والابتكار")} <Arrow /></Link></div>
      <div className="svc-hero-cue" data-service-reveal><span aria-hidden="true">↓</span>{t("Strategy. Systems. Measurable value.", "استراتيجية. أنظمة. قيمة قابلة للقياس.")}</div>
    </div>
    <small className="svc-hero-caption">{fallback ? t("MPRO9 industrial engineering imagery", "صور الهندسة الصناعية من MPRO9") : t("Illustrative industrial environment", "بيئة صناعية توضيحية")}</small>
  </section>;
}

export function SdgReferences({ index }: { index: number }) {
  const { lang } = useLang();
  const t = useT();
  return <div className="svc-sdgs" aria-label={t("UN Sustainable Development Goal references", "مراجع أهداف التنمية المستدامة للأمم المتحدة")}>
    {serviceExtras[index].sdgs.map((number) => <span key={number} className="svc-sdg" title={sdgLabels[number][lang]}><Img src={`https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-${String(number).padStart(2, "0")}.jpg`} alt={`${t("SDG", "الهدف")} ${number}: ${sdgLabels[number][lang]}`} fallback={<span>{t("SDG", "الهدف")} {number}</span>} /><span>{number}</span></span>)}
  </div>;
}

export function SevenPractices() {
  const { lang } = useLang();
  const t = useT();
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const previous = useRef(0);
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      solutions.forEach((solution, index) => {
        ScrollTrigger.create({ trigger: `[data-practice-index="${index}"]`, start: "top 58%", end: "bottom 58%", onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
      });
      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".svc-practice-stage", { x: -25, opacity: 0, duration: 0.7, immediateRender: false, scrollTrigger: { trigger: root.current, start: "top 82%", once: true } });
      });
    }, root.current);
    return () => { media.revert(); ctx.revert(); };
  }, []);
  useEffect(() => {
    if (active === previous.current || !root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    previous.current = active;
    const animation = gsap.fromTo(root.current.querySelector(".svc-practice-visual"), { opacity: 0.6, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.4, overwrite: true });
    return () => { animation.progress(1); animation.kill(); };
  }, [active]);
  const solution = solutions[active];
  const logo = active === 1 || active === 4;
  return <section className="svc-section svc-dark svc-integrated-chain" id="solutions-index">
    <div className="svc-inner">
      <div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Integrated Waste & Climate Value Chain", "سلسلة قيمة النفايات والمناخ")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Seven specialist practices.", "سبعة تخصصات متكاملة.")}<br />{t("One goal: measurable value.", "هدف واحد: قيمة قابلة للقياس.")}</h2></div><p className="svc-copy" data-service-reveal>{t("Select each discipline to inspect core deliverables, enabling engineering technology and practical applications.", "اختر كل تخصص لاستعراض المخرجات الأساسية والتقنيات الهندسية الداعمة والتطبيقات العملية.")}</p></div>
      <div ref={root} className="svc-practices">
        <div className="svc-practice-stage" aria-hidden="true"><div className="svc-practice-visual" data-logo={logo}><div className="svc-image-placeholder svc-image-placeholder-dark"><strong>{t("Image to be added", "سيتم إضافة الصورة")}</strong></div><div className="svc-practice-overlay" /><div className="svc-practice-label"><span>{t("Engineering & environmental intelligence", "الهندسة والذكاء البيئي")}</span><span className="svc-practice-count">{solution.num}<small style={{ fontSize: 12 }}> / 07</small></span></div></div><div className="svc-tech-tags">{solution.tech.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
        <div>{solutions.map((item, index) => <article key={item.id} id={item.id} data-practice-index={index} data-active={index === active} className="svc-practice-row">
          <div data-service-reveal="right"><span className="svc-practice-num">{item.num} / 07</span><h3>{item.title[lang]}</h3><p className="svc-copy">{item.summary[lang]}</p><ul>{item.bullets.map((bullet) => <li key={bullet.en}>{bullet[lang]}</li>)}</ul><Link className="svc-text-link" href={serviceHref(index)}>{t("View Details", "عرض التفاصيل")} <Arrow /></Link></div>
          <div className="svc-mobile-visual" data-logo={index === 1 || index === 4} data-service-reveal="depth"><div className="svc-image-placeholder svc-image-placeholder-dark"><strong>{t("Image to be added", "سيتم إضافة الصورة")}</strong></div></div>
          {item.note && <p className="svc-note" data-service-reveal>{item.note[lang]}</p>}
        </article>)}</div>
      </div>
    </div>
  </section>;
}

export function ServiceSelection({ tone = "dark" }: { tone?: "light" | "sage" | "dark" }) {
  const t = useT();
  const { lang } = useLang();
  return <section className={`svc-section svc-${tone}`} id="service-selector"><div className="svc-inner"><div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Find your starting point", "حدد نقطة البداية")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Which solution fits you?", "أي الحلول يناسبك؟")}</h2></div><p className="svc-copy" data-service-reveal>{t("Integrated solutions for governments and organisations across waste management, Net Zero, EPR, environmental credits, ESG reporting, technology and infrastructure.", "حلول متكاملة للحكومات والمؤسسات في إدارة النفايات والحياد الصفري ومسؤولية المنتج الممتدة والأرصدة البيئية وتقارير الاستدامة والتكنولوجيا والبنية التحتية.")}</p></div><div className="svc-card-grid">{solutions.map((solution, index) => <article className="svc-card" key={solution.id} data-service-reveal data-service-order={index % 3}><span className="svc-practice-num" style={{ color: tone === "dark" ? "#70b9ff" : "#2457d6" }}>{solution.num}</span><h3>{solution.title[lang]}</h3><p>{serviceExtras[index].audience[lang]}</p><SdgReferences index={index} /><Link href={serviceHref(index)} className="svc-text-link">{t("View Details", "عرض التفاصيل")} <Arrow /></Link></article>)}</div><p className="svc-copy" style={{ fontSize: 11 }} data-service-reveal>{t("SDG references indicate thematic alignment, not certification or UN endorsement.", "تشير مراجع أهداف التنمية المستدامة إلى الارتباط الموضوعي، ولا تمثل اعتماداً أو تأييداً من الأمم المتحدة.")}</p></div></section>;
}

export function ServiceHowWeWork({ embedded = false, tone = "dark" }: { embedded?: boolean; tone?: "light" | "sage" | "dark" }) {
  const t = useT();
  const steps = [
    [t("Discover", "اكتشف"), t("We understand your goals and regulatory and operational context.", "نفهم أهدافكم وسياقكم التنظيمي والتشغيلي.")],
    [t("Assess", "قيّم"), t("We measure the baseline and identify gaps and opportunities.", "نقيس خط الأساس ونحدد الفجوات والفرص.")],
    [t("Design", "صمّم"), t("We design the right solution, technology and operating model.", "نصمم الحل والتكنولوجيا ونموذج التشغيل المناسب.")],
    [t("Implement", "نفّذ"), t("We implement with your team and partners against a clear plan.", "ننفذ مع فريقكم وشركائكم وفق خطة واضحة.")],
  ];
  const body = <><p className="svc-kicker" data-service-reveal>{t("How we work", "كيف نعمل")}</p><h2 className="svc-title" style={{ marginBottom: 48 }} data-service-reveal="heading">{t("From strategy to measurable impact.", "من الاستراتيجية إلى الأثر القابل للقياس.")}</h2><div className="svc-how-grid"><div className="svc-how-line" data-service-line aria-hidden="true" />{steps.map(([heading, description], index) => <article key={heading} className="svc-how-step" data-service-reveal data-service-order={index}><span className="svc-how-number">0{index + 1}</span><h3>{heading}</h3><p>{description}</p></article>)}</div><div className="svc-links" data-service-reveal><Link className="svc-link svc-link-orange" href="/contact?subject=consultation">{t("Discuss your project", "ناقش مشروعك")} <Arrow /></Link><Link className="svc-link" href="/services/sustainability-solutions">{t("Service portfolio", "مجموعة الخدمات")} <Arrow /></Link></div></>;
  return embedded ? <div>{body}</div> : <section className={`svc-section svc-${tone}`} id="how-we-work"><div className="svc-inner">{body}</div></section>;
}
export function ServicesMotionBoundary({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  useServiceMotion(ref, lang);
  return <div ref={ref} className="svc">{children}</div>;
}
