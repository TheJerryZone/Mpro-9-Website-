"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useT } from "../../lib/i18n";
import { useAboutMotion } from "./useAboutMotion";
import styles from "../views/About.module.css";

gsap.registerPlugin(ScrollTrigger);

type LandmarkChapter = {
  id: string;
  num: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  bodyEn: string;
  bodyAr: string;
  accent: string;
};

const CHAPTERS: LandmarkChapter[] = [
  {
    id: "skyline",
    num: "01",
    titleEn: "Dubai Skyline",
    titleAr: "أفق دبي",
    subtitleEn: "International Headquarters & Global Vision",
    subtitleAr: "المقر الدولي والرؤية العالمية",
    bodyEn:
      "Headquartered in Dubai, MPRO9 operates at the crossroads of global trade, clean-tech investment, and ambitious urban sustainability mandates across the UAE, GCC, and international markets.",
    bodyAr:
      "انطلاقاً من مقرها في دبي، تعمل MPRO9 في قلب تقاطع التجارة العالمية واستثمارات التقنية النظيفة وأجندات الاستدامة الحضرية الطموحة.",
    accent: "#D4AF37",
  },
  {
    id: "burj",
    num: "02",
    titleEn: "Burj Khalifa",
    titleAr: "برج خليفة",
    subtitleEn: "Scale, Precision & Future-Oriented Mission",
    subtitleAr: "الطموح والدقة والرسالة المستقبلية",
    bodyEn:
      "Just as Dubai redefined architectural scale, MPRO9 applies systems-level engineering to transform municipal and industrial waste streams into measurable environmental and economic value.",
    bodyAr:
      "كما أعادت دبي تعريف الطموح الهندسي، تطبّق MPRO9 هندسة الأنظمة لتحويل تدفقات النفايات إلى قيمة بيئية واقتصادية قابلة للقياس.",
    accent: "#F5D076",
  },
  {
    id: "museum",
    num: "03",
    titleEn: "Museum of the Future",
    titleAr: "متحف المستقبل",
    subtitleEn: "Environmental Intelligence & Climate Technology",
    subtitleAr: "الذكاء البيئي وتقنيات المناخ",
    bodyEn:
      "Combining optical vision AI, connected IoT telemetry, and enterprise platforms like WASTRAQ and KARBANTRAQ, we turn fragmented operational data into verifiable climate intelligence.",
    bodyAr:
      "بدمج الرؤية الحاسوبية وإنترنت الأشياء ومنصات مثل WASTRAQ وKARBANTRAQ، نحوّل البيانات المتفرقة إلى ذكاء مناخي موثق.",
    accent: "#15966A",
  },
  {
    id: "frame",
    num: "04",
    titleEn: "Dubai Frame",
    titleAr: "برواز دبي",
    subtitleEn: "Bridging Today's Challenges & Tomorrow's Cities",
    subtitleAr: "جسر بين تحديات اليوم ومدن الغد المستدامة",
    bodyEn:
      "Framing the transition from linear disposal to circular infrastructure—linking smart recovery facilities, regulatory compliance, and nature-positive restoration.",
    bodyAr:
      "تأطير التحول من الطمر التقليدي إلى البنية التحتية الدائرية، وربط مرافق الاسترداد الذكية بالامتثال التنظيمي واستعادة الطبيعة.",
    accent: "#F28C38",
  },
];

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function AboutDubaiJourney() {
  const t = useT();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { immersive } = useAboutMotion();

  useEffect(() => {
    if (!immersive) return;
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const tGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const tMat = <T extends THREE.Material>(m: T): T => {
      mats.push(m);
      return m;
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F2E4D5");
    scene.fog = new THREE.FogExp2("#F2E4D5", 0.018);

    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 160);
    camera.position.set(0, 8.5, 34);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight("#F5FAFF", "#CA9973", 2.2));
    const goldKey = new THREE.DirectionalLight("#FFF0D5", 2.8);
    goldKey.position.set(16, 26, 18);
    scene.add(goldKey);

    const tealRim = new THREE.PointLight("#87B9D0", 10, 48);
    tealRim.position.set(-10, 6, 6);
    scene.add(tealRim);

    const warmRim = new THREE.PointLight("#F28C38", 12, 44);
    warmRim.position.set(8, 12, -4);
    scene.add(warmRim);
    const matGoldWire = tMat(
      new THREE.LineBasicMaterial({
        color: "#A76A28",
        transparent: true,
        opacity: 0.88,
      })
    );
    const matGoldFine = tMat(
      new THREE.LineBasicMaterial({
        color: "#916F4D",
        transparent: true,
        opacity: 0.58,
      })
    );
    const matCoreGlass = tMat(
      new THREE.MeshPhysicalMaterial({
        color: "#CAD8DF",
        metalness: 0.28,
        roughness: 0.32,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.88,
      })
    );
    const matTealFloorLine = tMat(
      new THREE.LineBasicMaterial({
        color: "#668782",
        transparent: true,
        opacity: 0.18,
      })
    );

    const addWireBuilding = (
      parent: THREE.Group,
      geo: THREE.BufferGeometry,
      pos: [number, number, number],
      rotY = 0,
      fine = false
    ) => {
      const solid = new THREE.Mesh(geo, matCoreGlass);
      solid.position.set(...pos);
      solid.rotation.y = rotY;
      parent.add(solid);

      const edges = new THREE.EdgesGeometry(geo, 12);
      tGeo(edges);
      const line = new THREE.LineSegments(edges, fine ? matGoldFine : matGoldWire);
      line.position.set(...pos);
      line.rotation.y = rotY;
      parent.add(line);
    };
    const grid = new THREE.GridHelper(120, 48, "#B79270", "#C6B4A5");
    geos.push(grid.geometry);
    if (Array.isArray(grid.material)) mats.push(...grid.material);
    else mats.push(grid.material);
    grid.position.y = -0.05;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.22;
    scene.add(grid);
    const skylineGroup = new THREE.Group();
    const towers: [number, number, number, number, number][] = [
      [-14, -10, 1.4, 9.5, 1.4],
      [-10.5, -13, 1.6, 12.2, 1.6],
      [-7.2, -9, 1.1, 8.2, 1.1],
      [6.8, -11, 1.5, 11.0, 1.5],
      [10.2, -9, 1.7, 13.4, 1.7],
      [13.8, -13, 1.3, 8.8, 1.3],
      [-16, -4, 1.2, 7.2, 1.2],
      [15, -3, 1.3, 7.8, 1.3],
    ];
    towers.forEach(([x, z, bw, bh, bd], idx) => {
      const baseGeo = tGeo(new THREE.BoxGeometry(bw, bh, bd, 1, 6, 1));
      addWireBuilding(skylineGroup, baseGeo, [x, bh / 2, z], idx * 0.25, true);
      const crownGeo = tGeo(new THREE.CylinderGeometry(0.05, bw * 0.45, 2.2, 4));
      addWireBuilding(skylineGroup, crownGeo, [x, bh + 1.1, z], Math.PI / 4, true);
    });
    scene.add(skylineGroup);
    const burjGroup = new THREE.Group();
    burjGroup.position.set(-2.6, 0, -5.2);
    const wingSetbacks: [number, number, number, number][] = [
      [1.75, 0.72, 4.2, 0],
      [1.42, 0.6, 4.0, 4.2],
      [1.12, 0.5, 3.8, 8.2],
      [0.84, 0.4, 3.5, 12.0],
      [0.58, 0.3, 3.2, 15.5],
      [0.34, 0.22, 2.8, 18.7],
    ];
    wingSetbacks.forEach(([len, wid, hSeg, yBase], tierIdx) => {
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const angle = (wIdx * Math.PI * 2) / 3 + tierIdx * 0.02;
        const wingGeo = tGeo(new THREE.CylinderGeometry(wid * 0.78, wid, hSeg, 6, 3));
        const ox = Math.cos(angle) * (len * 0.45);
        const oz = Math.sin(angle) * (len * 0.45);
        addWireBuilding(burjGroup, wingGeo, [ox, yBase + hSeg / 2, oz], -angle);
      }
      const coreGeo = tGeo(new THREE.CylinderGeometry(wid * 0.85, wid * 1.05, hSeg, 6, 2));
      addWireBuilding(burjGroup, coreGeo, [0, yBase + hSeg / 2, 0]);
    });
    const spireGeo = tGeo(new THREE.CylinderGeometry(0.02, 0.2, 4.8, 6));
    addWireBuilding(burjGroup, spireGeo, [0, 21.5 + 2.4, 0]);
    scene.add(burjGroup);
    const museumGroup = new THREE.Group();
    museumGroup.position.set(3.8, 2.9, 2.4);
    const torusGeo = tGeo(new THREE.TorusGeometry(2.2, 0.72, 24, 56));
    const torusWire = new THREE.WireframeGeometry(torusGeo);
    tGeo(torusWire);
    const torusMesh = new THREE.Mesh(torusGeo, matCoreGlass);
    torusMesh.scale.set(1.24, 0.9, 0.74);
    torusMesh.rotation.y = -0.38;
    const torusLines = new THREE.LineSegments(torusWire, matGoldWire);
    torusLines.scale.copy(torusMesh.scale);
    torusLines.rotation.copy(torusMesh.rotation);
    museumGroup.add(torusMesh, torusLines);

    const podiumGeo = tGeo(new THREE.CylinderGeometry(2.7, 3.2, 0.8, 24));
    addWireBuilding(museumGroup, podiumGeo, [0, -2.5, 0], 0, true);
    scene.add(museumGroup);
    const frameGroup = new THREE.Group();
    frameGroup.position.set(-0.3, 0, 10.4);
    const pillarGeo = tGeo(new THREE.BoxGeometry(0.58, 7.2, 0.58, 2, 12, 2));
    addWireBuilding(frameGroup, pillarGeo, [-2.05, 3.6, 0]);
    addWireBuilding(frameGroup, pillarGeo, [2.05, 3.6, 0]);
    const bridgeGeo = tGeo(new THREE.BoxGeometry(4.68, 0.62, 0.64, 8, 1, 1));
    addWireBuilding(frameGroup, bridgeGeo, [0, 7.1, 0]);
    const basePlinthGeo = tGeo(new THREE.BoxGeometry(5.2, 0.45, 1.1, 6, 1, 1));
    addWireBuilding(frameGroup, basePlinthGeo, [0, 0.225, 0], 0, true);
    scene.add(frameGroup);
    const pCount = 220;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 4 + Math.sqrt(Math.random()) * 24;
      const theta = Math.random() * Math.PI * 2;
      pPos[i * 3] = Math.cos(theta) * r;
      pPos[i * 3 + 1] = 0.6 + Math.random() * 16;
      pPos[i * 3 + 2] = Math.sin(theta) * r;
    }
    const pGeo = tGeo(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const softTex = createSoftParticleTexture();
    const particles = new THREE.Points(
      pGeo,
      tMat(
        new THREE.PointsMaterial({
          color: "#B27539",
          map: softTex ?? undefined,
          size: 0.26,
          transparent: true,
          opacity: 0.2,
          depthWrite: false,
          blending: THREE.NormalBlending,
        })
      )
    );
    scene.add(particles);
    const ringGeo = tGeo(new THREE.RingGeometry(16, 16.08, 96));
    const ringEdges = new THREE.EdgesGeometry(ringGeo);
    tGeo(ringEdges);
    const groundRing = new THREE.LineSegments(ringEdges, matTealFloorLine);
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = 0.02;
    scene.add(groundRing);

    const rig = { progress: 0 };
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        rig.progress = self.progress;
        const idx = Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length));
        setActiveIdx(idx);
      },
    });

    const onResize = () => {
      if (!host) return;
      const nw = host.clientWidth || window.innerWidth;
      const nh = host.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrapper);

    const clock = new THREE.Clock();
    let raf = 0;
    const camTarget = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const tSec = clock.getElapsedTime();
      const p = rig.progress;

      if (p < 0.33) {
        const k = p / 0.33;
        camTarget.set(
          THREE.MathUtils.lerp(0, -4.6, k),
          THREE.MathUtils.lerp(8.5, 8.2, k),
          THREE.MathUtils.lerp(34, 14.5, k)
        );
        lookTarget.set(
          THREE.MathUtils.lerp(0, -2.6, k),
          THREE.MathUtils.lerp(5.0, 9.8, k),
          THREE.MathUtils.lerp(-2, -5.2, k)
        );
      } else if (p < 0.66) {
        const k = (p - 0.33) / 0.33;
        camTarget.set(
          THREE.MathUtils.lerp(-4.6, 8.2, k),
          THREE.MathUtils.lerp(8.2, 4.2, k),
          THREE.MathUtils.lerp(14.5, 10.5, k)
        );
        lookTarget.set(
          THREE.MathUtils.lerp(-2.6, 3.8, k),
          THREE.MathUtils.lerp(9.8, 2.9, k),
          THREE.MathUtils.lerp(-5.2, 2.4, k)
        );
      } else {
        const k = (p - 0.66) / 0.34;
        camTarget.set(
          THREE.MathUtils.lerp(8.2, -0.3, k),
          THREE.MathUtils.lerp(4.2, 3.8, k),
          THREE.MathUtils.lerp(10.5, 18.2, k)
        );
        lookTarget.set(
          THREE.MathUtils.lerp(3.8, -0.3, k),
          THREE.MathUtils.lerp(2.9, 3.6, k),
          THREE.MathUtils.lerp(2.4, 9.6, k)
        );
      }

      camera.position.lerp(camTarget, 0.08);
      camera.lookAt(lookTarget);

      particles.rotation.y = tSec * 0.015;
      museumGroup.rotation.y = Math.sin(tSec * 0.3) * 0.06;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      ro.disconnect();
      io.disconnect();
      softTex?.dispose();
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [immersive]);

  const active = CHAPTERS[activeIdx];
  const selectChapter = (idx: number) => {
    setActiveIdx(idx);
    if (!immersive || !wrapperRef.current) return;
    const top = window.scrollY + wrapperRef.current.getBoundingClientRect().top;
    const range = wrapperRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + range * ((idx + 0.35) / CHAPTERS.length), behavior: "smooth" });
  };

  return (
    <section
      ref={wrapperRef}
      aria-label={t("Entering Dubai — Architectural & Environmental Story", "الدخول إلى دبي — القصة المعمارية والبيئية")}
      className={`${styles.dubai} relative w-full`}
      style={{ height: immersive ? "230svh" : "auto" }}
    >
      <div
        className={
          immersive
            ? `${styles.dubaiStage} sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden`
            : "relative py-12"
        }
      >
        {immersive && <div ref={canvasHostRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />}

        <div
          aria-hidden="true"
          className={`${styles.dubaiOverlay} pointer-events-none absolute inset-0`}
        />

        <div className={`wrap relative z-10 flex h-full flex-col justify-between ${immersive ? "pt-28 pb-10" : "py-6"}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className={`${styles.dubaiBadge} inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold tracking-[0.1em] backdrop-blur-md`}>
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              {t("DUBAI ARCHITECTURAL CORRIDOR · GOLDEN WIREFRAME", "ممر دبي المعماري · السلك الذهبي")}
            </span>

            <div className={`${styles.dubaiTabs} flex flex-wrap gap-1.5`} role="group" aria-label={t("Dubai landmarks", "معالم دبي")}>
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  aria-pressed={idx === activeIdx}
                  data-active={idx === activeIdx}
                  aria-controls="about-dubai-chapter"
                  onClick={() => selectChapter(idx)}
                  className="rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md transition-all"
                >
                  {ch.num} · {t(ch.titleEn, ch.titleAr)}
                </button>
              ))}
            </div>
          </div>

          {!immersive && (
            <svg className={styles.staticSkyline} viewBox="0 0 900 280" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path fill="#d4dee3" fillOpacity=".7" d="M60 245V135h36v110m30 0V105h40v140m27 0V155h38v90m32 0V87h33v158m352 0V110h38v135m35 0V83h40v162m31 0V146h36v99" />
              <path fill="#bdced7" d="M382 245V153h12v-47h9V66h8V27h7v39h8v40h9v47h12v92z" />
              <path d="M414 27V5m-55 240h114m-445 0h844M506 221c-49 0-63-65-15-88 50-25 109 2 109 41 0 32-44 49-94 47z" fill="#e2d5be" />
              <ellipse cx="535" cy="174" rx="31" ry="19" fill="#f2e4d5" />
              <path fill="#d4b388" d="M758 245V120h73v125h-12V135h-49v110z" />
              <path d="M63 159h32m32-28h38m-37 34h36m97-45h32m-33 36h33m353-17h37m36-28h40m-40 37h40" opacity=".6" />
            </svg>
          )}

          <div id="about-dubai-chapter" aria-live={immersive ? "off" : "polite"} className={`${styles.dubaiCopy} mt-auto max-w-2xl rounded-2xl p-6 backdrop-blur-xl sm:p-8`}>
            <div className="flex items-center gap-3">
              <span className={`${styles.dubaiNum} font-mono text-xs font-bold`}>
                {active.num} / 04
              </span>
              <span className={`${styles.dubaiRule} h-px flex-1`} />
              <span className={`${styles.dubaiSubtitle} text-xs font-semibold`}>
                {t(active.subtitleEn, active.subtitleAr)}
              </span>
            </div>
            <h2 className="display mt-3 text-2xl sm:text-4xl">
              {t(active.titleEn, active.titleAr)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              {t(active.bodyEn, active.bodyAr)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
