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

const STREAMS: [string, string, string, string, string][] = [
  ["Organic", "to compost", "عضوي", "إلى سماد", "#69b85a"],
  ["Plastics", "to new products", "بلاستيك", "إلى منتجات جديدة", "#4c96ff"],
  ["Paper", "to fibre", "ورق", "إلى ألياف", "#f28c38"],
  ["Metals", "to raw metal", "معادن", "إلى معادن خام", "#c6cedb"],
];
const SORT_WIDE = [[19, 25], [15, 42], [15, 59], [19, 76]];
const SORT_TALL = [[27, 19], [73, 19], [27, 32], [73, 32]];
const SORT_IN = 176;
const SORT_OUT: [number, number] = [304, 326];

const ARRIVAL_END = 165;
const ARRIVAL_RATE = 0.75;
const HANDOFF_END = 243;
const SEQ_STEP = 2;
const SEQ_COUNT = 331;
const STILLS = [0, 210, 425, 557];
type Frame = ImageBitmap | HTMLImageElement;

export default function HeroPalms() {
  const t = useT();
  const { lang } = useLang();
  const isAr = lang === "ar";

  const journeyRef = useRef<HTMLElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLDivElement>(null);
  const purposeRef = useRef<HTMLDivElement>(null);
  const purposePRef = useRef<HTMLParagraphElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);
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
    const sort = sortRef.current!;
    const chips = Array.from(sort.querySelectorAll<HTMLElement>(".hjp-chip"));
    const links = Array.from(sort.querySelectorAll<HTMLElement>(".hjp-link"));
    const layoutSort = () => {
      const wide = landscape.matches;
      const from = wide ? [43, 49] : [50, 45];
      const w = sort.clientWidth / 100;
      const h = sort.clientHeight / 100;
      (wide ? SORT_WIDE : SORT_TALL).forEach(([x, y], i) => {
        chips[i].style.left = `${x}%`;
        chips[i].style.top = `${y}%`;
        const dx = (x - from[0]) * w;
        const dy = (y - from[1]) * h;
        const link = links[i];
        link.style.left = `${from[0]}%`;
        link.style.top = `${from[1]}%`;
        link.style.width = `${Math.hypot(dx, dy)}px`;
        link.style.rotate = `${Math.atan2(dy, dx)}rad`;
        link.style.setProperty("--len", `${Math.hypot(dx, dy)}px`);
      });
    };
    const layers = [openingRef.current!, valueRef.current!, purposeRef.current!];
    let played = 0;
    let arriving = false;
    let arrivalDone = false;
    let archiveOn = false;
    let desiredFrame = 0;
    let current = 0;
    let target = 0;
    let active = false;
    let lastTime = 0;

    const canvas = canvasRef.current!;
    const pen = canvas.getContext("2d", { alpha: false })!;
    const blobs: (Blob | undefined)[] = [];
    const frames = new Map<number, Frame>();
    const decoding = new Set<number>();
    let shown = -1;
    let generation = 0;
    let loader: AbortController | null = null;
    let loadedView = "";
    const decode = (blob: Blob): Promise<Frame> =>
      "createImageBitmap" in window
        ? createImageBitmap(blob)
        : new Promise((resolve, reject) => {
            const img = new Image();
            const url = URL.createObjectURL(blob);
            img.onload = () => {
              URL.revokeObjectURL(url);
              resolve(img);
            };
            img.onerror = reject;
            img.src = url;
          });
    const release = (frame: Frame) => {
      if ("close" in frame) frame.close();
    };
    const paint = () => {
      if (arriving) return;
      const want = Math.min(SEQ_COUNT - 1, Math.round(desiredFrame / SEQ_STEP));
      const gen = generation;
      for (let d = 0; d <= 8; d++) {
        for (const k of d ? [want + d, want - d] : [want]) {
          const blob = blobs[k];
          if (!blob || frames.has(k) || decoding.has(k)) continue;
          decoding.add(k);
          decode(blob).then(
            (frame) => {
              if (gen !== generation) return release(frame);
              decoding.delete(k);
              frames.set(k, frame);
              paint();
            },
            () => decoding.delete(k),
          );
        }
      }
      let best = -1;
      frames.forEach((frame, k) => {
        if (Math.abs(k - want) > 14 && k !== shown) {
          release(frame);
          frames.delete(k);
        } else if (best < 0 || Math.abs(k - want) < Math.abs(best - want)) best = k;
      });
      if (best < 0 || best === shown) return;
      const frame = frames.get(best)!;
      if (canvas.width !== frame.width) {
        canvas.width = frame.width;
        canvas.height = frame.height;
      }
      pen.drawImage(frame, 0, 0);
      if (shown < 0) canvas.style.opacity = "1";
      shown = best;
    };
    const loadFrames = (view: string) => {
      generation++;
      loader?.abort();
      frames.forEach(release);
      frames.clear();
      decoding.clear();
      blobs.length = 0;
      shown = -1;
      canvas.style.opacity = "0";
      const gen = generation;
      const abort = (loader = new AbortController());
      const order: number[] = [];
      const queued = new Set<number>();
      const queue = (k: number) => {
        if (!queued.has(k)) order.push(k);
        queued.add(k);
      };
      loadedView = view;
      // Reduced motion only ever shows the stills, so fetch nothing else.
      if (mq.matches) STILLS.forEach((n) => queue(Math.round(n / SEQ_STEP)));
      else for (let step = 16; step >= 1; step >>= 1) {
        for (let k = 0; k < SEQ_COUNT; k += step) queue(k);
      }
      let next = 0;
      const pull = async () => {
        while (next < order.length && gen === generation) {
          const k = order[next++];
          try {
            const res = await fetch(`/hero/seq/${view}/${String(k + 1).padStart(4, "0")}.webp`, { signal: abort.signal });
            if (!res.ok) continue;
            const blob = await res.blob();
            if (gen !== generation) return;
            blobs[k] = blob;
            paint();
          } catch {}
        }
      };
      for (let i = 0; i < 6; i++) pull();
    };
    const chooseFraming = () => {
      const view = landscape.matches ? "wide" : "portrait";
      layoutSort();
      loadFrames(view);
      video.poster = `/hero/${view}.jpg`;
      film.style.backgroundImage = `url(/hero/${view}.jpg)`;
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
      readScroll();
    };
    const startArrival = () => {
      if (arriving || arrivalDone || mq.matches || target > 0.5) return;
      arriving = true;
      shown = -1;
      canvas.style.opacity = "0";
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
    const put = (el: HTMLElement, prop: "opacity" | "visibility" | "scale" | "transform", value: string) => {
      if (el.style[prop] !== value) el.style[prop] = value;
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
      const sortOn = ramp(n, SORT_IN - 8, SORT_IN) * (1 - ramp(n, SORT_OUT[0], SORT_OUT[1]));
      put(sort, "opacity", sortOn.toFixed(3));
      put(sort, "visibility", sortOn ? "visible" : "hidden");
      chips.forEach((chip, i) => {
        const on = ramp(n, SORT_IN + i * 11, SORT_IN + 16 + i * 11);
        put(chip, "opacity", on.toFixed(3));
        put(chip, "scale", (0.86 + 0.14 * on).toFixed(3));
        put(links[i].firstElementChild as HTMLElement, "transform", `scaleX(${on.toFixed(3)})`);
        put(links[i].lastElementChild as HTMLElement, "opacity", on.toFixed(3));
      });
      const whiteOut = ramp(n, FADE_START, FADE_END);
      film.style.opacity = String(1 - whiteOut);
      const on = whiteOut > 0.45;
      if (on !== archiveOn) {
        archiveOn = on;
        window.dispatchEvent(new Event(on ? "mpro9-archive-ui-on" : "mpro9-archive-ui-off"));
      }
      const still = n < 172 ? STILLS[0] : n < 286 ? STILLS[1] : n < 470 ? STILLS[2] : STILLS[3];
      const frame = n >= HANDOFF_END ? n : played + (n / HANDOFF_END) * (HANDOFF_END - played);
      desiredFrame = mq.matches ? still : Math.min(Math.round(frame), FADE_START);
      paint();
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
      layoutSort();
      readScroll();
    };
    const onMedia = () => {
      setReduced(mq.matches);
      if (loadedView) loadFrames(loadedView);
      readScroll();
    };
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
      generation++;
      loader?.abort();
      frames.forEach(release);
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
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>
        <div ref={openingRef} className="hjp-layer hjp-opening">
          <div className="hjp-copy">
            <div className="hjp-brand"><i aria-hidden="true" />MPRO9</div>
            <h1>
              {isAr ? (
                <><span className="hjp-c1">هندسة</span> <br /><span className="hjp-c2">مستقبل مستدام</span></>
              ) : (
                <><span className="hjp-c1">Engineering a</span> <br /><span className="hjp-c2">Sustainable</span> <span className="hjp-c3">Future</span></>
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
        <div ref={sortRef} className="hjp-sort" aria-hidden="true">
          <i className="hjp-sort__scan" />
          {STREAMS.map((stream) => (
            <div key={stream[0]} className="hjp-link" style={{ color: stream[4] }}>
              <i />
              <b />
            </div>
          ))}
          {STREAMS.map((stream) => (
            <div key={stream[0]} className="hjp-chip" style={{ color: stream[4] }}>
              <i />
              <b>{stream[isAr ? 2 : 0]}</b>
              <span>{stream[isAr ? 3 : 1]}</span>
            </div>
          ))}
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
