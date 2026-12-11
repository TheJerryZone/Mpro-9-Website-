"use client";
import { useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import { pillars } from "../../lib/content";
import { H } from "../ui";

const loopLabels = [
  { en: "Collect", ar: "جمع" },
  { en: "Identify", ar: "تصنيف" },
  { en: "Recover", ar: "استرداد" },
  { en: "Recycle", ar: "تدوير" },
];

export default function ValuePillars() {
  const { lang } = useLang();
  const t = useT();
  const [hovered, setHovered] = useState<string | null>(null);

  const [p1, p2, p3, p4] = pillars;

  return (
    <section data-home-animation="pillars" className="on-light bg-surface text-ink wrap border-t border-black/10 py-20 lg:py-32">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <H className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.08]">{t("Four Pillars That Deliver Measurable Value.", "أربع ركائز تقدم قيمة قابلة للقياس.")}</H>
        <p className="reveal max-w-xl text-lg leading-relaxed text-ink/75">
          {t(
            "We bring together consulting, technology and hands-on implementation. The results can be measured and verified.",
            "نجمع بين الاستشارات والتقنية والتنفيذ العملي المباشر، بنتائج قابلة للقياس والتحقق."
          )}
        </p>
      </div>

      {}
      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        {}
        <article
          onMouseEnter={() => setHovered(p1.id)}
          onMouseLeave={() => setHovered(null)}
          className="reveal group relative overflow-hidden rounded-2xl border border-black/12 bg-sage p-7 shadow-xs lg:col-span-7 lg:p-10"
        >
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-emerald">{p1.num}</span>
                <span className="h-px flex-1 bg-emerald/30" />
              </div>
              <h3 className="display mt-4 text-2xl md:text-3xl">{p1.title[lang]}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{p1.body[lang]}</p>
              <p className="mt-6 inline-block border border-emerald/35 bg-white px-3 py-1 text-xs font-semibold text-teal">
                {p1.metricLabel[lang]}
              </p>
            </div>
            {}
            <div className="relative mx-auto w-full max-w-[240px]" dir="ltr">
              <svg viewBox="0 0 220 220" className="w-full" aria-hidden="true">
                <circle cx="110" cy="110" r="78" fill="none" stroke="#0f9f76" strokeWidth="1.5" strokeOpacity="0.25" />
                <circle
                  cx="110"
                  cy="110"
                  r="78"
                  fill="none"
                  stroke="#0f9f76"
                  strokeWidth="3"
                  strokeDasharray="32 16"
                  className={hovered === p1.id ? "spin" : "flow"}
                />
                <circle cx="110" cy="110" r="42" fill="#07111e" />
                <text x="110" y="106" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">
                  CLOSED
                </text>
                <text x="110" y="122" textAnchor="middle" fill="#f4f7f8" fontSize="11" fontWeight="700">
                  LOOP
                </text>
                {[
                  [110, 20],
                  [198, 110],
                  [110, 200],
                  [22, 110],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r="16" fill="#ffffff" stroke="#0f9f76" strokeWidth="2" />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#07111e" fontSize="8.5" fontWeight="700">
                      0{idx + 1}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-teal">
                {loopLabels.map((l, idx) => (
                  <span key={l.en} className="flex items-center justify-center gap-1 rounded-md bg-white/75 px-2 py-1">
                    <span className="font-mono text-[10px] text-emerald">0{idx + 1}</span>
                    <span>{l[lang]}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {}
        <article
          onMouseEnter={() => setHovered(p2.id)}
          onMouseLeave={() => setHovered(null)}
          className="reveal group flex flex-col justify-between rounded-2xl bg-ink p-7 text-paper shadow-sm lg:col-span-5 lg:p-10"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-cyan">{p2.num}</span>
              <span className="h-px flex-1 bg-white/15" />
            </div>
            <h3 className="display mt-4 text-2xl md:text-3xl">{p2.title[lang]}</h3>
            <p className="mt-4 text-base leading-relaxed text-paper/80">{p2.body[lang]}</p>
          </div>
          {}
          <div className="mt-8 border-t border-white/15 pt-5" dir="ltr">
            <div className="flex items-end gap-1.5 h-20">
              {[34, 48, 42, 66, 58, 78, 72, 92, 86, 100].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 transition-all duration-500"
                  style={{
                    height: `${hovered === p2.id ? Math.min(100, h + 8) : h}%`,
                    background: idx > 6 ? "#10b981" : idx > 3 ? "#1463d6" : "#334155",
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-paper/65">
              <span>{p2.metricLabel[lang]}</span>
              <span className="font-mono text-cyan">Scope 1·2·3</span>
            </div>
          </div>
        </article>

        {}
        <article
          onMouseEnter={() => setHovered(p3.id)}
          onMouseLeave={() => setHovered(null)}
          className="reveal group flex flex-col justify-between rounded-2xl border border-black/12 bg-paper p-7 shadow-xs lg:col-span-5 lg:p-10"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-mproblue">{p3.num}</span>
              <span className="h-px flex-1 bg-mproblue/25" />
            </div>
            <h3 className="display mt-4 text-2xl md:text-3xl">{p3.title[lang]}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink/80">{p3.body[lang]}</p>
          </div>
          <div className="mt-7 rounded-xl border border-black/10 bg-white p-4" dir="ltr">
            <svg viewBox="0 0 280 96" className="w-full" aria-hidden="true">
              <path
                d="M32 48 L102 24 L176 68 L246 48 M102 24 L176 24 L246 48 M32 48 L102 72 L176 68"
                fill="none"
                stroke="#1463d6"
                strokeWidth="1.6"
                className="flow"
              />
              {[
                { x: 32, y: 48, label: "IOT" },
                { x: 102, y: 24, label: "AI" },
                { x: 102, y: 72, label: "GPS" },
                { x: 176, y: 24, label: "SCALE" },
                { x: 176, y: 68, label: "CHAIN" },
                { x: 246, y: 48, label: "LIVE" },
              ].map((n) => (
                <g key={n.label}>
                  <circle cx={n.x} cy={n.y} r="15" fill="#07111e" stroke="#08b6d4" strokeWidth="1.6" />
                  <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#f4f7f8" fontSize="7.2" fontWeight="700">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
            <p className="mt-2 text-center text-xs font-semibold text-mproblue">{p3.metricLabel[lang]}</p>
          </div>
        </article>

        {}
        <article
          onMouseEnter={() => setHovered(p4.id)}
          onMouseLeave={() => setHovered(null)}
          className="reveal group relative overflow-hidden rounded-2xl border border-black/12 bg-sand p-7 shadow-xs lg:col-span-7 lg:p-10"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-amber">{p4.num}</span>
                <span className="h-px flex-1 bg-amber/35" />
              </div>
              <h3 className="display mt-4 text-2xl md:text-3xl">{p4.title[lang]}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{p4.body[lang]}</p>
              <p className="mt-6 inline-block border border-amber/40 bg-white px-3 py-1 text-xs font-semibold text-ink">
                {p4.metricLabel[lang]}
              </p>
            </div>
            <div className="space-y-3 border-s border-black/15 ps-5">
              {[
                {
                  k: t("Material Recovery", "استرداد المواد"),
                  v: t("Verified feedstock streams", "تدفقات مواد أولية موثقة"),
                  w: "82%",
                  c: "bg-emerald",
                },
                {
                  k: t("Compliance & EPR", "الامتثال ومسؤولية المنتج"),
                  v: t("Auditable chain of custody", "سلسلة حفظ قابلة للتدقيق"),
                  w: "90%",
                  c: "bg-mproblue",
                },
                {
                  k: t("Operational Efficiency", "الكفاءة التشغيلية"),
                  v: t("Optimised routes & sorting", "مسارات وفرز محسّنان"),
                  w: "74%",
                  c: "bg-amber",
                },
              ].map((row) => (
                <div key={row.k} className="bg-white/85 p-3">
                  <div className="flex items-baseline justify-between gap-2 text-xs font-bold">
                    <span>{row.k}</span>
                    <span className="opacity-65">{row.v}</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-black/10">
                    <div
                      className={`h-full transition-all duration-500 ${row.c}`}
                      style={{ width: hovered === p4.id ? "96%" : row.w }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
