"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../lib/i18n";
import { disciplines, T } from "../lib/content";
import Demo from "./Demo";

const t2 = (en: string, ar: string): T => ({ en, ar });
const names = [t2("Intelligence & AI", "الذكاء الاصطناعي"), t2("Software Engineering", "هندسة البرمجيات"), t2("Robotics & Automation", "الروبوتات والأتمتة"), t2("Embedded Systems & IoT", "الأنظمة المدمجة"), t2("Electronics & PCB", "الإلكترونيات"), t2("3D & Product Engineering", "هندسة المنتجات 3D"), t2("AR/VR & Immersive Technology", "الواقع الغامر"), t2("Deployment & Integration", "النشر والتكامل")];
const links = [[1, 2], [0, 3, 7], [0, 3, 5], [1, 2, 4], [3, 5], [2, 4, 7], [1, 5], [1, 5]];
const pos = names.map((_, i) => { const a = (i / 8) * Math.PI * 2 - Math.PI / 2; return [50 + 38 * Math.cos(a), 50 + 40 * Math.sin(a)]; });

function Detail({ i }: { i: number }) {
  const { lang } = useLang(); const t = useT();
  const d = disciplines[i];
  return (
    <div>
      <Demo i={i} className="mb-6 h-40 w-full max-w-xs" />
      <h3 className="display text-2xl">{names[i][lang]}</h3>
      <p className="mt-4 opacity-80">{i === 7 ? t("Connecting the disciplines into one system, testing it in real conditions, then deploying and supporting it.", "ربط التخصصات في نظام واحد واختباره في ظروف واقعية ثم نشره ودعمه.") : d.text[lang]}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={t("Technologies", "التقنيات")}>{d.tech.map((x) => <li key={x} className="border border-current/30 px-3 py-1 text-sm" dir="ltr">{x}</li>)}</ul>
      <p className="mt-5 text-sm opacity-70">{t("Works with", "يعمل مع")}: {links[i].map((k) => names[k][lang]).join(lang === "ar" ? "، " : ", ")}</p>
    </div>
  );
}

export default function Ecosystem() {
  const { lang } = useLang(); const t = useT();
  const [sel, setSel] = useState(0);
  const on = (i: number) => i === sel || links[sel].includes(i);
  return (
    <>
      <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-[1.5fr_1fr]">
        <div className="relative aspect-[5/4]" dir="ltr">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {pos.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} stroke="currentColor" opacity={on(i) ? 0.9 : 0.15} strokeWidth={i === sel ? 2.5 : 1} vectorEffect="non-scaling-stroke" className={on(i) ? "flow" : ""} />)}
            {links[sel].map((k) => <motion.path key={`${sel}-${k}`} d={`M${pos[sel][0]} ${pos[sel][1]} Q${(pos[sel][0] + pos[k][0] + 50) / 3} ${(pos[sel][1] + pos[k][1] + 50) / 3} ${pos[k][0]} ${pos[k][1]}`} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" initial={{ opacity: 0, pathLength: 0 }} animate={{ opacity: 0.7, pathLength: 1 }} transition={{ duration: 0.8 }} />)}
          </svg>
          <div className="bg-ink text-paper absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full text-center">
            <strong className="display text-xl">MPRO 9</strong><span className="mt-1 px-3 text-[.65rem] uppercase">{t("Integrated Engineering", "هندسة متكاملة")}</span>
          </div>
          {pos.map(([x, y], i) => (
            <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <button onClick={() => setSel(i)} aria-pressed={sel === i} style={{ animationDelay: `${i * -0.7}s` }} dir={lang === "ar" ? "rtl" : "ltr"}
                className={`bob w-36 border p-3 text-center text-sm font-semibold transition-colors ${sel === i ? "bg-ink text-paper border-black" : on(i) ? "bg-paper border-black" : "bg-paper border-black/25"}`}>
                <span className="block text-xs opacity-60">0{i + 1}</span>{names[i][lang]}
              </button>
            </div>
          ))}
        </div>
        <div className="border-s border-black/20 ps-10" aria-live="polite">
          <AnimatePresence mode="wait"><motion.div key={sel} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}><Detail i={sel} /></motion.div></AnimatePresence>
        </div>
      </div>
      <div className="mt-12 lg:hidden">
        <p className="bg-ink text-paper p-5 text-center"><strong className="display block">MPRO 9</strong><span className="text-xs uppercase">{t("Integrated Engineering", "هندسة متكاملة")}</span></p>
        <ol className="ms-5 border-s border-black/40">
          {names.map((n, i) => (
            <li key={i} className="relative ps-6">
              <span className={`absolute -start-[7px] top-6 h-3 w-3 rotate-45 border border-black ${on(i) ? "bg-ink" : "bg-paper"}`} />
              <button className="w-full py-5 text-start font-semibold" aria-expanded={sel === i} onClick={() => setSel(i)}><span className="me-3 text-sm opacity-60">0{i + 1}</span>{n[lang]}</button>
              {sel === i && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-8"><Detail i={i} /></motion.div>}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
