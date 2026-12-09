"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useLang, useT } from "../../lib/i18n";
import { projects } from "../../lib/content";
import { Preview } from "../Projects";
import { Arrow } from "../ui";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_IDS = ["wastraq", "karbantraq", "sortiva", "robotic-arm", "watraq"];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function ProjectsOrbitGallery() {
  const { lang } = useLang();
  const t = useT();

  const featured = useMemo(
    () =>
      FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
      ),
    []
  );

  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridAnchorRef = useRef<HTMLDivElement>(null);

  const [scrollP, setScrollP] = useState(0);
  const [dragAngle, setDragAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; base: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isSettled = scrollP >= 0.82 || reducedMotion;
  const unfoldT = clamp01((scrollP - 0.76) / 0.22);
  const activeStage = Math.min(featured.length - 1, Math.floor((clamp01(scrollP / 0.78)) * featured.length));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (reducedMotion) return;
    const host = canvasHostRef.current;
    const sec = sectionRef.current;
    if (!host || !sec) return;

    const scene = new THREE.Scene();
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    camera.position.set(0, 0.4, 9);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#BCE3DC", 0.8));
    const dir = new THREE.DirectionalLight("#FFFFFF", 1.8);
    dir.position.set(4, 6, 5);
    scene.add(dir);

    const tealPt = new THREE.PointLight("#15966A", 12, 22);
    tealPt.position.set(-3, 2, 3);
    scene.add(tealPt);

    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: "#0E8A7D",
      metalness: 0.68,
      roughness: 0.2,
      clearcoat: 1,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const ringGeo = new THREE.TorusGeometry(1.85, 0.04, 16, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: "#69B85A",
      emissive: new THREE.Color("#15966A"),
      emissiveIntensity: 0.5,
      metalness: 0.7,
      roughness: 0.25,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 3;
    coreGroup.add(ring1, ring2);

    scene.add(coreGroup);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(sec);

    const ro = new ResizeObserver(() => {
      if (!host) return;
      const nw = host.clientWidth || window.innerWidth;
      const nh = host.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const tSec = clock.getElapsedTime();
      coreGroup.rotation.y = tSec * 0.22 + dragAngle;
      coreGroup.rotation.x = Math.sin(tSec * 0.3) * 0.14;
      const fadeScale = Math.max(0.05, 1 - unfoldT * 0.92);
      coreGroup.scale.setScalar(fadeScale);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [reducedMotion, dragAngle, unfoldT]);
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        setScrollP(self.progress);
      },
    });
    return () => st.kill();
  }, [reducedMotion]);
  useEffect(() => {
    if (reducedMotion) return;
    const vw = window.innerWidth;
    const mobile = vw < 768;
    const n = featured.length;
    const orbitProgress = clamp01(scrollP / 0.78);
    const orbitTheta = orbitProgress * ((n - 1) * ((Math.PI * 2) / n)) + dragAngle;

    const radiusX = mobile ? Math.min(165, vw * 0.42) : Math.min(370, vw * 0.28);
    const radiusZ = mobile ? 140 : 240;

    featured.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      const angle = (idx * ((Math.PI * 2) / n)) - orbitTheta;
      const ox = Math.sin(angle) * radiusX;
      const oz = (Math.cos(angle) - 1) * radiusZ;
      const oy = Math.sin(angle * 2) * (mobile ? 12 : 22) - (mobile ? 40 : 20);
      const oRotY = -(angle * 180) / Math.PI * 0.55;
      const oScale = lerp(0.76, 1.04, clamp01((Math.cos(angle) + 1) * 0.5));
      const cols = vw >= 1280 ? 5 : vw >= 768 ? 3 : 1;
      const cardW = vw >= 1280 ? 228 : vw >= 768 ? 220 : Math.min(300, vw - 48);
      const gap = 18;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const rowCount = row === 0 ? Math.min(cols, n) : n - cols;
      const gx = (col - (rowCount - 1) / 2) * (cardW + gap);
      const gy = cols === 5 ? 0 : row === 0 ? -105 : 115;

      const tx = lerp(ox, gx, unfoldT);
      const ty = lerp(oy, gy, unfoldT);
      const tz = lerp(oz, 0, unfoldT);
      const rotY = lerp(oRotY, 0, unfoldT);
      const sc = lerp(oScale, 1, unfoldT);
      const opacity = unfoldT > 0.2 ? 1 : lerp(0.45, 1, clamp01((Math.cos(angle) + 1) * 0.5));

      el.style.width = `${cardW}px`;
      el.style.opacity = String(opacity);
      el.style.zIndex = String(unfoldT > 0.5 ? 20 + idx : Math.round((Math.cos(angle) + 2) * 50));
      el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) scale(${sc})`;
    });
  }, [scrollP, dragAngle, unfoldT, reducedMotion, featured]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (isSettled) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, base: dragAngle };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    setDragAngle(dragStartRef.current.base + dx * 0.005);
  };
  const onPointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const activeProject = featured[activeStage] ?? featured[0];

  if (reducedMotion) {
    return (
      <section className="wrap border-t border-white/10 bg-ink py-20 text-paper">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-lime">
            {t("Featured Exhibition · 01–05", "المعرض المميز · 01–05")}
          </span>
          <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
            {t("Five Flagship Engineering Initiatives", "خمس مبادرات هندسية رائدة")}
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {featured.map((p, idx) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-charcoal p-4 hover:border-cyan"
            >
              <div>
                <span className="font-mono text-xs font-bold text-lime">0{idx + 1}</span>
                <Preview p={p} className="mt-2 h-36 rounded-xl" />
                <h3 className="mt-3 text-base font-bold text-white">{p.name}</h3>
                <p className="mt-1 text-xs text-silver">{p.text[lang]}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan">
                {t("View Project", "عرض المشروع")} <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label={t("3D Orbiting Project Exhibition", "معرض المشاريع ثلاثي الأبعاد")}
      className="relative w-full bg-gradient-to-b from-ink via-[#08151B] to-charcoal text-paper"
      style={{ height: "420svh" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div
        className={`sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 pb-8 ${
          isDragging ? "cursor-grabbing" : isSettled ? "cursor-default" : "cursor-grab"
        }`}
        style={{ perspective: "1500px" }}
      >
        <div ref={canvasHostRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {}
        <div className="wrap relative z-30 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/75 px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-lime backdrop-blur-md">
              {isSettled
                ? t("EXHIBITION UNLOCKED · ALL 5 PROJECTS", "اكتمال العرض · المشاريع الخمسة")
                : t(`EXHIBITION 0${activeStage + 1} / 05 · SCROLL OR DRAG TO ORBIT`, `المعرض 0${activeStage + 1} / 05 · مرّر أو اسحب للتدوير`)}
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label={t("Project stages", "مراحل المشاريع")}>
            {featured.map((p, idx) => {
              const on = !isSettled && idx === activeStage;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    if (!sectionRef.current) return;
                    const rect = sectionRef.current.getBoundingClientRect();
                    const top = window.scrollY + rect.top;
                    const max = sectionRef.current.offsetHeight - window.innerHeight;
                    const targetP = (idx / featured.length) * 0.76 + 0.04;
                    window.scrollTo({ top: top + max * targetP, behavior: "smooth" });
                  }}
                  className={`rounded-full border px-2.5 py-1 font-mono text-xs font-bold transition-all ${
                    on
                      ? "border-emerald bg-emerald text-ink"
                      : "border-white/15 bg-ink/70 text-silver hover:text-white"
                  }`}
                >
                  0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {}
        <div
          ref={gridAnchorRef}
          className="relative flex flex-1 items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {featured.map((p, idx) => {
            const isActive = !isSettled && idx === activeStage;
            return (
              <div
                key={p.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`absolute flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#0A131C]/92 p-4 shadow-2xl backdrop-blur-md transition-colors duration-300 ${
                  isActive || isSettled ? "border-emerald/60" : "border-white/12"
                }`}
                style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-bold text-lime">0{idx + 1}</span>
                    <span className="truncate ps-2 text-silver">{p.kind[lang]}</span>
                  </div>
                  <Preview p={p} className="mt-2.5 h-32 rounded-xl" />
                  <h3 className="mt-3 text-base font-bold text-white">{p.name}</h3>
                  {isSettled && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-silver">{p.text[lang]}</p>
                  )}
                </div>
                {isSettled && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cyan hover:underline"
                  >
                    {t("View Project", "عرض المشروع")} <Arrow />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {}
        <div className="wrap relative z-30 min-h-[128px]">
          <AnimatePresence mode="wait">
            {!isSettled && activeProject && (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto flex max-w-4xl flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-ink/88 p-5 shadow-2xl backdrop-blur-xl md:flex-row md:items-center md:p-6"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-emerald/20 px-2.5 py-0.5 font-mono font-bold text-lime">
                      0{activeStage + 1}
                    </span>
                    <span className="font-semibold text-cyan">{activeProject.kind[lang]}</span>
                    {activeProject.techStack && (
                      <span className="text-silver">· {activeProject.techStack.slice(0, 3).join(" · ")}</span>
                    )}
                  </div>
                  <h3 className="display mt-2 text-xl text-white sm:text-2xl">{activeProject.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {activeProject.text[lang]}
                  </p>
                </div>
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-emerald shrink-0 self-start md:self-center"
                >
                  {t("View Project", "عرض المشروع")} <Arrow />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
