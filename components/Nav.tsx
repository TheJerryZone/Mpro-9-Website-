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
  href: string;
  action?: MenuEntry;
};

type Dropdown = "services" | "about" | null;

export default function Nav() {
  const { lang, setLang } = useLang();
  const t = useT();
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [archiveUi, setArchiveUi] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<Dropdown>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [serviceGroup, setServiceGroup] = useState(0);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setDesktopDropdown(null);
    setMobileServicesOpen(false);
    setMobileAboutOpen(false);
    setArchiveUi(false);
  }, [path]);

  useEffect(() => {
    const onArchiveOn = () => setArchiveUi(true);
    const onArchiveOff = () => setArchiveUi(false);
    window.addEventListener("mpro9-archive-ui-on", onArchiveOn);
    window.addEventListener("mpro9-archive-ui-off", onArchiveOff);
    return () => {
      window.removeEventListener("mpro9-archive-ui-on", onArchiveOn);
      window.removeEventListener("mpro9-archive-ui-off", onArchiveOff);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const firstSection = document.querySelector("main section");
      if (path === "/about" && firstSection?.nextElementSibling) {
        setSolid(firstSection.nextElementSibling.getBoundingClientRect().top <= 80);
      } else if (firstSection) {
        setSolid(firstSection.getBoundingClientRect().bottom <= 80);
      } else {
        setSolid(window.scrollY > 36);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDesktopDropdown(null);
        setMobileServicesOpen(false);
        setMobileAboutOpen(false);
      }
    };
    onScroll();
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [path]);

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  const serviceGroups: MenuGroup[] = [
    {
      key: "sustainability",
      label: t("Sustainability Solutions", "حلول الاستدامة"),
      description: t("Seven specialist practices for waste, climate and sustainability programmes.", "سبعة تخصصات لبرامج النفايات والمناخ والاستدامة."),
      items: solutions.map((solution, index) => ({ label: solution.title[lang], href: serviceHref(index) })),
      href: "/services/sustainability-solutions",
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
      href: "/services/technology-innovation",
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
      href: "/projects",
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
      href: "/#impact-simulator",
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

  const headerSolid = solid || archiveUi;
  const headerTone = headerSolid
    ? `border-black/10 text-ink shadow-[0_12px_36px_-14px_rgba(16,29,53,0.18)] ${path === "/" ? "bg-white" : "bg-white/96 backdrop-blur-xl"}`
    : "border-transparent bg-gradient-to-b from-ink/75 to-transparent text-paper";

  const closeMenu = () => {
    setOpen(false);
    setDesktopDropdown(null);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-[80] border-b transition-all duration-500 ${headerTone}`}>
      <div className="wrap flex h-[5rem] items-center justify-between gap-2 sm:gap-4">
        <Link href="/" aria-label="MPRO 9 Home" className="min-w-0 shrink-0 flex items-center gap-2.5">
          <Logo light={headerSolid} className="h-10 min-[380px]:h-12 sm:h-14 w-auto" />
        </Link>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-4 xl:gap-6 max-[379px]:[&_button]:px-1.5">
          <nav
            className="hidden items-center gap-4 text-[13px] font-semibold lg:flex xl:gap-7"
            aria-label="Main"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {routes.map(([href, label]) => {
              const active = isActive(href);
              const showOrangeLine = hoveredNav ? hoveredNav === href : active;
              const hasServices = href === "/services";
              const hasAbout = href === "/about";
              const hasDropdown = hasServices || hasAbout;
              return (
                <div
                  key={href}
                  className="relative flex items-center gap-1.5"
                  onMouseEnter={() => {
                    setHoveredNav(href);
                    if (hasServices) setDesktopDropdown("services");
                    else if (hasAbout) setDesktopDropdown("about");
                  }}
                  onMouseLeave={() => { if (hasDropdown) setDesktopDropdown(null); }}
                  onFocusCapture={() => {
                    setHoveredNav(href);
                    if (hasServices) setDesktopDropdown("services");
                    else if (hasAbout) setDesktopDropdown("about");
                  }}
                  onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setDesktopDropdown(null);
                      setHoveredNav(null);
                    }
                  }}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup={hasDropdown ? "true" : undefined}
                    aria-expanded={hasServices ? desktopDropdown === "services" : hasAbout ? desktopDropdown === "about" : undefined}
                    aria-controls={hasServices ? "desktop-services-menu" : hasAbout ? "desktop-about-menu" : undefined}
                    className={`navlink relative whitespace-nowrap tracking-[0.06em] no-underline after:hidden transition-colors ${lang === "en" ? "uppercase" : ""} ${showOrangeLine ? "font-bold text-orange" : headerSolid ? "text-ink/75 hover:text-orange" : "text-titanium hover:text-orange"}`}
                  >
                    {label[lang]}
                    {showOrangeLine && <motion.span layoutId="active-nav" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="bg-orange absolute inset-x-0 -bottom-2 h-0.5 rounded-full" />}
                  </Link>

                  {hasServices && desktopDropdown === "services" && (
                    <div id="desktop-services-menu" role="region" aria-label={t("Services menu", "قائمة الخدمات")} className={`fixed inset-x-0 top-[4.5rem] z-[60] mx-auto w-[min(calc(100vw-2rem),720px)] whitespace-normal rounded-2xl p-4 shadow-2xl backdrop-blur-xl before:absolute before:inset-x-0 before:-top-6 before:h-6 before:content-[''] ${headerSolid ? "border border-black/10 bg-white text-ink" : "border border-white/15 bg-ink text-paper"}`}>
                      <div className="grid grid-cols-[minmax(155px,0.72fr)_minmax(0,1.28fr)] gap-4">
                        <div className="space-y-1" aria-label={t("Service categories", "فئات الخدمات")}>
                            {serviceGroups.map((group, index) => (
                            <Link key={group.key} href={group.href} onClick={closeMenu} aria-current={serviceGroup === index ? "true" : undefined} aria-controls="desktop-service-group-panel" onMouseEnter={() => setServiceGroup(index)} onFocus={() => setServiceGroup(index)} className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-start text-xs leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange ${serviceGroup === index ? "bg-orange/10 text-orange" : headerSolid ? "text-ink/70 hover:bg-black/5 hover:text-ink" : "text-titanium hover:bg-white/5 hover:text-white"}`}>
                              <span className="min-w-0">{group.label}</span><span aria-hidden="true" className="shrink-0 rtl:-scale-x-100">›</span>
                            </Link>
                          ))}
                        </div>
                        <div id="desktop-service-group-panel" className={`min-w-0 rounded-xl border p-4 ${headerSolid ? "border-black/10 bg-black/[0.025]" : "border-white/10 bg-white/[0.035]"}`} aria-live="polite">
                          <p className={`text-xs leading-relaxed ${headerSolid ? "text-ink/70" : "text-silver"}`}>{serviceGroups[serviceGroup].description}</p>
                          <ul className="mt-3 space-y-1.5">
                            {serviceGroups[serviceGroup].items.map((item, index) => <li key={`${serviceGroups[serviceGroup].key}-${index}`}>
                              {item.href ? <Link href={item.href} onClick={closeMenu} className={`block rounded-md px-2.5 py-2 text-xs leading-relaxed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange ${headerSolid ? "text-ink/70 hover:bg-black/5 hover:text-ink" : "text-titanium hover:bg-white/10 hover:text-white"}`}>{item.label}</Link> : <span className={`block rounded-md px-2.5 py-2 text-xs leading-relaxed ${headerSolid ? "text-ink/60" : "text-silver"}`}>{item.label}</span>}
                            </li>)}
                          </ul>
                          {serviceGroups[serviceGroup].action?.href && <Link href={serviceGroups[serviceGroup].action!.href!} onClick={closeMenu} className="mt-3 inline-flex min-h-10 items-center rounded-full border border-orange/60 px-4 py-2 text-xs font-bold text-orange transition-colors hover:bg-orange hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{serviceGroups[serviceGroup].action!.label}</Link>}
                        </div>
                      </div>
                    </div>
                  )}

                  {hasAbout && desktopDropdown === "about" && (
                    <div id="desktop-about-menu" role="region" aria-label={t("About menu", "قائمة من نحن")} className={`absolute end-0 top-full z-[60] mt-0 w-[min(88vw,360px)] whitespace-normal rounded-2xl p-3 shadow-2xl backdrop-blur-xl ${headerSolid ? "border border-black/10 bg-white text-ink" : "border border-white/15 bg-ink text-paper"}`}>
                      <ul className="space-y-1">
                        {aboutItems.map((item) => <li key={item.label}><Link href={item.href!} onClick={closeMenu} className={`block rounded-lg px-3 py-3 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange ${headerSolid ? "text-ink/70 hover:bg-black/5 hover:text-ink" : "text-titanium hover:bg-white/10 hover:text-white"}`}>{item.label}</Link></li>)}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <Link href="/contact?subject=consultation" className="hidden shrink-0 whitespace-nowrap rounded-full bg-orange px-3.5 py-2 text-xs font-bold leading-none text-ink shadow-sm transition-transform hover:-translate-y-px hover:bg-[#ff9c4c] sm:inline-flex xl:px-4">{t("Book a Consultation", "احجز استشارة")}</Link>

          <div className="flex shrink-0 gap-1 text-xs font-semibold" dir="ltr" role="group" aria-label="Language">
            {(["en", "ar"] as const).map((language) => <button key={language} type="button" lang={language} onClick={() => setLang(language)} aria-pressed={lang === language} className={`shrink-0 rounded-full px-2.5 py-1.5 leading-none transition-all ${lang === language ? "font-bold text-cyan underline underline-offset-4" : headerSolid ? "text-ink/55 hover:text-ink" : "text-silver hover:text-paper"}`}>{language.toUpperCase()}</button>)}
          </div>

          <button type="button" className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold leading-none lg:hidden ${headerSolid ? "border-black/15 text-ink" : "border-white/25 text-paper"}`} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? (lang === "ar" ? "إغلاق" : "Close") : lang === "ar" ? "القائمة" : "Menu"}</button>
        </div>
      </div>

      <AnimatePresence>
        {open && <motion.nav id="menu" data-lenis-prevent initial={{ height: 0 }} animate={{ height: "calc(100svh - 5rem)" }} exit={{ height: 0 }} className={`w-full overflow-y-auto border-t px-4 min-[380px]:px-6 lg:hidden ${headerSolid ? "border-black/10 bg-white text-ink" : "border-white/10 bg-charcoal text-paper"}`} aria-label="Mobile Navigation">
          {routes.map(([href, label], index) => {
            const hasServices = href === "/services";
            const hasAbout = href === "/about";
            return <motion.div key={href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
              <Link href={href} onClick={closeMenu} className={`display block border-b py-5 text-2xl ${headerSolid ? "border-black/10" : "border-white/10"} ${isActive(href) ? "text-orange" : headerSolid ? "text-ink" : "text-paper"}`}>{label[lang]}</Link>
              {hasServices && <div className={`border-b pb-3 ${headerSolid ? "border-black/10" : "border-white/10"}`}>
                <button type="button" aria-expanded={mobileServicesOpen} aria-controls="mobile-services-menu" onClick={() => setMobileServicesOpen((value) => !value)} className="py-3 text-sm font-semibold text-cyan">{t("Browse service categories", "تصفح فئات الخدمات")} {mobileServicesOpen ? "−" : "+"}</button>
                {mobileServicesOpen && <div id="mobile-services-menu" className="space-y-2 pb-2 ps-3">
                  {serviceGroups.map((group) => <details key={group.key} className={`rounded-xl border px-3 py-2 ${headerSolid ? "border-black/10 bg-black/[0.025]" : "border-white/10 bg-white/[0.03]"}`}>
                    <summary className={`cursor-pointer py-2 text-sm font-bold ${headerSolid ? "text-ink" : "text-paper"}`}>{group.label}</summary>
                    <p className={`pb-2 text-xs leading-relaxed ${headerSolid ? "text-ink/65" : "text-silver"}`}>{group.description}</p>
                    <ul className={`space-y-1 border-s ps-3 ${headerSolid ? "border-black/15" : "border-white/15"}`}>
                      {group.items.map((item, itemIndex) => <li key={`${group.key}-mobile-${itemIndex}`}>{item.href ? <Link href={item.href} onClick={closeMenu} className={`block py-2 text-xs ${headerSolid ? "text-ink/70 hover:text-ink" : "text-titanium hover:text-white"}`}>{item.label}</Link> : <span className={`block py-2 text-xs ${headerSolid ? "text-ink/60" : "text-silver"}`}>{item.label}</span>}</li>)}
                    </ul>
                    {group.action?.href && <Link href={group.action.href} onClick={closeMenu} className="my-3 inline-flex rounded-full border border-orange/60 px-3 py-2 text-xs font-bold text-orange">{group.action.label}</Link>}
                  </details>)}
                </div>}
              </div>}
              {hasAbout && <div className={`border-b pb-3 ${headerSolid ? "border-black/10" : "border-white/10"}`}>
                <button type="button" aria-expanded={mobileAboutOpen} aria-controls="mobile-about-menu" onClick={() => setMobileAboutOpen((value) => !value)} className="py-3 text-sm font-semibold text-cyan">{t("Browse About sections", "تصفح أقسام من نحن")} {mobileAboutOpen ? "−" : "+"}</button>
                {mobileAboutOpen && <ul id="mobile-about-menu" className={`space-y-1 border-s ps-4 pb-2 ${headerSolid ? "border-black/15" : "border-white/15"}`}>
                  {aboutItems.map((item) => <li key={item.label}><Link href={item.href!} onClick={closeMenu} className={`block py-2 text-sm ${headerSolid ? "text-ink/70 hover:text-ink" : "text-titanium hover:text-white"}`}>{item.label}</Link></li>)}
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
