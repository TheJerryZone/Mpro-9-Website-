"use client";
import { useState } from "react";
import { useT } from "../../lib/i18n";
import ImpactDashboard from "../sections/ImpactDashboard";
import { Btn, Cta, H, Hero, Section } from "../ui";

export default function ToolsView() {
  const t = useT();

  const dimensions = [
    {
      id: "audit",
      title: t("01. Baseline Waste Audits", "01. تدقيق النفايات الأساسي"),
      question: t(
        "Do you measure waste composition and weights across streams?",
        "هل تقيسون تركيب النفايات وأوزانها عبر المسارات المختلفة؟"
      ),
      rec: t(
        "Start with a baseline waste composition study to identify high-value polymer, paper and organic fractions.",
        "ابدأ بدراسة تركيب النفايات لتحديد نسب البوليمرات والورق والمواد العضوية."
      ),
    },
    {
      id: "collection",
      title: t("02. Collection & Fleet Traceability", "02. تتبع الجمع والأسطول"),
      question: t(
        "Are collection vehicles tracked digitally with route logs and geofencing?",
        "هل تُتبع مركبات الجمع رقمياً بسجلات مسارات ونطاقات جغرافية؟"
      ),
      rec: t(
        "Connect fleet GPS and geofencing inside WASTRAQ to establish verifiable pickup records.",
        "اربط تتبع GPS والنطاقات الجغرافية داخل WASTRAQ لبناء سجلات استلام موثقة."
      ),
    },
    {
      id: "segregation",
      title: t("03. Segregation & Optical Sorting", "03. الفرز والتصنيف البصري"),
      question: t(
        "Are recyclables separated at source or sorted with automated vision/robotics?",
        "هل تُفصل المواد القابلة للتدوير عند المصدر أو عبر الفرز البصري والروبوتي؟"
      ),
      rec: t(
        "Deploy source segregation workflows paired with AI material & brand recognition on recovery lines.",
        "طبّق الفرز من المصدر مع التعرف الذكي على المواد والعلامات التجارية على خطوط الاسترداد."
      ),
    },
    {
      id: "custody",
      title: t("04. Weighbridge & Recycler Verification", "04. الموازين والتحقق من المدوّرين"),
      question: t(
        "Are facility weights integrated into a digital chain of custody to verified recyclers?",
        "هل ترتبط أوزان المرافق بسلسلة حفظ رقمية تصل إلى جهات تدوير معتمدة؟"
      ),
      rec: t(
        "Integrate connected weighbridges and recycler verification logs to support EPR & audit readiness.",
        "ادمج الموازين المتصلة وسجلات التحقق من المدوّرين لدعم الامتثال لـ EPR والجاهزية للتدقيق."
      ),
    },
    {
      id: "reporting",
      title: t("05. ESG & Emissions Accounting", "05. تقارير ESG ومحاسبة الانبعاثات"),
      question: t(
        "Are landfill diversion and Scope 1–3 indicators consolidated into structured reports?",
        "هل تُجمع مؤشرات التحويل عن المكبات وانبعاثات النطاق 1–3 في تقارير منظمة؟"
      ),
      rec: t(
        "Automate ESG dashboards and evaluate decarbonisation baselines with our environmental intelligence team.",
        "أتمت لوحات ESG وقيّم خطوط أساس خفض الانبعاثات مع فريق الذكاء البيئي لدينا."
      ),
    },
  ];

  const [scores, setScores] = useState<Record<string, number>>({
    audit: 1,
    collection: 1,
    segregation: 0,
    custody: 1,
    reporting: 0,
  });

  const totalScore = Object.values(scores).reduce((acc, v) => acc + v, 0);
  const maxScore = dimensions.length * 2;
  const pct = Math.round((totalScore / maxScore) * 100);

  return (
    <>
      <Hero
        kicker={t("Interactive Environmental Tools", "الأدوات البيئية التفاعلية")}
        title={t("EXPLORE SCENARIOS.\nASSESS READINESS.", "استكشف السيناريوهات.\nقيّم الجاهزية.")}
        sub={t(
          "Interactive tools designed to illustrate landfill diversion pathways and help organisations review their circular traceability maturity.",
          "أدوات تفاعلية لتوضيح مسارات التحويل عن المكبات ومساعدة المؤسسات على مراجعة جاهزيتها للتتبع الدائري."
        )}
      >
        <Btn solid href="#impact-simulator">
          {t("Impact simulator", "محاكي الأثر")}
        </Btn>
        <Btn href="#readiness-check">{t("Circularity readiness check", "فحص الجاهزية الدائرية")}</Btn>
      </Hero>

      {}
      <ImpactDashboard />

      {}
      <Section id="readiness-check" tone="paper">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-mproblue">
              {t("Illustrative Self-Check", "تقييم ذاتي توضيحي")}
            </p>
            <H className="h2 mt-2">
              {t("Circular Traceability Readiness Explorer.", "مستكشف جاهزية التتبع الدائري.")}
            </H>
            <p className="mt-4 max-w-2xl text-base text-ink/75">
              {t(
                "Select your current operational state across five circular value-chain dimensions to see practical next steps.",
                "اختر وضعك التشغيلي الحالي عبر خمسة محاور لسلسلة القيمة الدائرية للاطلاع على الخطوات العملية التالية."
              )}
            </p>

            <div className="mt-8 space-y-4">
              {dimensions.map((d) => {
                const val = scores[d.id] ?? 0;
                return (
                  <div key={d.id} className="border border-black/12 bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="display text-lg">{d.title}</h3>
                      <div className="flex gap-1.5" role="group" aria-label={d.title}>
                        {[
                          [0, t("Manual / None", "يدوي / غير متوفر")],
                          [1, t("Partial", "جزئي")],
                          [2, t("Digitalised", "مُرقمن")],
                        ].map(([v, label]) => (
                          <button
                            key={String(v)}
                            type="button"
                            aria-pressed={val === v}
                            onClick={() => setScores((s) => ({ ...s, [d.id]: Number(v) }))}
                            className={`border px-3 py-1 text-xs font-semibold transition-colors ${
                              val === v
                                ? "border-mproblue bg-mproblue text-white"
                                : "border-black/15 text-ink/75 hover:border-ink"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-ink/75">{d.question}</p>
                    {val < 2 && (
                      <p className="mt-3 border-s-2 border-emerald ps-3 text-xs font-medium text-teal">{d.rec}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-fit border border-black/15 bg-ink p-8 text-paper">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {t("Illustrative Readiness Index", "مؤشر الجاهزية التوضيحي")}
            </span>
            <p className="display mt-4 text-6xl text-accent" dir="ltr">
              {pct}%
            </p>
            <div className="mt-4 h-2 w-full bg-white/15">
              <div className="h-full bg-accent transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-paper/80">
              {pct < 45
                ? t(
                    "Early stage: building a structured waste baseline and digital collection log will deliver the fastest visibility gains.",
                    "مرحلة أولية: بناء خط أساس منظم وسجل جمع رقمي سيحقق أسرع تحسن في الرؤية التشغيلية."
                  )
                : pct < 80
                ? t(
                    "Developing stage: connecting weighbridges, AI segregation and recycler verification will close chain-of-custody gaps.",
                    "مرحلة نامية: ربط الموازين والفرز الذكي والتحقق من المدوّرين سيسد فجوات سلسلة الحفظ."
                  )
                : t(
                    "Advanced readiness: your operations are positioned to consolidate automated ESG reporting and evaluate Net Zero & impact indicators.",
                    "جاهزية متقدمة: عملياتك مهيأة لتوحيد تقارير ESG الآلية وتقييم مؤشرات الحياد الصفري والأثر."
                  )}
            </p>
            <div className="mt-8">
              <Btn solid href="/start-a-project">
                {t("Discuss a tailored programme", "ناقش برنامجاً مخصصاً")}
              </Btn>
            </div>
            <p className="mt-5 text-[11px] leading-relaxed text-paper/60">
              {t(
                "This self-check is an illustrative educational guide and does not constitute a formal audit or certification.",
                "هذا الفحص الذاتي دليل توضيحي إرشادي ولا يُعد تدقيقاً رسمياً أو شهادة اعتماد."
              )}
            </p>
          </div>
        </div>
      </Section>

      <Cta
        title={t("Ready to turn data into verifiable environmental value?", "مستعد لتحويل البيانات إلى قيمة بيئية قابلة للتحقق؟")}
        label={t("Book a consultation", "احجز استشارة")}
      />
    </>
  );
}
