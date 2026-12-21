export type PillRect = { x: number; y: number; w: number; h: number };

type World = {
  setRect: (rect: PillRect) => void;
  setPointer: (x: number, y: number) => void;
  dive: (onFrame: (k: number) => void) => Promise<void>;
  dispose: () => void;
};

const ISLAND_SRC = "/entrance/island.webp";
const CLOUDS_SRC = "/entrance/clouds.jpg";
const FALL = { x0: 0.622, x1: 0.654, y0: 0.47, y1: 0.835 };
const HOME = "5,9,20";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function load(src: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  return img;
}

function cloudSprite(r: () => number) {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 260;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 46; i++) {
    const x = 90 + r() * 460, y = 120 + (r() - 0.35) * 90, rad = 40 + r() * 80;
    const grad = g.createRadialGradient(x, y, 0, x, y, rad);
    const warm = 238 + Math.round(r() * 17);
    grad.addColorStop(0, `rgba(${warm},${Math.min(255, warm + 6)},255,0.22)`);
    grad.addColorStop(1, "rgba(240,248,250,0)");
    g.fillStyle = grad;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  return c;
}

export function createEntranceWorld(canvas: HTMLCanvasElement, mobile: boolean): World {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2d context unavailable");
  const island = load(ISLAND_SRC);
  const clouds = load(CLOUDS_SRC);
  const r = seeded(7);
  const sprite = cloudSprite(r);

  const view = { W: 1, H: 1, dpr: 1 };
  const target: PillRect = { x: 0, y: 0, w: 1, h: 1 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let diveK = 0;
  let raf = 0;
  let running = true;
  const start = performance.now();

  const wisps = Array.from({ length: mobile ? 4 : 6 }, (_, i) => ({
    x: r(), y: 0.66 + r() * 0.3, s: 0.55 + r() * 0.7, v: 0.004 + r() * 0.006, a: 0.55 + r() * 0.4, front: i % 2 === 0,
  }));
  const drops = Array.from({ length: mobile ? 26 : 44 }, () => ({ u: r(), x: r(), w: 0.4 + r() * 0.9, v: 0.35 + r() * 0.35 }));
  const mist = Array.from({ length: mobile ? 18 : 30 }, () => ({ u: r(), a: r() * Math.PI * 2, d: 0.3 + r() * 0.7, s: 0.6 + r() }));
  const birds = Array.from({ length: 3 }, (_, i) => ({ x: 0.16 + i * 0.07 + r() * 0.04, y: 0.2 + r() * 0.12, s: 0.7 + r() * 0.4, p: r() * 6 }));

  const resize = () => {
    view.W = window.innerWidth;
    view.H = window.innerHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, mobile ? 2 : 2);
    canvas.width = Math.round(view.W * view.dpr);
    canvas.height = Math.round(view.H * view.dpr);
  };
  resize();

  const currentRect = (): PillRect => {
    const e = easeInOut(Math.min(diveK / 0.5, 1));
    return {
      x: lerp(target.x, 0, e),
      y: lerp(target.y, 0, e),
      w: lerp(target.w, view.W, e),
      h: lerp(target.h, view.H, e),
    };
  };

  const clip = (cur: PillRect) => {
    const full = cur.w >= view.W && cur.h >= view.H;
    const radius = full ? 0 : (Math.min(cur.w, cur.h) / 2) * (1 - diveK);
    canvas.style.clipPath = `inset(${cur.y}px ${view.W - cur.x - cur.w}px ${view.H - cur.y - cur.h}px ${cur.x}px round ${radius}px)`;
  };

  const drawSky = (R: PillRect, t: number, zoom: number, px: number, py: number) => {
    const sky = ctx.createLinearGradient(0, R.y, 0, R.y + R.h);
    sky.addColorStop(0, "#6faedb");
    sky.addColorStop(0.3, "#a9d2e8");
    sky.addColorStop(0.5, "#d7ebee");
    sky.addColorStop(0.7, "#e4f2ef");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, view.W, view.H);

    if (clouds.complete && clouds.naturalWidth) {
      const aspect = clouds.naturalWidth / clouds.naturalHeight;
      const w = Math.max(R.w * 1.12, R.h * 1.16 * aspect) * (1 + (zoom - 1) * 1.35);
      const h = w / aspect;
      const cx = R.x + R.w / 2 + Math.sin(t * 0.03) * R.w * 0.02 + px * 10;
      const top = R.y + R.h * 0.34 - h * 0.11 + py * 6 + (zoom - 1) * R.h * 0.25;
      ctx.drawImage(clouds, cx - w / 2, top, w, h);
      const fade = ctx.createLinearGradient(0, top, 0, top + h);
      fade.addColorStop(0, "rgba(111,174,219,1)");
      fade.addColorStop(0.1, "rgba(176,214,234,0.95)");
      fade.addColorStop(0.17, "rgba(214,235,240,0.55)");
      fade.addColorStop(0.26, "rgba(214,235,240,0)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, top - 2, view.W, h * 0.6);
      if (top > R.y) {
        ctx.fillStyle = "rgba(111,174,219,1)";
        ctx.fillRect(0, 0, view.W, top);
      }
    }

    const sun = ctx.createRadialGradient(R.x + R.w * 0.2, R.y + R.h * 0.5, 0, R.x + R.w * 0.2, R.y + R.h * 0.5, Math.max(R.w, R.h) * 0.55);
    sun.addColorStop(0, "rgba(255,255,248,0.6)");
    sun.addColorStop(0.25, "rgba(240,250,246,0.22)");
    sun.addColorStop(1, "rgba(235,248,244,0)");
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, view.W, view.H);
    ctx.globalCompositeOperation = "source-over";
  };

  const drawWisps = (R: PillRect, front: boolean, dt: number, zoom: number, px: number) => {
    for (const w of wisps) {
      if (w.front !== front) continue;
      w.x += w.v * dt * (front ? 1.4 : 1);
      if (w.x > 1.35) w.x = -0.35;
      const sw = R.w * 0.55 * w.s * (front ? 1.3 : 1) * zoom;
      const sh = sw * (sprite.height / sprite.width);
      const x = R.x + w.x * R.w - sw / 2 + px * (front ? 26 : 14);
      const y = R.y + R.h * w.y - sh / 2 + (zoom - 1) * R.h * (front ? 0.5 : 0.3);
      ctx.globalAlpha = w.a * (front ? 0.55 : 0.45);
      ctx.drawImage(sprite, x, y, sw, sh);
    }
    ctx.globalAlpha = 1;
  };

  const drawBirds = (R: PillRect, t: number, px: number) => {
    ctx.strokeStyle = "rgba(48,52,60,0.7)";
    ctx.lineCap = "round";
    for (const b of birds) {
      const x = R.x + ((b.x + t * 0.008) % 1.1) * R.w + px * 18;
      const y = R.y + (b.y + Math.sin(t * 0.5 + b.p) * 0.01) * R.h;
      const s = Math.max(R.w, R.h) * 0.007 * b.s;
      const f = Math.sin(t * 6 + b.p) * 0.6;
      ctx.lineWidth = Math.max(1, s * 0.22);
      ctx.beginPath();
      ctx.moveTo(x - s, y - s * f);
      ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.2, x, y);
      ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.2, x + s, y - s * f);
      ctx.stroke();
    }
  };

  const drawIsland = (R: PillRect, t: number, dt: number, zoom: number, px: number, py: number) => {
    if (!island.complete || !island.naturalWidth) return;
    const aspect = island.naturalWidth / island.naturalHeight;
    const h = Math.min(R.h * 0.72, (R.w * 0.9) / aspect) * zoom;
    const w = h * aspect;
    const cx = R.x + R.w / 2 + px * 18;
    const cy = R.y + R.h * 0.47 + Math.sin(t * 0.6) * R.h * 0.012 + py * 10 - (zoom - 1) * R.h * 0.42;
    const x = cx - w / 2, y = cy - h / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(t * 0.35) * 0.008);
    ctx.translate(-cx, -cy);
    ctx.drawImage(island, x, y, w, h);

    const fx0 = x + FALL.x0 * w, fx1 = x + FALL.x1 * w, fy0 = y + FALL.y0 * h, fy1 = y + FALL.y1 * h;
    ctx.globalCompositeOperation = "screen";
    for (const d of drops) {
      d.u = (d.u + d.v * dt) % 1;
      const yy = lerp(fy0, fy1, d.u * d.u);
      const len = (fy1 - fy0) * 0.12;
      ctx.strokeStyle = `rgba(235,246,255,${0.32 * Math.sin(d.u * Math.PI)})`;
      ctx.lineWidth = Math.max(0.6, (w / 900) * 2.2 * d.w);
      ctx.beginPath();
      const xx = lerp(fx0, fx1, d.x);
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx, Math.min(yy + len, fy1));
      ctx.stroke();
    }
    const mx = (fx0 + fx1) / 2;
    for (const m of mist) {
      m.u = (m.u + dt * 0.25) % 1;
      const rad = w * 0.012 * m.s * (0.6 + m.u * 1.8);
      const ox = Math.cos(m.a) * w * 0.05 * m.d * m.u;
      const oy = m.u * h * 0.06 * m.d;
      const g = ctx.createRadialGradient(mx + ox, fy1 + oy, 0, mx + ox, fy1 + oy, rad);
      g.addColorStop(0, `rgba(255,255,255,${0.32 * (1 - m.u)})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(mx + ox - rad, fy1 + oy - rad, rad * 2, rad * 2);
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.restore();
  };

  let last = start;
  const render = (now: number) => {
    raf = requestAnimationFrame(render);
    if (!running || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = (now - start) / 1000;
    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;

    const R = currentRect();
    clip(R);
    const dive = smooth(0.08, 1, diveK);
    const zoom = 1 + dive * dive * 3.2;
    const px = pointer.sx * (1 - diveK), py = pointer.sy * (1 - diveK);

    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    drawSky(R, t, zoom, px, py);
    drawBirds(R, t, px);
    drawWisps(R, false, dt, zoom, px);
    drawIsland(R, t, dt, zoom, px, py);
    drawWisps(R, true, dt, zoom, px);

    const haze = ctx.createLinearGradient(0, R.y, 0, R.y + R.h);
    haze.addColorStop(0, "rgba(255,255,255,0)");
    haze.addColorStop(0.8, "rgba(226,242,238,0)");
    haze.addColorStop(1, "rgba(226,242,238,0.3)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, view.W, view.H);

    const white = smooth(0.42, 0.68, diveK) * (1 - smooth(0.7, 0.92, diveK));
    if (white > 0) {
      ctx.fillStyle = `rgba(246,252,250,${white})`;
      ctx.fillRect(0, 0, view.W, view.H);
    }
    const night = smooth(0.66, 0.92, diveK);
    if (night > 0) {
      ctx.fillStyle = `rgba(${HOME},${night})`;
      ctx.fillRect(0, 0, view.W, view.H);
    }
  };
  raf = requestAnimationFrame(render);

  return {
    setRect(next) {
      resize();
      Object.assign(target, next);
      clip(currentRect());
    },
    setPointer(x, y) {
      pointer.x = x;
      pointer.y = y;
    },
    dive(onFrame) {
      const duration = 2600;
      const begin = performance.now();
      return new Promise((resolve) => {
        const step = (now: number) => {
          diveK = Math.min((now - begin) / duration, 1);
          onFrame(diveK);
          if (diveK < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}
