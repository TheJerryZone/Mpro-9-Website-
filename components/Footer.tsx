"use client";
import { useRef } from "react";
import Link from "next/link";
import { useLang, useT } from "../lib/i18n";
import { contact, solutions } from "../lib/content";
import { routes } from "./Nav";
import { serviceHref } from "../lib/service-navigation";

function ProminentWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="footer-wordmark relative mx-auto mt-14 w-full overflow-hidden pt-10 pb-2"
      dir="ltr"
      aria-label="MPRO9"
      tabIndex={0}
    >
      <span className="footer-wordmark-base display block select-none whitespace-nowrap text-center text-[clamp(3.6rem,14.5vw,11.5rem)] leading-[0.88] tracking-[-0.03em]" aria-hidden="true">
        MPRO 9
      </span>
      <span className="footer-wordmark-glow display pointer-events-none absolute inset-x-0 bottom-2 block select-none whitespace-nowrap text-center text-[clamp(3.6rem,14.5vw,11.5rem)] leading-[0.88] tracking-[-0.03em]" aria-hidden="true">
        MPRO 9
      </span>
    </div>
  );
}

export default function Footer() {
  const { lang } = useLang();
  const t = useT();
  const tel = (n: string) => `tel:${n.replace(/ /g, "")}`;

  return (
    <footer className="wrap footer-shell bg-ink text-paper border-t border-white/12 pb-8 pt-16">
      <div className="footer-grid mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold text-lime">
              {t("Main Pages", "الصفحات الرئيسية")}
            </h3>
            <nav className="mt-3 flex flex-col items-start gap-2 text-sm" aria-label="Footer navigation">
              {routes.map(([h, l], index) => (
                <Link key={h} href={h} className={`navlink footer-interactive ${index % 2 ? "footer-hover-orange" : "footer-hover-green"} text-silver hover:text-paper`}>
                  {l[lang]}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="text-xs font-bold text-cyan">
              {t("Homepage Platforms & Tools", "المنصات والأدوات")}
            </h3>
            <nav className="mt-3 flex flex-col items-start gap-2 text-sm" aria-label="Platforms">
              <Link href="/#technology" className="navlink footer-interactive footer-hover-green text-paper/85 hover:text-cyan">
                WASTRAQ Platform
              </Link>
              <Link href="/#technology" className="navlink footer-interactive footer-hover-orange text-paper/85 hover:text-lime">
                KARBANTRAQ (Under Development)
              </Link>
            </nav>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-emerald">
            {t("Services & Solutions", "الخدمات والحلول")}
          </h3>
          <nav className="mt-3 flex flex-col items-start gap-2 text-sm" aria-label="Solutions">
            {solutions.map((s, index) => (
              <Link key={s.id} href={serviceHref(index)} className={`navlink footer-interactive ${index % 2 ? "footer-hover-orange" : "footer-hover-green"} text-silver hover:text-paper`}>
                {s.title[lang]}
              </Link>
            ))}
            <Link href="/services/technology-innovation" className="navlink footer-interactive footer-hover-orange text-cyan hover:text-paper">{t("Technology & Innovation", "التقنية والابتكار")}</Link>
          </nav>
        </div>

        <div className="min-w-0 space-y-5 text-sm">
          <div>
            <h3 className="text-xs font-bold text-orange">
              {t("Dubai, UAE — Global HQ", "دبي، الإمارات — المقر الرئيسي")}
            </h3>
            <p className="mt-2 leading-relaxed text-silver">{contact.dubai[lang]}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-lime">
              {t("Mysuru, India — Engineering Hub", "ميسور، الهند — مركز الهندسة")}
            </h3>
            <p className="mt-2 leading-relaxed text-silver">{contact.mysuru[lang]}</p>
          </div>
        </div>

        <div className="min-w-0 flex flex-col items-start gap-2 text-sm">
          <h3 className="text-xs font-bold text-cyan">
            {t("Direct Contact", "التواصل المباشر")}
          </h3>
            <a className="navlink footer-interactive footer-hover-green mt-1 max-w-full break-all font-mono font-bold text-paper" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          {[contact.uae, ...contact.india].map((n) => (
            <a key={n} href={tel(n)} dir="ltr" className="footer-interactive footer-hover-orange font-mono text-silver hover:text-paper">
              {n}
            </a>
          ))}
          <div className="mt-3 flex flex-wrap gap-2">
            {contact.social.map(([n, u], index) => (
              <a
                key={n}
                href={u}
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-interactive ${index % 2 ? "footer-hover-orange" : "footer-hover-green"} rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-silver transition-colors hover:border-orange hover:text-paper`}
              >
                {n}
              </a>
            ))}
          </div>
        </div>
      </div>

      <ProminentWordmark />

      <div className="footer-meta mt-8 flex flex-wrap justify-between gap-4 pt-6 text-xs text-silver/70">
        <p>© 2026 M PRO9 Private Limited. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</p>
        <p className="flex flex-wrap gap-6">
          <a className="navlink footer-interactive footer-hover-green" href="https://mpro9.com/legal.html#privacy" target="_blank" rel="noopener noreferrer">
            {t("Privacy Policy", "سياسة الخصوصية")}
          </a>
          <a className="navlink footer-interactive footer-hover-orange" href="https://mpro9.com/legal.html#terms" target="_blank" rel="noopener noreferrer">
            {t("Terms & Conditions", "الشروط والأحكام")}
          </a>
        </p>
      </div>
    </footer>
  );
}
