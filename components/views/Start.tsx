"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { disciplines, solutions } from "../../lib/content";
import { FieldDef, Fields, useSend, useValidate, Values } from "../form";
import { Hero, Section } from "../ui";

export default function Start() {
  const { lang } = useLang();
  const t = useT();
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [trap, setTrap] = useState("");
  const validate = useValidate();
  const { state, send, message } = useSend("project");

  const opt = (...a: [string, string][]): [string, string][] => a.map(([en, ar]) => [en, t(en, ar)]);
  const q = (name: string, label: string, options?: [string, string][]): FieldDef => ({
    name,
    label,
    options,
    wide: true,
  });
  const extra: Record<string, FieldDef[]> = {
    "municipal-sustainability": [
      q("volume", t("Estimated waste volume (tonnes/day or month)", "حجم النفايات التقديري (طن/يوم أو شهر)")),
      q("scope", t("Primary focus", "التركيز الرئيسي"), opt(["Collection & routing", "الجمع والمسارات"], ["Segregation & recovery", "الفرز والاسترداد"], ["City-wide roadmap", "خارطة طريق شاملة"])),
    ],
    "corporate-net-zero": [
      q("scopes", t("Emissions scopes in focus", "نطاقات الانبعاثات المطلوبة"), opt(["Scope 1 & 2", "النطاق 1 و2"], ["Scope 1, 2 & 3", "النطاق 1 و2 و3"], ["Decarbonisation roadmap", "خارطة طريق خفض الانبعاثات"])),
      q("sites", t("Number of facilities / sites", "عدد المرافق / المواقع")),
    ],
    epr: [
      q("material", t("Packaging / plastic streams covered", "مسارات العبوات / البلاستيك المشمولة")),
      q("traceability", t("Need recycler verification & weighbridge tracking?", "هل تحتاج إلى تحقق المدوّرين وتتبع الموازين؟"), opt(["Yes", "نعم"], ["Exploring", "قيد الاستكشاف"])),
    ],
    "environmental-carbon-credits": [
      q("projectType", t("Project category", "فئة المشروع"), opt(["Waste diversion / recovery", "تحويل / استرداد النفايات"], ["Plantation / nature-based", "تشجير / مشاريع طبيعية"], ["Other", "أخرى"])),
      q("stage", t("Current project stage", "المرحلة الحالية للمشروع")),
    ],
    "esg-reporting": [
      q("framework", t("Reporting goals or frameworks", "أهداف أو أطر التقارير")),
      q("dashboards", t("Data sources available today", "مصادر البيانات المتوفرة حالياً")),
    ],
    "smart-waste-tech": [
      q("platform", t("Interested in WASTRAQ platform?", "هل تهتم بمنصة WASTRAQ؟"), opt(["Yes — full deployment", "نعم — نشر متكامل"], ["Pilot / demo", "تجربة / عرض توضيحي"], ["Custom AI/IoT integration", "تكامل مخصص بالذكاء الاصطناعي وإنترنت الأشياء"])),
      q("hardware", t("Hardware/sensors involved (weighbridges, cameras, GPS)", "الأجهزة والمستشعرات المطلوبة")),
    ],
    "sustainable-infrastructure": [
      q("facility", t("Facility type", "نوع المرفق"), opt(["Material Recovery Facility (MRF)", "مرفق استرداد المواد"], ["Robotic sorting line", "خط فرز روبوتي"], ["Organic / upcycling", "معالجة عضوية / إعادة تدوير نوعي"])),
      q("throughput", t("Target material throughput", "الطاقة الاستيعابية المستهدفة")),
    ],
    ai: [
      q("data", t("Do you have data to learn from?", "هل لديك بيانات للتعلّم منها؟"), opt(["Yes", "نعم"], ["Partly", "جزئياً"], ["No", "لا"])),
      q("decide", t("What should the system recognise or decide?", "ما الذي ينبغي أن يتعرف عليه النظام أو يقرره؟")),
    ],
    software: [
      q("platform", t("Platform", "المنصة"), opt(["Web", "ويب"], ["Mobile", "جوال"], ["Both", "كلاهما"], ["Not sure", "غير متأكد"])),
      q("existing", t("Systems it must connect to", "الأنظمة التي يجب الربط بها")),
    ],
    robotics: [
      q("task", t("What task should be automated?", "ما المهمة المطلوب أتمتتها؟")),
      q("object", t("What is handled? Size and weight", "ما الذي تتم مناولته؟ الحجم والوزن")),
    ],
    iot: [
      q("measure", t("What should be sensed or controlled?", "ما المطلوب استشعاره أو التحكم به؟")),
      q("connect", t("Connectivity on site", "الاتصال المتوفر في الموقع"), opt(["Wi-Fi", "واي فاي"], ["Cellular", "شبكة خلوية"], ["None or unsure", "لا يوجد أو غير متأكد"])),
    ],
  };

  const serviceChoices: [string, string][] = [
    ...solutions.map((s): [string, string] => [s.id, s.title[lang]]),
    ...disciplines.map((d): [string, string] => [d.id, d.name[lang]]),
  ];

  const steps: { title: string; defs: FieldDef[] }[] = [
    {
      title: t("About you", "عنك"),
      defs: [
        { name: "name", label: t("Full name", "الاسم الكامل"), required: true },
        { name: "email", label: t("Work email", "بريد العمل"), type: "email", required: true },
        { name: "phone", label: t("Phone number", "رقم الهاتف"), type: "tel" },
      ],
    },
    {
      title: t("Your organisation", "مؤسستك"),
      defs: [
        { name: "organisation", label: t("Organisation name", "اسم المؤسسة") },
        {
          name: "orgType",
          label: t("Organisation type", "نوع المؤسسة"),
          options: opt(
            ["Municipality / Government", "بلدية / جهة حكومية"],
            ["Manufacturer / Brand", "مصنّع / علامة تجارية"],
            ["Waste / Recycling Operator", "مشغّل نفايات / تدوير"],
            ["Enterprise / Corporate", "شركة / مؤسسة"],
            ["Research / Education", "بحث / تعليم"],
            ["Other", "أخرى"]
          ),
        },
        { name: "location", label: t("Country or city", "الدولة أو المدينة") },
      ],
    },
    {
      title: t("Programme or solution", "البرنامج أو الحل"),
      defs: [
        {
          name: "service",
          label: t("Primary solution or technical discipline", "الحل الأساسي أو التخصص التقني"),
          required: true,
          wide: true,
          options: serviceChoices,
        },
      ],
    },
    {
      title: t("Challenge & requirements", "التحدي والمتطلبات"),
      defs: [
        ...(extra[v.service] ?? []),
        {
          name: "goal",
          label: t("What environmental or operational challenge should it address?", "ما التحدي البيئي أو التشغيلي المطلوب معالجته؟"),
          type: "textarea",
          required: true,
        },
      ],
    },
    {
      title: t("Timeline & scale", "الجدول والنطاق"),
      defs: [
        {
          name: "timeline",
          label: t("When do you want to start?", "متى تريد البدء؟"),
          required: true,
          options: opt(
            ["As soon as possible", "في أقرب وقت"],
            ["In 1–3 months", "خلال 1–3 أشهر"],
            ["In 3–6 months", "خلال 3–6 أشهر"],
            ["Exploring", "في مرحلة الاستكشاف"]
          ),
        },
        { name: "budget", label: t("Indicative budget and currency (optional)", "الميزانية التقريبية والعملة (اختياري)") },
      ],
    },
    {
      title: t("Your consultation brief", "ملخص الاستشارة"),
      defs: [{ name: "details", label: t("Additional context or goals", "سياق أو أهداف إضافية"), type: "textarea", required: true }],
    },
  ];

  const cur = steps[step];
  const set = (k: string, x: string) => setV((o) => ({ ...o, [k]: x }));

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(cur.defs, v);
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) return document.getElementById(first)?.focus();
    if (step < 5) return setStep(step + 1);
    const names = new Set(steps.flatMap((s) => s.defs.map((d) => d.name)));
    send(Object.fromEntries(Object.entries(v).filter(([k]) => names.has(k))), trap);
  };

  return (
    <>
      <Hero
        kicker={t("Book a Consultation", "احجز استشارة")}
        title={t("TURN WASTE & DATA\nINTO MEASURABLE VALUE.", "حوّل النفايات والبيانات\nإلى قيمة قابلة للقياس.")}
        sub={t(
          "Share your waste, circular economy, EPR or Net Zero goals in six short steps. Our Dubai and Mysuru teams will respond with a structured plan.",
          "شاركنا أهدافك في النفايات أو الاقتصاد الدائري أو EPR أو الحياد الصفري في ست خطوات قصيرة."
        )}
      >
        <a href="#brief" className="btn btn-solid uppercase">
          {t("Begin consultation brief", "ابدأ ملخص الاستشارة")} ↓
        </a>
      </Hero>

      <Section tone="paper" id="brief">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.6fr]">
          <ol>
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  disabled={i > step || state === "sent"}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => setStep(i)}
                  className={`flex w-full gap-4 border-t border-black/15 py-4 text-start transition-opacity ${
                    i === step ? "font-bold text-mproblue" : i < step ? "opacity-75" : "opacity-35"
                  }`}
                >
                  <span className="font-mono">0{i + 1}</span>
                  <span>{s.title}</span>
                  {i < step && <span className="ms-auto text-emerald">✓</span>}
                </button>
              </li>
            ))}
          </ol>

          <form noValidate onSubmit={next} className="relative border border-black/12 bg-white p-7 sm:p-10">
            <div className="h-1.5 bg-black/10">
              <div className="bg-emerald h-full transition-all duration-500" style={{ width: `${((step + 1) / 6) * 100}%` }} />
            </div>
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="min-h-72 pt-8">
              <h2 className="display mb-8 text-2xl md:text-4xl">{cur.title}</h2>
              <Fields defs={cur.defs} v={v} errors={errors} set={set} />
            </motion.div>
            <input
              name="website"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute h-0 w-0 opacity-0"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {step > 0 && state !== "sent" && (
                <button
                  type="button"
                  className="btn uppercase"
                  onClick={() => {
                    setErrors({});
                    setStep(step - 1);
                  }}
                >
                  {t("Back", "السابق")}
                </button>
              )}
              <button
                disabled={state === "sending" || state === "sent"}
                className="btn btn-blue uppercase disabled:opacity-50"
              >
                {step === 5 ? t("Submit consultation brief", "إرسال ملخص الاستشارة") : t("Continue", "متابعة")}
              </button>
            </div>
            <p role="status" className="mt-4 font-semibold">
              {message}
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}
