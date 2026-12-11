"use client";
import Link from "next/link";
import { useT } from "../../lib/i18n";
import { Arrow } from "../ui";
import { IconCpu, IconRadar, IconTerminal } from "../Icons";
import "./services.css";

export function TechnologyPortfolio({ tone = "light" }: { tone?: "light" | "sage" | "dark" }) {
  const t = useT();
  const products = [
    { name: "WASTRAQ", status: t("AVAILABLE / FLAGSHIP", "متاح / المنصة الرائدة"), statusClass: "", title: t("Circular Economy Intelligence Platform", "منصة ذكاء الاقتصاد الدائري"), description: t("An AI-powered environmental intelligence and waste traceability platform giving municipalities, enterprises, waste companies and EPR-obligated entities complete visibility from source to final destination.", "منصة للذكاء البيئي وتتبع النفايات بالذكاء الاصطناعي تمنح البلديات والمؤسسات وشركات النفايات والجهات الملزمة بمسؤولية المنتج الممتدة رؤية كاملة من المصدر إلى الوجهة النهائية."), href: "/services/technology-innovation#wastraq", cta: t("Explore WASTRAQ", "استكشف WASTRAQ"), figure: "1,284", figureLabel: t("Collected · illustrative tonnes", "المجموع · أطنان توضيحية") },
    { name: "KARBANTRAQ", status: t("UNDER DEVELOPMENT", "قيد التطوير"), statusClass: "svc-status-dev", title: t("Carbon & Environmental Intelligence", "الذكاء الكربوني والبيئي"), description: t("An emerging solution for carbon and environmental impact measurement, monitoring and management. It is currently under development, with early-engagement opportunities for interested organisations.", "حل ناشئ لقياس ومراقبة وإدارة الكربون والأثر البيئي. وهو قيد التطوير حالياً مع فرص للتواصل المبكر للمؤسسات المهتمة."), href: "/services/technology-innovation#karbantraq", cta: t("Discover KARBANTRAQ", "اكتشف KARBANTRAQ"), figure: "15.3k", figureLabel: t("Scope 1–3 · illustrative tCO₂e", "النطاقات 1–3 · طن مكافئ CO₂ توضيحي") },
    { name: t("Water & Resource Intelligence", "ذكاء المياه والموارد"), status: t("FUTURE CONCEPT", "مفهوم مستقبلي"), statusClass: "svc-status-future", title: t("Future-ready water sustainability and resource efficiency", "استدامة المياه وكفاءة الموارد للمستقبل"), description: t("A future concept for smart water monitoring, industrial water consumption and resource optimisation. Not commercially available.", "مفهوم مستقبلي لمراقبة المياه الذكية والاستهلاك الصناعي وتحسين الموارد. غير متاح تجارياً."), href: "/services/technology-innovation#water-resource-intelligence", cta: t("Explore the concept", "استكشف المفهوم"), figure: "—", figureLabel: t("Concept monitoring workspace", "مساحة مراقبة تصورية") },
  ];
  return <section className={`svc-section svc-${tone}`} id="technology-innovation"><div className="svc-inner"><div className="svc-section-head"><div><p className="svc-kicker" data-service-reveal>{t("Technology & Innovation", "التكنولوجيا والابتكار")}</p><h2 className="svc-title" data-service-reveal="heading">{t("Our environmental intelligence portfolio.", "محفظتنا للذكاء البيئي.")}</h2></div><p className="svc-copy" data-service-reveal>{t("Digital platforms that connect waste and resource operations to data and turn environmental impact into reliable intelligence for decision-makers.", "منصات رقمية تربط عمليات النفايات والموارد بالبيانات وتحول الأثر البيئي إلى معلومات موثوقة لصناع القرار.")}</p></div><div className="svc-product-grid">{products.map((product, index) => <article className="svc-product" key={index} data-service-reveal data-service-order={index}><span className={`svc-status ${product.statusClass}`}>{product.status}</span><h3>{product.name}</h3><p style={{ color: tone === "dark" ? "#eaf1fa" : "#101d35", fontWeight: 650 }}>{product.title}</p><div className="svc-mini-console" aria-hidden="true"><div className="svc-mini-console-head"><span>{product.figureLabel}</span><span>DEMO</span></div><strong>{product.figure}</strong><svg viewBox="0 0 260 44"><line x1="0" y1="40" x2="260" y2="40" stroke="#ffffff24" /><path d={index === 1 ? "M0 4 L50 9 L100 15 L150 24 L200 30 L260 38" : "M0 36 L50 29 L100 32 L150 19 L200 22 L260 7"} fill="none" stroke={["#42a5ff", "#a5c598", "#aeb9c8"][index]} strokeWidth="2" /></svg></div><p>{product.description}</p><Link className="svc-text-link" href={product.href}>{product.cta} <Arrow /></Link></article>)}</div><Link href="/services/technology-innovation" className="svc-text-link" data-service-reveal>{t("Explore our complete technology portfolio", "استكشف محفظتنا التكنولوجية كاملة")} <Arrow /></Link></div></section>;
}

export function WaterResourceIntelligence() {
  const t = useT();
  const capabilities = [
    t("Water consumption monitoring and efficiency indicators", "مراقبة استهلاك المياه ومؤشرات الكفاءة"),
    t("Identifying reuse and recycling opportunities", "تحديد فرص إعادة الاستخدام والتدوير"),
    t("Integrating water data into ESG reporting", "دمج بيانات المياه في تقارير ESG"),
  ];
  return <section className="svc-section svc-dark" id="water-resource-intelligence"><div className="svc-inner svc-water-layout">
    <div data-service-reveal="left"><span className="svc-status svc-status-future">{t("FUTURE CONCEPT", "مفهوم مستقبلي")}</span><p className="svc-kicker" style={{ marginTop: 24 }}>{t("Water & resource intelligence", "ذكاء المياه والموارد")}</p><h2 className="svc-title">{t("Future-ready: water sustainability and resource efficiency", "استدامة المياه وكفاءة الموارد للمستقبل")}</h2><p className="svc-copy">{t("We are exploring solutions for monitoring water use and resource efficiency across facilities, buildings and industrial parks. These solutions are at concept and development stage and are not yet commercially available.", "نستكشف حلولاً لمراقبة استخدام المياه وكفاءة الموارد في المرافق والمباني والمناطق الصناعية. ولا تزال هذه الحلول في مرحلة التصور والتطوير وغير متاحة تجارياً بعد.")}</p><ul className="svc-water-capabilities">{capabilities.map((item) => <li key={item}>{item}</li>)}</ul><div className="svc-development-partners"><h3>{t("Development partners", "شركاء التطوير")}</h3><p>{t("We welcome collaboration with research institutions and facilities interested in pilot projects.", "نرحب بالتعاون مع المؤسسات البحثية والمرافق المهتمة بالمشاريع التجريبية.")}</p><Link className="svc-link svc-link-orange" href="/contact?subject=technology-partnership">{t("Get in touch", "تواصل معنا")} <Arrow /></Link></div></div>
    <div className="svc-water-console" data-service-reveal="right">
      <div className="svc-water-visual">
        <div className="svc-image-placeholder svc-image-placeholder-dark">
          <span className="svc-placeholder-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M21 15l-5-5-6 6-2-2-5 5" /></svg>
          </span>
          <strong>{t("Image to be added", "سيتم إضافة الصورة")}</strong>
          <small>{t("Water & Resource Intelligence Concept", "مفهوم ذكاء المياه والموارد")}</small>
        </div>
      </div>
      <header><strong>{t("Resource monitoring concept", "مفهوم مراقبة الموارد")}</strong><span className="svc-status svc-status-future">{t("CONCEPT", "مفهوم")}</span></header>{[t("Industrial water consumption", "استهلاك المياه الصناعي"), t("Water efficiency indicators", "مؤشرات كفاءة المياه"), t("Resource optimisation", "تحسين الموارد")].map((label, index) => <div className="svc-water-meter" key={label}><span>{label}</span><span>{t("Concept view", "عرض تصوري")}</span><div aria-hidden="true"><i data-service-line style={{ width: `${[68, 84, 52][index]}%` }} /></div></div>)}<p style={{ fontSize: 11, color: "#aeb9c8", lineHeight: 1.8, marginTop: 20 }}>{t("Illustrative concept interface. Indicators are visual placeholders, not measured water performance or product functionality.", "واجهة مفهوم توضيحية. المؤشرات تمثيل بصري وليست أداءً مائياً مقاساً أو وظائف منتج.")}</p></div>
  </div></section>;
}
export function TechnologyPrinciples() {
  const t = useT();
  const principles = [
    { title: t("Data Security", "أمن البيانات"), description: t("Role-based access controls and encryption of data in transit.", "ضوابط وصول قائمة على الأدوار وتشفير البيانات أثناء النقل."), icon: <IconTerminal /> },
    { title: t("Traceability", "التتبع"), description: t("Time-stamped records for every event from source to destination.", "سجلات مؤرخة لكل حدث من المصدر إلى الوجهة."), icon: <IconRadar /> },
    { title: t("Interoperability", "قابلية التشغيل البيني"), description: t("APIs for integration with existing systems.", "واجهات برمجة تطبيقات للتكامل مع الأنظمة القائمة."), icon: <IconCpu /> },
  ];
  return <section className="svc-section svc-light"><div className="svc-inner"><p className="svc-kicker" data-service-reveal>{t("Technology Principles", "مبادئ التكنولوجيا")}</p><h2 className="svc-title" style={{ marginBottom: 44 }} data-service-reveal="heading">{t("Designed for trust.", "مصممة لتعزيز الثقة.")}</h2><div className="svc-principles">{principles.map((principle, index) => <article key={principle.title} data-service-reveal><span className="svc-principle-icon">{principle.icon}</span><span className="svc-practice-num" style={{ color: "#2457d6" }}>0{index + 1}</span><h3>{principle.title}</h3><p>{principle.description}</p></article>)}</div><p className="svc-note" data-service-reveal>{t("Interfaces shown on this website are illustrative and use dummy figures. They will be replaced with actual product screenshots when available.", "الواجهات المعروضة على هذا الموقع توضيحية وتستخدم أرقاماً وهمية. ستُستبدل بلقطات شاشة فعلية للمنتجات عند توفرها.")}</p></div></section>;
}
