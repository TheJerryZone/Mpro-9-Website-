"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useViewportAutoplay } from "../useExperienceMotion";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { sdgGoals } from "../../lib/content";
import { H } from "../ui";

export default function SdgExplorer() {
  const { lang } = useLang();
  const t = useT();
  const [selectedNum, setSelectedNum] = useState(6);
  const [autoPlay, setAutoPlay] = useState(true);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const advance = useCallback(() => setSelectedNum(prev => { const index = sdgGoals.findIndex(g => g.num === prev); return sdgGoals[(index + 1) % sdgGoals.length].num; }), []);
  const { reduced } = useViewportAutoplay(rootRef, autoPlay && !paused, advance, 4200);
  useEffect(() => {
    if(reduced || !rootRef.current || !slideRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(slideRef.current, { x: -150, opacity: 0.3 }, { x: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: rootRef.current, start: "top 90%", end: "top 28%", scrub: 0.5 } });
    });
    return () => media.revert();
  }, [reduced]);

  const active = sdgGoals.find((g) => g.num === selectedNum) ?? sdgGoals[0];

  return (
    <section id="sdg-goals" ref={rootRef} className="on-light bg-surface text-ink wrap border-t border-black/12 py-20 lg:py-32">
      <div ref={slideRef}>
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-mproblue">
            {t("Sustainable Development Goals", "أهداف التنمية المستدامة")}
          </p>
      <H className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.08]">
            {t("OUR MEASURABLE CONTRIBUTION TO THE GLOBAL GOALS.", "مساهمتنا القابلة للقياس في الأهداف العالمية.")}
          </H>
        </div>
        <p className="reveal max-w-xl text-base leading-relaxed text-ink/75 lg:text-lg">
          {t(
            "Select a goal to see how our solutions can contribute and which indicators we use to track progress.",
            "اختر هدفاً لتتعرف على كيفية مساهمة حلولنا والمؤشرات التي نستخدمها لتتبع التقدم."
          )}
        </p>
      </div>

      <div className="motion-autoplay-control mt-6 flex items-center gap-4 text-xs">
        <button type="button" aria-pressed={autoPlay} onClick={() => { setAutoPlay(v => !v); setPaused(false); }} className="rounded-full border border-black/20 bg-white px-4 py-2 font-semibold">{autoPlay ? t("Pause goal tour", "إيقاف الجولة") : t("Play all 9 goals", "تشغيل الأهداف التسعة")}</button>
        <span className="text-ink/60">{t("9 goals · automatic guided tour", "تسعة أهداف · جولة تلقائية")}</span>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
        {}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-3" role="tablist" aria-label={t("SDG goals", "أهداف التنمية المستدامة")}>
          {sdgGoals.map((g) => {
            const on = g.num === selectedNum;
            return (
              <button
                key={g.num}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => { setSelectedNum(g.num); setAutoPlay(false); }}
                className={`group relative flex min-h-28 flex-col justify-between p-4 text-start transition-all duration-200 ${
                  on ? "scale-[1.02] ring-2 ring-ink ring-offset-2" : "opacity-85 hover:opacity-100"
                }`}
                style={{ backgroundColor: g.color, color: "#ffffff" }}
              >
                <div className="flex items-start justify-between">
                  <span className="display text-2xl md:text-3xl">{g.num}</span>
                  {on && <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />}
                </div>
                <span className="mt-3 text-xs font-bold leading-snug">{g.title[lang]}</span>
              </button>
            );
          })}
        </div>

        {}
        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="min-h-[480px] flex flex-col justify-between border border-black/15 bg-paper p-7 sm:p-9" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="display grid h-16 w-16 shrink-0 place-items-center text-3xl text-white"
                  style={{ backgroundColor: active.color }}
                >
                  {active.num}
                </div>
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink/60">
                    SDG {active.num}
                  </span>
                  <h3 className="display mt-0.5 text-2xl md:text-3xl">{active.title[lang]}</h3>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-ink/85 md:text-lg">{active.description[lang]}</p>

              <div className="mt-8 grid gap-6 border-t border-black/10 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink/60">
                    {t("Tracked Indicators", "المؤشرات المتتبعة")}
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {active.indicators.map((ind) => (
                      <li key={ind.en} className="flex items-center gap-2 text-sm font-semibold">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: active.color }}
                          aria-hidden="true"
                        />
                        <span>{ind[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink/60">
                    {t("Relevant MPRO 9 Solutions", "حلول MPRO 9 ذات الصلة")}
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {active.solutions.map((sol) => (
                      <li key={sol.en} className="border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold">
                        {sol[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-8 border-t border-black/10 pt-4 text-xs text-ink/60">
            {t(
              "Reference to the UN Sustainable Development Goals indicates thematic alignment of MPRO 9 solutions and does not imply official UN endorsement or certification.",
              "تشير المواءمة مع أهداف التنمية المستدامة للأمم المتحدة إلى ارتباط حلولنا الموضوعي بهذه الأهداف، ولا تعني اعتماداً أو شهادة رسمية من الأمم المتحدة."
            )}
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
