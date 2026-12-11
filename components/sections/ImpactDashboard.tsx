"use client";
import { useMemo, useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import { H } from "../ui";
const ORGANIC_FACTOR_TCO2E_PER_TONNE = 0.85;
const DRY_RECYCLING_FACTOR_TCO2E_PER_TONNE = 1.15;
const ILLUSTRATIVE_CAR_TCO2E_PER_YEAR = 4.6;

export default function ImpactDashboard() {
  const { lang } = useLang();
  const t = useT();

  const [annualWaste, setAnnualWaste] = useState(12000);
  const [diversionPct, setDiversionPct] = useState(65);
  const [organicSharePct, setOrganicSharePct] = useState(42);
  const [horizonYears, setHorizonYears] = useState(5);
  const [showAssumptions, setShowAssumptions] = useState(false);

  const calc = useMemo(() => {
    const divertedPerYear = annualWaste * (diversionPct / 100);
    const landfillPerYear = Math.max(0, annualWaste - divertedPerYear);

    const organicDiverted = divertedPerYear * (organicSharePct / 100);
    const recyclingDiverted = divertedPerYear - organicDiverted;

    const avoidedPerYear =
      organicDiverted * ORGANIC_FACTOR_TCO2E_PER_TONNE +
      recyclingDiverted * DRY_RECYCLING_FACTOR_TCO2E_PER_TONNE;

    const cumulativeAvoided = avoidedPerYear * horizonYears;
    const carsPerYear = avoidedPerYear / ILLUSTRATIVE_CAR_TCO2E_PER_YEAR;

    const landfillPct = Math.max(0, 100 - diversionPct);
    const organicTotalPct = (diversionPct * organicSharePct) / 100;
    const recyclingTotalPct = Math.max(0, diversionPct - organicTotalPct);

    const series = Array.from({ length: horizonYears }, (_, idx) => ({
      year: idx + 1,
      cumulative: Math.round(avoidedPerYear * (idx + 1)),
    }));

    return {
      divertedPerYear: Math.round(divertedPerYear),
      landfillPerYear: Math.round(landfillPerYear),
      organicDiverted: Math.round(organicDiverted),
      recyclingDiverted: Math.round(recyclingDiverted),
      avoidedPerYear: Math.round(avoidedPerYear),
      cumulativeAvoided: Math.round(cumulativeAvoided),
      carsPerYear: Math.round(carsPerYear),
      landfillPct,
      organicTotalPct,
      recyclingTotalPct,
      series,
    };
  }, [annualWaste, diversionPct, organicSharePct, horizonYears]);

  const fmt = (n: number) => n.toLocaleString(lang === "ar" ? "ar-AE" : "en-US");

  const sliderTrack = (val: number, min: number, max: number, fill = "#15966A") => {
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    return {
      background: `linear-gradient(to right, ${fill} 0%, ${fill} ${pct}%, rgba(17, 22, 31, 0.14) ${pct}%, rgba(17, 22, 31, 0.14) 100%)`,
    };
  };
  const chartW = 520;
  const chartH = 200;
  const padL = 54;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxVal = Math.max(100, calc.cumulativeAvoided);

  const points = calc.series.map((pt, idx) => {
    const x =
      calc.series.length === 1
        ? padL + innerW / 2
        : padL + (idx / (calc.series.length - 1)) * innerW;
    const y = padT + innerH - (pt.cumulative / maxVal) * innerH;
    return { ...pt, x, y };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath =
    points.length > 0
      ? `${linePath} L${points[points.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L${points[0].x.toFixed(
          1
        )} ${(padT + innerH).toFixed(1)} Z`
      : "";

  return (
    <section data-home-animation="impact" id="impact-simulator" className="on-light bg-sage text-ink wrap border-t border-black/12 py-8 lg:py-12">
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-teal">
            {t("NET ZERO AND SDG CONTRIBUTION", "المساهمة في الحياد الصفري وأهداف التنمية المستدامة")}
          </p>
          <H className="text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.08]">{t("EXPLORE YOUR POTENTIAL IMPACT.", "استكشف أثرك البيئي المحتمل.")}</H>
        </div>
        <div>
          <p className="text-lg font-medium text-ink/85">
            {t(
              "See how better landfill diversion could turn into avoided emissions.",
              "اكتشف كيف يمكن لتحويل النفايات عن المكبات أن يتحول إلى انبعاثات متجنبة."
            )}
          </p>
          <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald">
            {t("Move the sliders to explore a scenario.", "حرّك المؤشرات لاستكشاف سيناريو تقديري.")}
          </p>
        </div>
      </div>

      {}
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
        {}
        <div data-choreo="left" className="rounded-2xl border border-black/12 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <h3 className="display text-lg">{t("Scenario Parameters", "معطيات السيناريو")}</h3>
            <span className="border border-amber/40 bg-amber/10 px-2.5 py-0.5 text-[11px] font-bold uppercase text-amber">
              {t("Illustrative", "توضيحي")}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="waste-slider" className="text-sm font-bold">
                  {t("Annual waste (tonnes)", "كمية النفايات السنوية (طن)")}
                </label>
                <span className="font-mono text-base font-bold text-mproblue" dir="ltr">
                  {fmt(annualWaste)} t/yr
                </span>
              </div>
              <input
                id="waste-slider"
                type="range"
                min={500}
                max={100000}
                step={500}
                value={annualWaste}
                onChange={(e) => setAnnualWaste(Number(e.target.value))}
                style={sliderTrack(annualWaste, 500, 100000, "#2F63FF")}
                className="mpro-range mt-3"
              />
              <div className="mt-1 flex justify-between text-[11px] opacity-55" dir="ltr">
                <span>500 t</span>
                <span>100,000 t</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="diversion-slider" className="text-sm font-bold">
                  {t("Target landfill diversion (%)", "نسبة التحويل المستهدفة عن المكبات (%)")}
                </label>
                <span className="font-mono text-base font-bold text-emerald" dir="ltr">
                  {diversionPct}%
                </span>
              </div>
              <input
                id="diversion-slider"
                type="range"
                min={10}
                max={95}
                step={1}
                value={diversionPct}
                onChange={(e) => setDiversionPct(Number(e.target.value))}
                style={sliderTrack(diversionPct, 10, 95, "#15966A")}
                className="mpro-range mt-3"
              />
              <div className="mt-1 flex justify-between text-[11px] opacity-55" dir="ltr">
                <span>10%</span>
                <span>95%</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="organic-slider" className="text-sm font-bold">
                  {t("Organic share of waste (%)", "حصة النفايات العضوية (%)")}
                </label>
                <span className="font-mono text-base font-bold text-leaf" dir="ltr">
                  {organicSharePct}%
                </span>
              </div>
              <input
                id="organic-slider"
                type="range"
                min={10}
                max={80}
                step={1}
                value={organicSharePct}
                onChange={(e) => setOrganicSharePct(Number(e.target.value))}
                style={sliderTrack(organicSharePct, 10, 80, "#4CAF50")}
                className="mpro-range mt-3"
              />
              <div className="mt-1 flex justify-between text-[11px] opacity-55" dir="ltr">
                <span>10%</span>
                <span>80%</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="horizon-slider" className="text-sm font-bold">
                  {t("Time horizon (years)", "الأفق الزمني (سنوات)")}
                </label>
                <span className="font-mono text-base font-bold text-ink" dir="ltr">
                  {horizonYears} {t(horizonYears === 1 ? "yr" : "yrs", "سنوات")}
                </span>
              </div>
              <input
                id="horizon-slider"
                type="range"
                min={1}
                max={15}
                step={1}
                value={horizonYears}
                onChange={(e) => setHorizonYears(Number(e.target.value))}
                style={sliderTrack(horizonYears, 1, 15, "#0A0D12")}
                className="mpro-range mt-3"
              />
              <div className="mt-1 flex justify-between text-[11px] opacity-55" dir="ltr">
                <span>1 yr</span>
                <span>15 yrs</span>
              </div>
            </div>
          </div>

          {}
          <div className="mt-7 border-t border-black/10 pt-4">
            <button
              type="button"
              aria-expanded={showAssumptions}
              onClick={() => setShowAssumptions((v) => !v)}
              className="text-xs font-bold uppercase tracking-wider text-mproblue hover:underline"
            >
              {showAssumptions
                ? t("Hide illustrative assumptions −", "إخفاء الافتراضات التوضيحية −")
                : t("View illustrative calculation assumptions +", "عرض الافتراضات الحسابية التوضيحية +")}
            </button>
            {showAssumptions && (
              <div className="mt-3 space-y-1.5 bg-paper p-3 text-xs leading-relaxed text-ink/80">
                <p>
                  •{" "}
                  {t(
                    `Illustrative dry recycling factor: ${DRY_RECYCLING_FACTOR_TCO2E_PER_TONNE} tCO₂e avoided per tonne diverted (varies by polymer, fibre, metal and market baseline).`,
                    `معامل التدوير الجاف التوضيحي: ${DRY_RECYCLING_FACTOR_TCO2E_PER_TONNE} طن مكافئ CO₂ متجنب لكل طن محوّل (يختلف حسب نوع المادة والمنهجية).`
                  )}
                </p>
                <p>
                  •{" "}
                  {t(
                    `Illustrative organic treatment factor: ${ORGANIC_FACTOR_TCO2E_PER_TONNE} tCO₂e avoided per tonne diverted (varies by moisture, biogas/composting and landfill gas capture).`,
                    `معامل المعالجة العضوية التوضيحي: ${ORGANIC_FACTOR_TCO2E_PER_TONNE} طن مكافئ CO₂ متجنب لكل طن محوّل (يختلف حسب الرطوبة وظروف المكب والمنهجية).`
                  )}
                </p>
                <p>
                  •{" "}
                  {t(
                    `Illustrative passenger vehicle benchmark: ${ILLUSTRATIVE_CAR_TCO2E_PER_YEAR} tCO₂e per vehicle per year.`,
                    `المرجع التوضيحي لمركبة الركاب: ${ILLUSTRATIVE_CAR_TCO2E_PER_YEAR} طن مكافئ CO₂ سنوياً لكل مركبة.`
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {}
        <div data-choreo="right" className="space-y-4">
          {}
          <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
            <div className="bg-ink p-5 text-paper">
              <div className="flex items-center justify-between gap-2 text-xs text-paper/65">
                <span>{t("Tonnes diverted per year", "الأطنان المحوّلة سنوياً")}</span>
                <span className="font-mono text-[10px] uppercase text-accent">{t("Illustrative", "توضيحي")}</span>
              </div>
              <p className="display mt-2 text-3xl text-accent md:text-4xl" dir="ltr">
                {fmt(calc.divertedPerYear)} <span className="text-base font-normal text-paper/75">t/yr</span>
              </p>
            </div>

            <div className="bg-ink p-5 text-paper">
              <div className="flex items-center justify-between gap-2 text-xs text-paper/65">
                <span>{t("Avoided emissions per year", "الانبعاثات المتجنبة سنوياً")}</span>
                <span className="font-mono text-[10px] uppercase text-cyan">{t("Illustrative", "توضيحي")}</span>
              </div>
              <p className="display mt-2 text-3xl text-cyan md:text-4xl" dir="ltr">
                {fmt(calc.avoidedPerYear)} <span className="text-base font-normal text-paper/75">tCO₂e/yr</span>
              </p>
            </div>

            <div className="border border-black/12 bg-white p-5">
              <div className="flex items-center justify-between gap-2 text-xs text-ink/65">
                <span>
                  {t(`Cumulative avoided (${horizonYears} yrs)`, `التجنب التراكمي (${horizonYears} سنوات)`)}
                </span>
                <span className="font-mono text-[10px] uppercase text-mproblue">{t("Illustrative", "توضيحي")}</span>
              </div>
              <p className="display mt-2 text-3xl text-mproblue md:text-4xl" dir="ltr">
                {fmt(calc.cumulativeAvoided)} <span className="text-base font-normal text-ink/60">tCO₂e</span>
              </p>
            </div>

            <div className="border border-black/12 bg-white p-5">
              <div className="flex items-center justify-between gap-2 text-xs text-ink/65">
                <span>{t("Approx. cars off the road / yr", "ما يعادل تقريباً إزالة سيارات / سنة")}</span>
                <span className="font-mono text-[10px] uppercase text-amber">{t("Illustrative", "توضيحي")}</span>
              </div>
              <p className="display mt-2 text-3xl text-ink md:text-4xl" dir="ltr">
                {fmt(calc.carsPerYear)} <span className="text-base font-normal text-ink/60">{t("cars/yr", "سيارة/سنة")}</span>
              </p>
            </div>
          </div>

          {}
          <div className="grid gap-4 md:grid-cols-[1.25fr_0.95fr]">
            {}
            <div className="rounded-2xl border border-black/12 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold">{t("Cumulative Avoided Emissions Pathway", "المسار التراكمي لتجنب الانبعاثات")}</h4>
                <span className="font-mono text-[10px] uppercase text-ink/55">tCO₂e</span>
              </div>
              <div dir="ltr">
                <svg viewBox={`0 0 ${chartW} ${chartH}`} className="mt-2 w-full" role="img" aria-label={t("Cumulative avoided emissions chart", "مخطط المسار التراكمي للانبعاثات المتجنبة")}>
                {[0, 0.5, 1].map((frac) => {
                  const y = padT + innerH - frac * innerH;
                  const labelVal = Math.round(maxVal * frac);
                  return (
                    <g key={frac}>
                      <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#07111e" strokeOpacity="0.1" />
                      <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#475569">
                        {labelVal >= 1000 ? `${(labelVal / 1000).toFixed(0)}k` : labelVal}
                      </text>
                    </g>
                  );
                })}
                {areaPath && <path d={areaPath} fill="#10b981" fillOpacity="0.18" />}
                {linePath && <path d={linePath} fill="none" stroke="#0f9f76" strokeWidth="2.75" />}
                {points.map((p) => (
                  <g key={p.year}>
                    <circle cx={p.x} cy={p.y} r="4" fill="#07111e" stroke="#10b981" strokeWidth="2" />
                    {(horizonYears <= 8 || p.year === 1 || p.year === horizonYears || p.year % 3 === 0) && (
                      <text x={p.x} y={chartH - 7} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
                        Y{p.year}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
              </div>
            </div>

            {}
            <div className="border border-black/12 bg-white p-5 flex flex-col justify-between rounded-2xl shadow-xs">
              <div>
                <h4 className="text-sm font-bold">{t("Waste Destination Distribution", "توزيع وجهات النفايات")}</h4>
                <p className="mt-1 text-xs text-ink/60">{t("Illustrative annual split (tonnes/yr)", "توزيع سنوي توضيحي (طن/سنة)")}</p>
              </div>

              {}
              <div className="my-3 flex h-6 w-full overflow-hidden rounded-lg border border-black/10" dir="ltr">
                <div
                  className="bg-mproblue transition-all duration-300"
                  style={{ width: `${calc.recyclingTotalPct}%` }}
                  title={`Recycling ${calc.recyclingTotalPct.toFixed(1)}%`}
                />
                <div
                  className="bg-emerald transition-all duration-300"
                  style={{ width: `${calc.organicTotalPct}%` }}
                  title={`Organic ${calc.organicTotalPct.toFixed(1)}%`}
                />
                <div
                  className="bg-slate-400 transition-all duration-300"
                  style={{ width: `${calc.landfillPct}%` }}
                  title={`Landfill ${calc.landfillPct.toFixed(1)}%`}
                />
              </div>

              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="h-2.5 w-2.5 bg-mproblue" aria-hidden="true" />
                    {t("Recycling", "إعادة التدوير")}
                  </span>
                  <span className="font-mono" dir="ltr">
                    {fmt(calc.recyclingDiverted)} t ({calc.recyclingTotalPct.toFixed(1)}%)
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="h-2.5 w-2.5 bg-emerald" aria-hidden="true" />
                    {t("Organic treatment", "المعالجة العضوية")}
                  </span>
                  <span className="font-mono" dir="ltr">
                    {fmt(calc.organicDiverted)} t ({calc.organicTotalPct.toFixed(1)}%)
                  </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="h-2.5 w-2.5 bg-slate-400" aria-hidden="true" />
                    {t("Landfill", "المكب")}
                  </span>
                  <span className="font-mono" dir="ltr">
                    {fmt(calc.landfillPerYear)} t ({calc.landfillPct.toFixed(1)}%)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {}
      <p className="mt-6 border border-black/15 bg-white/80 p-3 text-xs leading-relaxed text-ink/80">
        <strong>{t("Illustrative Notice:", "تنويه توضيحي:")}</strong>{" "}
        {t(
          "This tool uses simplified assumptions for demonstration. It applies an approximate avoided-emissions factor per tonne diverted, and the factor varies by material type. The results are not estimates for any actual project.",
          "تستخدم هذه الأداة افتراضات مبسطة لأغراض العرض التوضيحي فقط، وتطبّق معامل انبعاثات متجنبة تقريبياً لكل طن محوّل، مع تفاوت هذا المعامل باختلاف نوع المادة. ولا تمثل النتائج تقديرات لأي مشروع فعلي."
        )}
      </p>
    </section>
  );
}
