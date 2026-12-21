"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { wasteToValueStages } from "../../lib/content";
import { H } from "../ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const PANEL = {
  enter: (x: number) => ({ opacity: 0, x: 56 * x }),
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE, staggerChildren: 0.07 } },
  exit: (x: number) => ({ opacity: 0, x: -56 * x, transition: { duration: 0.18 } }),
};
const ITEM = {
  enter: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export default function WasteToValue({ embedded = false }: { embedded?: boolean }) {
  const { lang } = useLang();
  const t = useT();
  const rootRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(embedded);
  const contentRef = useRef<HTMLDivElement>(null);
  const manualOverrideRef = useRef(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || embedded) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      // The entrance is skipped, so the hidden state must never apply if motion is turned back on.
      const show = () => setSeen(true);
      reduce.addEventListener('change', show);
      return () => reduce.removeEventListener('change', show);
    }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: el, start: 'top 72%', once: true, onEnter: () => setSeen(true) });
      ScrollTrigger.create({ trigger: el, start: 'top 50%', end: 'bottom 25%', onToggle: self => setInView(self.isActive) });
      const media = gsap.matchMedia();
      media.add('(min-width: 1024px) and (min-height: 720px)', () => {
        ScrollTrigger.create({ trigger: el, start: 'top 90px', end: () => '+=' + Math.round(window.innerHeight * 2), pin: contentRef.current, pinSpacing: true, invalidateOnRefresh: true, onUpdate: self => {
          if(manualOverrideRef.current) return;
          const step = Math.min(7, Math.floor(self.progress * 8));
          setSelected(prev => Math.max(prev, step));
        } });
      });
    }, el);
    return () => ctx.revert();
  }, [embedded]);

  useEffect(() => {
    if(!inView || !autoPlay || selected >= wasteToValueStages.length - 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if(!document.hidden) setSelected(prev => Math.min(wasteToValueStages.length - 1, prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [inView, autoPlay, selected]);

  const pickStage = (idx: number) => {
    manualOverrideRef.current = true;
    setAutoPlay(false);
    setSelected(idx);
  };

  const [move, setMove] = useState({ at: 0, dir: 1 });
  if (move.at !== selected) setMove({ at: selected, dir: selected > move.at ? 1 : -1 });
  const slide = move.dir * (lang === "ar" ? -1 : 1);
  const stage = wasteToValueStages[selected];
  const progressPct = ((selected + 1) / wasteToValueStages.length) * 100;

  const content = (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.08em] text-lime">
            {t("FROM WASTE TO VALUE", "من النفايات إلى قيمة")}
          </p>
          <H className="text-4xl leading-tight md:text-5xl">{t("A Traceable Journey in Eight Steps.", "رحلة قابلة للتتبع في ثماني خطوات.")}</H>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-silver md:text-base">
          {t(
            "Every stage produces data. Each data point brings you closer to documented environmental and economic value.",
            "كل مرحلة تُنتج بيانات. وكل نقطة بيانات تقرّبك من قيمة بيئية واقتصادية موثقة."
          )}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 text-xs text-silver">
        <span>{t("Scroll or let the eight-step journey play. Select a step to pause.", "مرّر أو شاهد الرحلة تلقائياً. اختر خطوة للإيقاف.")}</span>
        <button type="button" aria-pressed={autoPlay && selected !== 7} className="motion-autoplay-control rounded-full border border-white/25 px-4 py-2 text-paper" onClick={() => { manualOverrideRef.current = false; if(selected === 7) { setSelected(0); setAutoPlay(true); } else { setAutoPlay(v => !v); } }}>{selected === 7 ? t("Replay journey", "إعادة الرحلة") : autoPlay ? t("Pause", "إيقاف") : t("Play journey", "تشغيل الرحلة")}</button>
      </div>
      <div className="mt-6 hidden lg:block">
        <div
          className="wtv-track relative grid grid-cols-8"
          role="tablist"
          data-seen={seen}
          aria-label={t("Waste to value stages", "مراحل التحويل إلى قيمة")}
          style={{ "--p": selected / (wasteToValueStages.length - 1) } as React.CSSProperties}
        >
          <span className="wtv-rail" aria-hidden="true"><i /><b /></span>
          {wasteToValueStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === selected}
              data-state={idx === selected ? "active" : idx < selected ? "passed" : "idle"}
              onClick={() => pickStage(idx)}
              className="wtv-step"
              style={{ "--i": idx } as React.CSSProperties}
            >
              <span className="wtv-node">{s.num}</span>
              <span className="wtv-step__title">{s.title[lang]}</span>
            </button>
          ))}
        </div>

        <div className="wtv-panel relative mt-6 overflow-hidden rounded-2xl border border-white/12 bg-[#141A24] p-7 lg:p-8" role="tabpanel" data-seen={seen}>
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3 text-xs">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.color }} aria-hidden="true" />
              <span className="font-medium text-titanium">
                {t("Step", "الخطوة")} {stage.num} {t("of 8", "من ٨")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={selected === 0}
                onClick={() => pickStage(Math.max(0, selected - 1))}
                className="rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium disabled:opacity-30 hover:bg-white/10"
              >
                {t("Previous", "السابق")}
              </button>
              <button
                type="button"
                disabled={selected === wasteToValueStages.length - 1}
                onClick={() => pickStage(Math.min(wasteToValueStages.length - 1, selected + 1))}
                className="rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium disabled:opacity-30 hover:bg-white/10"
              >
                {t("Next", "التالي")}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait" custom={slide} initial={false}>
            <motion.div
              key={stage.id}
              custom={slide}
              variants={PANEL}
              initial="enter"
              animate="show"
              exit="exit"
              className="relative min-h-[185px] grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center"
            >
              <span className="wtv-ghost" aria-hidden="true">{stage.num}</span>
              <div className="relative">
                <motion.h3 variants={ITEM} className="text-2xl font-bold tracking-tight text-paper md:text-3xl">{stage.title[lang]}</motion.h3>
                <motion.p variants={ITEM} className="mt-3 max-w-2xl text-base leading-relaxed text-silver">{stage.body[lang]}</motion.p>
              </div>
              <motion.div variants={ITEM} className="relative rounded-xl border border-emerald/35 bg-ink p-5">
                <p className="text-xs font-bold text-lime">
                  {t("Documented Output", "المخرج الموثّق")}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-paper">{stage.output[lang]}</p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan via-orange to-lime transition-all duration-500" style={{ width: `${progressPct}%` }} />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ol className="mt-8 space-y-3 lg:hidden">
        {wasteToValueStages.map((s, idx) => {
          const active = idx === selected;
          return (
            <li key={s.id}>
              <button
                type="button"
                aria-expanded={active}
                onClick={() => pickStage(idx)}
                className={`w-full rounded-xl border p-4 text-start transition-colors ${
                  active ? "border-orange bg-midnight" : "border-white/10 bg-[#141A24]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-cyan">
                    {s.num} · {s.title[lang]}
                  </span>
                  <span className="text-sm text-silver">{active ? "−" : "+"}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-paper">{s.title[lang]}</h3>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-sm">
                        <p className="text-silver">{s.body[lang]}</p>
                        <p className="font-medium text-lime">
                          {t("Output:", "المخرج:")} {s.output[lang]}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );

  if (embedded) return content;

  return (
    <section data-home-animation="journey" ref={rootRef} id="waste-to-value" className="bg-ink text-paper wrap border-t border-white/10 py-8 lg:py-10">
      <div ref={contentRef} className="waste-journey-stage bg-ink py-2">{content}</div>
    </section>
  );
}
