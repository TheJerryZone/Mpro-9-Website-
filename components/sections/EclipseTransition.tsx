"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useT } from "../../lib/i18n";
import { useAboutMotion } from "./useAboutMotion";
import styles from "../views/About.module.css";

gsap.registerPlugin(ScrollTrigger);

const CORONA_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CORONA_FRAGMENT = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float d = length(p);
    float angle = atan(p.y, p.x);

    float flare = noise(vec2(angle * 3.5 + uTime * 0.25, d * 4.0 - uTime * 0.35));
    float ring = exp(-pow((d - 0.56) * 8.5, 2.0));
    float outerHalo = exp(-max(0.0, d - 0.52) * 5.2) * (0.65 + 0.35 * flare);

    vec3 gold = vec3(0.96, 0.78, 0.34);
    vec3 amber = vec3(0.95, 0.52, 0.18);
    vec3 col = mix(amber, gold, ring) * (ring * 1.45 + outerHalo * 0.75) * uIntensity;

    float alpha = clamp((ring + outerHalo * 0.85) * uIntensity, 0.0, 1.0);
    if (d < 0.50) {
      alpha *= smoothstep(0.46, 0.51, d);
    }
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function EclipseTransition() {
  const t = useT();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, immersive } = useAboutMotion();

  useEffect(() => {
    if (!immersive) return;
    const wrapper = wrapperRef.current;
    const host = hostRef.current;
    if (!wrapper || !host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#183984");

    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 60);
    camera.position.set(0, 0, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#527BDD", 0.65));
    const rimLight = new THREE.PointLight("#F59E0B", 18, 26);
    rimLight.position.set(0, 0, -2.5);
    scene.add(rimLight);
    const sphereGeo = new THREE.SphereGeometry(2.15, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: "#081A43",
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);
    const coronaUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    };
    const coronaGeo = new THREE.PlaneGeometry(8.6, 8.6);
    const coronaMat = new THREE.ShaderMaterial({
      vertexShader: CORONA_VERTEX,
      fragmentShader: CORONA_FRAGMENT,
      uniforms: coronaUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const corona = new THREE.Mesh(coronaGeo, coronaMat);
    corona.position.z = -0.35;
    scene.add(corona);

    const rig = { p: 0 };
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        rig.p = self.progress;
      },
    });

    const ro = new ResizeObserver(() => {
      if (!host) return;
      const nw = host.clientWidth || window.innerWidth;
      const nh = host.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(host);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrapper);

    const clock = new THREE.Clock();
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const tSec = clock.getElapsedTime();
      const p = rig.p;
      const riseT = Math.min(1, p / 0.55);
      const openT = Math.max(0, (p - 0.55) / 0.45);

      const yPos = THREE.MathUtils.lerp(-4.8, 0, riseT) + openT * 0.4;
      const scale = THREE.MathUtils.lerp(0.85, 1.15, riseT) + openT * 3.4;

      sphere.position.y = yPos;
      sphere.scale.setScalar(scale);
      sphere.rotation.y = tSec * 0.12;

      corona.position.y = yPos;
      corona.scale.setScalar(scale);
      coronaUniforms.uTime.value = tSec;
      coronaUniforms.uIntensity.value = THREE.MathUtils.lerp(0.45, 1.35, riseT) * (1 - openT * 0.75);

      if (labelRef.current) {
        const txtOp = p < 0.25 ? 0 : p < 0.55 ? (p - 0.25) / 0.3 : Math.max(0, 1 - openT * 2.2);
        labelRef.current.style.opacity = String(txtOp);
        labelRef.current.style.transform = `scale(${THREE.MathUtils.lerp(0.94, 1.04, p)})`;
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      ro.disconnect();
      io.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      coronaGeo.dispose();
      coronaMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [immersive]);

  if (reducedMotion) return null;

  if (!immersive) {
    return (
      <section className={`${styles.eclipse} ${styles.eclipseStatic}`} aria-hidden="true">
        <div className={styles.eclipseRing} />
        <div className="relative z-10 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#F5D076]">
            {t("TRANSITIONING TO CIRCULAR INTELLIGENCE", "الانتقال إلى الذكاء الدائري")}
          </p>
          <h2 className="display mt-3 text-3xl text-white">
            {t("Four Pillars of Transformation", "أربع ركائز للتحول")}
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      aria-hidden="true"
      className={`${styles.eclipse} relative w-full`}
      style={{ height: "150svh" }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <div ref={hostRef} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c1c40]/60 via-transparent to-[#0c1c40]/55" />
        <div
          ref={labelRef}
          className="pointer-events-none relative z-10 px-6 text-center opacity-0"
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#F5D076]">
            {t("TRANSITIONING TO CIRCULAR INTELLIGENCE", "الانتقال إلى الذكاء الدائري")}
          </p>
          <h2 className="display mt-3 text-3xl text-white sm:text-5xl">
            {t("Four Pillars of Transformation", "أربع ركائز للتحول")}
          </h2>
        </div>
      </div>
    </section>
  );
}
