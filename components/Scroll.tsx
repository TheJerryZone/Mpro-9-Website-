"use client";
import { useState } from "react";
import { useT } from "../lib/i18n";
import { IconCheck } from "./Icons";


export function Convictions() {
  const t = useT();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const items = [
    {
      win: t("Circularity", "الدائرية"),
      over: t("over", "قبل"),
      lose: t("disposal.", "الهدر."),
      note: t(
        "Keeping materials in productive recovery loops instead of linear landfill loss.",
        "إبقاء المواد في دورات استرداد منتجة بدلاً من الفقدان الخطي في المكبات."
      ),
      accent: "#0f9f76",
    },
    {
      win: t("Evidence", "الأدلة"),
      over: t("over", "قبل"),
      lose: t("assumptions.", "الافتراضات."),
      note: t(
        "Grounding emissions, EPR and diversion reporting in weighed, traceable activity data.",
        "تأسيس تقارير الانبعاثات وEPR والتحويل على بيانات موزونة وقابلة للتتبع."
      ),
      accent: "#1463d6",
    },
    {
      win: t("Impact", "الأثر"),
      over: t("over", "قبل"),
      lose: t("intentions.", "النوايا."),
      note: t(
        "Delivering working hardware, software and field systems that prove measurable outcomes.",
        "تسليم عتاد وبرمجيات وأنظمة ميدانية عاملة تثبت نتائج قابلة للقياس."
      ),
      accent: "#0d7a72",
    },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((item, idx) => {
        const on = activeIdx === idx;
        return (
          <div
            key={item.win}
            tabIndex={0}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            onFocus={() => setActiveIdx(idx)}
            onBlur={() => setActiveIdx(null)}
            onClick={() => setActiveIdx(on ? null : idx)}
            className={`cursor-pointer rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
              on
                ? "border-slate-900/20 bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.18)] -translate-y-0.5"
                : "border-slate-200/80 bg-white/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-slate-500">
                0{idx + 1}
              </span>
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-opacity ${
                  on ? "opacity-100" : "opacity-0"
                }`}
                style={{ backgroundColor: `${item.accent}18`, color: item.accent }}
                aria-hidden="true"
              >
                <IconCheck className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="mt-5 flex flex-col items-start">
              <span
                className={`relative inline-block text-2xl font-bold tracking-tight transition-colors duration-300 sm:text-3xl ${
                  on ? "text-slate-950" : "text-slate-800"
                }`}
              >
                {item.win}
                <span
                  className="absolute inset-x-0 -bottom-1 h-1 origin-left rounded-full transition-transform duration-300 rtl:origin-right"
                  style={{
                    backgroundColor: item.accent,
                    transform: on ? "scaleX(1)" : "scaleX(0.25)",
                  }}
                />
              </span>

              <span
                className={`mt-2 text-xs font-semibold transition-opacity duration-300 ${
                  on ? "text-blue-600 opacity-95" : "text-slate-400"
                }`}
              >
                {item.over}
              </span>

              <span className="relative mt-1 inline-block text-xl font-semibold tracking-tight sm:text-2xl">
                <span className={`transition-opacity duration-300 ${on ? "text-slate-400" : "text-slate-500"}`}>
                  {item.lose}
                </span>
                <svg
                  viewBox="0 0 220 44"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-2 inset-y-0 h-full w-[calc(100%+1rem)] text-orange"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={on ? 0 : 1}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}
                    d="M4 25 C65 18, 145 28, 216 18 M12 31 C80 24, 150 20, 210 27"
                  />
                </svg>
              </span>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-600">{item.note}</p>
          </div>
        );
      })}
    </div>
  );
}


export function Roadmap({
  steps,
}: {
  steps: { name: string; text: string; tasks: string[] }[];
}) {
  const t = useT();
  const [active, setActive] = useState(0);
  const current = steps[active];
  const pct = Math.round(((active + 1) / steps.length) * 100);

  return (
    <div className="mt-8">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" role="tablist" aria-label={t("Delivery stages", "مراحل التنفيذ")}>
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={on}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`rounded-xl border p-3.5 text-start transition-all ${
                on
                  ? "border-emerald-400/50 bg-white/[0.08] text-white shadow-md"
                  : done
                  ? "border-emerald-500/25 bg-white/[0.03] text-paper/85"
                  : "border-white/[0.08] bg-white/[0.02] text-paper/60 hover:border-white/20 hover:text-paper"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-semibold tabular-nums ${on ? "text-accent" : "opacity-65"}`}>
                  0{i + 1}
                </span>
                {done && <IconCheck className="h-3 w-3 text-emerald-400" />}
              </div>
              <span className="mt-1.5 block text-xs font-semibold leading-snug">{s.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7" role="tabpanel">
        <div className="flex items-center justify-between gap-3 text-xs text-paper/65">
          <span className="font-medium">
            {t("Delivery progress", "تقدم مسار التنفيذ")} · {t("Stage", "المرحلة")} 0{active + 1} / 07
          </span>
          <span className="font-mono font-semibold text-emerald-300 tabular-nums">{pct}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">{current.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/80">{current.text}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-ink/80 p-4">
            <p className="text-[11px] font-semibold text-cyan">{t("Supporting Engineering Tasks", "المهام الهندسية الداعمة")}</p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-paper/85">
              {current.tasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <IconCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
