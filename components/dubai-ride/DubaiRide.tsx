'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import styles from './DubaiRide.module.css';

export type StopContent = {
  name: string;
  area: string;
  stats: [value: string, label: string][];
  text: string;
};

export type DubaiRideLabels = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  hint: string;
  board: string;
  nextStop: string;
  speed: string;
  distance: string;
  endOfLine: string;
  stop: string;
  sceneLabel: string;
};

export type DubaiRideProps = {
  
  content?: StopContent[];
  labels?: Partial<DubaiRideLabels>;
  
  lengthVh?: number;
  
  staticBelow?: number;
  
  exitColor?: string;
  dir?: 'ltr' | 'rtl';
  className?: string;
};

const DEFAULT_CONTENT: StopContent[] = [
  {
    name: 'Dubai Frame',
    area: 'Zabeel Park',
    stats: [['150 m', 'height'], ['93 m', 'width'], ['2018', 'opened']],
    text: 'Two towers joined by a glass-floored bridge. Stand in the middle and you see old Dubai through one side and the new skyline through the other.',
  },
  {
    name: 'Museum of the Future',
    area: 'Sheikh Zayed Road',
    stats: [['77 m', 'height'], ['7', 'floors'], ['2022', 'opened']],
    text: 'A steel ring with no columns inside. The Arabic calligraphy cut into the shell is also the windows.',
  },
  {
    name: 'Burj Khalifa',
    area: 'Downtown Dubai',
    stats: [['828 m', 'height'], ['163', 'floors'], ['2010', 'opened']],
    text: 'The tallest building in the world. Its three wings step back one after another as the tower climbs, which is what gives it the spiral outline.',
  },
  {
    name: 'Burj Al Arab',
    area: 'Jumeirah',
    stats: [['321 m', 'height'], ['280 m', 'offshore'], ['1999', 'opened']],
    text: 'A hotel on its own artificial island, shaped like the sail of a dhow and linked to the beach by a private bridge.',
  },
  {
    name: 'Ain Dubai',
    area: 'Bluewaters Island',
    stats: [['250 m', 'height'], ['48', 'cabins'], ['2021', 'opened']],
    text: 'The tallest observation wheel in the world, standing off the Marina coast on Bluewaters Island.',
  },
];

const DEFAULT_LABELS: DubaiRideLabels = {
  eyebrow: 'MPRO9 / Dubai',
  title: 'Dubai,',
  titleAccent: 'in one ride.',
  intro: 'Five landmarks along 25 kilometres of track, from Zabeel Park to Bluewaters Island. Scroll to drive the train.',
  hint: 'Scroll to depart',
  board: 'Red Line corridor',
  nextStop: 'Next stop',
  speed: 'Speed',
  distance: 'Distance',
  endOfLine: 'End of line',
  stop: 'Stop',
  sceneLabel: 'Animated wireframe model of a metro train passing five Dubai landmarks',
};


const GEO = [
  { x: 300, z: -130, cam: [-34, 18, 84, 10, 36, -130] },
  { x: 750, z: -95, cam: [-24, 20, 62, 8, 30, -95] },
  { x: 1200, z: -320, cam: [-64, 15, 132, 0, 152, -320] },
  { x: 1650, z: -270, cam: [-44, 20, 92, 4, 58, -270] },
  { x: 2100, z: -235, cam: [-34, 18, 92, 0, 52, -235] },
] as const;
const LEN = 2400;
const KM = 25;

type RideHud = {
  section: HTMLElement;
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  speed: HTMLElement | null;
  km: HTMLElement | null;
  next: HTMLElement | null;
  clock: HTMLElement | null;
  fill: HTMLElement | null;
  intro: HTMLElement | null;
  exit: HTMLElement | null;
  dots: (HTMLElement | null)[];
  names: string[];
  endOfLine: string;
  dotOnClass: string;
  onStop: (index: number) => void;
};

class LineBuilder {
  p: number[] = [];
  seg(a: number, b: number, c: number, d: number, e: number, f: number) {
    this.p.push(a, b, c, d, e, f);
    return this;
  }
  rect(cx: number, y: number, cz: number, w: number, d: number) {
    const a = w / 2, b = d / 2;
    return this.seg(cx - a, y, cz - b, cx + a, y, cz - b)
      .seg(cx + a, y, cz - b, cx + a, y, cz + b)
      .seg(cx + a, y, cz + b, cx - a, y, cz + b)
      .seg(cx - a, y, cz + b, cx - a, y, cz - b);
  }
  box(cx: number, y0: number, cz: number, w: number, h: number, d: number, step = 0) {
    const a = w / 2, b = d / 2;
    this.rect(cx, y0, cz, w, d).rect(cx, y0 + h, cz, w, d);
    for (const [sx, sz] of [[-a, -b], [a, -b], [a, b], [-a, b]]) this.seg(cx + sx, y0, cz + sz, cx + sx, y0 + h, cz + sz);
    if (step) for (let y = y0 + step; y < y0 + h - 0.01; y += step) this.rect(cx, y, cz, w, d);
    return this;
  }
  circle(cx: number, cy: number, cz: number, r: number, n: number, plane: 'xy' | 'xz') {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
      if (plane === 'xy') this.seg(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz, cx + Math.cos(b) * r, cy + Math.sin(b) * r, cz);
      else this.seg(cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r, cx + Math.cos(b) * r, cy, cz + Math.sin(b) * r);
    }
    return this;
  }
  build(color: number, opacity = 1) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
  }
}

function mountRide(hud: RideHud): () => void {
  const BG = 0x08090d, GOLD = 0xf6c453, BLUE = 0x3f6bff, ICE = 0xcfe0ff;

  const renderer = new THREE.WebGLRenderer({ canvas: hud.canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 1024 ? 1.5 : 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.00105);
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 5000);

  const fillMat = new THREE.MeshBasicMaterial({ color: BG, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const fillBox = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fillMat);
    m.position.set(x, y, z);
    return m;
  };
  const edgeMesh = (geo: THREE.BufferGeometry, color: number, opacity = 1) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, fillMat));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity })));
    return g;
  };
  let seed = 83;
  const rnd = () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  
  const dubaiFrame = () => {
    const g = new THREE.Group(), lb = new LineBuilder();
    lb.box(-15.5, 0, 0, 6, 60, 5, 2.5).box(15.5, 0, 0, 6, 60, 5, 2.5).box(0, 55, 0, 25, 5, 5).box(0, 0, 0, 40, 2, 9);
    for (let x = -12; x <= 12; x += 2.4) lb.seg(x, 55, 2.5, x, 60, 2.5).seg(x, 55, -2.5, x, 60, -2.5);
    g.add(fillBox(6, 60, 5, -15.5, 30, 0), fillBox(6, 60, 5, 15.5, 30, 0), fillBox(25, 5, 5, 0, 57.5, 0), fillBox(40, 2, 9, 0, 1, 0));
    g.add(lb.build(GOLD));
    g.scale.setScalar(1.25);
    return g;
  };
  const museum = () => {
    const g = new THREE.Group();
    const pod = edgeMesh(new THREE.CylinderGeometry(26, 38, 10, 32), GOLD, 0.55);
    pod.position.y = 5;
    g.add(pod);
    const pl = new LineBuilder();
    for (let i = 1; i < 4; i++) pl.circle(0, i * 2.5, 0, 38 - i * 3, 48, 'xz');
    g.add(pl.build(GOLD, 0.35));
    const tg = new THREE.TorusGeometry(15, 7.6, 12, 44);
    const ring = new THREE.Group();
    ring.add(new THREE.Mesh(tg, fillMat));
    ring.add(new THREE.LineSegments(new THREE.WireframeGeometry(tg), new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.9 })));
    ring.scale.set(1.42, 1, 1);
    ring.rotation.z = 0.13;
    ring.rotation.y = 0.25;
    ring.position.y = 33;
    g.add(ring);
    return g;
  };
  const burjKhalifa = () => {
    const g = new THREE.Group(), H = 331, CORE = 266;
    const core = edgeMesh(new THREE.CylinderGeometry(3.4, 9, CORE, 6), GOLD);
    core.position.y = CORE / 2;
    g.add(core);
    const spire = edgeMesh(new THREE.CylinderGeometry(0.15, 3.4, H - CORE, 6), GOLD);
    spire.position.y = CORE + (H - CORE) / 2;
    g.add(spire);
    const rings = new LineBuilder();
    for (let y = 6; y < CORE; y += 6) rings.circle(0, y, 0, 9 - ((9 - 3.4) * y) / CORE, 6, 'xz');
    for (let y = CORE + 8; y < H - 6; y += 8) rings.circle(0, y, 0, 3.4 * (1 - (y - CORE) / (H - CORE)), 6, 'xz');
    g.add(rings.build(GOLD, 0.6));
    for (let i = 0; i < 3; i++) {
      const sub = new THREE.Group(), lb = new LineBuilder();
      sub.rotation.y = (i * Math.PI * 2) / 3 + 0.5;
      for (let j = 0; j < 6; j++) {
        const r = 9 + j * 6.5, h = 258 * (1 - (j * 3 + i + 1) / 21), w = 11 - j * 1.15;
        lb.box(r, 0, 0, 6.5, h, w, 6);
        sub.add(fillBox(6.5, h, w, r, h / 2, 0));
      }
      sub.add(lb.build(GOLD));
      g.add(sub);
    }
    const base = new LineBuilder();
    base.circle(0, 0.4, 0, 62, 64, 'xz').circle(0, 0.4, 0, 74, 64, 'xz');
    g.add(base.build(GOLD, 0.3));
    return g;
  };
  const burjAlArab = () => {
    const g = new THREE.Group(), lb = new LineBuilder(), N = 28, SH = 112, xb = -16;
    const xf = (t: number) => xb + 48 * Math.pow(Math.cos((t * Math.PI) / 2), 0.65);
    const s = (t: number) => 1 + 15 * (1 - t);
    let pl: [number, number, number] | null = null;
    for (let k = 0; k <= N; k++) {
      const t = k / N, y = t * SH, x = xf(t), z = s(t);
      lb.seg(xb, y, 0, x, y, z).seg(x, y, z, x, y, -z).seg(x, y, -z, xb, y, 0);
      if (pl) lb.seg(pl[0], pl[1], pl[2], x, y, z).seg(pl[0], pl[1], -pl[2], x, y, -z);
      if (k % 4 === 0 && k + 4 <= N) {
        const t2 = (k + 4) / N;
        lb.seg(x, y, z, xf(t2), t2 * SH, -s(t2)).seg(x, y, -z, xf(t2), t2 * SH, s(t2));
      }
      pl = [x, y, z];
    }
    lb.seg(xb, 0, 0, xb, 128, 0).seg(xb, 128, 0, xf(0.82), 0.82 * SH, 0).seg(xb, 120, 0, xf(0.9), 0.9 * SH, 0);
    lb.circle(xb - 8, 94, 0, 5.5, 24, 'xz').seg(xb, 94, 0, xb - 8, 94, 0).seg(xb, 88, 0, xb - 8, 94, 0);
    g.add(lb.build(GOLD));
    const isl = new LineBuilder();
    isl.circle(6, 0.5, 0, 40, 48, 'xz').circle(6, 0.5, 0, 34, 48, 'xz').seg(6, 0.5, 40, 6, 0.5, 150).seg(10, 0.5, 40, 10, 0.5, 150);
    g.add(isl.build(GOLD, 0.4));
    g.scale.setScalar(1.3);
    return g;
  };
  const wheel = new THREE.Group();
  const ainDubai = () => {
    const g = new THREE.Group(), R = 46, cy = 54;
    wheel.position.y = cy;
    const lb = new LineBuilder();
    lb.circle(0, 0, 2.5, R, 96, 'xy').circle(0, 0, -2.5, R, 96, 'xy').circle(0, 0, 0, R - 3, 96, 'xy').circle(0, 0, 0, 5, 16, 'xy');
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a);
      lb.seg(c * 5, n * 5, 0, c * (R - 3), n * (R - 3), 0).seg(c * R, n * R, 2.5, c * R, n * R, -2.5);
      const px = c * (R + 2.6), py = n * (R + 2.6), tx = -n * 1.5, ty = c * 1.5, ox = c * 1.1, oy = n * 1.1;
      lb.seg(px - tx - ox, py - ty - oy, 0, px + tx - ox, py + ty - oy, 0)
        .seg(px + tx - ox, py + ty - oy, 0, px + tx + ox, py + ty + oy, 0)
        .seg(px + tx + ox, py + ty + oy, 0, px - tx + ox, py - ty + oy, 0)
        .seg(px - tx + ox, py - ty + oy, 0, px - tx - ox, py - ty - oy, 0);
    }
    wheel.add(lb.build(GOLD));
    g.add(wheel);
    const legs = new LineBuilder();
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) legs.seg(sx * 26, 0, sz * 11, 0, cy, sz * 4);
    legs.seg(0, cy, -4, 0, cy, 4).circle(0, 0.5, 0, 44, 48, 'xz').circle(0, 0.5, 0, 60, 48, 'xz');
    g.add(legs.build(GOLD, 0.8));
    return g;
  };
  [dubaiFrame, museum, burjKhalifa, burjAlArab, ainDubai].forEach((build, i) => {
    const m = build();
    m.position.set(GEO[i].x + 10, 0, GEO[i].z);
    scene.add(m);
  });

  
  {
    const lb = new LineBuilder(), boxes: number[][] = [], COAST = 1480;
    for (let n = 0; n < 560; n++) {
      const x = -350 + rnd() * 3150, z = -(38 + Math.pow(rnd(), 1.4) * 560);
      let h = 16 + rnd() * 58;
      const w = 10 + rnd() * 16, d = 10 + rnd() * 16;
      let skip = false;
      for (const s of GEO) if (Math.abs(x - (s.x + 10)) < 82 && z > s.z - 70) skip = true;
      if (x > COAST && z < -150) skip = true;
      if (skip) continue;
      h *= 1 + 1.7 * Math.exp(-Math.pow((x - 1200) / 300, 2)) + 0.9 * Math.exp(-Math.pow((x - 760) / 220, 2));
      if (x > 1900) h *= 1.9;
      lb.box(x, 0, z, w, h, d, rnd() > 0.45 ? 7 : 0);
      boxes.push([x, h, z, w, d]);
    }
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), fillMat, boxes.length), m4 = new THREE.Matrix4();
    boxes.forEach(([x, h, z, w, d], i) => {
      m4.makeScale(w, h, d);
      m4.setPosition(x, h / 2, z);
      inst.setMatrixAt(i, m4);
    });
    scene.add(inst, lb.build(BLUE, 0.55));
    const sea = new LineBuilder();
    for (let z = -170; z > -900; z -= 20)
      for (let x = COAST; x < 3000; x += 16)
        sea.seg(x, 0.4 + Math.sin(x * 0.05 + z * 0.3) * 0.9, z, x + 16, 0.4 + Math.sin((x + 16) * 0.05 + z * 0.3) * 0.9, z);
    sea.seg(COAST, 0.3, -150, 3000, 0.3, -150).seg(COAST, 0.3, -150, COAST, 0.3, -900);
    scene.add(sea.build(BLUE, 0.3));
    const grid = new THREE.GridHelper(6400, 256, 0x1a2a66, 0x111a40);
    grid.position.set(1200, 0, 0);
    const gm = grid.material as THREE.Material;
    gm.transparent = true;
    gm.opacity = 0.55;
    scene.add(grid);
  }

  
  const TY = 14;
  {
    const lb = new LineBuilder();
    for (const z of [-1.1, 1.1]) lb.seg(-500, TY + 0.5, z, LEN + 500, TY + 0.5, z);
    for (const z of [-3, 3]) lb.seg(-500, TY, z, LEN + 500, TY, z).seg(-500, TY - 1.4, z * 0.7, LEN + 500, TY - 1.4, z * 0.7);
    for (let x = -480; x < LEN + 500; x += 40) {
      lb.box(x, 0, 0, 2.2, TY - 1.4, 2.2);
      lb.seg(x, TY - 1.4, -2.1, x, TY, -3).seg(x, TY - 1.4, 2.1, x, TY, 3);
    }
    for (let x = -500; x < LEN + 500; x += 4) lb.seg(x, TY + 0.3, -1.5, x, TY + 0.3, 1.5);
    scene.add(lb.build(BLUE, 0.8));
    const st = new LineBuilder();
    for (const s of GEO) {
      for (let dx = -30; dx <= 30; dx += 3) {
        const k = 1 - Math.pow(dx / 30, 2) * 0.55, ry = 9.5 * k, rz = 10 * k;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI, b = ((i + 1) / 12) * Math.PI;
          st.seg(s.x + dx, TY + Math.sin(a) * ry, Math.cos(a) * rz, s.x + dx, TY + Math.sin(b) * ry, Math.cos(b) * rz);
        }
      }
      for (let i = 0; i <= 12; i += 2) {
        const a = (i / 12) * Math.PI;
        for (let dx = -30; dx < 30; dx += 3) {
          const k1 = 1 - Math.pow(dx / 30, 2) * 0.55, k2 = 1 - Math.pow((dx + 3) / 30, 2) * 0.55;
          st.seg(s.x + dx, TY + Math.sin(a) * 9.5 * k1, Math.cos(a) * 10 * k1, s.x + dx + 3, TY + Math.sin(a) * 9.5 * k2, Math.cos(a) * 10 * k2);
        }
      }
    }
    scene.add(st.build(GOLD, 0.22));
  }
  const train = new THREE.Group();
  {
    const lb = new LineBuilder(), win = new LineBuilder();
    for (let i = 0; i < 5; i++) {
      const cx = -i * 15.2;
      lb.box(cx, 0, 0, 14.4, 3.5, 2.9);
      train.add(fillBox(14.4, 3.5, 2.9, cx, 1.75, 0));
      for (const z of [1.47, -1.47]) {
        win.seg(cx - 6.4, 1.7, z, cx + 6.4, 1.7, z).seg(cx - 6.4, 2.7, z, cx + 6.4, 2.7, z);
        for (let x = -6.4; x <= 6.4; x += 1.6) win.seg(cx + x, 1.7, z, cx + x, 2.7, z);
      }
    }
    lb.seg(7.2, 0, -1.45, 9.4, 0.9, -0.9).seg(7.2, 0, 1.45, 9.4, 0.9, 0.9).seg(7.2, 3.5, -1.45, 9.4, 2.2, -0.9).seg(7.2, 3.5, 1.45, 9.4, 2.2, 0.9)
      .seg(9.4, 0.9, -0.9, 9.4, 0.9, 0.9).seg(9.4, 2.2, -0.9, 9.4, 2.2, 0.9).seg(9.4, 0.9, -0.9, 9.4, 2.2, -0.9).seg(9.4, 0.9, 0.9, 9.4, 2.2, 0.9);
    train.add(lb.build(ICE), win.build(GOLD));
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.Float32BufferAttribute([9.6, 1.2, -0.6, 9.6, 1.2, 0.6], 3));
    train.add(new THREE.Points(hg, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2 })));
    train.position.y = TY + 0.6;
    scene.add(train);
  }

  
  const dustGeo = new THREE.BufferGeometry();
  {
    const n = 2600, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      p[i * 3] = -400 + rnd() * 3300;
      p[i * 3 + 1] = rnd() * rnd() * 380;
      p[i * 3 + 2] = -750 + rnd() * 950;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  }
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x9db1ff, size: 0.9, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(dust);

  
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.8, 0.65, 0));
  composer.addPass(new OutputPass());

  const compact = window.matchMedia('(max-width: 1024px), (hover: none)');
  let waypoints: number[] = [];
  const resize = () => {
    const w = hud.stage.clientWidth || 1, h = hud.stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 72 : w / h < 1.3 ? 60 : 50;
    if (compact.matches) {
      camera.clearViewOffset();
      camera.fov = Math.max(58, 74 / camera.aspect);
      // Match each camera stop to the text below the sticky scene, including translated copy.
      waypoints = Array.from(hud.section.querySelectorAll<HTMLElement>('li'), item =>
        item.offsetTop - h + item.offsetHeight / 2 - (window.innerHeight - h - 80) / 2
      );
    } else if (w / h > 1.3) camera.setViewOffset(w, h, -w * 0.11, -h * 0.03, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.12, w, h);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(hud.stage);
  ro.observe(hud.section);
  resize();

  
  const CRUISE = [-48, 22, 74, 34, 22, -50], INTRO = [-150, 95, 190, 190, 45, -140];
  const cur = new Float32Array(6), look = new THREE.Vector3();
  let sp = 0, last = performance.now(), spd = 0, lastTx = 0, raf = 0, shown = -2, first = true;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const rect = hud.section.getBoundingClientRect();
    const max = rect.height - window.innerHeight;
    let p = max > 0 ? Math.min(1, Math.max(0, -rect.top / max)) : 0;
    if (compact.matches && waypoints.length) {
      const scroll = Math.max(0, 80 - rect.top);
      const next = waypoints.findIndex(y => y > scroll);
      if (next < 0) {
        p = GEO[waypoints.length - 1].x / LEN;
      } else {
        const start = next ? waypoints[next - 1] : 0;
        const from = next ? GEO[next - 1].x : 0;
        const fraction = (scroll - start) / (waypoints[next] - start);
        const eased = fraction * fraction * (3 - 2 * fraction);
        p = (from + (GEO[next].x - from) * eased) / LEN;
      }
    }
    const entry = compact.matches ? 1 : Math.min(1, Math.max(0, (window.innerHeight - rect.top) / window.innerHeight));
    const entryEase = entry * entry * (3 - 2 * entry);
    hud.stage.style.transform = `scale(${0.84 + entryEase * 0.16})`;
    hud.stage.style.opacity = String(0.16 + entryEase * 0.84);
    hud.stage.style.filter = `blur(${(1 - entryEase) * 12}px)`;
    if (first) { sp = p; first = false; } else sp += (p - sp) * Math.min(1, dt * 3.2);
    const tx = sp * LEN;
    train.position.x = tx;

    const ws = [Math.exp(-Math.pow(tx / 190, 2))];
    const ks: ArrayLike<number>[] = [INTRO];
    let W = ws[0];
    for (const s of GEO) {
      const w = Math.exp(-Math.pow((tx - s.x) / 165, 2));
      ws.push(w); ks.push(s.cam); W += w;
    }
    const norm = W > 1 ? 1 / W : 1, rest = Math.max(0, 1 - W);
    for (let k = 0; k < 6; k++) {
      let v = CRUISE[k] * rest;
      for (let i = 0; i < ws.length; i++) v += ks[i][k] * ws[i] * norm;
      cur[k] = v;
    }
    camera.position.set(tx + cur[0] + Math.sin(now * 0.0004) * 1.5, cur[1], cur[2]);
    look.set(tx + cur[3], cur[4], cur[5]);
    camera.lookAt(look);
    wheel.rotation.z = now * 0.00008;
    dust.position.y = Math.sin(now * 0.0003) * 3;

    const v = dt > 0 ? Math.abs(tx - lastTx) / dt : 0;
    lastTx = tx;
    spd += (Math.min(90, v * 0.55) - spd) * Math.min(1, dt * 5);
    if (hud.speed) hud.speed.textContent = String(Math.round(spd));
    if (hud.km) hud.km.textContent = (sp * KM).toFixed(1);
    let near = -1, nextName = hud.endOfLine;
    GEO.forEach((s, i) => {
      if (Math.abs(tx - s.x) < 125) near = i;
      hud.dots[i]?.classList.toggle(hud.dotOnClass, tx > s.x - 12);
    });
    for (let i = 0; i < GEO.length; i++) if (GEO[i].x > tx + 12) { nextName = hud.names[i]; break; }
    if (hud.next) hud.next.textContent = nextName;
    if (near !== shown) { shown = near; hud.onStop(near); }
    if (hud.fill) hud.fill.style.width = sp * 100 + '%';
    if (hud.intro) hud.intro.style.opacity = String(Math.max(0, 1 - sp * 40));
    if (hud.exit) hud.exit.style.opacity = String(Math.min(1, Math.max(0, (sp - 0.955) / 0.04)));
    if (hud.clock) hud.clock.textContent = new Date(Date.now() + 4 * 3600e3).toISOString().slice(11, 16) + ' GST';

    composer.render();
  };
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  io.observe(hud.section);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else if (mat) mat.dispose();
    });
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}

function canUseWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function DubaiRide({
  content = DEFAULT_CONTENT,
  labels,
  lengthVh = 700,
  staticBelow = 0,
  exitColor = '#06181a',
  dir = 'ltr',
  className,
}: DubaiRideProps) {
  const L = { ...DEFAULT_LABELS, ...labels };
  const stops = content.slice(0, GEO.length);

  const [mode, setMode] = useState<'static' | 'ride'>('static');
  const [active, setActive] = useState(-1);
  const [lastShown, setLastShown] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);
  const kmRef = useRef<HTMLSpanElement>(null);
  const nextRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const small = window.matchMedia(`(max-width: ${Math.max(0, staticBelow - 1)}px)`);
    const pick = () => setMode(!reduce.matches && !(staticBelow > 0 && small.matches) && canUseWebGL() ? 'ride' : 'static');
    pick();
    reduce.addEventListener('change', pick);
    small.addEventListener('change', pick);
    return () => {
      reduce.removeEventListener('change', pick);
      small.removeEventListener('change', pick);
    };
  }, [staticBelow]);

  const names = stops.map((s) => s.name).join('|');
  useEffect(() => {
    if (mode !== 'ride' || !sectionRef.current || !stageRef.current || !canvasRef.current) return;
    let dispose: (() => void) | undefined;
    try {
      dispose = mountRide({
        section: sectionRef.current,
        stage: stageRef.current,
        canvas: canvasRef.current,
        speed: speedRef.current,
        km: kmRef.current,
        next: nextRef.current,
        clock: clockRef.current,
        fill: fillRef.current,
        intro: introRef.current,
        exit: exitRef.current,
        dots: dotRefs.current,
        names: names.split('|'),
        endOfLine: L.endOfLine,
        dotOnClass: styles.dotOn,
        onStop: (i) => {
          setActive(i);
          if (i >= 0) setLastShown(i);
        },
      });
    } catch {
      setMode('static');
    }
    return () => dispose?.();
  }, [mode, names, L.endOfLine]);

  const guide = (
      <div className={styles.guide}>
        <p className={`${styles.mono} ${styles.eyebrow}`}>{L.eyebrow}</p>
        <h2 className={styles.title}>
          {L.title} <em>{L.titleAccent}</em>
        </h2>
        {mode === 'ride' && <p className={styles.guideIntro}>{L.intro}</p>}
        <ol className={styles.grid}>
          {stops.map((s, i) => (
            <li key={s.name} className={styles.gridCard}>
              <span className={`${styles.mono} ${styles.idx}`}>
                {L.stop} 0{i + 1}
              </span>
              <h3>{s.name}</h3>
              <span className={`${styles.mono} ${styles.area}`}>{s.area}</span>
              <dl className={styles.stats}>
                {s.stats.map(([v, l]) => (
                  <div key={l}>
                    <dd>{v}</dd>
                    <dt className={styles.mono}>{l}</dt>
                  </div>
                ))}
              </dl>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
  );

  if (mode === 'static') {
    return (
      <section className={[styles.static, className].filter(Boolean).join(' ')} dir={dir} aria-label={`${L.title} ${L.titleAccent}`}>
        {guide}
      </section>
    );
  }

  const card = stops[lastShown];
  return (
    <section
      ref={sectionRef}
      className={[styles.ride, className].filter(Boolean).join(' ')}
      style={{ height: `${lengthVh}vh` }}
      dir={dir}
      aria-label={`${L.title} ${L.titleAccent}`}
    >
      <div ref={stageRef} className={styles.stage}>
        <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={L.sceneLabel} />
        <div className={styles.scrim} aria-hidden="true" />

        <p className={`${styles.hud} ${styles.mono} ${styles.brand}`}>{L.eyebrow}</p>

        <div className={`${styles.hud} ${styles.mono} ${styles.board}`} aria-hidden="true">
          <div className={styles.boardHead}>
            <span>{L.board}</span>
            <span ref={clockRef}>--:--</span>
          </div>
          <div className={styles.row}>
            <span>{L.nextStop}</span>
            <span ref={nextRef} className={styles.next}>{stops[0]?.name}</span>
          </div>
          <div className={styles.row}>
            <span>{L.speed}</span>
            <span><span ref={speedRef}>0</span> km/h</span>
          </div>
          <div className={styles.row}>
            <span>{L.distance}</span>
            <span><span ref={kmRef}>0.0</span> / {KM} km</span>
          </div>
        </div>

        <div ref={introRef} className={`${styles.hud} ${styles.intro}`}>
          <h2 className={styles.title}>
            {L.title}
            <br />
            <em>{L.titleAccent}</em>
          </h2>
          <p>{L.intro}</p>
          <div className={`${styles.mono} ${styles.hint}`}>
            <i aria-hidden="true" />
            {L.hint}
          </div>
        </div>

        <div className={`${styles.hud} ${styles.card} ${active >= 0 ? styles.cardOn : ''}`} aria-live="polite">
          {card && (
            <>
              <div className={`${styles.mono} ${styles.idx}`}>
                {L.stop} 0{lastShown + 1} / 0{stops.length}
              </div>
              <h3>{card.name}</h3>
              <div className={`${styles.mono} ${styles.area}`}>{card.area}</div>
              <dl className={styles.stats}>
                {card.stats.map(([v, l]) => (
                  <div key={l}>
                    <dd>{v}</dd>
                    <dt className={styles.mono}>{l}</dt>
                  </div>
                ))}
              </dl>
              <p>{card.text}</p>
            </>
          )}
        </div>

        <div className={`${styles.hud} ${styles.line}`} dir="ltr" aria-hidden="true">
          <div className={styles.rail} />
          <div ref={fillRef} className={styles.fill} />
          {stops.map((s, i) => (
            <div
              key={s.name}
              ref={(el) => { dotRefs.current[i] = el; }}
              className={styles.dot}
              style={{ left: `${(GEO[i].x / LEN) * 100}%` }}
            >
              <span className={styles.mono}>{s.name}</span>
            </div>
          ))}
        </div>

        <div ref={exitRef} className={styles.exit} style={{ background: exitColor }} aria-hidden="true" />
      </div>
      {guide}
    </section>
  );
}
