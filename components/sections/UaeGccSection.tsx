"use client";
import { useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import { uaePolicies } from "../../lib/content";
import { H } from "../ui";

export default function UaeGccSection() {
  const { lang } = useLang();
  const t = useT();
  const [filter, setFilter] = useState<"ALL" | "UAE" | "Dubai">("ALL");
  const [selectedId, setSelectedId] = useState(uaePolicies[0].id);

  const shown = uaePolicies.filter((p) => filter === "ALL" || p.scope === filter);
  const current = shown.find((p) => p.id === selectedId) ?? shown[0];

  return (
    <section className="bg-ink text-paper wrap border-t border-white/15 py-20 lg:py-32">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan">
            {t("UAE & GCC Regional Alignment", "المواءمة الإقليمية في الإمارات والخليج")}
          </p>
          <H className="text-4xl leading-tight md:text-5xl">
            {t("SUPPORTING NATIONAL SUSTAINABILITY PRIORITIES.", "دعم أولويات الاستدامة الوطنية.")}
          </H>
        </div>
        <p className="reveal max-w-xl text-base leading-relaxed text-paper/80">
          {t(
            "Headquartered in Dubai, MPRO 9 builds circular economy, waste traceability and environmental intelligence capabilities aligned with regional decarbonisation and resource-recovery agendas.",
            "انطلاقاً من مقرها الرئيسي في دبي، تبني MPRO 9 قدرات الاقتصاد الدائري وتتبع النفايات والذكاء البيئي بما ينسجم مع أجندات خفض الانبعاثات واسترداد الموارد في المنطقة."
          )}
        </p>
      </div>

      <div data-reveal-group className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-paper/65">
                {t("Regional Policy Context", "إطار السياسات الإقليمية")}
              </span>
              <div className="flex gap-1.5" role="group" aria-label={t("Filter policy scope", "تصفية نطاق السياسات")}>
                {(["ALL", "UAE", "Dubai"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={filter === s}
                    onClick={() => {
                      setFilter(s);
                      const first = uaePolicies.find((p) => s === "ALL" || p.scope === s);
                      if (first) setSelectedId(first.id);
                    }}
                    className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      filter === s
                        ? "border-cyan bg-cyan text-ink"
                        : "border-white/20 text-paper/75 hover:border-white/45"
                    }`}
                  >
                    {s === "ALL" ? t("All", "الكل") : s === "UAE" ? t("UAE Federal", "الإمارات") : t("Dubai", "دبي")}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-white p-4" dir="ltr">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/e/e0/UAE_Regions_map.png"
                alt="Map of the United Arab Emirates regions showing Dubai"
                className="h-auto w-full"
                loading="lazy"
              />
              <p className="mt-3 border-t border-black/10 pt-3 text-center font-mono text-[11px] font-bold uppercase tracking-wider text-ink/70">
                Dubai · MPRO 9 Global Headquarters
              </p>
            </div>
          </div>

          <div className="mt-6 border-s-2 border-amber bg-amber/10 p-4 text-xs leading-relaxed text-paper/90">
            {t(
              "MPRO 9 is a technology and implementation partner to public and private sectors. We do not claim official government approval or partnership.",
              "MPRO 9 شريك تقني وتنفيذي للقطاعين العام والخاص، ولا تدّعي أي اعتماد حكومي رسمي أو شراكة حكومية."
            )}
          </div>
        </div>

        {}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal p-6 sm:p-8">
          <div className="grid gap-2.5 sm:grid-cols-2" role="tablist" aria-label={t("National sustainability policies", "سياسات الاستدامة الوطنية")}>
            {shown.map((pol) => {
              const on = pol.id === current.id;
              return (
                <button
                  key={pol.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setSelectedId(pol.id)}
                  className={`rounded-xl border p-3.5 text-start transition-colors ${
                    on
                      ? "border-cyan bg-ink text-paper shadow-md"
                      : "border-white/10 bg-ink/40 text-paper/75 hover:border-white/30 hover:text-paper"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase">
                    <span className="text-cyan">{pol.scope}</span>
                    <span className="opacity-70">{pol.timeframe}</span>
                  </div>
                  <span className="mt-1 block text-xs font-bold leading-snug">{pol.name[lang]}</span>
                </button>
              );
            })}
          </div>

          {current && (
            <div className="mt-6 border-t border-white/15 pt-6" role="tabpanel">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-mproblue px-2.5 py-0.5 text-xs font-bold uppercase text-white">
                  {current.scope}
                </span>
                <span className="font-mono text-xs text-cyan">{current.timeframe}</span>
              </div>
              <h3 className="display mt-3 text-2xl md:text-3xl">{current.name[lang]}</h3>
              <p className="mt-4 text-sm leading-relaxed text-paper/85 md:text-base">{current.target[lang]}</p>
              <div className="mt-5 rounded-xl border border-emerald/35 bg-ink p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-lime">
                  {t("How MPRO 9 Solutions Support This Priority", "كيف تدعم حلول MPRO 9 هذه الأولوية")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper/90">{current.mpro9Alignment[lang]}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
