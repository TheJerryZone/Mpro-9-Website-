"use client";
import { useEffect, useState } from "react";
import { useLang, useT } from "../../lib/i18n";
import { contact } from "../../lib/content";
import { FieldDef, Fields, Honeypot, useSend, useValidate, Values } from "../form";
import { IconPin } from "../Icons";
import { Hero, Section } from "../ui";

const REPRESENT_OPTIONS = [
  { id: "Municipalities & Government", en: "Municipalities & Government", ar: "البلديات والحكومات" },
  { id: "Corporate Organisations", en: "Corporate Organisations", ar: "المؤسسات والشركات" },
  { id: "Manufacturers & FMCG", en: "Manufacturers & FMCG", ar: "المصنّعون والسلع الاستهلاكية" },
  { id: "Sustainability Consultants", en: "Sustainability Consultants", ar: "مستشارو الاستدامة" },
  { id: "Technology Partners", en: "Technology Partners", ar: "شركاء التقنية" },
  { id: "Investors & Strategic Partners", en: "Investors & Strategic Partners", ar: "المستثمرون والشركاء الاستراتيجيون" },
];

export default function ContactView() {
  const { lang } = useLang();
  const t = useT();
  const [v, setV] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [consent, setConsent] = useState(false);
  const [consentErr, setConsentErr] = useState("");
  const validate = useValidate();
  const { state, send, message } = useSend("contact");

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const subject = sp.get("subject");
      const service = sp.get("service");
      const serviceNames: Record<string, string> = {
        "municipal-sustainability": "Municipal Sustainability Solutions",
        "corporate-net-zero": "Corporate Sustainability & Net Zero",
        epr: "Extended Producer Responsibility (EPR)",
        "environmental-carbon-credits": "Environmental & Carbon Credits",
        "esg-reporting": "ESG, CSR & Sustainability Reporting",
        "smart-waste-tech": "Smart Waste Management & Technology",
        "sustainable-infrastructure": "Sustainable Infrastructure & Innovation",
      };
      const serviceRequired = service ? serviceNames[service] : undefined;
      if (subject === "consultation") {
        const requestTypes: Record<string, string> = {
          "corporate-net-zero": "Corporate Sustainability Consultation",
          "esg-reporting": "ESG Reporting Consultation",
          epr: "Extended Producer Responsibility (EPR)",
          "environmental-carbon-credits": "Environmental Credits Assessment",
        };
        setV((prev) => ({ ...prev, requestType: requestTypes[service ?? ""] ?? (service ? "General enquiry" : "Corporate Sustainability Consultation"), ...(serviceRequired ? { serviceRequired } : {}), details: prev.details || "Requesting a sustainability and circular economy consultation." }));
      } else if (subject === "wastraq-demo") {
        setV((prev) => ({ ...prev, requestType: "Municipal Waste Intelligence Demo", serviceRequired: "WASTRAQ platform", details: prev.details || "Requesting a WASTRAQ platform demonstration." }));
      } else if (subject === "technology-partnership") {
        setV((prev) => ({ ...prev, requestType: "Technology Partnership", details: prev.details || "Interested in a technology partnership with M PRO9." }));
      } else {
        const assessmentTypes: Record<string, string> = {
          "net-zero-readiness-assessment": "Corporate Sustainability Consultation",
          "epr-readiness-assessment": "Extended Producer Responsibility (EPR)",
          "environmental-credits-opportunity-tool": "Environmental Credits Assessment",
          "carbon-footprint-estimator": "ESG Reporting Consultation",
          "waste-cost-savings-calculator": "General enquiry",
        };
        const requestType = subject ? assessmentTypes[subject] : undefined;
        if (requestType) setV((prev) => ({ ...prev, requestType, ...(serviceRequired ? { serviceRequired } : {}), details: prev.details || `Requesting information about the ${subject?.replaceAll("-", " ")}.` }));
      }
    } catch {}
  }, []);

  const defs: FieldDef[] = [
    { name: "name", label: t("Full Name", "الاسم الكامل"), required: true },
    { name: "company", label: t("Organisation", "المؤسسة / الشركة"), required: true },
    { name: "designation", label: t("Designation", "المسمى الوظيفي") },
    { name: "email", label: t("Business Email", "البريد الإلكتروني للعمل"), type: "email", required: true },
    {
      name: "country",
      label: t("Country", "الدولة"),
      required: true,
      options: [
        ["United Arab Emirates", t("United Arab Emirates", "الإمارات العربية المتحدة")],
        ["Saudi Arabia", t("Saudi Arabia", "المملكة العربية السعودية")],
        ["Qatar", t("Qatar", "قطر")],
        ["Kuwait", t("Kuwait", "الكويت")],
        ["Bahrain", t("Bahrain", "البحرين")],
        ["Oman", t("Oman", "عُمان")],
        ["India", t("India", "الهند")],
        ["Other country", t("Other country", "دولة أخرى")],
      ],
    },
    {
      name: "industry",
      label: t("Industry", "القطاع"),
      options: [
        ["Government & Municipalities", t("Government & Municipalities", "الحكومة والبلديات")],
        ["Real Estate & Infrastructure", t("Real Estate & Infrastructure", "العقارات والبنية التحتية")],
        ["Manufacturing & Industrial Parks", t("Manufacturing & Industrial Parks", "التصنيع والمناطق الصناعية")],
        ["FMCG & Consumer Brands", t("FMCG & Consumer Brands", "السلع الاستهلاكية والعلامات التجارية")],
        ["Hospitality & Tourism", t("Hospitality & Tourism", "الضيافة والسياحة")],
        ["Retail & Commercial Establishments", t("Retail & Commercial Establishments", "التجزئة والمنشآت التجارية")],
        ["Healthcare & Pharmaceutical", t("Healthcare & Pharmaceutical", "الرعاية الصحية والأدوية")],
        ["Educational Institutions & Universities", t("Educational Institutions & Universities", "المؤسسات التعليمية والجامعات")],
        ["Waste Management Companies", t("Waste Management Companies", "شركات إدارة النفايات")],
        ["Recycling & Resource Recovery Companies", t("Recycling & Resource Recovery Companies", "شركات التدوير واسترداد الموارد")],
        ["Logistics & Supply Chain", t("Logistics & Supply Chain", "اللوجستيات وسلاسل الإمداد")],
        ["Other", t("Other", "أخرى")],
      ],
    },
    {
      name: "requestType",
      label: t("Request Type", "نوع الطلب"),
      required: true,
      options: [
        ["Corporate Sustainability Consultation", t("Corporate Sustainability Consultation", "استشارة استدامة الشركات")],
        ["Municipal Waste Intelligence Demo", t("Municipal Waste Intelligence Demo", "عرض ذكاء النفايات البلدية")],
        ["ESG Reporting Consultation", t("ESG Reporting Consultation", "استشارة تقارير ESG")],
        ["Extended Producer Responsibility (EPR)", t("Extended Producer Responsibility (EPR)", "مسؤولية المنتج الممتدة (EPR)")],
        ["Environmental Credits Assessment", t("Environmental Credits Assessment", "تقييم الأرصدة البيئية")],
        ["Technology Partnership", t("Technology Partnership", "شراكة تقنية")],
        ["Investors & Strategic Partners", t("Investors & Strategic Partners", "المستثمرون والشركاء الاستراتيجيون")],
        ["General enquiry", t("General enquiry", "استفسار عام")],
      ],
    },
    {
      name: "serviceRequired",
      label: t("Service Required", "الخدمة المطلوبة"),
      options: [
        ["Municipal Sustainability Solutions", t("Municipal Sustainability Solutions", "حلول الاستدامة البلدية")],
        ["Corporate Sustainability & Net Zero", t("Corporate Sustainability & Net Zero", "استدامة الشركات والحياد الصفري")],
        ["Extended Producer Responsibility (EPR)", t("Extended Producer Responsibility (EPR)", "مسؤولية المنتج الممتدة (EPR)")],
        ["Environmental & Carbon Credits", t("Environmental & Carbon Credits", "الأرصدة البيئية والكربونية")],
        ["ESG, CSR & Sustainability Reporting", t("ESG, CSR & Sustainability Reporting", "تقارير ESG والمسؤولية المجتمعية")],
        ["Smart Waste Management & Technology", t("Smart Waste Management & Technology", "إدارة النفايات الذكية والتقنية")],
        ["Sustainable Infrastructure & Innovation", t("Sustainable Infrastructure & Innovation", "البنية التحتية المستدامة والابتكار")],
        ["WASTRAQ platform", t("WASTRAQ platform", "منصة WASTRAQ")],
        ["KARBANTRAQ", t("KARBANTRAQ", "منصة KARBANTRAQ")],
        ["Other", t("Other", "أخرى")],
      ],
    },
    {
      name: "projectScale",
      label: t("Estimated Project Scale", "النطاق التقديري للمشروع"),
      wide: true,
      options: [
        ["Pilot / first phase", t("Pilot / first phase", "مشروع تجريبي / مرحلة أولى")],
        ["Single site", t("Single site", "موقع واحد")],
        ["Multiple sites", t("Multiple sites", "مواقع متعددة")],
        ["City or district-wide", t("City or district-wide", "على مستوى مدينة أو منطقة")],
        ["National or regional", t("National or regional", "وطني أو إقليمي")],
        ["Not yet defined", t("Not yet defined", "غير محدد بعد")],
      ],
    },
    {
      name: "details",
      label: t("Project Description", "وصف المشروع"),
      type: "textarea",
      required: true,
    },
  ];

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validate(defs, v);
    setErrors(err);
    if (!consent) {
      setConsentErr(t("Please agree to the Privacy Policy before submitting.", "يرجى الموافقة على سياسة الخصوصية قبل الإرسال."));
    } else {
      setConsentErr("");
    }
    const first = Object.keys(err)[0];
    if (first) return document.getElementById(first)?.focus();
    if (!consent) return document.getElementById("privacy-consent")?.focus();
    send(v, String(new FormData(e.currentTarget).get("website") ?? ""));
  };

  const whatsappUrl = contact.social.find(([n]) => n === "WhatsApp")?.[1] ?? "https://wa.me/916364236007";

  return (
    <>
      <Hero
        compact
        kickerBadge
        kickerClassName="!text-orange"
        kicker={t("Contact", "تواصل معنا")}
        title={t("Let's Work Together", "لنعمل معاً")}
        sub={t(
          "Tell us about your challenge or project and our team will be in touch. For government, corporate, investor and technology enquiries.",
          "أخبرنا عن تحديك أو مشروعك وسيتواصل معك فريقنا. لاستفسارات الجهات الحكومية والشركات والمستثمرين وشركاء التقنية."
        )}
      />

      <Section tone="paper" className="contact-main">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.2fr] lg:items-start">
          <div data-choreo="left" className="space-y-6">
            <div className="surface-card p-6 sm:p-7">
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                {t("Contact Details", "بيانات التواصل")}
              </span>
              <h2 className="display mt-2 text-2xl text-ink">
                {t("Dubai, United Arab Emirates", "دبي، الإمارات العربية المتحدة")}
              </h2>
              <p className="mt-1 text-xs font-semibold text-teal">
                {t("Global Headquarters — M PRO9 FZCO", "المقر الرئيسي العالمي — M PRO9 FZCO")}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-ink/85">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-sage p-2 text-forest">
                    <IconPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">{t("Headquarters Address", "عنوان المقر الرئيسي")}</p>
                    <p className="mt-0.5 leading-relaxed text-ink/75">{contact.dubai[lang]}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-sage p-2 text-forest">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">{t("Email", "البريد الإلكتروني")}</p>
                    <a href={`mailto:${contact.email}`} className="navlink mt-0.5 inline-block font-mono font-semibold text-mproblue">
                      {contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-sage p-2 text-forest">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">{t("Phone", "الهاتف")}</p>
                    <a href={`tel:${contact.uae.replace(/ /g, "")}`} dir="ltr" className="mt-0.5 inline-block font-mono font-semibold text-ink hover:text-emerald">
                      {contact.uae}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 rounded-lg bg-sage p-2 text-forest">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-semibold text-emerald hover:underline"
                    >
                      {t("Message via WhatsApp", "تواصل عبر واتساب")}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-6 overflow-hidden rounded-xl border border-black/10 bg-sage/50 p-4">
                <p className="text-xs font-semibold text-forest">
                  {t("Dubai Office Map", "خريطة مكتب دبي")}
                </p>
                <p className="mt-1 text-xs text-ink/70">
                  {t("Dubai Digital Park (DDP), IFZA Business Park, Dubai, UAE", "دبي ديجيتال بارك، مجمع إيفزا للأعمال، دبي، الإمارات")}
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(contact.dubai.en)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-bold text-mproblue underline underline-offset-4"
                >
                  {t("Open in Google Maps", "افتح في خرائط Google")}
                </a>
              </div>
            </div>

            <div className="surface-card p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald">
                {t("Engineering & Operations Hub", "مركز الهندسة والعمليات")}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-ink">{t("Mysuru, India", "ميسور، الهند")}</h3>
              <p className="mt-1.5 text-sm text-ink/75">{contact.mysuru[lang]}</p>
              <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs font-semibold text-ink" dir="ltr">
                {contact.india.map((n) => (
                  <a key={n} href={`tel:${n.replace(/ /g, "")}`} className="hover:text-emerald">
                    {n}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form data-choreo="right" noValidate onSubmit={submit} className="surface-card relative max-w-3xl p-5 sm:p-7 lg:justify-self-end">
            <div className="mb-5 border-b border-slate-200/80 pb-4">
              <h2 className="display text-2xl text-ink">{t("Enquiry Form", "نموذج الاستفسار")}</h2>
              <p className="mt-1.5 text-sm text-ink/70">
                {t(
                  "Fields marked * are required. We typically respond within two working days.",
                  "الحقول المشار إليها بـ * مطلوبة. نرد عادة خلال يومي عمل."
                )}
              </p>
            </div>

            <div className="mb-5">
              <span className="block text-sm font-semibold text-ink">
                {t("I Represent", "أمثل جهة")}
              </span>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="group" aria-label={t("I Represent", "أمثل جهة")}>
                {REPRESENT_OPTIONS.map((opt) => {
                  const selected = v.represent === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setV((prev) => ({ ...prev, represent: opt.id }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-semibold transition-all ${
                        selected
                          ? "border-emerald bg-emerald text-white shadow-sm"
                          : "border-black/15 bg-sand/60 text-ink/80 hover:border-emerald/50 hover:bg-sage"
                      }`}
                    >
                      {t(opt.en, opt.ar)}
                    </button>
                  );
                })}
              </div>
            </div>

            <Fields defs={defs} v={v} errors={errors} set={(k, x) => setV((o) => ({ ...o, [k]: x }))} />
            <Honeypot />

            <div className="mt-5">
              <label className="flex items-start gap-3 text-sm text-ink/85 cursor-pointer">
                <input
                  id="privacy-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (e.target.checked) setConsentErr("");
                  }}
                  className="mt-1 h-4 w-4 rounded border-black/25 text-emerald focus:ring-emerald"
                />
                <span>
                  {t(
                    "I agree to my data being processed to respond to my enquiry in line with the ",
                    "أوافق على معالجة بياناتي للرد على استفساري وفقاً لـ "
                  )}
                  <a
                    href="https://mpro9.com/legal.html#privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-mproblue underline underline-offset-2"
                  >
                    {t("Privacy Policy", "سياسة الخصوصية")}
                  </a>
                  . *
                </span>
              </label>
              {consentErr && <span className="err text-sm">{consentErr}</span>}
            </div>

            <button
              disabled={state === "sending" || state === "sent"}
              className="btn btn-emerald mt-6 disabled:opacity-50"
            >
              {t("Submit Request", "إرسال الطلب")}
            </button>
            <p role="status" className="mt-4 text-sm font-semibold text-forest">
              {message}
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}
