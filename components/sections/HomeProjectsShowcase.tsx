"use client";
import { useLang, useT } from "../../lib/i18n";
import { projects } from "../../lib/content";
import { IconArrow } from "../Icons";
import { Img } from "../ui";

export default function HomeProjectsShowcase() {
  const { lang } = useLang();
  const t = useT();

  const find = (id: string) => projects.find((p) => p.id === id);

  const flagship = [find("wastraq"), find("karbantraq")].filter(Boolean) as NonNullable<ReturnType<typeof find>>[];
  const splitMain = find("sortiva");
  const splitStack = [find("robotic-arm"), find("tech-park")].filter(Boolean) as NonNullable<ReturnType<typeof find>>[];
  const compactSet = [find("pet"), find("segregation"), find("bagflow"), find("scanstory")].filter(
    Boolean
  ) as NonNullable<ReturnType<typeof find>>[];

  return (
    <section className="bg-ink text-paper wrap border-t border-white/10 py-20 lg:py-28">
      {}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-freshgreen">
            <span className="h-2 w-2 rounded-full bg-mproblue" aria-hidden="true" />
            {t("ENGINEERED SYSTEMS PORTFOLIO", "محفظة الأنظمة الهندسية")}
          </span>
          <h2 className="display h2 mt-3 text-white">
            {t("Ideas engineered into reality.", "أفكار تُهندس إلى واقع ملموس.")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-paper/75">
            {t(
              "From circular platforms and autonomous vision sorting to smart hardware and digital experiences deployed across real-world operations.",
              "من المنصات الدائرية والفرز البصري الذاتي إلى العتاد الذكي والتجارب الرقمية المصممة للتشغيل الواقعي."
            )}
          </p>
        </div>

        <a href="/projects" className="btn btn-blue">
          {t("Explore All Projects", "استكشف جميع المشاريع")}
          <IconArrow className="h-3.5 w-3.5" />
        </a>
      </div>

      {}
      <div className="mt-12 space-y-6">
        {flagship.map((p, idx) => {
          const isBlue = idx === 0;
          return (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-6 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:border-mproblue/70 hover:bg-white/[0.07] hover:shadow-2xl sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                      isBlue ? "bg-mproblue/20 text-ice" : "bg-freshgreen/20 text-freshgreen"
                    }`}
                  >
                    {p.kind[lang]}
                  </span>
                  {p.techStack?.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10.5px] font-medium text-paper/80">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="display mt-4 text-2xl text-white transition-colors group-hover:text-ice sm:text-3xl">
                  {p.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/75 sm:text-base">
                  {p.solution ? p.solution[lang] : p.text[lang]}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-ice group-hover:text-freshgreen">
                  {t("Inspect flagship deployment", "استعرض المنصة")}
                  <IconArrow className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white p-6 shadow-md sm:h-56">
                <Img
                  src={p.image}
                  alt={p.name}
                  className="max-h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  fallback={<span className="display text-2xl text-ink">{p.name}</span>}
                />
              </div>
            </a>
          );
        })}
      </div>

      {}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {splitMain && (
          <a
            href={splitMain.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-charcoal p-6 transition-all duration-300 hover:border-mproblue/70 hover:shadow-2xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-mproblue/25 px-3 py-0.5 text-[11px] font-bold text-ice">
                  {splitMain.kind[lang]}
                </span>
                <span className="font-mono text-[11px] font-semibold text-white/50">VISION LAB</span>
              </div>
              <h3 className="display mt-4 text-2xl text-white group-hover:text-ice sm:text-3xl">
                {splitMain.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{splitMain.text[lang]}</p>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/12 bg-ink">
              <Img
                src={splitMain.image}
                alt={splitMain.name}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallback={
                  <div className="grid h-56 place-items-center text-lg font-bold text-white">
                    {splitMain.name}
                  </div>
                }
              />
            </div>

            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-ice">
              {t("Read case study", "اقرأ دراسة الحالة")}
              <IconArrow className="h-3.5 w-3.5" />
            </span>
          </a>
        )}

        <div className="flex flex-col gap-6">
          {splitStack.map((p, i) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid flex-1 gap-5 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:border-freshgreen/60 hover:bg-white/[0.07] sm:grid-cols-[10.5rem_1fr] sm:items-center"
            >
              <div className="h-36 overflow-hidden rounded-2xl border border-white/10 bg-ink sm:h-full">
                <Img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallback={
                    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-emerald to-ink p-3 text-center text-sm font-bold text-white">
                      {p.name}
                    </div>
                  }
                />
              </div>
              <div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                    i === 0 ? "bg-mproblue/20 text-ice" : "bg-freshgreen/20 text-freshgreen"
                  }`}
                >
                  {p.kind[lang]}
                </span>
                <h3 className="mt-2.5 text-lg font-bold text-white group-hover:text-freshgreen">{p.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-paper/75">{p.text[lang]}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white/75 group-hover:text-freshgreen">
                  {t("Open record", "عرض السجل")} <IconArrow className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {compactSet.map((p, idx) => {
          const accents = [
            "border-t-mproblue hover:border-mproblue",
            "border-t-freshgreen hover:border-freshgreen",
            "border-t-ice hover:border-ice",
            "border-t-emerald hover:border-emerald",
          ];
          return (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col justify-between rounded-2xl border border-white/12 border-t-[3px] bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08] ${
                accents[idx % accents.length]
              }`}
            >
              <div>
                <span className="text-[11px] font-bold text-paper/55">{p.kind[lang]}</span>
                <h3 className="mt-2 text-base font-bold text-white group-hover:text-ice">{p.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-paper/70">{p.text[lang]}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-white/80 group-hover:text-freshgreen">
                <span>{t("Inspect", "استعراض")}</span>
                <IconArrow className="h-3.5 w-3.5" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
