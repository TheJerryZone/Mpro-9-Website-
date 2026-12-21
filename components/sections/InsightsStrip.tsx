"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { InsightArticle, insights } from "../../lib/insights";
import { Arrow, Btn, H } from "../ui";

function ArticleVisual({ idx }: { idx: number }) {
  const images = [
    "https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/KJXiEfAEuxZaXAyNpveLdY.jpg",
    "https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/59m8b9MWyyQsm7U9VRkMaQ.jpg",
    "https://files.manuscdn.com/search-media/310519664128608150/WB6ix3J37KZJoYMnkGZs4p/bEtRoJiJK8d2u8pZd9rvVc.jpg",
  ];
  return <img src={images[idx % images.length]} alt="" className="h-28 w-full rounded-xl object-cover" loading="lazy" />;
  /* const motifs = [
    <svg key="0" viewBox="0 0 280 120" className="h-28 w-full" aria-hidden="true">
      <circle cx="80" cy="60" r="36" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="16 8" className="spin" />
      <circle cx="200" cy="60" r="36" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.45" />
      <path d="M116 60 H164" stroke={accent} strokeWidth="2" />
      <circle cx="80" cy="60" r="10" fill={accent} />
      <circle cx="200" cy="60" r="10" fill="#11161F" stroke={accent} strokeWidth="2" />
    </svg>,
    <svg key="1" viewBox="0 0 280 120" className="h-28 w-full" aria-hidden="true">
      <path d="M20 90 L70 68 L120 76 L170 42 L220 50 L260 24" fill="none" stroke={accent} strokeWidth="2.5" />
      {[20, 70, 120, 170, 220, 260].map((x, k) => (
        <circle key={x} cx={x} cy={[90, 68, 76, 42, 50, 24][k]} r="4" fill="#11161F" stroke={accent} strokeWidth="2" />
      ))}
    </svg>,
    <svg key="2" viewBox="0 0 280 120" className="h-28 w-full" aria-hidden="true">
      <rect x="24" y="40" width="52" height="40" fill="none" stroke={accent} strokeWidth="2" />
      <rect x="114" y="40" width="52" height="40" fill="none" stroke={accent} strokeWidth="2" />
      <rect x="204" y="40" width="52" height="40" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="2" />
      <path d="M76 60 H114 M166 60 H204" stroke={accent} strokeWidth="2" />
    </svg>,
  ];
  return motifs[idx % motifs.length]; */
}

export default function InsightsStrip() {
  const { lang } = useLang();
  const t = useT();
  const [openArticle, setOpenArticle] = useState<InsightArticle | null>(null);

  const [lead, ...rest] = insights;

  return (
    <section data-home-animation="insights" id="insights" className="on-light bg-[#e8f2ef] text-ink wrap border-t border-black/12 py-16 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-teal">
            {t("Latest Insights", "أحدث المقالات")}
          </p>
          <H className="text-4xl leading-tight md:text-5xl">{t("Fresh From Our Knowledge Hub.", "جديد مركز المعرفة لدينا.")}</H>
        </div>
        <Btn href="/contact?subject=consultation">{t("Discuss with our team", "تحدث مع فريقنا")}</Btn>
      </div>

      {}
      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        <article className="reveal flex flex-col justify-between border border-black/12 bg-white p-7 sm:p-10 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-bold uppercase tracking-wider" style={{ color: lead.accent }}>
                {lead.categoryLabel[lang]}
              </span>
              <span className="font-mono text-ink/55">{lead.readTime[lang]}</span>
            </div>
            <div className="my-6 overflow-hidden rounded-xl bg-sage/30">
              <ArticleVisual idx={0} />
            </div>
            <h3 className="display text-2xl leading-tight md:text-4xl">{lead.title[lang]}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink/75">{lead.subtitle[lang]}</p>
          </div>
          <div className="mt-8 border-t border-black/10 pt-5">
            <button
              type="button"
              onClick={() => setOpenArticle(lead)}
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink hover:text-emerald"
            >
              {t("Read article", "اقرأ المقال")} <Arrow />
            </button>
          </div>
        </article>

        <div className="flex flex-col gap-6 lg:col-span-6">
          {rest.map((art, i) => (
            <article
              key={art.slug}
              className="reveal flex flex-1 flex-col justify-between border border-black/12 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-[1fr_11rem] sm:items-center">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-bold uppercase tracking-wider" style={{ color: art.accent }}>
                      {art.categoryLabel[lang]}
                    </span>
                    <span className="font-mono text-ink/55">{art.readTime[lang]}</span>
                  </div>
                  <h3 className="display mt-3 text-xl md:text-2xl">{art.title[lang]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{art.subtitle[lang]}</p>
                </div>
                <div className="overflow-hidden rounded-xl bg-sage/30">
                  <ArticleVisual idx={i + 1} />
                </div>
              </div>
              <div className="mt-5 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={() => setOpenArticle(art)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:text-mproblue"
                >
                  {t("Read article", "اقرأ المقال")} <Arrow />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {}
      <AnimatePresence>
        {openArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
            onClick={() => setOpenArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86svh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-black/15 bg-white p-6 text-ink shadow-2xl sm:p-10"
              role="dialog"
              aria-modal="true"
              aria-label={openArticle.title[lang]}
            >
              <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5">
                <div className="min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: openArticle.accent }}>
                    {openArticle.categoryLabel[lang]} · {openArticle.readTime[lang]}
                  </span>
                  <h3 className="display mt-2 text-2xl sm:text-3xl">{openArticle.title[lang]}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenArticle(null)}
                  className="shrink-0 whitespace-nowrap rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-white"
                >
                  {t("Close", "إغلاق")}
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div className="rounded-2xl bg-sage/65 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-forest">{t("Key Takeaways", "أبرز النقاط")}</p>
                  <ul className="mt-3 space-y-2 text-sm text-ink/85">
                    {openArticle.keyPoints.map((kp) => (
                      <li key={kp.en}>• {kp[lang]}</li>
                    ))}
                  </ul>
                </div>

                {openArticle.sections.map((sec) => (
                  <div key={sec.heading.en}>
                    <h4 className="display text-lg text-ink">{sec.heading[lang]}</h4>
                    <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-ink/80">
                      {sec.paragraphs.map((p) => (
                        <p key={p.en}>{p[lang]}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
