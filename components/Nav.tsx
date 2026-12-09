"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../lib/i18n";
import { nav, solutions } from "../lib/content";
import { serviceHref } from "../lib/service-navigation";
import Logo from "./Logo";

export const routes = nav.map(([id, l]) => [id === "home" ? "/" : `/${id}`, l] as const);

type MenuEntry = { label: string; href?: string };
type MenuGroup = {
  key: string;
  label: string;
  description: string;
  items: MenuEntry[];
  action?: MenuEntry;
};

type Dropdown = "services" | "about" | null;

export default function Nav() {
  const { lang, setLang } = useLang();
  const t = useT();
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<Dropdown>(null);
  const [serviceGroup, setServiceGroup] = useState(0);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setDesktopDropdown(null);
    setMobileServicesOpen(false);
    setMobileAboutOpen(false);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 36);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDesktopDropdown(null);
        setMobileServicesOpen(false);
        setMobileAboutOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  const serviceGroups: MenuGroup[] = [
    {
      key: "sustainability",
      label: t("Sustainability Solutions", "حلول الاستدامة"),
      description: t("Seven specialist practices for waste, climate and sustainability programmes.", "سبعة تخصصات لبرامج النفايات والمناخ والاستدامة."),
      items: solutions.map((solution, index) => ({ label: solution.title[lang], href: serviceHref(index) })),
      action: { label: t("Explore all seven solution areas", "استكشف مجالات الحلول السبعة"), href: "/services/sustainability-solutions" },
    },
    {
      key: "technology",
      label: t("Technology & Innovation", "التكنولوجيا والابتكار"),
      description: t("Digital platforms and applied engineering for environmental intelligence.", "منصات رقمية وهندسة تطبيقية للذكاء البيئي."),
      items: [
        { label: "WASTRAQ", href: "/services/technology-innovation#wastraq" },
        { label: "KARBANTRAQ", href: "/services/technology-innovation#karbantraq" },
        { label: t("Other technology solutions", "حلول تقنية أخرى"), href: "/services/technology-innovation#water-resource-intelligence" },
      ],
      action: { label: t("Explore Technology & Innovation", "استكشف التكنولوجيا والابتكار"), href: "/services/technology-innovation" },
    },
    {
      key: "industries",
      label: t("Industries We Serve", "القطاعات التي نخدمها"),
      description: t("Solutions for public services, industry, infrastructure and resource recovery.", "حلول للخدمات العامة والصناعة والبنية التحتية واسترداد الموارد."),
      items: [
        { label: t("Government & municipalities", "الحكومة والبلديات") },
        { label: t("Infrastructure & industrial parks", "البنية التحتية والمناطق الصناعية") },
        { label: t("FMCG, hospitality & retail", "السلع الاستهلاكية والضيافة والتجزئة") },
        { label: t("Healthcare, education & logistics", "الرعاية الصحية والتعليم واللوجستيات") },
        { label: t("Waste, recycling & resource recovery", "النفايات والتدوير واسترداد الموارد") },
      ],
      action: { label: t("Explore the existing project portfolio", "استكشف مجموعة المشاريع الحالية"), href: "/projects" },
    },
    {
      key: "assessments",
      label: t("Sustainability Calculators & Assessments", "حاسبات وتقييمات الاستدامة"),
      description: t("Explore the impact simulator or request a tailored sustainability assessment.", "استكشف محاكي الأثر أو اطلب تقييماً مخصصاً للاستدامة."),
      items: [
        { label: t("Net Zero Readiness Assessment", "تقييم الجاهزية للحياد الصفري"), href: "/contact?subject=net-zero-readiness-assessment" },
        { label: t("Waste Diversion Impact Simulator", "محاكي أثر تحويل النفايات"), href: "/#impact-simulator" },
        { label: t("EPR Readiness Assessment", "تقييم الجاهزية لمسؤولية المنتج الممتدة"), href: "/contact?subject=epr-readiness-assessment" },
        { label: t("Carbon Footprint Estimator", "حاسبة البصمة الكربونية"), href: "/contact?subject=carbon-footprint-estimator" },
        { label: t("Waste Cost Savings Calculator", "حاسبة وفورات تكلفة النفايات"), href: "/contact?subject=waste-cost-savings-calculator" },
      ],
      action: { label: t("Open the interactive impact simulator", "افتح محاكي الأثر التفاعلي"), href: "/#impact-simulator" },
    },
  ];

  const aboutItems: MenuEntry[] = [
    { label: t("Company Overview", "نبذة عن الشركة"), href: "/about#company-overview" },
    { label: t("Mission & Vision", "الرسالة والرؤية"), href: "/about#mission-vision" },
    { label: t("Who We Are", "من نحن"), href: "/about#who-we-are" },
    { label: t("Leadership Team", "فريق القيادة"), href: "/about#leadership-team" },
    { label: t("Impact & Insights", "الأثر والرؤى"), href: "/about#impact-insights" },
  ];

  const headerTone = solid || open || desktopDropdown || path === "/about"
    ? "border-white/12 bg-ink/94 text-paper backdrop-blur-xl shadow-[0_12px_36px_-14px_rgba(0,0,0,0.7)]"
    : "border-transparent bg-transparent text-paper";

  const closeMenu = () => {
    setOpen(false);
    setDesktopDropdown(null);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${headerTone}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" aria-label="MPRO 9 Home" className="shrink-0 flex items-center gap-2.5">
          <span className="inline-flex rounded-lg bg-white px-1.5 py-1 shadow-xs"><Logo className="h-8 w-auto rounded-sm" /></span>
        </Link>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-7 text-[13px] font-semibold lg:flex" aria-label="Main">
            {routes.map(([href, label]) => {
              const active = isActive(href);
              const hasServices = href === "/services";
              const hasAbout = href === "/about";
              const hasDropdown = hasServices || hasAbout;
              return (
                <div
                  key={href}
                  className="relative flex items-center gap-1.5"
                  onMouseEnter={() => hasServices ? setDesktopDropdown("services") : hasAbout ? setDesktopDropdown("about") : undefined}
                  onMouseLeave={() => { if (hasDropdown) setDesktopDropdown(null); }}
                  onFocusCapture={() => hasServices ? setDesktopDropdown("services") : hasAbout ? setDesktopDropdown("about") : undefined}
                  onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDesktopDropdown(null); }}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup={hasDropdown ? "true" : undefined}
                    aria-expanded={hasServices ? desktopDropdown === "services" : hasAbout ? desktopDropdown === "about" : undefined}
                    aria-controls={hasServices ? "desktop-services-menu" : hasAbout ? "desktop-about-menu" : undefined}
                    className={`navlink whitespace-nowrap tracking-[0.06em] transition-colors ${lang === "en" ? "uppercase" : ""} ${active ? "font-bold text-orange" : "text-titanium hover:text-paper"}`}
                  >
                    {label[lang]}
                    {active && <motion.span layoutId="active-nav" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="bg-orange absolute inset-x-0 -bottom-2 h-0.5 rounded-full" />}
                  </Link>

                  {hasServices && desktopDropdown === "services" && (
                    <div id="desktop-services-menu" role="region" aria-label={t("Services menu", "قائمة الخدمات")} className="absolute start-0 top-full z-[60] mt-5 w-[min(92vw,700px)] rounded-2xl border border-white/15 bg-ink p-4 text-paper shadow-2xl backdrop-blur-xl">
                      <div className="grid grid-cols-[minmax(155px,0.72fr)_minmax(0,1.28fr)] gap-4">
                        <div className="space-y-1" aria-label={t("Service categories", "فئات الخدمات")}>
                          {serviceGroups.map((group, index) => (
                            <button key={group.key} type="button" aria-pressed={serviceGroup === index} aria-controls="desktop-service-group-panel" onMouseEnter={() => setServiceGroup(index)} onFocus={() => setServiceGroup(index)} onClick={() => setServiceGroup(index)} className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-start text-xs leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange ${serviceGroup === index ? "bg-white/10 text-orange" : "text-titanium hover:bg-white/5 hover:text-white"}`}>
                              <span>{group.label}</span><span aria-hidden="true">›</span>
                            </button>
                          ))}
                        </div>
                        <div id="desktop-service-group-panel" className="min-w-0 rounded-xl border border-white/10 bg-white/[0.035] p-4" aria-live="polite">
                          <p className="text-xs leading-relaxed text-silver">{serviceGroups[serviceGroup].description}</p>
                          <ul className="mt-3 space-y-1.5">
                            {serviceGroups[serviceGroup].items.map((item, index) => <li key={`${serviceGroups[serviceGroup].key}-${index}`}>
                              {item.href ? <Link href={item.href} onClick={closeMenu} className="block rounded-md px-2.5 py-2 text-xs leading-relaxed text-titanium transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">{item.label}</Link> : <span className="block rounded-md px-2.5 py-2 text-xs leading-relaxed text-silver">{item.label}</span>}
                            </li>)}
                          </ul>
                          {serviceGroups[serviceGroup].action?.href && <Link href={serviceGroups[serviceGroup].action!.href!} onClick={closeMenu} className="mt-3 inline-flex min-h-10 items-center rounded-full border border-orange/60 px-4 py-2 text-xs font-bold text-orange transition-colors hover:bg-orange hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{serviceGroups[serviceGroup].action!.label}</Link>}
                        </div>
                      </div>
                    </div>
                  )}

                  {hasAbout && desktopDropdown === "about" && (
                    <div id="desktop-about-menu" role="region" aria-label={t("About menu", "قائمة من نحن")} className="absolute end-0 top-full z-[60] mt-5 w-[min(88vw,360px)] rounded-2xl border border-white/15 bg-ink p-3 text-paper shadow-2xl backdrop-blur-xl">
                      <ul className="space-y-1">
                        {aboutItems.map((item) => <li key={item.label}><Link href={item.href!} onClick={closeMenu} className="block rounded-lg px-3 py-3 text-xs text-titanium transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">{item.label}</Link></li>)}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <Link href="/contact?subject=consultation" className="hidden rounded-full bg-orange px-4 py-2 text-xs font-bold text-ink shadow-sm transition-transform hover:-translate-y-px hover:bg-[#ff9c4c] sm:inline-flex">{t("Book a Consultation", "احجز استشارة")}</Link>

          <div className="flex gap-1 text-xs font-semibold" dir="ltr" role="group" aria-label="Language">
            {(["en", "ar"] as const).map((language) => <button key={language} type="button" lang={language} onClick={() => setLang(language)} aria-pressed={lang === language} className={`rounded-full px-2 py-1 transition-all ${lang === language ? "font-bold text-cyan underline underline-offset-4" : "text-silver hover:text-paper"}`}>{language.toUpperCase()}</button>)}
          </div>

          <button type="button" className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-semibold text-paper lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? (lang === "ar" ? "إغلاق" : "Close") : lang === "ar" ? "القائمة" : "Menu"}</button>
        </div>
      </div>

      <AnimatePresence>
        {open && <motion.nav id="menu" data-lenis-prevent initial={{ height: 0 }} animate={{ height: "calc(100svh - 4.5rem)" }} exit={{ height: 0 }} className="wrap overflow-y-auto border-t border-white/10 bg-charcoal text-paper lg:hidden" aria-label="Mobile Navigation">
          {routes.map(([href, label], index) => {
            const hasServices = href === "/services";
            const hasAbout = href === "/about";
            return <motion.div key={href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
              <Link href={href} onClick={closeMenu} className={`display block border-b border-white/10 py-5 text-2xl ${isActive(href) ? "text-orange" : "text-paper"}`}>{label[lang]}</Link>
              {hasServices && <div className="border-b border-white/10 pb-3">
                <button type="button" aria-expanded={mobileServicesOpen} aria-controls="mobile-services-menu" onClick={() => setMobileServicesOpen((value) => !value)} className="py-3 text-sm font-semibold text-cyan">{t("Browse service categories", "تصفح فئات الخدمات")} {mobileServicesOpen ? "−" : "+"}</button>
                {mobileServicesOpen && <div id="mobile-services-menu" className="space-y-2 pb-2 ps-3">
                  {serviceGroups.map((group) => <details key={group.key} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                    <summary className="cursor-pointer py-2 text-sm font-bold text-paper">{group.label}</summary>
                    <p className="pb-2 text-xs leading-relaxed text-silver">{group.description}</p>
                    <ul className="space-y-1 border-s border-white/15 ps-3">
                      {group.items.map((item, itemIndex) => <li key={`${group.key}-mobile-${itemIndex}`}>{item.href ? <Link href={item.href} onClick={closeMenu} className="block py-2 text-xs text-titanium hover:text-white">{item.label}</Link> : <span className="block py-2 text-xs text-silver">{item.label}</span>}</li>)}
                    </ul>
                    {group.action?.href && <Link href={group.action.href} onClick={closeMenu} className="my-3 inline-flex rounded-full border border-orange/60 px-3 py-2 text-xs font-bold text-orange">{group.action.label}</Link>}
                  </details>)}
                </div>}
              </div>}
              {hasAbout && <div className="border-b border-white/10 pb-3">
                <button type="button" aria-expanded={mobileAboutOpen} aria-controls="mobile-about-menu" onClick={() => setMobileAboutOpen((value) => !value)} className="py-3 text-sm font-semibold text-cyan">{t("Browse About sections", "تصفح أقسام من نحن")} {mobileAboutOpen ? "−" : "+"}</button>
                {mobileAboutOpen && <ul id="mobile-about-menu" className="space-y-1 border-s border-white/15 ps-4 pb-2">
                  {aboutItems.map((item) => <li key={item.label}><Link href={item.href!} onClick={closeMenu} className="block py-2 text-sm text-titanium hover:text-white">{item.label}</Link></li>)}
                </ul>}
              </div>}
            </motion.div>;
          })}
          <div className="py-6"><Link href="/contact?subject=consultation" onClick={closeMenu} className="btn btn-orange w-full">{t("Book a Consultation", "احجز استشارة")}</Link></div>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
