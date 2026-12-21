"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang, useT } from "../../lib/i18n";
import { contact, leaders } from "../../lib/content";
import { FieldDef, Fields, Honeypot, useSend, useValidate, Values } from "../form";
import DubaiRide from "../dubai-ride/DubaiRide";
import { Cta, H, Section } from "../ui";
import { useAboutMotion } from "../sections/useAboutMotion";
import styles from "./About.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { lang } = useLang();
  const t = useT();
  const [activeCap, setActiveCap] = useState(0);
  const { reducedMotion, immersive } = useAboutMotion();

  const openingRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroTransitionRef = useRef<HTMLDivElement>(null);
  const missionTrackRef = useRef<HTMLElement>(null);
  const missionBridgeRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const visionPanelRef = useRef<HTMLDivElement>(null);
  const capsWrapRef = useRef<HTMLDivElement>(null);
  const capCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const leadershipWrapRef = useRef<HTMLUListElement>(null);
  const leaderRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [v, setV] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const validate = useValidate();
  const { state, send, message } = useSend("contact");

  const capabilities = [
    {
      num: "01",
      title: t("Circular Economy Technology Company", "شركة تقنية للاقتصاد الدائري"),
      detail: t(
        "Engineering closed-loop recovery systems, robotic sorting cells, and digital material-flow infrastructure.",
        "هندسة أنظمة الاسترداد مغلقة الحلقة وخلايا الفرز الروبوتية والبنية الرقمية لتدفق المواد."
      ),
      visual: t("AI VISION", "الرؤية الذكية"),
      image: "/images/services/recovery-infrastructure.jpg",
      accent: "#15966A",
      from: { x: -70, y: 0, rot: -4, scale: 0.96 },
    },
    {
      num: "02",
      title: t("Environmental Intelligence Platform Provider", "مزود منصات الذكاء البيئي"),
      detail: t(
        "Delivering unified operational ledgers, weighbridge telemetry, and optical vision analytics via WASTRAQ and Sortiva.",
        "توفير سجلات تشغيلية موحدة وقياس الموازين وتحليلات الرؤية الحاسوبية عبر WASTRAQ وSortiva."
      ),
      visual: t("CONNECTED DATA", "بيانات متصلة"),
      image: "/images/services/water-intelligence.jpg",
      accent: "#0EA5E9",
      from: { x: 70, y: 0, rot: 4, scale: 0.96 },
    },
    {
      num: "03",
      title: t("Sustainability and ESG Consultancy", "استشارات الاستدامة والحوكمة البيئية"),
      detail: t(
        "Guiding governments and enterprises from baseline audits to Net Zero roadmaps and verifiable ESG disclosures.",
        "توجيه الحكومات والمؤسسات من التدقيق الأساسي إلى خرائط طريق الحياد الصفري وتقارير ESG الموثقة."
      ),
      visual: t("NET ZERO", "الحياد الصفري"),
      image: "/images/services/esg-reporting.jpg",
      accent: "#69B85A",
      from: { x: 0, y: 0, rot: 0, scale: 0.82 },
    },
    {
      num: "04",
      title: t("Waste Management Solutions Provider", "مزود حلول إدارة النفايات"),
      detail: t(
        "Connecting collection fleets, transfer stations, and material recovery facilities into accountable daily operations.",
        "ربط أساطيل الجمع ومحطات التحويل ومرافق استرداد المواد في عمليات يومية قابلة للمساءلة."
      ),
      visual: t("FIELD SYSTEMS", "الأنظمة الميدانية"),
      image: "/images/services/waste-intelligence.jpg",
      accent: "#F28C38",
      from: { x: 0, y: -36, rot: 8, scale: 0.9 },
    },
    {
      num: "05",
      title: t("Environmental Credits and Carbon Solutions Facilitator", "ميسّر الأرصدة البيئية وحلول الكربون"),
      detail: t(
        "Structuring activity-based emissions baselines and avoided-emissions records through KARBANTRAQ.",
        "هيكلة خطوط الأساس للانبعاثات وسجلات الانبعاثات المتجنبة عبر منصة KARBANTRAQ."
      ),
      visual: t("CARBON LEDGER", "سجل الكربون"),
      image: "/images/services/environmental-credits.jpg",
      accent: "#2F63FF",
      from: { x: 0, y: 64, rot: -4, scale: 0.88 },
    },
    {
      num: "06",
      title: t("Climate Technology Innovation Company", "شركة ابتكار في تقنيات المناخ"),
      detail: t(
        "Advancing applied R&D across AI computer vision, bioconversion systems, and rugged field IoT hardware.",
        "تطوير البحث التطبيقي في الرؤية الحاسوبية وأنظمة التحويل الحيوي وأجهزة إنترنت الأشياء الميدانية."
      ),
      visual: t("CLIMATE R&D", "البحث المناخي"),
      image: "/images/services/technology-innovation-hero.jpg",
      accent: "#0E8A7D",
      from: { x: 45, y: 36, rot: 5, scale: 0.92 },
    },
  ];

  const initialAnchor = useRef(true);
  useEffect(() => {
    if (!initialAnchor.current || reducedMotion) return;
    const hash = window.location.hash;
    const frame = requestAnimationFrame(() => {
      initialAnchor.current = false;
      ScrollTrigger.refresh();
      if (hash && window.location.hash === hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroRef.current && heroTransitionRef.current) {
        gsap.fromTo(
          heroTransitionRef.current,
          { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
          {
            opacity: 1,
            y: -42,
            scale: 1.18,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom 22%",
              scrub: true,
            },
          }
        );
        if (openingRef.current) {
          gsap.to(openingRef.current, {
            opacity: 0,
            y: -70,
            scale: 0.68,
            filter: "blur(16px)",
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom 24%",
              scrub: true,
            },
          });
        }
      }
      if (openingRef.current) {
        gsap.from(openingRef.current.children, {
          opacity: 0, y: 30, rotationX: -14, transformPerspective: 800,
          duration: 0.95, stagger: 0.14, ease: "power3.out", clearProps: "transform,opacity",
        });
      }
      if (missionBridgeRef.current && missionTrackRef.current) {
        gsap.fromTo(
          missionBridgeRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: missionTrackRef.current, start: "top 82%", once: true },
          }
        );
      }

      if (missionTrackRef.current && missionRef.current && visionPanelRef.current) {
        gsap.set(visionPanelRef.current, { autoAlpha: 0, y: 48, scale: 0.98 });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: missionTrackRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
            },
          })
          .to(missionRef.current, { autoAlpha: 0, y: -40, scale: 0.97, duration: 0.3, ease: "none" }, 0.2)
          .to(visionPanelRef.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "none" }, 0.45)
          .to({}, { duration: 0.2 });
      }
      capCardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const cfg = capabilities[idx]?.from ?? { x: 0, y: 24, rot: 0, scale: 0.95 };
        gsap.fromTo(
          el,
          { opacity: 0, x: cfg.x, y: cfg.y, rotation: cfg.rot, scale: cfg.scale, filter: "blur(6px)" },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.8,
            delay: idx * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      if (immersive && capsWrapRef.current) {
        ScrollTrigger.create({
          trigger: capsWrapRef.current,
          start: "top 16%",
          end: () => `+=${Math.max(window.innerHeight * 3.2, capabilities.length * 260)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveCap(Math.min(capabilities.length - 1, Math.round(self.progress * (capabilities.length - 1))));
          },
        });
      }
      const flyDirs = [
        { x: -75, y: 30, r: -7 },
        { x: -35, y: -55, r: 5 },
        { x: 0, y: 65, r: -4 },
        { x: 35, y: -55, r: 6 },
        { x: 75, y: 30, r: -6 },
      ];
      leaderRefs.current.forEach((el, idx) => {
        if (!el) return;
        const d = flyDirs[idx % flyDirs.length];
        gsap.fromTo(
          el,
          { opacity: 0, x: d.x, y: d.y, rotation: d.r, scale: 0.9, filter: "blur(6px)" },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.9,
            delay: idx * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: leadershipWrapRef.current, start: "top 82%", once: true },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, immersive]);

  const aboutFormDefs: FieldDef[] = [
    { name: "name", label: t("Full Name", "الاسم الكامل"), required: true },
    { name: "company", label: t("Organisation", "المؤسسة / الشركة"), required: true },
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
      name: "service",
      label: t("Area of Interest", "مجال الاهتمام"),
      required: true,
      wide: true,
      options: [
        ["Circular Economy", t("Circular Economy", "الاقتصاد الدائري")],
        ["Environmental Intelligence", t("Environmental Intelligence", "الذكاء البيئي")],
        ["Sustainability & ESG", t("Sustainability & ESG", "الاستدامة والحوكمة البيئية")],
        ["Smart Waste Management", t("Smart Waste Management", "إدارة النفايات الذكية")],
        ["Environmental Credits & Carbon", t("Environmental Credits & Carbon", "الأرصدة البيئية والكربون")],
        ["Climate Technology", t("Climate Technology", "تقنيات المناخ")],
      ],
    },
    { name: "details", label: t("Message", "الرسالة"), type: "textarea", required: true },
  ];

  const submitAboutForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validate(aboutFormDefs, v);
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) return document.getElementById(first)?.focus();
    send(v, String(new FormData(e.currentTarget).get("website") ?? ""));
  };

  const dubaiRideContent = [
    {
      name: t("Dubai Frame", "برواز دبي"),
      area: t("Zabeel Park", "حديقة زعبيل"),
      stats: [["150 m", t("height", "الارتفاع")], ["93 m", t("width", "العرض")], ["2018", t("opened", "الافتتاح")]] as [string, string][],
      text: t("Two towers frame old Dubai on one side and the new skyline on the other. That dual perspective reflects our intent: connect legacy waste systems to measurable circular infrastructure without losing the human context.", "برجان يطل أحد جانبيه على دبي القديمة والآخر على أفق دبي الحديثة. ويجسد ذلك منظورنا المزدوج: ربط أنظمة النفايات القائمة ببنية دائرية قابلة للقياس مع الحفاظ على السياق الإنساني."),
    },
    {
      name: t("Museum of the Future", "متحف المستقبل"),
      area: t("Sheikh Zayed Road", "شارع الشيخ زايد"),
      stats: [["77 m", t("height", "الارتفاع")], ["7", t("floors", "الطوابق")], ["2022", t("opened", "الافتتاح")]] as [string, string][],
      text: t("A calligraphy-wrapped steel ring with no columns inside, where the windows become part of the Arabic script. MPRO9 carries that future-facing spirit into environmental intelligence, turning facility data into clearer climate decisions.", "حلقة فولاذية مكسوة بالخط العربي، بلا أعمدة داخلية، وتتحول النوافذ فيها إلى امتداد للنص العربي. وتحمل إم برو 9 هذه الروح المستقبلية إلى الذكاء البيئي لتحويل بيانات المنشآت إلى قرارات مناخية أوضح."),
    },
    {
      name: t("Burj Khalifa", "برج خليفة"),
      area: t("Downtown Dubai", "وسط مدينة دبي"),
      stats: [["828 m", t("height", "الارتفاع")], ["163", t("floors", "الطوابق")], ["2010", t("opened", "الافتتاح")]] as [string, string][],
      text: t("A stepped three-wing tower whose spiralling outline rises from a precise structural rhythm. Our work applies the same discipline to carbon and resource systems: establish a baseline, measure performance, then improve it with evidence.", "برج مؤلف من ثلاثة أجنحة متدرجة، يرتفع بخط حلزوني ناتج عن إيقاع إنشائي دقيق. ونطبق الانضباط نفسه على أنظمة الكربون والموارد: نحدد خط الأساس، نقيس الأداء، ثم نحسنه بالأدلة."),
    },
    {
      name: t("Burj Al Arab", "برج العرب"),
      area: t("Jumeirah", "جميرا"),
      stats: [["321 m", t("height", "الارتفاع")], ["280 m", t("offshore", "بعيداً عن الشاطئ")], ["1999", t("opened", "الافتتاح")]] as [string, string][],
      text: t("A sail-shaped landmark on its own island, connected to the beach by a private bridge. It prompts the same question behind our resilient infrastructure work: how can isolated assets remain efficient, accountable, and connected to their wider environment?", "معلم على شكل شراع فوق جزيرته الخاصة، يتصل بالشاطئ عبر جسر خاص. ويطرح السؤال نفسه الذي يقود عملنا في البنية التحتية المرنة: كيف تبقى الأصول المنعزلة فعالة وقابلة للمساءلة ومرتبطة ببيئتها الأوسع؟"),
    },
    {
      name: t("Ain Dubai", "عين دبي"),
      area: t("Bluewaters Island", "جزيرة بلوواترز"),
      stats: [["250 m", t("height", "الارتفاع")], ["48", t("cabins", "الكبائن")], ["2021", t("opened", "الافتتاح")]] as [string, string][],
      text: t("A monumental observation wheel standing off the Marina coast on Bluewaters Island. Its network of spokes is a reminder of our approach: connect people, operations, and environmental evidence so better decisions can travel through the whole system.", "عجلة مشاهدة ضخمة تقف قبالة ساحل المارينا في جزيرة بلوواترز. وتذكرنا شبكة أذرعها بمنهجنا: ربط الناس والعمليات والأدلة البيئية حتى تنتقل القرارات الأفضل عبر النظام بأكمله."),
    },
  ];

  return (
    <div className={styles.page}>
      {}
        <section id="company-overview" ref={heroRef} className={`${styles.hero} relative flex w-full items-center justify-start overflow-hidden px-6 py-28 text-left lg:px-[7vw]`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 72% 68%, rgba(246,196,83,0.14) 0%, transparent 28%), radial-gradient(circle at 28% 74%, rgba(23,56,74,0.72) 0%, transparent 56%)",
          }}
        />
        <div ref={openingRef} className="relative z-10 mx-0 max-w-4xl">
          <span className={`${styles.heroBadge} inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-md`}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
            {t("About Us", "من نحن")}
          </span>
          <h1 className={`${styles.heroTitle} display mt-6 text-[clamp(2.25rem,5vw,4.35rem)] leading-[1.06]`}>
            {t("Engineering the Future of Circular Economy", "هندسة مستقبل الاقتصاد الدائري")}
          </h1>
          <p className={`${styles.heroText} mt-6 max-w-2xl text-base leading-relaxed sm:text-lg`}>
            {t(
              "M PRO9 FZCO is a Dubai-based company combining climate technology, sustainability consulting and waste management solutions to help governments and organisations achieve their environmental, climate and sustainable development objectives.",
              "إم برو 9 (M PRO9 FZCO) شركة مقرها دبي تجمع بين تقنيات المناخ واستشارات الاستدامة وحلول إدارة النفايات لمساعدة الحكومات والمؤسسات على تحقيق أهدافها البيئية والمناخية والتنموية."
            )}
          </p>
        </div>
        <div ref={heroTransitionRef} className={styles.heroTransition} aria-hidden="true">
          <span>ENTER THE DUBAI CORRIDOR</span>
          <i />
          <b><em /><em /><em /></b>
        </div>
      </section>

      {}
      <DubaiRide
        content={dubaiRideContent}
        labels={{
          eyebrow: t("MPRO9 / Dubai", "إم برو 9 / دبي"),
          title: t("Dubai,", "دبي،"),
          titleAccent: t("in one ride.", "في رحلة واحدة."),
          intro: t("Five landmarks along one connected corridor. Scroll to drive the train through Dubai's architectural language.", "خمسة معالم على امتداد ممر متصل. مرّر لقيادة القطار عبر لغة دبي المعمارية."),
          hint: t("Scroll to depart", "مرّر للانطلاق"),
          board: t("Connected corridor", "الممر المتصل"),
          nextStop: t("Next stop", "المحطة التالية"),
          speed: t("Speed", "السرعة"),
          distance: t("Distance", "المسافة"),
          endOfLine: t("End of line", "نهاية الخط"),
          stop: t("Stop", "المحطة"),
          sceneLabel: t("Animated wireframe model of a train passing five Dubai landmarks", "نموذج شبكي متحرك لقطار يمر عبر خمسة معالم في دبي"),
        }}
        exitColor="linear-gradient(180deg, #08090d 0%, #08090d 14%, rgba(8,9,13,0.92) 26%, rgba(8,9,13,0.35) 46%, rgba(8,9,13,0) 68%), linear-gradient(135deg, #fff9e9 0%, #f3f8f2 45%, #e8eef9 100%)"
        dir={lang === "ar" ? "rtl" : "ltr"}
      />

      <section
        id="mission-vision"
        ref={missionTrackRef}
        aria-label={t("Our mission and vision", "رسالتنا ورؤيتنا")}
        className={`${styles.missionSequence} ${reducedMotion ? styles.missionSequenceStatic : ""}`}
      >
        <div className={`${styles.missionVision} ${reducedMotion ? styles.missionStageStatic : styles.missionStage}`}>
          <div ref={missionBridgeRef} className={styles.missionBridge} aria-hidden="true">
            <span className={styles.missionBridgeLine} />
            <span className={styles.missionBridgeLabel}>{t("MPRO9 · MISSION & VISION", "إم برو 9 · رسالتنا ورؤيتنا")}</span>
            <span className={styles.missionBridgeLine} />
          </div>

          <div className={reducedMotion ? styles.missionSlideStatic : styles.missionSlide}>
            <div ref={missionRef} className={`${styles.missionPanel} relative overflow-hidden rounded-3xl border`}>
              <svg
                viewBox="0 0 600 240"
                className={`${styles.missionRings} pointer-events-none absolute inset-0 h-full w-full`}
                aria-hidden="true"
              >
                <circle cx="300" cy="120" r="95" fill="none" stroke="#D99A2B" strokeWidth="1" strokeDasharray="8 6" className="spin" />
                <circle cx="300" cy="120" r="150" fill="none" stroke="#E0A63A" strokeWidth="1" strokeDasharray="4 8" />
              </svg>

              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <span className={`${styles.missionKicker} inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest`}>
                  <span className={`${styles.missionDot} h-2 w-2 rounded-full`} aria-hidden="true" />
                  {t("Our Mission", "رسالتنا")}
                </span>
                <H className={`${styles.missionTitle} h2 mt-3`}>
                  {t(
                    "Turning Waste into Measurable Environmental, Economic and Climate Value",
                    "تحويل النفايات إلى قيمة بيئية واقتصادية ومناخية قابلة للقياس"
                  )}
                </H>
                <p className={`${styles.missionCopy} mt-5 text-base leading-relaxed sm:text-lg`}>
                  {t(
                    "We empower governments, municipalities and organisations to transform waste into measurable environmental, economic and climate value through intelligent technology, sustainability consulting and circular economy solutions.",
                    "نمكّن الحكومات والبلديات والمؤسسات من تحويل النفايات إلى قيمة بيئية واقتصادية ومناخية قابلة للقياس عبر التقنية الذكية واستشارات الاستدامة وحلول الاقتصاد الدائري."
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className={reducedMotion ? styles.missionSlideStatic : styles.missionSlide}>
            <div ref={visionPanelRef} className={`${styles.visionPanel} rounded-3xl border`}>
              <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
                <div>
                  <span className={`${styles.visionKicker} inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest`}>
                    <span className={`${styles.visionDot} h-2 w-2 rounded-full`} aria-hidden="true" />
                    {t("Our Vision", "رؤيتنا")}
                  </span>
                  <p className={`${styles.visionTitle} display mt-4 text-2xl leading-snug sm:text-3xl lg:text-4xl`}>
                    {t(
                      "To be a trusted partner in the transition to a circular, low-carbon economy across the UAE, the GCC and global markets.",
                      "أن نكون شريكاً موثوقاً في التحول نحو اقتصاد دائري منخفض الكربون في الإمارات والخليج والأسواق العالمية."
                    )}
                  </p>
                </div>
                <div className={`${styles.visionMeta} space-y-3 rounded-2xl border p-5 text-xs`}>
                  <div className="flex items-center justify-between">
                    <span>{t("Global HQ", "المقر العالمي")}</span>
                    <span className={`${styles.visionMetaValue} font-semibold`}>{t("Dubai, UAE", "دبي، الإمارات")}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{t("Engineering Hub", "مركز الهندسة")}</span>
                    <span className={`${styles.visionMetaAccent} font-semibold`}>{t("Mysuru, India", "ميسور، الهند")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <Section id="who-we-are" tone="paper" className={styles.capabilities}>
        <div ref={capsWrapRef}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <span className={`${styles.sectionKicker} text-xs font-bold uppercase tracking-widest`}>
              {t("Who We Are", "من نحن")}
            </span>
            <H className="h2 mt-2 !text-[clamp(1.65rem,3.25vw,3rem)]">
              {t("Six Capabilities in One Partner", "ست قدرات متكاملة في شريك واحد")}
            </H>
          </div>
          <p className={`${styles.sectionCopy} text-sm leading-relaxed md:text-base`}>
            {t(
              "Each capability enters from a distinct spatial direction before uniting into one connected six-part formation.",
              "تظهر كل قدرة من اتجاه مكاني مميز قبل أن تتحد في منظومة متكاملة من ستة أجزاء."
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map((cap, idx) => {
              const on = activeCap === idx;
              return (
                <button
                  key={cap.num}
                  ref={(el) => {
                    capCardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveCap(idx)}
                  aria-pressed={on}
                  aria-controls="about-capability-detail"
                  className={`${styles.capCard} flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-200`}
                >
                  <span className="font-mono text-xs font-bold" style={{ color: on ? "#BDE7F8" : "#28604E" }}>
                    {cap.num}
                  </span>
                  <span className="display mt-3 text-base text-paper sm:text-lg">{cap.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id="about-capability-detail"
            aria-live="polite"
            className={`${styles.capDetail} flex flex-col justify-between rounded-2xl border p-7 sm:p-9`}
            style={{ borderColor: `${capabilities[activeCap].accent}55` }}
          >
            <div className={`${styles.capabilityVisual} !p-0`} data-visual={capabilities[activeCap].num}>
              <img
                src={capabilities[activeCap].image}
                alt={capabilities[activeCap].title}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111e]/85 via-transparent to-transparent" aria-hidden="true" />
              <span className="relative z-10 self-end justify-self-start px-4 pb-3 font-mono text-xs font-bold tracking-[0.14em] text-white drop-shadow-lg">
                {capabilities[activeCap].visual}
              </span>
            </div>
            <div>
              <span
                className="inline-flex rounded-full px-3 py-0.5 font-mono text-xs font-bold text-ink"
                style={{ backgroundColor: capabilities[activeCap].accent }}
              >
                {capabilities[activeCap].num} / 06
              </span>
              <h3 className="display mt-4 text-2xl text-white sm:text-3xl">
                {capabilities[activeCap].title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-silver">
                {capabilities[activeCap].detail}
              </p>
            </div>
            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-silver">
              {t("Integrated under M PRO9 FZCO — Dubai, UAE", "متكاملة ضمن منظومة M PRO9 FZCO — دبي، الإمارات")}
            </div>
          </div>
        </div>
        </div>
      </Section>

      {}
      <Section id="leadership-team" tone="paper" className={styles.leadership}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              {t("Leadership", "القيادة")}
            </span>
            <H className="h2 mt-2">{t("Leadership Team", "فريق القيادة")}</H>
          </div>
          <p className="max-w-md text-xs text-ink/65">
            {t(
              "Five leaders connecting circular economy strategy, business delivery, technology and sustainability expertise.",
              "خمسة قادة يربطون بين استراتيجية الاقتصاد الدائري وتنفيذ الأعمال والتقنية وخبرة الاستدامة."
            )}
          </p>
        </div>

        <ul ref={leadershipWrapRef} className="mt-10 grid w-full gap-3 md:grid-cols-5">
          {leaders.map(([en, ar, role, bio, image], idx) => (
            <li
              key={en}
              ref={(el) => {
                leaderRefs.current[idx] = el;
              }}
              className="surface-card group p-3 transition-all hover:-translate-y-0.5"
            >
              <div className="relative aspect-[5/6] overflow-hidden rounded-xl bg-sage">
                <img src={image} alt={t(`${en} portrait`, `صورة ${ar}`)} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <h3 className="mt-3 text-base font-bold tracking-tight text-ink">{lang === "ar" ? ar : en}</h3>
              <p className="mt-0.5 text-xs font-semibold text-mproblue">{role[lang]}</p>
              <p className="mt-2 text-xs leading-relaxed text-ink/70">{bio[lang]}</p>
            </li>
          ))}
        </ul>

        {}
        <div className="mt-14 grid gap-6 border-t border-black/10 pt-12 lg:grid-cols-2">
          <div className="surface-card p-6">
            <span className="inline-flex rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-semibold text-forest">
              {t("Global Headquarters", "المقر الرئيسي العالمي")}
            </span>
            <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">{t("Dubai, UAE", "دبي، الإمارات")}</h3>
            <p className="mt-2 text-sm text-ink/75">{contact.dubai[lang]}</p>
          </div>
          <div className="surface-card p-6">
            <span className="inline-flex rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
              {t("Engineering & Operations Hub", "مركز الهندسة والعمليات")}
            </span>
            <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">{t("Mysuru, India", "ميسور، الهند")}</h3>
            <p className="mt-2 text-sm text-ink/75">{contact.mysuru[lang]}</p>
          </div>
        </div>
      </Section>

      {}
      <Section id="impact-insights" tone="sand" className={styles.enquiry}>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
          <div className={styles.enquiryCopy}>
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              {t("Direct Enquiry", "استفسار مباشر")}
            </span>
            <H className="h2 mt-2 !text-[clamp(1.55rem,2.9vw,2.55rem)]">
              {t("Let's Build a More Sustainable Future", "لنبني معاً مستقبلاً أكثر استدامة")}
            </H>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              {t(
                "Tell us about your organisation, environmental objectives or sustainability challenges.",
                "أخبرنا عن مؤسستك وأهدافك البيئية أو تحديات الاستدامة لديك."
              )}
            </p>
          </div>

          <form noValidate onSubmit={submitAboutForm} className="surface-card relative p-7 sm:p-10">
            <Fields defs={aboutFormDefs} v={v} errors={errors} set={(k, x) => setV((o) => ({ ...o, [k]: x }))} />
            <Honeypot />
            <button
              disabled={state === "sending" || state === "sent"}
              className="btn btn-emerald mt-8 disabled:opacity-50"
            >
              {t("Start a Conversation", "ابدأ محادثة")}
            </button>
            <p role="status" className="mt-4 text-sm font-semibold text-forest">
              {message}
            </p>
          </form>
        </div>
      </Section>

      {}
      <div className={styles.ctaWrap}>
        <Cta
          title={t(
            "Let's Create Measurable Environmental and Economic Value Together",
            "لنصنع معاً قيمة بيئية واقتصادية قابلة للقياس"
          )}
          sub={t(
            "Speak with our team about your waste, sustainability and Net Zero challenges.",
            "تحدث مع فريقنا حول تحديات النفايات والاستدامة والحياد الصفري."
          )}
          label={t("Schedule a Consultation", "حدد موعداً لاستشارة")}
          href="/contact?subject=consultation"
        />
      </div>
    </div>
  );
}
