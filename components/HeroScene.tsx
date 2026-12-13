"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import { useLang, useT } from "../lib/i18n";
import { IconArrow } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

type FocusNote = {
  id: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  accent: string;
  range: [number, number];
};

const FOCUS_NOTES: FocusNote[] = [
  {
    id: "companion",
    titleEn: "Interactive Intelligence",
    titleAr: "الذكاء التفاعلي",
    bodyEn:
      "Responds naturally to your presence and orchestrates vision inspection and robotics across the floor.",
    bodyAr:
      "يتفاعل بانسيابية مع حضورك وينسق الفحص البصري والروبوتات عبر أرضية المنشأة.",
    accent: "#247BFF",
    range: [0, 0.36],
  },
  {
    id: "hand",
    titleEn: "Articulated Recovery Hand",
    titleAr: "اليد الروبوتية المفصلية",
    bodyEn:
      "Multi-joint mechanical wrist and responsive fingers isolate high-purity recyclables directly from moving lines.",
    bodyAr:
      "معصم ميكانيكي متعدد المحاور وأصابع متجاوبة تلتقط المواد القابلة للتدوير مباشرة من السير المتحرك.",
    accent: "#F28C38",
    range: [0.36, 0.72],
  },
  {
    id: "scanner",
    titleEn: "Optical Material Stream",
    titleAr: "مسار الفرز البصري",
    bodyEn:
      "High-contrast illumination classifies polymers, fibres, and metals in real time before sorting actuation.",
    bodyAr:
      "إضاءة رؤية عالية الدقة تصنّف البوليمرات والألياف والمعادن فورياً قبل توجيه الفرز.",
    accent: "#69B85A",
    range: [0.72, 1.01],
  },
];

export default function HeroScene() {
  const t = useT();
  const { lang } = useLang();
  const isRtl = lang === "ar";

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeIndex =
    pinnedIndex !== null
      ? pinnedIndex
      : scrollProgress < 0.36
        ? 0
        : scrollProgress < 0.72
          ? 1
          : 2;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || matchMedia("(prefers-reduced-motion: reduce)").matches || !headlineRef.current) return;
    const targets = headlineRef.current.querySelectorAll("[data-hero-anim]");
    if (!targets.length) return;
    const play = () =>
      animate(targets, {
        opacity: [0, 1],
        translateY: [32, 0],
        rotateX: [-12, 0],
        duration: 1000,
        delay: (_el, idx) => 120 + (idx ?? 0) * 110,
        ease: "outExpo",
      });
    let anim = play();
    const replay = () => {
      anim.revert();
      anim = play();
    };
    window.addEventListener("mpro9-entrance-done", replay);
    return () => {
      window.removeEventListener("mpro9-entrance-done", replay);
      anim.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeos.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposableMats.push(m);
      return m;
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050914");
    scene.fog = new THREE.FogExp2("#050914", 0.038);

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(1.5, 2.35, 9.4);
    camera.lookAt(1.85, 1.35, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight("#BFD7FF", 0.54);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#FFFFFF", 2.25);
    keyLight.position.set(5.5, 8.5, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 25;
    scene.add(keyLight);

    const royalRim = new THREE.PointLight("#247BFF", 8.2, 20);
    royalRim.position.set(-2.2, 3.8, -3.5);
    scene.add(royalRim);

    const orangeAccentLight = new THREE.PointLight("#F28C38", 5.5, 13);
    orangeAccentLight.position.set(4.8, 2.5, 2.4);
    scene.add(orangeAccentLight);

    const emeraldLight = new THREE.PointLight("#15966A", 6.2, 13);
    emeraldLight.position.set(1.6, 2.8, 1.5);
    scene.add(emeraldLight);

    const matSilver = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#DCE5EF",
        metalness: 0.74,
        roughness: 0.24,
      }),
    );
    const matDarkFrame = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0C121E",
        metalness: 0.58,
        roughness: 0.38,
      }),
    );
    const matRoyalBlue = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1746A2",
        metalness: 0.48,
        roughness: 0.28,
      }),
    );
    const matWhiteShell = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#F8FAFC",
        metalness: 0.16,
        roughness: 0.24,
      }),
    );
    const matVisor = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: "#04070B",
        metalness: 0.25,
        roughness: 0.07,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
    );
    const matOrange = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#F28C38",
        metalness: 0.35,
        roughness: 0.3,
        emissive: new THREE.Color("#F28C38"),
        emissiveIntensity: 0.24,
      }),
    );
    const matGreenGlow = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#69B85A",
        emissive: new THREE.Color("#15966A"),
        emissiveIntensity: 1.25,
        roughness: 0.2,
      }),
    );
    const matEyeBlue = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#7CC7FF",
      }),
    );

    const floor = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(15, 64)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: "#070C18",
          metalness: 0.48,
          roughness: 0.5,
        }),
      ),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const outerFloorRing = new THREE.Mesh(
      trackGeo(new THREE.RingGeometry(4.4, 4.46, 72)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: "#247BFF",
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
        }),
      ),
    );
    outerFloorRing.rotation.x = -Math.PI / 2;
    outerFloorRing.position.set(1.9, 0.01, -0.2);
    scene.add(outerFloorRing);

    const innerFloorRing = new THREE.Mesh(
      trackGeo(new THREE.RingGeometry(2.8, 2.84, 64)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: "#15966A",
          transparent: true,
          opacity: 0.28,
          side: THREE.DoubleSide,
        }),
      ),
    );
    innerFloorRing.rotation.x = -Math.PI / 2;
    innerFloorRing.position.set(1.9, 0.015, -0.2);
    scene.add(innerFloorRing);

    const companionRoot = new THREE.Group();
    companionRoot.position.set(2.95, 0, 1.5);
    scene.add(companionRoot);

    const compPedestal = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.78, 0.24, 32)),
      matDarkFrame,
    );
    compPedestal.position.y = 0.12;
    compPedestal.receiveShadow = true;
    companionRoot.add(compPedestal);

    const compRingGlow = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.7, 0.024, 16, 48)),
      trackMat(new THREE.MeshBasicMaterial({ color: "#247BFF" })),
    );
    compRingGlow.rotation.x = Math.PI / 2;
    compRingGlow.position.y = 0.25;
    companionRoot.add(compRingGlow);

    const compHalo = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.86, 0.012, 12, 48)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: "#69B85A",
          transparent: true,
          opacity: 0.5,
        }),
      ),
    );
    compHalo.rotation.x = Math.PI / 2;
    compHalo.position.y = 0.14;
    companionRoot.add(compHalo);

    const compBodyGroup = new THREE.Group();
    compBodyGroup.position.y = 0.25;
    companionRoot.add(compBodyGroup);

    const compTorso = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.42, 0.52, 0.95, 32)),
      matWhiteShell,
    );
    compTorso.position.y = 0.55;
    compTorso.castShadow = true;
    compBodyGroup.add(compTorso);

    const compChest = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.56, 0.42, 0.14)),
      matRoyalBlue,
    );
    compChest.position.set(0, 0.66, 0.42);
    compBodyGroup.add(compChest);

    const compCore = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.06, 0.04)),
      matGreenGlow,
    );
    compCore.position.set(0, 0.66, 0.5);
    compBodyGroup.add(compCore);

    [-1, 1].forEach((side) => {
      const shoulder = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.16, 20, 20)),
        matOrange,
      );
      shoulder.position.set(side * 0.54, 0.85, 0);
      compBodyGroup.add(shoulder);

      const armFin = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.1, 0.45, 8, 16)),
        matSilver,
      );
      armFin.position.set(side * 0.58, 0.52, 0.04);
      armFin.rotation.z = side * -0.14;
      compBodyGroup.add(armFin);
    });

    const compHeadPivot = new THREE.Group();
    compHeadPivot.position.set(0, 1.24, 0);
    compBodyGroup.add(compHeadPivot);

    const compNeck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.16, 0.2, 0.26, 20)),
      matDarkFrame,
    );
    compNeck.position.y = -0.12;
    compHeadPivot.add(compNeck);

    const compHeadShell = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.42, 0.28, 14, 28)),
      matWhiteShell,
    );
    compHeadShell.rotation.z = Math.PI / 2;
    compHeadShell.position.y = 0.22;
    compHeadShell.castShadow = true;
    compHeadPivot.add(compHeadShell);

    const compVisor = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.31, 0.28, 12, 24)),
      matVisor,
    );
    compVisor.rotation.z = Math.PI / 2;
    compVisor.scale.set(1, 0.96, 0.55);
    compVisor.position.set(0, 0.22, 0.26);
    compHeadPivot.add(compVisor);

    const leftEye = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.048, 0.075, 8, 16)),
      matEyeBlue,
    );
    leftEye.position.set(-0.16, 0.24, 0.44);
    compHeadPivot.add(leftEye);

    const rightEye = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.048, 0.075, 8, 16)),
      matEyeBlue,
    );
    rightEye.position.set(0.16, 0.24, 0.44);
    compHeadPivot.add(rightEye);

    const compAntenna = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.025, 0.04, 0.22, 12)),
      matOrange,
    );
    compAntenna.position.set(0, 0.72, -0.02);
    compHeadPivot.add(compAntenna);

    const beltGroup = new THREE.Group();
    beltGroup.position.set(0.95, 0.55, -0.45);
    scene.add(beltGroup);

    const beltFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.6, 0.24, 1.38)),
      matDarkFrame,
    );
    beltFrame.castShadow = true;
    beltFrame.receiveShadow = true;
    beltGroup.add(beltFrame);

    const beltSurface = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.48, 0.04, 1.18)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: "#1B2435",
          metalness: 0.22,
          roughness: 0.72,
        }),
      ),
    );
    beltSurface.position.y = 0.13;
    beltSurface.receiveShadow = true;
    beltGroup.add(beltSurface);

    [-0.68, 0.68].forEach((zOff) => {
      const rail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5.6, 0.09, 0.06)),
        matSilver,
      );
      rail.position.set(0, 0.14, zOff);
      beltGroup.add(rail);
    });
    [-2.2, 0, 2.2].forEach((xOff) => {
      [-0.55, 0.55].forEach((zOff) => {
        const leg = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 0.56, 12)),
          matDarkFrame,
        );
        leg.position.set(xOff, -0.28, zOff);
        beltGroup.add(leg);
      });
    });

    const archGroup = new THREE.Group();
    archGroup.position.set(-0.65, 0.56, 0);
    beltGroup.add(archGroup);

    [-0.64, 0.64].forEach((zOff) => {
      const pillar = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 1.0, 0.12)),
        matSilver,
      );
      pillar.position.set(0, 0, zOff);
      archGroup.add(pillar);
    });
    const archBeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.18, 1.44)),
      matRoyalBlue,
    );
    archBeam.position.set(0, 0.48, 0);
    archGroup.add(archBeam);

    const laserBeam = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.06, 1.12)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: "#69B85A",
          transparent: true,
          opacity: 0.78,
          side: THREE.DoubleSide,
        }),
      ),
    );
    laserBeam.rotation.x = Math.PI / 2;
    laserBeam.position.set(0, -0.39, 0);
    archGroup.add(laserBeam);

    const scanCone = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.56, 0.85, 24, 1, true)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: "#15966A",
          transparent: true,
          opacity: 0.12,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      ),
    );
    scanCone.position.set(0, 0.02, 0);
    archGroup.add(scanCone);

    const beltItems: THREE.Mesh[] = [];
    const itemColors = ["#247BFF", "#69B85A", "#F8FAFC", "#F28C38", "#38BDF8"];
    for (let i = 0; i < 6; i++) {
      const geo =
        i % 3 === 0
          ? trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.34, 16))
          : trackGeo(new THREE.BoxGeometry(0.28, 0.18, 0.24));
      const item = new THREE.Mesh(
        geo,
        trackMat(
          new THREE.MeshStandardMaterial({
            color: itemColors[i % itemColors.length],
            metalness: i % 3 === 0 ? 0.55 : 0.15,
            roughness: 0.32,
          }),
        ),
      );
      item.castShadow = true;
      item.userData = { offset: -2.4 + i * 0.92, zLane: ((i % 3) - 1) * 0.24 };
      item.position.set(item.userData.offset, 0.26, item.userData.zLane);
      if (i % 3 === 0) item.rotation.z = Math.PI / 2;
      beltGroup.add(item);
      beltItems.push(item);
    }

    const armRoot = new THREE.Group();
    armRoot.position.set(1.15, 0, -1.85);
    scene.add(armRoot);

    const armBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.55, 0.66, 0.36, 32)),
      matDarkFrame,
    );
    armBase.position.y = 0.18;
    armBase.receiveShadow = true;
    armRoot.add(armBase);

    const armWaist = new THREE.Group();
    armWaist.position.y = 0.36;
    armRoot.add(armWaist);

    const waistCylinder = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.36, 0.44, 0.42, 24)),
      matSilver,
    );
    waistCylinder.position.y = 0.21;
    armWaist.add(waistCylinder);

    const shoulderJoint = new THREE.Group();
    shoulderJoint.position.y = 0.48;
    armWaist.add(shoulderJoint);

    const shoulderCollar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.26, 0.26, 0.48, 20)),
      matOrange,
    );
    shoulderCollar.rotation.z = Math.PI / 2;
    shoulderJoint.add(shoulderCollar);

    const lowerBoom = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.26, 1.45, 0.28)),
      matRoyalBlue,
    );
    lowerBoom.position.y = 0.72;
    lowerBoom.castShadow = true;
    shoulderJoint.add(lowerBoom);

    const elbowJoint = new THREE.Group();
    elbowJoint.position.y = 1.44;
    shoulderJoint.add(elbowJoint);

    const elbowCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.21, 0.21, 0.4, 20)),
      matOrange,
    );
    elbowCap.rotation.z = Math.PI / 2;
    elbowJoint.add(elbowCap);

    const foreArm = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.12, 0.16, 1.32, 20)),
      matWhiteShell,
    );
    foreArm.position.y = 0.66;
    foreArm.castShadow = true;
    elbowJoint.add(foreArm);

    const wristJoint = new THREE.Group();
    wristJoint.position.y = 1.32;
    elbowJoint.add(wristJoint);

    const wristRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18)),
      matDarkFrame,
    );
    wristJoint.add(wristRing);

    const palmHousing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.14, 0.3)),
      matSilver,
    );
    palmHousing.position.y = 0.14;
    wristJoint.add(palmHousing);

    const fingers: THREE.Group[] = [];
    const fingerAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
    fingerAngles.forEach((a) => {
      const fPivot = new THREE.Group();
      fPivot.position.set(Math.cos(a) * 0.12, 0.22, Math.sin(a) * 0.12);
      fPivot.rotation.y = -a;

      const proximal = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.055, 0.22, 0.055)),
        matDarkFrame,
      );
      proximal.position.y = 0.11;
      fPivot.add(proximal);

      const tip = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.045, 0.16, 0.045)),
        matOrange,
      );
      tip.position.set(-0.03, 0.25, 0);
      tip.rotation.z = 0.42;
      fPivot.add(tip);

      wristJoint.add(fPivot);
      fingers.push(fPivot);
    });

    const camRig = {
      scrollP: 0,
      pointerX: 0,
      pointerY: 0,
    };

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        camRig.scrollP = self.progress;
        setScrollProgress(self.progress);
      },
    });

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      camRig.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      camRig.pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;
    let smoothLookX = 0;
    let smoothLookY = 0;
    let isHeroVisible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(wrapper);

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!isHeroVisible || document.documentElement.classList.contains("mpro9-gate-hold")) return;

      const elapsed = clock.getElapsedTime();
      const sp = camRig.scrollP;

      smoothLookX += (camRig.pointerX - smoothLookX) * 0.08;
      smoothLookY += (camRig.pointerY - smoothLookY) * 0.08;

      compBodyGroup.position.y = 0.25 + (reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.025);
      compHeadPivot.rotation.y = smoothLookX * 0.42 - sp * 0.28;
      compHeadPivot.rotation.x = smoothLookY * 0.22 + 0.05;
      compHalo.scale.setScalar(1 + Math.sin(elapsed * 2.4) * 0.03);

      const blinkCycle = elapsed % 4.2;
      const eyeScaleY = blinkCycle > 4.02 ? 0.14 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      const beltSpeed = reducedMotion ? 0 : 0.65;
      for (const item of beltItems) {
        if (!reducedMotion) {
          item.userData.offset += 0.014 * beltSpeed;
          if (item.userData.offset > 2.55) item.userData.offset = -2.55;
        }
        item.position.x = item.userData.offset;
      }
      laserBeam.position.x = Math.sin(elapsed * 3.1) * 0.08;

      const pickPhase = sp * Math.PI * 2 + elapsed * (reducedMotion ? 0.2 : 0.85);
      armWaist.rotation.y = Math.sin(pickPhase * 0.5) * 0.55 - 0.15;
      shoulderJoint.rotation.x = 0.34 + Math.sin(pickPhase) * 0.24 + sp * 0.18;
      elbowJoint.rotation.x = 1.25 - Math.sin(pickPhase) * 0.28;
      wristJoint.rotation.y = elapsed * 0.6;
      wristJoint.rotation.x = 0.45 + Math.cos(pickPhase) * 0.2;

      const grip = 0.22 + (Math.sin(pickPhase * 1.4) + 1) * 0.19;
      fingers.forEach((f) => {
        f.rotation.z = -grip;
      });

      const targetCamX = THREE.MathUtils.lerp(1.4, 2.7, sp) + smoothLookX * 0.2;
      const targetCamY = THREE.MathUtils.lerp(2.45, 3.15, sp) - smoothLookY * 0.14;
      const targetCamZ = THREE.MathUtils.lerp(9.1, 5.95, sp);

      camera.position.x += (targetCamX - camera.position.x) * 0.07;
      camera.position.y += (targetCamY - camera.position.y) * 0.07;
      camera.position.z += (targetCamZ - camera.position.z) * 0.07;

      const lookX = THREE.MathUtils.lerp(1.35, 1.95, sp);
      const lookY = THREE.MathUtils.lerp(1.25, 1.35, sp);
      const lookZ = THREE.MathUtils.lerp(-0.2, -0.75, sp);
      camera.lookAt(lookX, lookY, lookZ);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      st.kill();
      window.removeEventListener("pointermove", onPointerMove);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <section
      ref={wrapperRef}
      aria-label={t("MPRO9 Interactive Engineering Hero", "المشهد الافتتاحي التفاعلي لإم برو 9")}
      className="relative w-full bg-[#050914] text-white"
      style={{ height: reducedMotion ? "auto" : "215svh" }}
    >
      <div
        className={
          reducedMotion
            ? "relative min-h-[94svh] w-full overflow-hidden"
            : "sticky top-0 min-h-[100svh] w-full overflow-hidden lg:h-[100svh]"
        }
      >
        <div ref={canvasHostRef} className="absolute inset-0 h-full w-full" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, rgba(5,9,20,0.94) 0%, rgba(5,9,20,0.78) 40%, rgba(5,9,20,0.34) 74%, rgba(5,9,20,0.58) 100%)"
              : "linear-gradient(90deg, rgba(5,9,20,0.94) 0%, rgba(5,9,20,0.78) 40%, rgba(5,9,20,0.34) 74%, rgba(5,9,20,0.58) 100%)",
          }}
        />

        <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-between pt-20 pb-10 sm:pt-24 sm:pb-16 md:pt-28 md:pb-24 lg:h-full">
          <div className="grid flex-1 items-end gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div ref={headlineRef} className="max-w-md lg:col-span-4">
              <div
                data-hero-anim
                className="mb-4 inline-flex items-center gap-2.5 text-sm font-bold tracking-[0.22em] text-white/95 sm:text-base"
              >
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#247BFF]" />
                  <span className="h-2 w-2 rounded-full bg-[#69B85A]" />
                  <span className="h-2 w-2 rounded-full bg-[#F28C38]" />
                </span>
                <span>MPRO9</span>
              </div>

              <h1
                data-hero-anim
                className="text-3xl font-bold leading-[1.04] text-white drop-shadow-[0_4px_24px_rgba(5,9,20,0.85)] sm:text-4xl lg:text-[3.35rem]"
                style={{
                  fontFamily: '"Archivo Variable", "Manrope Variable", sans-serif',
                  fontVariationSettings: '"wdth" 114, "wght" 780',
                  letterSpacing: "-0.025em",
                }}
              >
                <span className="text-white">
                  {t("Engineering a ", "هندسة ")}
                </span>
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(108deg, #FFFFFF 8%, #A9D5FF 42%, #69B85A 72%, #F28C38 98%)",
                  }}
                >
                  {t("Circular Future", "مستقبل دائري")}
                </span>
              </h1>

              <p
                data-hero-anim
                className="mt-3 max-w-sm text-sm leading-relaxed text-slate-100 drop-shadow-[0_2px_12px_rgba(5,9,20,0.8)] sm:mt-4 sm:text-base"
              >
                {t(
                  "Turning Waste into Environmental and Economic Value. We unite industrial automation, robotics, optical vision AI, and operational software for governments and enterprises.",
                  "تحويل النفايات إلى قيمة بيئية واقتصادية. نجمع بين الأتمتة الصناعية والروبوتات والرؤية الحاسوبية والمنصات التشغيلية للحكومات والمؤسسات."
                )}
              </p>

              <div
                data-hero-anim
                className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7"
              >
                <Link href="/services" className="btn btn-blue">
                  <span>{t("Explore Solutions", "استكشف الحلول")}</span>
                  <IconArrow className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span>{t("See Our Work", "أعمالنا")}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col lg:items-end lg:justify-center">
              <div className="grid w-full grid-cols-2 gap-2 sm:gap-2.5 lg:block lg:max-w-[300px] lg:space-y-3">
                {FOCUS_NOTES.map((note, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() =>
                        setPinnedIndex((prev) => (prev === idx ? null : idx))
                      }
                      className="group relative w-full rounded-2xl border p-4 text-start backdrop-blur-lg transition-all duration-300"
                      style={{
                        borderColor: isActive
                          ? note.accent
                          : "rgba(255,255,255,0.18)",
                        backgroundColor: isActive
                          ? "rgba(9,18,41,0.92)"
                          : "rgba(9,18,41,0.74)",
                        transform: isActive
                          ? "translateX(0px) scale(1)"
                          : isRtl
                            ? "translateX(-6px) scale(0.98)"
                            : "translateX(6px) scale(0.98)",
                        opacity: isActive ? 1 : 0.84,
                        boxShadow: isActive
                          ? `0 20px 44px -18px ${note.accent}66`
                          : "0 10px 24px -14px rgba(0,0,0,0.5)",
                      }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300"
                            style={{
                              backgroundColor: note.accent,
                              transform: isActive ? "scale(1.2)" : "scale(0.9)",
                            }}
                          />
                          <span className="text-sm font-semibold text-white">
                            {isRtl ? note.titleAr : note.titleEn}
                          </span>
                        </div>
                        <span
                          className="h-px w-8 transition-all duration-300"
                          style={{
                            backgroundColor: isActive
                              ? note.accent
                              : "rgba(255,255,255,0.2)",
                          }}
                        />
                      </div>
                      <p
                        className="overflow-hidden text-xs leading-relaxed text-slate-200 transition-all duration-300 sm:text-[13px]"
                        style={{
                          maxHeight: isActive ? "96px" : "0px",
                          marginTop: isActive ? "10px" : "0px",
                          opacity: isActive ? 1 : 0,
                        }}
                      >
                        {isRtl ? note.bodyAr : note.bodyEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 text-xs font-medium text-slate-300">
            <span>
              {t(
                "Scroll to reveal each engineered layer",
                "مرّر لاكتشاف كل طبقة هندسية"
              )}
            </span>
            {pinnedIndex !== null && (
              <button
                type="button"
                onClick={() => setPinnedIndex(null)}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] text-white hover:bg-white/20"
              >
                {t("Sync with Scroll", "مزامنة مع التمرير")}
              </button>
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 overflow-hidden"
        >
          <div
            className="mx-auto h-40 w-[130%] -translate-x-[11.5%] rounded-[100%]"
            style={{
              background:
                "linear-gradient(180deg, rgba(36,123,255,0.24) 0%, #FAF9F6 44%)",
              boxShadow: "0 -12px 45px rgba(36,123,255,0.28)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
