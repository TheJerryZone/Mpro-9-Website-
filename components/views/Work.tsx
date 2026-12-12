"use client";

import Link from "next/link";
import { useT } from "../../lib/i18n";
import { IconArrow } from "../Icons";
import SchoolScene from "../sections/SchoolScene";

export default function Work() {
  const t = useT();
  const statuses = [
    ["bg-emerald", t("Completed & verified", "مكتمل ومعتمد"), t("Completed projects with documented results and client approval to publish.", "مشاريع مكتملة بنتائج موثقة وموافقة العميل على النشر.")],
    ["bg-blue", t("Demonstration / pilot", "عرض توضيحي / مشروع تجريبي"), t("Proof-of-concept pilots; results are presented as preliminary.", "تجارب لإثبات المفهوم، وتُعرض نتائجها على أنها أولية.")],
    ["bg-orange", t("Proposed service / model", "خدمة أو نموذج مقترح"), t("Service models developed and offered to clients, not yet implemented.", "نماذج خدمات طُوّرت وعُرضت على العملاء ولم تُنفذ بعد.")],
    ["bg-silver", t("Aspirational / future concept", "تصور مستقبلي"), t("Future ideas and targets under exploration.", "أفكار وأهداف مستقبلية قيد الدراسة.")],
  ];
  const steps = [
    t("Assess → Match the cost → Deliver → Recycle and report", "التقييم ← مطابقة التكلفة ← التنفيذ ← إعادة التدوير وإعداد التقارير"),
    t("Safe, supervised student participation", "مشاركة طلابية آمنة وتحت الإشراف"),
    t("Termly and annual reporting for the school", "تقارير فصلية وسنوية للمدرسة"),
  ];
  return (
    <div className="bg-[#070f1d] text-paper">
      <section className="relative isolate overflow-hidden border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_55%,#123675,transparent_56%),linear-gradient(145deg,#050914,#0b1e2c)] pt-28 sm:pt-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(#86baff10_1px,transparent_1px),linear-gradient(90deg,#86baff10_1px,transparent_1px)] bg-size-[42px_42px] [mask-image:linear-gradient(150deg,transparent_15%,black)]" />
        <div className="wrap grid items-center gap-2 pb-6 sm:pb-12 md:grid-cols-[1fr_1.15fr]" data-reveal-group>
          <div>
            <p className="mb-5 text-sm font-semibold text-[#f6c453]"><Link className="hover:underline" href="/">{t("Home", "الرئيسية")}</Link> / {t("Projects", "المشاريع")}</p>
            <h1 className="display text-[clamp(2rem,4.65vw,4.3rem)] text-balance">{t("Projects documented with transparency", "توثيق المشاريع بشفافية")}</h1>
            <p className="mt-5 max-w-xl leading-relaxed text-titanium sm:text-lg">{t("We clearly label every project by its actual status and publish client names or results only after verification and approval.", "نوضح الحالة الفعلية لكل مشروع، ولا ننشر أسماء العملاء أو النتائج إلا بعد التحقق والموافقة.")}</p>
          </div>
          <div className="relative mx-auto grid aspect-[4/3] w-full max-w-md place-items-center md:max-w-none">
          <SchoolScene />
          <svg viewBox="0 0 420 210" className="w-4/5 peer-data-ready:hidden" fill="none" stroke="#a2e4c8" strokeWidth="1.6" aria-hidden="true">
            <circle cx="282" cy="92" r="73" fill="#f6c453" stroke="none" />
            <path d="M20 188H400M42 188V111H139V188ZM265 111H366V188H265ZM139 188V97L202 59L265 97V188Z" fill="#103d39" />
            <path d="M127 95L202 50L277 95M202 50V15L236 25L202 35M180 188V144H224V188M202 144V188M116 198H288" />
            <circle cx="202" cy="102" r="17" /><path d="M202 91V102L211 107" />
            {[60, 87, 114, 282, 309, 336].map(x => <path key={x} d={`M${x} 126h12v17h-12z m0 30h12v17h-12z`} />)}
            {[32, 377].map(x => <g key={x}><ellipse cx={x} cy="144" rx="15" ry="29" fill="#0f6e4e" /><path d={`M${x} 188v-48`} /></g>)}
          </svg>
          </div>
        </div>
      </section>
      <section className="wrap grid gap-6 py-12 md:grid-cols-[1fr_1.6fr] md:py-20" data-reveal-group>
        <h2 className="display h3">{t("How we classify projects", "كيف نصنّف المشاريع")}</h2>
        <dl className="divide-y divide-white/15">
          {statuses.map(([color, label, description]) => <div key={label} className="py-4 first:pt-0 last:pb-0">
            <dt className="flex items-center gap-3 font-bold"><span className={`size-3 shrink-0 rounded-full ${color}`} />{label}</dt>
            <dd className="mt-1 ps-6 leading-relaxed text-titanium">{description}</dd>
          </div>)}
        </dl>
      </section>
      <section className="bg-[linear-gradient(125deg,#f7f9fc,#e2eefb_60%,#edf7f2)] py-12 text-[#101d35] md:py-20">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-16" data-reveal-group>
          <div>
            <p className="flex items-center gap-3 text-sm font-bold"><span className="size-3 rounded-full bg-orange" />{t("Proposed service", "خدمة مقترحة")}</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.6rem)]">{t("The Dubai School Model", "نموذج مدرسة دبي")}</h2>
            <h3 className="mt-5 text-xl font-bold">{t("School waste management, segregation and recycling at zero additional cost", "إدارة نفايات المدارس وفرزها وإعادة تدويرها دون تكلفة إضافية")}</h3>
            <p className="mt-4 leading-7 text-slate-700">{t("A proposed service model in which a school continues to pay what it currently pays for waste collection and receives in return an integrated programme: collection, segregation training, behavioural change, a student-led collection programme, delivery of recyclables to authorised recyclers, and regular reporting.", "تدفع المدرسة التكلفة الحالية لجمع النفايات مقابل برنامج متكامل يشمل الجمع والتدريب على الفرز وتغيير السلوك وبرنامج جمع يقوده الطلاب وتسليم المواد القابلة للتدوير إلى جهات معتمدة وتقديم تقارير دورية.")}</p>
            <ul className="mt-6 space-y-3">{steps.map(step => <li className="flex gap-3" key={step}><span aria-hidden="true" className="font-bold text-forest">✓</span>{step}</li>)}</ul>
          </div>
          <aside className="rounded-3xl border border-blue/30 bg-[radial-gradient(ellipse_at_top_right,#164284,#101d35_65%)] p-6 text-white shadow-2xl shadow-blue/20 sm:p-10">
            <h3 className="display h3">{t("Interested in this model for your school?", "هل تهتم بهذا النموذج لمدرستك؟")}</h3>
            <p className="my-5 leading-relaxed text-sage">{t("This is a proposed model and is not presented as a completed project. Contact us to discuss a pilot programme.", "هذا نموذج مقترح وليس مشروعاً مكتملاً. تواصل معنا لمناقشة برنامج تجريبي.")}</p>
            <Link className="btn btn-orange" href="/contact?subject=dubai-school-model">{t("Contact us", "تواصل معنا")} <IconArrow className="size-4" /></Link>
          </aside>
        </div>
      </section>
      <section className="wrap py-12 md:py-20" data-reveal-group>
        <h2 className="display h3">{t("Case studies", "دراسات الحالة")}</h2>
        <p className="mt-4">{t("Case studies will be published here after results are verified and clients approve.", "سننشر دراسات الحالة بعد التحقق من النتائج وموافقة العملاء.")}</p>
        <div className="mt-6 border-s-4 border-orange bg-white/5 p-6">
          <strong className="text-[#f6c453]">{t("Pending verification", "بانتظار التحقق")}</strong>
          <p className="mt-2 text-titanium">{t("Project names, clients, locations, scope and measured results will appear here only after verification and client approval.", "لن تظهر أسماء المشاريع والعملاء والمواقع والنطاق والنتائج المقاسة إلا بعد التحقق وموافقة العميل.")}</p>
        </div>
      </section>
      <section id="projects-cta" className="border-t border-white/10 bg-[linear-gradient(110deg,#101d35,#123675)] text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12" data-reveal-group>
          <h2 className="display h3">{t("Want your next project to be with us?", "هل ترغب في تنفيذ مشروعك القادم معنا؟")}</h2>
          <Link className="btn btn-orange" href="/contact?subject=consultation">{t("Book a Consultation", "احجز استشارة")} <IconArrow className="size-4" /></Link>
        </div>
      </section>
    </div>
  );
}
