"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { projects, solutions } from "../../lib/content";
import { serviceHref } from "../../lib/service-navigation";
import { Arrow, Btn, H } from "../ui";
import { useViewportAutoplay } from "../useExperienceMotion";

const AUTO_INTERVAL_MS = 3000;

function SolutionGraphic({ index, color, className = "" }: { index: number; color: string; className?: string }) {
  const visuals = [
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/jdL6UNoRHFTcmpefTqDkwe.jpg", "Municipal waste collection and recovery operations"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/8yGkWDsrnmJY5TuBnQeGoK.jpg", "Net-zero transition and carbon reduction"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/Xs7855MtaSAywMQcVpWAym.jpg", "Extended producer responsibility and packaging recovery"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/733jCm6BX28caz6EyC8NYX.jpg", "Carbon credit and environmental value measurement"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/8VFP4LkNEL3ohAFGKhjxZT.jpg", "Environmental reporting and climate evidence"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZs4p/hYpMFQafqLyJLQxJcCioRh.jpg", "Smart waste management technology"],
    ["https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZs4p/2KiWomSZxwBLxSN747mWzX.webp", "Sustainable infrastructure and circular economy"],
  ] as const;
  const [remoteSrc, alt] = visuals[index % visuals.length];
  const src = index === 5 ? "/images/services/waste-intelligence.jpg" : index === 6 ? "/images/services/recovery-infrastructure.jpg" : remoteSrc;
  return (
    <img
      src={src}
      alt={alt}
      className={`h-36 w-52 shrink-0 object-cover ${className}`}
      loading="lazy"
    />
  );
  /* const svgs = [
    <g key="0" stroke={color} strokeWidth="1.5" fill="none">
      <rect x="24" y="96" width="38" height="44" />
      <rect x="74" y="64" width="46" height="76" />
      <rect x="132" y="82" width="40" height="58" />
      <rect x="184" y="54" width="52" height="86" />
      <path d="M20 148h224" strokeOpacity=".5" />
      <path d="M40 42 C95 16, 165 16, 220 42" className="flow" strokeWidth="2" />
      <circle cx="40" cy="42" r="5" fill={color} />
      <circle cx="220" cy="42" r="5" fill={color} />
    </g>,
    <g key="1" stroke={color} strokeWidth="1.5" fill="none">
      <circle cx="130" cy="85" r="64" strokeOpacity=".35" />
      <circle cx="130" cy="85" r="44" strokeOpacity=".6" strokeDasharray="6 6" className="spin" />
      <circle cx="130" cy="85" r="24" />
      <path d="M35 140 L95 110 L155 82 L228 32" stroke="#10b981" strokeWidth="2.5" />
      <circle cx="228" cy="32" r="5" fill="#10b981" />
    </g>,
    <g key="2" stroke={color} strokeWidth="1.5" fill="none">
      <rect x="24" y="62" width="56" height="42" rx="2" />
      <rect x="104" y="32" width="56" height="42" rx="2" />
      <rect x="184" y="62" width="56" height="42" rx="2" />
      <rect x="104" y="102" width="56" height="42" rx="2" />
      <path d="M80 76 L104 56 M160 56 L184 76 M184 92 L160 118 M104 118 L80 92" className="flow" strokeWidth="2" />
    </g>,
    <g key="3" stroke={color} strokeWidth="1.5" fill="none">
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M130 ${42 + k * 28} L210 ${64 + k * 28} L130 ${86 + k * 28} L50 ${64 + k * 28} Z`} strokeOpacity={0.45 + k * 0.25} />
      ))}
      <path d="M130 22 V154" strokeDasharray="4 5" />
    </g>,
    <g key="4" stroke={color} strokeWidth="1.5" fill="none">
      <rect x="30" y="26" width="200" height="118" rx="3" strokeOpacity=".5" />
      <path d="M30 52 H230 M96 52 V144" strokeOpacity=".4" />
      <path d="M46 72 H80 M46 92 H74 M46 112 H82" />
      <rect x="114" y="72" width="22" height="52" fill={color} fillOpacity=".2" />
      <rect x="148" y="88" width="22" height="36" fill={color} fillOpacity=".4" />
      <rect x="182" y="64" width="22" height="60" fill={color} fillOpacity=".7" />
    </g>,
    <g key="5" stroke={color} strokeWidth="1.5" fill="none">
      <rect x="44" y="34" width="172" height="96" strokeOpacity=".45" />
      <rect x="74" y="54" width="48" height="52" className="blink" />
      <rect x="142" y="64" width="38" height="42" className="blink" />
      <path d="M44 48 H216" stroke="#22d3ee" strokeWidth="2" className="scan" />
    </g>,
    <g key="6" stroke={color} strokeWidth="1.5" fill="none">
      <rect x="26" y="114" width="208" height="18" />
      <path d="M64 114 L92 58 L148 44 L172 68" strokeWidth="3" />
      <circle cx="92" cy="58" r="6" fill={color} />
      <circle cx="148" cy="44" r="5" fill={color} />
      <path d="M162 72 L172 68 L182 76" />
      <rect x="176" y="92" width="44" height="22" stroke="#10b981" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 260 165" className="h-44 w-full max-w-sm" aria-hidden="true">
      {svgs[index % svgs.length]}
    </svg>
  ); */
}

export default function SolutionsExplorer() {
  const { lang } = useLang();
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const current = solutions[active];
  const advance = useCallback(() => setActive(prev => (prev + 1) % solutions.length), []);
  const { running, reduced: reducedMotion } = useViewportAutoplay(sectionRef, autoPlay && !isPaused, advance, AUTO_INTERVAL_MS);

  return (
    <section
      id="home-solutions"
      data-home-animation="solutions"
      ref={sectionRef}
      onFocusCapture={e => { if ((e.target as HTMLElement).closest('[role=tablist]')) setIsPaused(true); }}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsPaused(false); }}
      className="bg-charcoal text-paper wrap border-t border-white/15 py-20 lg:py-32"
    >
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <H className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.08]">{t("INTEGRATED SOLUTIONS ACROSS THE WASTE AND CLIMATE VALUE CHAIN.", "حلول متكاملة عبر سلسلة قيمة النفايات والمناخ.")}</H>
        <div className="flex flex-col items-start gap-4">
          <p className="reveal max-w-xl text-base leading-relaxed text-paper/80 lg:text-lg">
            {t(
              "We serve clients from municipalities to manufacturers. Our specialist services cover operations, compliance, measurement and reporting.",
              "نخدم عملاءنا من البلديات إلى المصنّعين، وتغطي خدماتنا المتخصصة العمليات والامتثال والقياس وإعداد التقارير."
            )}
          </p>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => { setAutoPlay((v) => !v); setIsPaused(false); }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-paper/85 transition hover:bg-white/10"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: running ? "#69B85A" : "#F28C38" }}
                aria-hidden="true"
              />
              <span>
                {autoPlay
                  ? isPaused
                    ? t("Auto-play paused while using controls", "التشغيل التلقائي متوقف مؤقتاً")
                    : t("Auto-cycling 7 solutions", "تشغيل تلقائي للخدمات السبع")
                  : t("Resume auto-play", "استئناف التشغيل التلقائي")}
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-14 hidden gap-8 lg:grid lg:grid-cols-[0.95fr_1.35fr]">
        <div className="border-t border-white/15" role="tablist" aria-label={t("Service categories", "فئات الخدمات")}>
          {solutions.map((s, idx) => {
            const on = idx === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(idx)}
                className={`group relative flex w-full items-center gap-4 border-b border-white/15 px-4 py-4 text-start transition-colors ${
                  on ? "bg-white/8 text-paper" : "text-paper/65 hover:bg-white/4 hover:text-paper"
                }`}
              >
                <span
                  className="font-mono text-sm font-bold transition-colors"
                  style={{ color: on ? s.accentColor : undefined }}
                >
                  {s.num}
                </span>
                <span className="display flex-1 text-lg">{s.title[lang]}</span>
                <span
                  className={`h-2 w-2 rounded-full transition-transform ${on ? "scale-125" : "scale-0"}`}
                  style={{ backgroundColor: s.accentColor }}
                  aria-hidden="true"
                />
                {on && running && (
                  <motion.span
                    key={`progress-${active}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
                    style={{
                      backgroundColor: s.accentColor,
                      transformOrigin: lang === "ar" ? "right center" : "left center",
                    }}
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          className="relative overflow-hidden rounded-2xl border bg-ink p-8 shadow-2xl lg:p-10"
          role="tabpanel"
          style={{ borderColor: `${current.accentColor}55` }}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${current.surfaceTint}`}
            aria-hidden="true"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="relative"
            >
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_13rem] md:items-start">
                <div>
                  <span
                    className="font-mono text-xs font-bold uppercase tracking-widest"
                    style={{ color: current.accentColor }}
                  >
                    {t("Service Category", "فئة الخدمة")} {current.num}
                  </span>
                  <h3 className="display mt-2 text-2xl md:text-4xl">{current.title[lang]}</h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/85">
                    {current.summary[lang]}
                  </p>
                </div>
                <div className="border border-white/10 bg-charcoal/70 p-3">
                  <SolutionGraphic index={active} color={current.accentColor} />
                </div>
              </div>

              <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-paper/60">
                    {t("Core capabilities", "القدرات الأساسية")}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {current.bullets.map((b) => (
                      <li key={b.en} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: current.accentColor }}
                          aria-hidden="true"
                        />
                        <span>{b[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-paper/60">
                    {t("Enabling technology & systems", "التقنيات والأنظمة الداعمة")}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
                    {current.tech.map((item) => (
                      <span
                        key={item}
                        className="border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-xs text-paper/65">
                    {t("Related initiatives:", "مبادرات ذات صلة:")}{" "}
                    {current.relatedProjects
                      .map((pid) => projects.find((pr) => pr.id === pid)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </div>
                </div>
              </div>

              {current.note && (
                <p className="mt-6 border-s-2 border-amber bg-amber/10 px-4 py-2.5 text-xs leading-relaxed text-paper/90">
                  {current.note[lang]}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <Link
                  href={serviceHref(active)}
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-lime hover:underline"
                >
                  {t("Explore service details", "استكشف تفاصيل الخدمة")} <Arrow />
                </Link>
                <Link href="/contact?subject=consultation" className="text-sm font-semibold text-paper/80 hover:text-paper">
                  {t("Book a consultation", "احجز استشارة")} <Arrow />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 space-y-3.5 lg:hidden">
        {solutions.map((s, idx) => {
          const open = idx === active;
          return (
            <div
              key={s.id}
              className="overflow-hidden rounded-xl border bg-ink transition-colors"
              style={{ borderColor: open ? `${s.accentColor}88` : "rgba(255,255,255,0.14)" }}
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setActive(idx)}
                className="flex w-full items-center justify-between gap-3 p-4.5 text-start transition-colors hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-3">
                  <span className="shrink-0 whitespace-nowrap font-mono text-sm font-bold" dir="ltr" style={{ color: s.accentColor }}>
                    {s.num}
                  </span>
                  <span className="display text-lg text-paper">{s.title[lang]}</span>
                </span>
                <span className="font-mono text-lg text-silver">{open ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden border-t border-white/12"
                  >
                    <div className="p-4.5 pt-3.5">
                      <div className="mb-4 overflow-hidden rounded-lg border border-white/10 bg-charcoal/70 p-2">
                        <SolutionGraphic index={idx} color={s.accentColor} className="!h-44 !w-full !shrink-0 rounded object-cover" />
                      </div>
                      <p className="text-sm leading-relaxed text-paper/85">{s.summary[lang]}</p>
                      <ul className="mt-3 space-y-1.5 text-sm text-paper/80">
                        {s.bullets.map((b) => (
                          <li key={b.en}>• {b[lang]}</li>
                        ))}
                      </ul>
                      {s.note && (
                        <p className="mt-3 border-s-2 border-amber ps-3 text-xs text-paper/85">{s.note[lang]}</p>
                      )}
                      <Link
                        href={serviceHref(idx)}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime hover:underline"
                      >
                        {t("Explore service details", "استكشف تفاصيل الخدمة")} <Arrow />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="reveal mt-12 grid gap-6 rounded-2xl border border-emerald/35 bg-gradient-to-r from-ink via-ink to-emerald/15 p-7 lg:grid-cols-[1.4fr_auto] lg:items-center lg:p-10">
        <div>
          <h3 className="display text-2xl text-emerald-300 md:text-3xl">
            {t("ONE PROGRAMME FOR YOUR WHOLE CHALLENGE.", "برنامج واحد متكامل لتحديك بالكامل.")}
          </h3>
          <p className="mt-3 max-w-2xl text-base text-paper/85">
            {t(
              "Most challenges need more than one service. We build an integrated programme with you, from the first assessment to final reporting.",
              "معظم التحديات تتطلب أكثر من خدمة واحدة. نبني معك برنامجاً متكاملاً، من التقييم الأولي حتى التقارير النهائية."
            )}
          </p>
        </div>
        <div>
          <Btn solid href="/services">
            {t("VIEW ALL SOLUTIONS", "عرض جميع الحلول")}
          </Btn>
        </div>
      </div>
    </section>
  );
}
