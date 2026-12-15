"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../lib/i18n";
import { contact, featured, projects, solutions } from "../lib/content";
import { serviceHref } from "../lib/service-navigation";

type Topic =
  | "greeting"
  | "about"
  | "services"
  | `service-${number}`
  | "technology"
  | "projects"
  | "credits"
  | "contact"
  | "consult"
  | "fallback"
  | "end";

const MAX_QUESTIONS = 5;
const MAX_CHARS = 120;
const ENDED_KEY = "mpro9-chat-ended";

type Msg = { id: number; role: "bot" | "user"; topic?: Topic; text?: string };

const serviceIndexById = (id: string) => solutions.findIndex((s) => s.id === id);
const CREDITS_INDEX = serviceIndexById("environmental-carbon-credits");

const SERVICE_KEYWORDS: [string, RegExp][] = [
  ["municipal-sustainability", /municipal|\bcity\b|\bcities\b|بلدي/i],
  ["corporate-net-zero", /net ?zero|decarbon|emission|corporate|انبعاث|الحياد/i],
  ["epr", /\bepr\b|producer|packaging|plastic|منتج|بلاستيك/i],
  ["esg-reporting", /\besg\b|\bcsr\b|report|تقرير|تقارير/i],
  ["smart-waste-tech", /smart|\bbins?\b|fleet|truck|weighbridge|ذكي|أسطول/i],
  ["sustainable-infrastructure", /infrastructure|\bmrf\b|robot|recycling plant|بنية/i],
];

const RULES: [Topic | `service:${string}`, RegExp][] = [
  ["credits", /carbon|credit|offset|كربون|أرصدة|رصيد/i],
  ...SERVICE_KEYWORDS.map(([id, re]) => [`service:${id}`, re] as [`service:${string}`, RegExp]),
  ["technology", /wastraq|karbantraq|watraq|platform|software|technology|\bapps?\b|تقنية|منصة|برنامج/i],
  ["projects", /project|case stud|\bwork\b|portfolio|مشروع|مشاريع/i],
  ["consult", /consult|\bbook|meeting|quote|price|\bcosts?\b|proposal|استشارة|حجز|سعر|عرض سعر/i],
  ["contact", /contact|e-?mail|phone|\bcall\b|whatsapp|address|location|office|dubai|india|mysuru|تواصل|هاتف|بريد|عنوان|موقع|دبي|الهند/i],
  ["services", /service|solution|offer|help|خدمة|خدمات|حلول/i],
  ["about", /about|\bwho\b|company|mission|vision|mpro|من أنتم|(^|\s)عن(\s|$)|رؤية|رسالة/i],
];

function matchTopic(q: string): Topic {
  const s = q.toLowerCase().trim();
  for (const [key, re] of RULES) {
    if (re.test(s)) {
      if (key.startsWith("service:")) {
        const i = serviceIndexById(key.slice(8));
        if (i >= 0) return `service-${i}`;
        continue;
      }
      return key as Topic;
    }
  }
  return "fallback";
}

function ChatIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4V2.8" />
      <circle cx="12" cy="2.2" r="0.8" fill="currentColor" stroke="none" />
      <rect x="4" y="6" width="16" height="12" rx="3.5" />
      <circle cx="9" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="11.5" r="1.1" fill="currentColor" stroke="none" />
      <path d="M10 15h4" />
      <path d="M2.2 10.5H4M2.2 13.5H4M20 10.5h1.8M20 13.5h1.8" />
      <path d="M10.5 18v2.5h3V18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export default function Chatbot() {
  const t = useT();
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const idRef = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [ended, setEnded] = useState(false);

  const asked = msgs.filter((m) => m.role === "user");
  const remaining = Math.max(0, MAX_QUESTIONS - asked.length);
  const locked = ended || typing || remaining === 0;

  useEffect(() => {
    if (sessionStorage.getItem(ENDED_KEY)) setEnded(true);
  }, []);

  const nextId = () => ++idRef.current;
  const push = (msg: Omit<Msg, "id">) => setMsgs((m) => [...m, { ...msg, id: nextId() }]);
  const pushAnswer = (topic: Topic, last: boolean) => {
    const finish = () => {
      push({ role: "bot", topic });
      if (last) {
        push({ role: "bot", topic: "end" });
        setEnded(true);
        sessionStorage.setItem(ENDED_KEY, "1");
      }
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      finish();
    }, 450);
  };

  const openPanel = () => {
    setOpen(true);
    setMsgs((m) => (m.length ? m : [{ id: nextId(), role: "bot", topic: ended ? "end" : "greeting" }]));
    if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => inputRef.current?.focus(), 260);
  };
  const closePanel = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  const choose = (topic: Topic) => {
    if (locked) return;
    push({ role: "user", topic });
    pushAnswer(topic, remaining === 1);
  };

  const send = () => {
    const q = input.trim().slice(0, MAX_CHARS);
    if (!q || locked) return;
    setInput("");
    push({ role: "user", text: q });
    pushAnswer(matchTopic(q), remaining === 1);
  };

  const chips: { topic: Topic; label: string }[] = [
    { topic: "about", label: t("About MPRO 9", "عن MPRO 9") },
    { topic: "services", label: t("Our services", "خدماتنا") },
    { topic: "technology", label: t("Technology & platforms", "التقنية والمنصات") },
    { topic: "projects", label: t("Projects", "المشاريع") },
    { topic: "credits", label: t("Carbon credits", "أرصدة الكربون") },
    { topic: "contact", label: t("Contact & locations", "التواصل والمواقع") },
    { topic: "consult", label: t("Book a consultation", "احجز استشارة") },
  ];
  const chipLabel = (topic: Topic) => chips.find((c) => c.topic === topic)?.label ?? "";
  const askedTopics = new Set(msgs.filter((m, i) => m.role === "bot" && i > 0 && msgs[i - 1].role === "user").map((m) => m.topic));
  const openChips = chips.filter((c) => !askedTopics.has(c.topic));

  const linkPill =
    "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:border-orange hover:text-orange";
  const whatsapp = contact.social.find(([name]) => name === "WhatsApp")?.[1] ?? "#";

  const BotBody = ({ topic }: { topic: Topic }) => {
    const links = (children: React.ReactNode) => <div className="mt-2.5 flex flex-wrap gap-2">{children}</div>;
    switch (topic) {
      case "greeting":
        return <p>{t("Hi! I'm the MPRO 9 assistant. What would you like to know?", "مرحباً! أنا مساعد MPRO 9. بماذا يمكنني مساعدتك؟")}</p>;
      case "about":
        return (
          <div>
            <p className="font-semibold">{t("Turning Waste into Measurable Environmental, Economic and Climate Value", "تحويل النفايات إلى قيمة بيئية واقتصادية ومناخية قابلة للقياس")}</p>
            <p className="mt-1.5">{t("We empower governments, municipalities and organisations to transform waste into measurable environmental, economic and climate value through intelligent technology, sustainability consulting and circular economy solutions.", "نمكّن الحكومات والبلديات والمؤسسات من تحويل النفايات إلى قيمة بيئية واقتصادية ومناخية قابلة للقياس عبر التقنية الذكية واستشارات الاستدامة وحلول الاقتصاد الدائري.")}</p>
            <p className="mt-1.5">{t("Vision: To be a trusted partner in the transition to a circular, low-carbon economy across the UAE, the GCC and global markets.", "رؤيتنا: أن نكون شريكاً موثوقاً في التحول نحو اقتصاد دائري منخفض الكربون في الإمارات والخليج والأسواق العالمية.")}</p>
            {links(<Link className={linkPill} href="/about">{t("About us", "من نحن")}</Link>)}
          </div>
        );
      case "services":
        return (
          <div>
            <p>{t("We offer seven integrated sustainability solutions:", "نقدّم سبعة حلول استدامة متكاملة:")}</p>
            <ul className="mt-1.5 grid gap-1">
              {solutions.map((s, i) => (
                <li key={s.id}>
                  <Link className="text-orange hover:underline" href={serviceHref(i)}>
                    {s.num}. {s.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
            {links(<Link className={linkPill} href="/services">{t("All services", "جميع الخدمات")}</Link>)}
          </div>
        );
      case "technology": {
        const ids = ["wastraq", "karbantraq", "watraq"];
        const list = ids.map((id) => projects.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
        return (
          <div>
            <p>{t("Our digital platforms connect waste, water and carbon data:", "تربط منصاتنا الرقمية بيانات النفايات والمياه والكربون:")}</p>
            <ul className="mt-1.5 grid gap-1">
              {list.map((p) => (
                <li key={p.id}>
                  <span className="font-semibold">{p.name}</span> — {p.kind[lang]}
                </li>
              ))}
            </ul>
            {links(<Link className={linkPill} href="/services/technology-innovation">{t("Technology & Innovation", "التقنية والابتكار")}</Link>)}
          </div>
        );
      }
      case "projects": {
        const list = featured.map((id) => projects.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
        return (
          <div>
            <p>{t("Some of our featured work:", "من أبرز أعمالنا:")}</p>
            <ul className="mt-1.5 grid gap-1">
              {list.map((p) => (
                <li key={p.id}>
                  <span className="font-semibold">{p.name}</span> — {p.text[lang]}
                </li>
              ))}
            </ul>
            {links(<Link className={linkPill} href="/projects">{t("View projects", "عرض المشاريع")}</Link>)}
          </div>
        );
      }
      case "credits": {
        const s = solutions[CREDITS_INDEX];
        return (
          <div>
            <p>{s.summary[lang]}</p>
            <p className="mt-1.5 font-semibold">{t("Credit issuance is decided by independent registries and is never guaranteed.", "يعود قرار إصدار الأرصدة إلى سجلات مستقلة، ولا يمكن ضمانه أبداً.")}</p>
            {links(<Link className={linkPill} href={serviceHref(CREDITS_INDEX)}>{t("Learn more", "اعرف المزيد")}</Link>)}
          </div>
        );
      }
      case "contact":
        return (
          <div>
            <p className="grid gap-1">
              <span>
                {t("Email", "البريد")}:{" "}
                <a className="text-orange hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
              <span>
                {t("UAE", "الإمارات")}:{" "}
                <a className="text-orange hover:underline" dir="ltr" href={`tel:${contact.uae.replace(/\s/g, "")}`}>{contact.uae}</a>
              </span>
              {contact.india.map((n) => (
                <span key={n}>
                  {t("India", "الهند")}:{" "}
                  <a className="text-orange hover:underline" dir="ltr" href={`tel:${n.replace(/\s/g, "")}`}>{n}</a>
                </span>
              ))}
              <span>{t("Dubai", "دبي")}: {contact.dubai[lang]}</span>
              <span>{t("Mysuru", "ميسور")}: {contact.mysuru[lang]}</span>
            </p>
            {links(
              <>
                <a className={linkPill} href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <Link className={linkPill} href="/contact">{t("Contact page", "صفحة التواصل")}</Link>
              </>,
            )}
          </div>
        );
      case "consult":
        return (
          <div>
            <p>{t("Tell us about your waste streams or sustainability goals and our team will get back to you.", "أخبرنا عن مصادر النفايات لديك أو أهداف الاستدامة، وسيتواصل معك فريقنا.")}</p>
            {links(
              <Link className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:brightness-110" href="/contact?subject=consultation">
                {t("Book a consultation", "احجز استشارة")}
              </Link>,
            )}
          </div>
        );
      case "fallback":
        return (
          <div>
            <p>{t("Sorry, I don't have an answer for that yet. Choose a topic below, or contact our team directly.", "عذراً، لا تتوفر لدي إجابة لذلك بعد. اختر موضوعاً أدناه أو تواصل مع فريقنا مباشرة.")}</p>
            {links(
              <>
                <a className={linkPill} href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <Link className={linkPill} href="/contact">{t("Contact page", "صفحة التواصل")}</Link>
              </>,
            )}
          </div>
        );
      case "end":
        return (
          <div>
            <p className="font-semibold">{t("That's all the questions I can take in this chat.", "هذا كل ما يمكنني الإجابة عنه في هذه المحادثة.")}</p>
            <p className="mt-1.5">{t("For anything else, our team will be happy to help you directly.", "لأي استفسار آخر، يسعد فريقنا بمساعدتك مباشرة.")}</p>
            {links(
              <>
                <Link className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:brightness-110" href="/contact?subject=consultation">
                  {t("Book a consultation", "احجز استشارة")}
                </Link>
                <a className={linkPill} href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                <Link className={linkPill} href="/contact">{t("Contact page", "صفحة التواصل")}</Link>
              </>,
            )}
          </div>
        );
      default: {
        const m = /^service-(\d+)$/.exec(topic);
        if (m) {
          const i = Number(m[1]);
          const s = solutions[i];
          if (s) {
            return (
              <div>
                <p className="font-semibold">{s.title[lang]}</p>
                <p className="mt-1.5">{s.summary[lang]}</p>
                {links(<Link className={linkPill} href={serviceHref(i)}>{t("Learn more", "اعرف المزيد")}</Link>)}
              </div>
            );
          }
        }
        return null;
      }
    }
  };

  return (
    <div className="mpro9-chatbot fixed bottom-5 end-5 z-[90] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            id="mpro9-chat-panel"
            role="dialog"
            aria-label={t("MPRO 9 assistant", "مساعد MPRO 9")}
            className="flex h-[min(70vh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d12]/95 text-paper shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div>
                <p className="text-sm font-bold">MPRO 9</p>
                <p className="text-[11px] text-paper/60">
                  {ended || remaining === 0
                    ? t("Chat ended", "انتهت المحادثة")
                    : t(`${remaining} of ${MAX_QUESTIONS} questions left`, `تبقّى ${remaining} من ${MAX_QUESTIONS} أسئلة`)}
                </p>
              </div>
              <button
                type="button"
                onClick={closePanel}
                aria-label={t("Close chat", "إغلاق المحادثة")}
                className="grid h-9 w-9 place-items-center rounded-full text-paper/70 transition-colors hover:bg-white/10 hover:text-paper"
              >
                <CloseIcon />
              </button>
            </div>

            <div ref={listRef} data-lenis-prevent aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m) => (
                <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-ee-md bg-orange px-3.5 py-2.5 text-sm text-ink"
                        : "max-w-[85%] rounded-2xl rounded-es-md bg-white/[0.06] px-3.5 py-2.5 text-sm text-paper/90"
                    }
                  >
                    {m.role === "user" ? (m.topic ? chipLabel(m.topic) : m.text) : m.topic ? <BotBody topic={m.topic} /> : null}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-es-md bg-white/[0.06] px-4 py-3" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper/60" style={{ animationDelay: `${i * 160}ms` }} />
                    ))}
                  </div>
                </div>
              )}
              {!ended && remaining > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {openChips.map((c) => (
                    <button
                      key={c.topic}
                      type="button"
                      disabled={locked}
                      onClick={() => choose(c.topic)}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-paper/80 transition-colors hover:border-orange hover:text-orange disabled:opacity-50"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={MAX_CHARS}
                disabled={ended || remaining === 0}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder={ended || remaining === 0 ? t("This chat has ended", "انتهت هذه المحادثة") : t("Type your question…", "اكتب سؤالك…")}
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm text-paper placeholder:text-paper/40 focus:border-orange focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />
              <button
                type="button"
                onClick={send}
                disabled={locked || !input.trim()}
                aria-label={t("Send", "إرسال")}
                className="grid h-10 w-10 flex-none place-items-center rounded-full bg-orange text-ink transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100" aria-hidden="true">
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? closePanel() : openPanel())}
        aria-label={t("Chat with MPRO 9", "تحدث مع MPRO 9")}
        aria-expanded={open}
        aria-controls="mpro9-chat-panel"
        className="grid h-14 w-14 place-items-center rounded-full bg-orange text-ink shadow-[0_14px_30px_-10px_rgba(242,140,56,0.6)] transition-transform duration-300 hover:-translate-y-1"
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>
    </div>
  );
}
