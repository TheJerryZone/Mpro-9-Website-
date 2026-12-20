"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang, useT } from "../lib/i18n";

const LAST_FRAME = 719;
const FADE_START = 660;
const FADE_END = 690;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (n: number, start: number, end: number) => {
  const t = clamp((n - start) / (end - start));
  return t * t * (3 - 2 * t);
};

const TECHNOLOGY: [string, string] = [
  "We unite industrial automation, robotics, optical vision AI, and operational software for governments and enterprises.",
  "نجمع بين الأتمتة الصناعية والروبوتات ورؤية الذكاء الاصطناعي والبرمجيات التشغيلية للحكومات والمؤسسات.",
];

const ARRIVAL_END = 165;
const ARRIVAL_RATE = 0.75;
const HANDOFF_END = 243;

export default function HeroPalms() {
  const t = useT();
  const { lang } = useLang();
  const isAr = lang === "ar";

  const journeyRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLDivElement>(null);
  const purposeRef = useRef<HTMLDivElement>(null);
  const purposePRef = useRef<HTMLParagraphElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const p = purposePRef.current;
    const words: HTMLSpanElement[] = [];
    if (p) {
      words.push(
        ...p.textContent!.split(" ").map((w) => {
          const el = document.createElement("span");
          el.textContent = w;
          return el;
        })
      );
      p.replaceChildren(...words.flatMap((w) => [w, " "]));
    }
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const landscape = matchMedia("(min-aspect-ratio: 3/2)");
    const journey = journeyRef.current!;
    const film = filmRef.current!;
    const video = videoRef.current!;
    const screen = film.parentElement!;
    const layers = [openingRef.current!, valueRef.current!, purposeRef.current!];
    let played = 0;
    let arriving = false;
    let arrivalDone = false;
    let archiveOn = false;
    let desiredFrame = 0;
    let sentFrame = -1;
    let current = 0;
    let target = 0;
    let active = false;
    let lastTime = 0;

    const seek = () => {
      if (arriving || video.readyState < 1 || video.seeking || sentFrame === desiredFrame) return;
      video.currentTime = (desiredFrame + 0.25) / 24;
      sentFrame = desiredFrame;
    };
    const chooseFraming = () => {
      const view = landscape.matches ? "wide" : "portrait";
      sentFrame = -1;
      video.poster = `/hero/${view}.jpg`;
      video.src = `/hero/${view}.mp4`;
      if (arriving) {
        stopArrival();
        startArrival();
      }
    };
    const followArrival = () => {
      if (!arriving) return;
      played = Math.min(ARRIVAL_END, video.currentTime * 24);
      if (played >= ARRIVAL_END) stopArrival();
      else requestAnimationFrame(followArrival);
    };
    const stopArrival = () => {
      if (!arriving) return;
      arriving = false;
      arrivalDone = true;
      video.pause();
      sentFrame = Math.round(played);
      readScroll();
    };
    const startArrival = () => {
      if (arriving || arrivalDone || mq.matches || target > 0.5) return;
      arriving = true;
      video.playbackRate = ARRIVAL_RATE;
      video.currentTime = played / 24;
      video
        .play()
        .then(() => requestAnimationFrame(followArrival))
        .catch(() => {
          arriving = false;
          arrivalDone = true;
        });
    };
    const gated = () => document.documentElement.classList.contains("mpro9-gate");
    const tryArrival = (event?: Event) => {
      if (!event && gated()) return;
      if (video.readyState >= 3) startArrival();
      else video.addEventListener("canplay", startArrival, { once: true });
    };
    const display = (layer: HTMLElement, enter: number, leave: number) => {
      layer.style.opacity = String(enter * (1 - leave));
      const offset = mq.matches ? 0 : (1 - enter - leave) * 2.3;
      (layer.firstElementChild as HTMLElement).style.transform = `translateY(${offset}vh)`;
    };
    const draw = (n: number) => {
      display(layers[0], 1, ramp(n, 43, 72));
      display(layers[1], ramp(n, 167, 186), ramp(n, 221, 243));
      display(layers[2], ramp(n, 497, 515), ramp(n, 636, 662));
      if (n >= 497 && n <= 662) {
        words.forEach((word, i) => {
          const start = 516 + (i / (words.length - 1)) * 80;
          word.style.opacity = String(0.2 + 0.8 * ramp(n, start, start + 7));
        });
      }
      const whiteOut = ramp(n, FADE_START, FADE_END);
      film.style.opacity = String(1 - whiteOut);
      const on = whiteOut > 0.45;
      if (on !== archiveOn) {
        archiveOn = on;
        window.dispatchEvent(new Event(on ? "mpro9-archive-ui-on" : "mpro9-archive-ui-off"));
      }
      const still = n < 172 ? 0 : n < 286 ? 210 : n < 470 ? 425 : 557;
      const frame = n >= HANDOFF_END ? n : played + (n / HANDOFF_END) * (HANDOFF_END - played);
      desiredFrame = mq.matches ? still : Math.min(Math.round(frame), FADE_START);
      seek();
    };
    const tick = (now: number) => {
      const elapsed = Math.min(60, now - lastTime);
      lastTime = now;
      current += (target - current) * (mq.matches ? 1 : 1 - Math.exp(-elapsed / 78));
      if (Math.abs(target - current) < 0.04) current = target;
      draw(current);
      active = current !== target;
      if (active) requestAnimationFrame(tick);
    };
    const scrollRange = () => Math.max(1, journey.offsetHeight - screen.offsetHeight);
    const readScroll = () => {
      target = clamp(-journey.getBoundingClientRect().top / scrollRange()) * LAST_FRAME;
      if (arriving && target > 0.5) stopArrival();
      if (active) return;
      active = true;
      lastTime = performance.now();
      requestAnimationFrame(tick);
    };
    let viewportWidth = window.innerWidth;
    const onResize = () => {
      if (viewportWidth !== window.innerWidth && target > 0 && target < LAST_FRAME) {
        const start = window.scrollY + journey.getBoundingClientRect().top;
        window.scrollTo({ top: start + (target / LAST_FRAME) * scrollRange(), behavior: "instant" });
      }
      viewportWidth = window.innerWidth;
      readScroll();
    };
    const onMedia = () => {
      setReduced(mq.matches);
      readScroll();
    };
    video.addEventListener("loadedmetadata", seek);
    video.addEventListener("seeked", seek);
    landscape.addEventListener("change", chooseFraming);
    window.addEventListener("resize", onResize);
    window.addEventListener("pageshow", readScroll);
    window.addEventListener("scroll", readScroll, { passive: true });
    mq.addEventListener("change", onMedia);
    window.addEventListener("mpro9-entrance-done", tryArrival);
    chooseFraming();
    readScroll();
    tryArrival();
    return () => {
      if (archiveOn) window.dispatchEvent(new Event("mpro9-archive-ui-off"));
      video.removeEventListener("loadedmetadata", seek);
      video.removeEventListener("seeked", seek);
      landscape.removeEventListener("change", chooseFraming);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pageshow", readScroll);
      window.removeEventListener("scroll", readScroll);
      mq.removeEventListener("change", onMedia);
      window.removeEventListener("mpro9-entrance-done", tryArrival);
      video.removeEventListener("canplay", startArrival);
      arriving = false;
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [isAr, lang]);

  return (
    <section
      ref={journeyRef}
      className="hjp-journey"
      style={{ height: reduced ? "555svh" : "1073svh" }}
      aria-label="MPRO 9"
    >
      <div className="hjp-screen">
        <div ref={filmRef} className="hjp-film">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            aria-label={t(
              "An MPRO 9 collection truck travels along the waterfront. The camera passes between the seats of its wireframe cab as the scene fades to white.",
              "شاحنة جمع تابعة لـ MPRO 9 تسير على الواجهة البحرية، وتمر الكاميرا بين مقاعد مقصورتها الشبكية بينما يتلاشى المشهد إلى الأبيض."
            )}
          />
        </div>
        <div ref={openingRef} className="hjp-layer hjp-opening">
          <div className="hjp-copy">
            <div className="hjp-brand"><i aria-hidden="true" />MPRO9</div>
            <h1>
              {isAr ? (
                <><span className="hjp-c1">هندسة</span> <br /><span className="hjp-c2">مستقبل دائري</span></>
              ) : (
                <><span className="hjp-c1">Engineering a</span> <br /><span className="hjp-c2">Circular</span> <span className="hjp-c3">Future</span></>
              )}
            </h1>
            <div className="hjp-actions">
              <Link href="/services/sustainability-solutions" className="hjp-btn hjp-btn--primary">{t("Explore Solutions", "استكشف الحلول")}</Link>
              <Link href="/projects" className="hjp-btn hjp-btn--ghost">{t("See Our Work", "شاهد أعمالنا")}</Link>
            </div>
          </div>
        </div>
        <div ref={valueRef} className="hjp-layer hjp-value">
          <p className="hjp-copy">
            {isAr ? (
              <><span className="hjp-c2">تحويل النفايات</span> <br /><span className="hjp-c1">إلى قيمة بيئية</span> <br /><span className="hjp-c3">واقتصادية.</span></>
            ) : (
              <><span className="hjp-c1">Turning Waste</span> <br /><span className="hjp-c2">into Environmental</span> <br /><span className="hjp-c3">and Economic Value.</span></>
            )}
          </p>
        </div>
        <div ref={purposeRef} className="hjp-layer hjp-purpose">
          <div className="hjp-copy">
            <p ref={purposePRef}>{TECHNOLOGY[isAr ? 1 : 0]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
