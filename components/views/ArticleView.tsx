"use client";
import Link from "next/link";
import { useLang, useT } from "../../lib/i18n";
import { InsightArticle, insights } from "../../lib/insights";
import { Arrow, Btn, Cta, Section } from "../ui";

export default function ArticleView({ article }: { article: InsightArticle }) {
  const { lang } = useLang();
  const t = useT();
  const others = insights.filter((a) => a.slug !== article.slug);

  return (
    <>
      <header className="bg-ink text-paper wrap border-b border-white/15 pb-16 pt-36">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/insights" className="font-semibold text-paper/70 hover:text-paper">
              ← {t("Knowledge Hub", "مركز المعرفة")}
            </Link>
            <span className="font-bold uppercase tracking-wider" style={{ color: article.accent }}>
              {article.categoryLabel[lang]}
            </span>
            <span className="font-mono text-paper/60">{article.readTime[lang]}</span>
          </div>
          <h1 className="display mt-6 text-3xl leading-tight sm:text-5xl md:text-6xl">
            {article.title[lang]}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-paper/80 md:text-xl">{article.subtitle[lang]}</p>
        </div>
      </header>

      <Section tone="paper">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.4fr_0.7fr]">
          <article className="space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading.en}>
                <h2 className="display text-2xl md:text-3xl">{sec.heading[lang]}</h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/85 md:text-lg">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p[lang]}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="border-t border-black/15 pt-8">
              <Btn variant="blue" href={`/services#${article.relatedSolutionId}`}>
                {article.relatedLabel[lang]}
              </Btn>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="border border-black/15 bg-white p-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-teal">
                {t("Key Takeaways", "الخلاصات الرئيسية")}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
                {article.keyPoints.map((kp) => (
                  <li key={kp.en} className="border-s-2 border-emerald ps-3">
                    {kp[lang]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-black/15 bg-sage p-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
                {t("More from Knowledge Hub", "مقالات أخرى")}
              </h3>
              <ul className="mt-4 space-y-4">
                {others.map((o) => (
                  <li key={o.slug} className="border-t border-black/10 pt-3 first:border-t-0 first:pt-0">
                    <span className="block text-[11px] font-bold uppercase" style={{ color: o.accent }}>
                      {o.categoryLabel[lang]}
                    </span>
                    <Link href={`/insights/${o.slug}`} className="mt-1 block text-sm font-bold hover:underline">
                      {o.title[lang]} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Cta
        title={t("Turn circular insights into operational implementation.", "حوّل الرؤى الدائرية إلى تنفيذ عملي.")}
        label={t("Book a consultation", "احجز استشارة")}
        secondaryLabel={t("Open impact simulator", "افتح محاكي الأثر")}
        secondaryHref="/tools"
      />
    </>
  );
}
