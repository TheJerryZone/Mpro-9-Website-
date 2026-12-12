"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

function campus() {
  const model = new THREE.Group();
  const pieces: THREE.BufferGeometry[] = [];
  const outlines: THREE.BufferGeometry[] = [];
  const blue = "#285690", roof = "#132d55", ice = "#9bddff", gold = "#ffc365";

  function part(geometry: THREE.BufferGeometry, x: number, y: number, z: number, tint: string, edge?: string) {
    geometry.translate(x, y, z);
    const solid = geometry.index ? geometry.toNonIndexed() : geometry;
    solid.deleteAttribute("uv");
    const paint = (shape: THREE.BufferGeometry, hex: string) => {
      const color = new THREE.Color(hex);
      const rgb = new Float32Array(shape.attributes.position.count * 3);
      for (let i = 0; i < rgb.length; i += 3) color.toArray(rgb, i);
      shape.setAttribute("color", new THREE.BufferAttribute(rgb, 3));
    };
    paint(solid, tint);
    pieces.push(solid);
    if (edge) {
      const lines = new THREE.EdgesGeometry(geometry, 24);
      paint(lines, edge);
      outlines.push(lines);
    }
  }
  function box(x: number, y: number, z: number, w: number, h: number, d: number, tint: string, edge?: string) {
    part(new THREE.BoxGeometry(w, h, d), x, y, z, tint, edge);
  }

  // A stepped site model, with two classroom wings and a solar canopy.
  box(0, -0.36, 0, 9.8, 0.22, 6.4, roof, "#438cff");
  box(0, -0.14, 0, 10, 0.24, 6.6, "#163b58", ice);
  box(0, 0, 0.3, 9.6, 0.06, 5.6, "#134a4e");
  box(0, 0.05, 2, 2, 0.06, 2.5, blue, ice);
  for (const side of [-1, 1]) {
    const x = side * 2.55;
    box(x, 1.05, -0.65, 3, 2.1, 2.9, blue, ice);
    for (const y of [0.55, 1.53]) {
      box(x, y - 0.46, -0.65, 3.14, 0.1, 3.04, roof, "#569bff");
      for (let j = -2; j <= 2; j++) {
        const glass = (j + side) % 3 === 0 ? gold : "#63c6ff";
        box(x + j * 0.55, y, 0.82, 0.4, 0.6, 0.04, glass);
        box(4.07 * side, y, -0.65 + j * 0.54, 0.04, 0.6, 0.38, glass);
      }
    }
    box(x, 2.13, -0.65, 3.25, 0.16, 3.12, roof, ice);
    for (let col = -1; col <= 1; col++) {
      for (let row = -1; row <= 1; row++) {
        box(x + col * 0.93, 2.26, -0.65 + row * 0.84, 0.86, 0.07, 0.76, "#164284", "#6eb5ff");
      }
    }
    for (const [i, offset] of [4.25, 3.5, 2.75].entries()) {
      const h = i === 1 ? 1.55 : 1.15;
      box(side * offset, 0.38, 1.8, 0.09, 0.7, 0.09, gold);
      part(new THREE.IcosahedronGeometry(0.46, 0).scale(1, h, 1), side * offset, h * 0.78, 1.8, "#15966a", "#64efb5");
    }
    box(side * 0.96, 1.66, 1.35, 0.15, 3.32, 0.14, gold);
  }
  box(0, 1.64, -0.4, 2.15, 3.28, 3.4, roof, ice);
  box(0, 3.34, -0.32, 2.5, 0.17, 3.8, blue, gold);
  box(0, 1.41, 1.6, 2.35, 0.12, 1, blue, ice);
  for (const x of [-0.36, 0.36]) box(x, 0.71, 1.32, 0.66, 1.23, 0.06, "#307ad2", ice);
  part(new THREE.TorusGeometry(0.48, 0.04, 6, 40), 0, 2.43, 1.36, gold);
  box(0, 2.58, 1.38, 0.05, 0.34, 0.05, ice);
  box(0.12, 2.43, 1.38, 0.26, 0.05, 0.05, ice);
  box(0, 4.09, -0.35, 0.045, 1.38, 0.045, ice);
  box(0.55, 4.49, -0.35, 1.1, 0.55, 0.04, "#ed8539", gold);
  for (const [i, tint] of ["#28db94", "#469bff", gold].entries()) {
    box(1.38 + i * 0.44, 0.32, 2.38, 0.34, 0.55, 0.38, tint, ice);
    box(1.38 + i * 0.44, 0.62, 2.38, 0.39, 0.08, 0.42, roof);
  }

  // Batch the architectural details so they don't require a draw call per window.
  model.add(new THREE.Mesh(mergeGeometries(pieces), new THREE.MeshLambertMaterial({ vertexColors: true })));
  model.add(new THREE.LineSegments(mergeGeometries(outlines), new THREE.LineBasicMaterial({ vertexColors: true })));
  return model;
}

export default function SchoolScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-7, 7, 5.25, -5.25, 0.1, 80);
    camera.position.set(0, 10.6, 20);
    camera.lookAt(0, 1.2, 0);
    const light = new THREE.DirectionalLight("#fff1d0", 2.2);
    light.position.set(-4, 10, 5);
    const model = campus();
    scene.add(model, light, new THREE.HemisphereLight("#e0efff", "#5395ff", 2.2));
    for (const r of [6.1, 6.55]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.025, 128), new THREE.MeshBasicMaterial({ color: "#599dff", transparent: true, opacity: 0.55 }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.58;
      scene.add(ring);
    }
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.11), new THREE.MeshBasicMaterial({ color: "#ffc365" }));
    scene.add(marker);
    let frame = 0, pointer = 0, visible = false;
    const draw = (now: number) => {
      const time = reduced.matches ? 0 : now / 1000;
      model.rotation.y += (0.52 + Math.sin(time * 0.45) * 0.22 + pointer - model.rotation.y) * 0.07;
      model.position.y = Math.sin(time * 1.4) * 0.11;
      marker.position.set(6.55 * Math.cos(time), -0.58, 6.55 * Math.sin(time));
      renderer.render(scene, camera);
      if (!canvas.hasAttribute("data-ready")) canvas.setAttribute("data-ready", "");
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    model.rotation.y = 0.52;
    const refresh = () => {
      cancelAnimationFrame(frame);
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      if (visible) draw(performance.now());
    };
    const resize = new ResizeObserver(refresh);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    const move = (e: PointerEvent) => { if (!reduced.matches) pointer = (e.offsetX / canvas.clientWidth - 0.5) * 0.8; };
    const reset = () => { pointer = 0; };
    resize.observe(canvas);
    view.observe(canvas);
    reduced.addEventListener("change", refresh);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", refresh);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="peer absolute inset-0 size-full drop-shadow-[0_12px_22px_#247bff55]" />;
}
