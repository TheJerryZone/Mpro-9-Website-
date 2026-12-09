"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "../lib/i18n";
import Demo from "./Demo";


export default function Reel() {
  const t = useT();
  const scenes: [number, string][] = [[2, t("Robotics", "الروبوتات")], [0, t("AI recognition", "التعرف بالذكاء الاصطناعي")], [1, t("Digital interfaces", "الواجهات الرقمية")], [3, t("Connected devices", "الأجهزة المتصلة")], [5, t("Engineering prototypes", "النماذج الهندسية")], [7, t("Automation", "الأتمتة")]];
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlay(false); }, []);
  useEffect(() => { if (!play) return; const id = setInterval(() => setI((v) => (v + 1) % 6), 2200); return () => clearInterval(id); }, [play]);
  return (
    <div className="bg-ink text-paper reveal relative mt-14 h-[55svh] min-h-80 overflow-hidden border border-white/20">
      <AnimatePresence mode="popLayout">
        <motion.div key={i} className="absolute inset-0 grid place-items-center" initial={{ clipPath: "inset(0 100% 0 0)", scale: 1.15 }} animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
          <Demo i={scenes[i][0]} className="h-4/5 w-4/5" />
        </motion.div>
      </AnimatePresence>
      <p className="display absolute bottom-5 start-5 text-2xl md:text-5xl">{scenes[i][1]}</p>
      <button onClick={() => setPlay(!play)} className="absolute end-4 top-4 border border-white/40 px-3 py-1 text-sm">{play ? t("Pause", "إيقاف") : t("Play", "تشغيل")}</button>
      <div className="absolute end-5 top-16 flex md:bottom-6 md:top-auto gap-1">{scenes.map((s, k) => <button key={k} aria-label={s[1]} onClick={() => { setI(k); setPlay(false); }} className={`h-2 w-5 ${k === i ? "bg-accent" : "bg-white/30"}`} />)}</div>
    </div>
  );
}
