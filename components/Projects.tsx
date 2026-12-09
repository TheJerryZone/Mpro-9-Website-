"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../lib/i18n";
import { categories, featured, Project, projects } from "../lib/content";
import { Arrow, Img } from "./ui";

const ext = { target: "_blank", rel: "noopener noreferrer" };


function DomainPreview({ p, active }: { p: Project; active: boolean }) {
  const logo = p.image?.includes("/Projects/") && !p.image.endsWith(".jpg");
  const isRobotics = p.cats.includes("robotics") || p.cats.includes("hardware");
  const isAi = p.cats.includes("ai");
  const isSustain = p.cats.includes("sustain");

  return (
    <div className="relative h-48 overflow-hidden rounded-xl bg-ink">
      <Img
        src={p.image}
        alt={p.name}
        className={`h-full w-full transition-transform duration-500 ${
          active ? "scale-105" : "scale-100"
        } ${logo ? "bg-white object-contain p-4" : "object-cover"}`}
        fallback={
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0b1322] to-[#132238] p-4">
            <span className="text-lg font-bold tracking-tight text-white/85">{p.name}</span>
          </div>
        }
      />
      <span className="absolute start-3 top-3 rounded-full bg-ink/85 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300 backdrop-blur-md">
        {isRobotics ? "Robotics & Hardware" : isAi ? "AI & Software" : isSustain ? "Sustainability" : "Digital"}
      </span>
    </div>
  );
}

export function Preview({ p, className = "" }: { p: Project; className?: string }) {
  const logo = p.image?.includes("/Projects/") && !p.image.endsWith(".jpg");
  return (
    <div className={`bg-ink text-paper relative overflow-hidden ${className}`}>
      <Img
        src={p.image}
        alt={p.name}
        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
          logo ? "bg-white object-contain p-3" : "object-cover"
        }`}
        fallback={
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0b1322] to-[#132238] px-3 text-center text-xs font-semibold text-cyan-200">
            {p.name}
          </div>
        }
      />
    </div>
  );
}

export function Highlights() {
  const { lang } = useLang();
  const t = useT();
  const list = featured.map((id) => projects.find((p) => p.id === id)!);
  const [i, setI] = useState(0);
  const p = list[i];

  return (
    <div className="mt-8">
      <div className="surface-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1.15fr_0.95fr] lg:items-center" aria-live="polite">
        <span className="display text-4xl text-mproblue tabular-nums md:text-6xl">0{i + 1}</span>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              {p.kind[lang]}
            </span>
            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{p.name}</h3>
            {p.industry && <p className="mt-1 text-xs font-medium text-slate-500">{p.industry[lang]}</p>}
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 md:text-base">{p.text[lang]}</p>
            {p.problem && p.solution && (
              <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 text-xs sm:grid-cols-2">
                <div>
                  <strong className="text-slate-500">{t("Challenge:", "التحدي:")}</strong>
                  <p className="mt-1 text-slate-700">{p.problem[lang]}</p>
                </div>
                <div>
                  <strong className="text-emerald-700">{t("Engineering:", "الحل الهندسي:")}</strong>
                  <p className="mt-1 text-slate-700">{p.solution[lang]}</p>
                </div>
              </div>
            )}
            <a href={p.url} {...ext} className="navlink mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mproblue">
              {t("Open verified project", "استكشف المشروع")} <Arrow />
            </a>
          </motion.div>
        </AnimatePresence>
        <DomainPreview p={p} active />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {list.map((x, k) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setI(k)}
            aria-pressed={k === i}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
              k === i
                ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
            }`}
          >
            0{k + 1} · {x.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Index() {
  const { lang } = useLang();
  const t = useT();
  const [cat, setCat] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const shown = projects.filter((p) => cat === "all" || p.cats.includes(cat as Project["cats"][number]));

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter by category", "تصفية حسب الفئة")}>
        {categories.map(([id, l]) => {
          const on = cat === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                on
                  ? "border-accent bg-accent text-onaccent shadow-sm"
                  : "border-white/15 bg-white/[0.03] text-paper/80 hover:border-white/35"
              }`}
            >
              {l[lang]}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-paper/55" role="status">
        {shown.length} {t("verified projects", "مشروعاً موثقاً")}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const on = hoveredId === p.id;
          return (
            <a
              key={p.id}
              href={p.url}
              {...ext}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(p.id)}
              onBlur={() => setHoveredId(null)}
              className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-300 ${
                on
                  ? "border-emerald-400/50 bg-ink shadow-xl -translate-y-0.5"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <div>
                <DomainPreview p={p} active={on} />
                <div className="px-1 pt-4">
                  <span className="text-[11px] font-semibold text-emerald-300">{p.kind[lang]}</span>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-accent">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-paper/75">{p.text[lang]}</p>

                  {p.problem && (
                    <div className="mt-3 border-t border-white/10 pt-3 text-[11px] text-paper/70">
                      <span className="font-semibold text-cyan">{t("Focus:", "المجال:")}</span> {p.problem[lang]}
                    </div>
                  )}

                  {p.techStack && (
                    <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
                      {p.techStack.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-paper/75">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3 text-xs font-semibold text-cyan">
                <span>{t("Explore project", "استكشف المشروع")}</span>
                <Arrow />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
