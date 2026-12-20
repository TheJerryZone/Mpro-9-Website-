"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useT } from "../../lib/i18n";

export default function TransparentReveal() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const paragraph = t(
    "We believe the future of sustainability depends on connecting intelligent engineering, environmental responsibility and advanced technology. Through circular economy solutions, digital intelligence and innovative infrastructure, we transform environmental challenges into measurable opportunities.",
    "نؤمن بأن مستقبل الاستدامة يعتمد على ربط الهندسة الذكية بالمسؤولية البيئية والتقنية المتقدمة. ومن خلال حلول الاقتصاد الدائري والذكاء الرقمي والبنية التحتية المبتكرة، نحوّل التحديات البيئية إلى فرص قابلة للقياس."
  );

  const words = paragraph.split(" ");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wordRefs.current.forEach((span) => {
        if (span) span.style.color = "#000000";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const targets = wordRefs.current.filter((w): w is HTMLSpanElement => Boolean(w));
      gsap.fromTo(
        targets,
        { color: "rgba(10, 13, 18, 0.16)" },
        {
          color: "#0A0D12",
          ease: "none",
          stagger: 0.04,
          duration: 0.2,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 48%",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [paragraph]);

  return (
    <section
      id="engineering-purpose"
      ref={sectionRef}
      className="on-light relative z-[1] -mt-[34svh] bg-[#FAF9F6] py-24 text-black lg:py-36"
    >
      <div className="wrap mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center justify-center gap-2 text-xs font-bold tracking-[0.08em] text-forest">
          <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
          {t("ENGINEERING PURPOSE", "هدفنا الهندسي")}
        </span>

        <p
          key={paragraph}
          className="mx-auto mt-8 max-w-4xl select-text text-[clamp(1.35rem,2.7vw,2.35rem)] font-semibold leading-[1.38] tracking-[-0.02em]"
        >
          {words.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
              style={{ color: "rgba(10, 13, 18, 0.16)" }}
              className="inline"
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
