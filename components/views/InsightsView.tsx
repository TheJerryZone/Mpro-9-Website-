"use client";
import { useState } from "react";
import Link from "next/link";
import { useLang, useT } from "../../lib/i18n";
import { insights, InsightArticle } from "../../lib/insights";
import { Arrow, Cta, Hero, Section } from "../ui";

export default function InsightsView() {
  const { lang } = useLang();
  const t = useT();
  const [cat, setCat] = useState<"all" | InsightArticle["category"]>("all");

  const filters: ["all" | InsightArticle["category"], string][] = [
    ["all", t("All Topics", "جميع المواضيع")],
    ["circular-economy", t("Circular Economy", "الاقتصاد الدائري")],
    ["waste-management", t("Waste Management", "إدارة النفايات")],
    ["epr-regulations", t("EPR Regulations", "لوائح مسؤولية المنتج الممتدة")],
  ];

  const shown = insights.filter((a) => cat === "all" || a.category === cat);

  return (
    <>
      <Hero
        kicker={t("Environmental Knowledge Hub", "مركز المعرفة البيئية")}
        title={t("INSIGHTS FOR A\nCIRCULAR ECONOMY.", "رؤى عملية\nلاقتصاد دائري مستدام.")}
        sub={t(
          "Practical primers on circular implementation, waste data systems and Extended Producer Responsibility readiness.",
          "مقالات تطبيقية حول تنفيذ الاقتصاد الدائري وأنظمة بيانات النفايات والجاهزية للوائح مسؤولية المنتج الممتدة."
        )}
      />

      <Section tone="paper">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter articles by topic", "تصفية المقالات حسب الموضوع")}>
          {filters.map(([id, label]) => {
            const on = cat === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(id)}
                className={`border px-4 py-2 text-xs font-bold uppercase transition-colors ${
                  on ? "border-ink bg-ink text-paper" : "border-black/20 hover:border-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((art) => (
            <article key={art.slug} className="flex flex-col justify-between border border-black/15 bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider" style={{ color: art.accent }}>
                    {art.categoryLabel[lang]}
                  </span>
                  <span className="font-mono text-ink/55">{art.readTime[lang]}</span>
                </div>
                <h2 className="display mt-4 text-2xl leading-snug">{art.title[lang]}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{art.subtitle[lang]}</p>
                <ul className="mt-5 space-y-2 border-t border-black/10 pt-4 text-xs text-ink/80">
                  {art.keyPoints.map((kp) => (
                    <li key={kp.en}>• {kp[lang]}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-black/10 pt-4">
                <Link
                  href={`/insights/${art.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mproblue hover:underline"
                >
                  {t("Read full article", "اقرأ المقال كاملاً")} <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Cta
        title={t("EXPLORE OUR INTERACTIVE IMPACT TOOLS.", "استكشف أدوات الأثر التفاعلية.")}
        sub={t(
          "Explore illustrative landfill diversion and avoided-emissions scenarios in our Impact Dashboard.",
          "استكشف سيناريوهات توضيحية لتحويل النفايات والانبعاثات المتجنبة عبر لوحة الأثر."
        )}
        label={t("Open interactive tools", "افتح الأدوات التفاعلية")}
        href="/tools"
      />
    </>
  );
}
