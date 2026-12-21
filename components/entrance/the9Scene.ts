import * as THREE from "three";

export type The9State = {
  flashX: number;
  flashIntensity: number;
  ambientLevel: number;
  orbitAngle: number;
  assemble: number;
  lockPulse: number;
  morphToLogo: number;
  camX: number;
  camY: number;
  camZ: number;
  camRoll: number;
  lookX: number;
  lookY: number;
  sweepX: number;
  amberPulse: number;
};

export type The9Controller = {
  state: The9State;
  resize: () => void;
  renderFrame: () => void;
  dispose: () => void;
};

type MechanicalModule = {
  mesh: THREE.Object3D;
  orbitRadius: number;
  orbitPhase: number;
  orbitY: number;
  orbitZ: number;
  targetPos: THREE.Vector3;
  startRot: THREE.Euler;
  targetRot: THREE.Euler;
  startScale: number;
  delay: number;
  span: number;
};

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function createBrushedMetalTextures(): { bump: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const size = 256;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = "#424242";
    rCtx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y++) {
      const grain = Math.sin(y * 1.9) * 14 + Math.cos(y * 6.7) * 9 + Math.sin(y * 13.1) * 5;
      const bVal = Math.max(0, Math.min(255, Math.round(128 + grain)));
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(0, y, size, 1);

      const rVal = Math.max(24, Math.min(110, Math.round(58 + grain * 0.85)));
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(0, y, size, 1);
    }

    for (let i = 0; i < 520; i++) {
      const y = (i * 41) % size;
      const x = (i * 79) % size;
      const w = 36 + ((i * 23) % 140);
      const bright = i % 2 === 0 ? 172 : 88;
      bCtx.fillStyle = `rgba(${bright},${bright},${bright},0.22)`;
      bCtx.fillRect(x, y, w, 1);
    }
  }

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3, 3);

  const rough = new THREE.CanvasTexture(roughCanvas);
  rough.wrapS = THREE.RepeatWrapping;
  rough.wrapT = THREE.RepeatWrapping;
  rough.repeat.set(3, 3);

  return { bump, rough };
}

/**
 * Instant (<5ms) procedural studio cubemap for photorealistic brushed-titanium
 * reflections without PMREMGenerator shader compilation stalls.
 */
function buildStudioCubeMap(): THREE.CubeTexture {
  const makeFace = (draw: (ctx: CanvasRenderingContext2D, s: number) => void) => {
    const s = 128;
    const c = document.createElement("canvas");
    c.width = s;
    c.height = s;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#04070e";
    ctx.fillRect(0, 0, s, s);
    draw(ctx, s);
    return c;
  };

  // +X (right): crisp titanium silver fill reflector
  const px = makeFace((ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#0b1324");
    g.addColorStop(0.28, "#cbd8ea");
    g.addColorStop(0.48, "#ffffff");
    g.addColorStop(0.66, "#94a3b8");
    g.addColorStop(1, "#090d16");
    ctx.fillStyle = g;
    ctx.fillRect(s * 0.14, 0, s * 0.72, s);
  });

  // -X (left): electric-blue high-contrast rim light
  const nx = makeFace((ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, "#071022");
    g.addColorStop(0.32, "#2f63ff");
    g.addColorStop(0.5, "#7dd3fc");
    g.addColorStop(0.68, "#1d4ed8");
    g.addColorStop(1, "#050914");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });

  // +Y (top): twin architectural overhead softbox strips
  const py = makeFace((ctx, s) => {
    ctx.fillStyle = "#0a1220";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(s * 0.08, s * 0.16, s * 0.84, s * 0.22);
    ctx.fillStyle = "#dbeafe";
    ctx.fillRect(s * 0.12, s * 0.58, s * 0.76, s * 0.18);
  });

  // -Y (bottom): dark obsidian floor with subtle industrial amber bounce
  const ny = makeFace((ctx, s) => {
    const g = ctx.createRadialGradient(s * 0.6, s * 0.5, 4, s * 0.5, s * 0.5, s * 0.6);
    g.addColorStop(0, "#f59e0b");
    g.addColorStop(0.38, "#78350f");
    g.addColorStop(1, "#03050a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });

  // +Z (front): studio fill gradient + angled silver sheen strips for front faces
  const pz = makeFace((ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, "#1e293b");
    g.addColorStop(0.38, "#64748b");
    g.addColorStop(0.52, "#cbd5e1");
    g.addColorStop(0.68, "#334155");
    g.addColorStop(1, "#0c1322");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.translate(s * 0.5, s * 0.5);
    ctx.rotate(-0.42);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.fillRect(-s, -s * 0.12, s * 2, s * 0.14);
    ctx.fillStyle = "rgba(56,189,248,0.45)";
    ctx.fillRect(-s, s * 0.16, s * 2, s * 0.08);
    ctx.restore();
  });

  // -Z (back): deep black with razor blue horizon
  const nz = makeFace((ctx, s) => {
    ctx.fillStyle = "#020409";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "rgba(47,99,255,0.55)";
    ctx.fillRect(0, s * 0.48, s, s * 0.05);
  });

  const cube = new THREE.CubeTexture([px, nx, py, ny, pz, nz]);
  cube.needsUpdate = true;
  cube.colorSpace = THREE.SRGBColorSpace;
  return cube;
}

function createArcPlateGeometry(
  innerR: number,
  outerR: number,
  arcAngle: number,
  depth: number,
  bevelSize = 0.032,
): THREE.ExtrudeGeometry {
  const half = arcAngle / 2;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, -half, half, false);
  shape.absarc(0, 0, innerR, half, -half, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function createBeveledBlockGeometry(w: number, h: number, d: number, bevel = 0.028): THREE.ExtrudeGeometry {
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(bevel * 1.25, hw * 0.28, hh * 0.28);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -d / 2);
  return geo;
}

export function createThe9Scene(canvas: HTMLCanvasElement, isMobile: boolean): The9Controller {
  // Reject slow software rasterizers (e.g. SwiftShader) so the 3-second budget is never breached
  const gl =
    canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: true,
    }) ||
    canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: true,
    });

  if (!gl) {
    throw new Error("Hardware WebGL unavailable");
  }

  const debugExt = gl.getExtension("WEBGL_debug_renderer_info");
  const rendererName = String(
    (debugExt ? gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) : "") ||
      gl.getParameter(gl.RENDERER) ||
      "",
  );
  if (/swiftshader|llvmpipe|softpipe|software|mesa offscreen|microsoft basic render/i.test(rendererName)) {
    throw new Error(`Software WebGL renderer detected: ${rendererName}`);
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    context: gl,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const envMap = buildStudioCubeMap();
  scene.environment = envMap;

  const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 60);

  // Photorealistic machined-metal materials
  const { bump: brushedBump, rough: brushedRough } = createBrushedMetalTextures();
  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6eef8,
    metalness: 0.92,
    roughness: 0.22,
    roughnessMap: brushedRough,
    bumpMap: brushedBump,
    bumpScale: 0.01,
    clearcoat: 0.35,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.55,
  });
  const gunmetalMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b4d66,
    metalness: 0.88,
    roughness: 0.28,
    roughnessMap: brushedRough,
    bumpMap: brushedBump,
    bumpScale: 0.008,
    clearcoat: 0.2,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.35,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 1.0,
    roughness: 0.09,
    envMapIntensity: 1.85,
  });
  const blueSeamMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x2f63ff,
    emissiveIntensity: 2.3,
    metalness: 0.2,
    roughness: 0.14,
  });
  const amberAccentMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5,
    metalness: 0.3,
    roughness: 0.2,
  });

  // Lights
  const ambientLight = new THREE.AmbientLight(0xb8d0ee, 0.18);
  scene.add(ambientLight);

  const flashLight = new THREE.PointLight(0x3b82f6, 0, 24, 1.25);
  flashLight.position.set(-6, 0.4, 3.8);
  scene.add(flashLight);

  const sweepLight = new THREE.DirectionalLight(0x7dd3fc, 2.4);
  sweepLight.position.set(-5, 3.5, 5.5);
  scene.add(sweepLight);

  const keyLight = new THREE.DirectionalLight(0xeef5ff, 2.1);
  keyLight.position.set(3.5, 5.2, 6.2);
  scene.add(keyLight);

  const amberRimLight = new THREE.PointLight(0xf59e0b, 1.8, 15, 1.4);
  amberRimLight.position.set(3.4, -3.4, 2.8);
  scene.add(amberRimLight);

  const assemblyGroup = new THREE.Group();
  scene.add(assemblyGroup);

  const modules: MechanicalModule[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // =========================================================================
  // 1. UPPER LOOP OF THE 3D "9" — 8 machined titanium & carbon-steel modules
  // =========================================================================
  const loopCenterY = 0.68;
  const loopInnerR = 0.56;
  const loopOuterR = 1.08;
  const ringSegments = 8;
  const segAngle = (Math.PI * 2) / ringSegments;
  const plateGeo = trackGeo(createArcPlateGeometry(loopInnerR, loopOuterR, segAngle - 0.04, 0.44, 0.03));
  const chassisGeo = trackGeo(createArcPlateGeometry(loopInnerR + 0.05, loopOuterR - 0.03, segAngle - 0.075, 0.56, 0.02));
  const rimTrimGeo = trackGeo(createArcPlateGeometry(loopOuterR - 0.055, loopOuterR + 0.018, segAngle - 0.05, 0.16, 0.012));
  const boltGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.06, 6));
  boltGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < ringSegments; i++) {
    const angle = i * segAngle;
    const unit = new THREE.Group();

    const outerPlate = new THREE.Mesh(plateGeo, i % 2 === 0 ? titaniumMat : gunmetalMat);
    const backing = new THREE.Mesh(chassisGeo, gunmetalMat);
    backing.position.z = -0.06;
    const rim = new THREE.Mesh(rimTrimGeo, chromeMat);
    rim.position.z = 0.2;

    // Precision hex fastener bolt on each machined segment
    const bolt = new THREE.Mesh(boltGeo, chromeMat);
    bolt.position.set(loopInnerR + 0.14, 0, 0.25);

    unit.add(outerPlate, backing, rim, bolt);

    // Subtle industrial amber calibration markers on opposing collar joints
    if (i === 0 || i === 4) {
      const pinGeo = trackGeo(createBeveledBlockGeometry(0.15, 0.055, 0.08, 0.01));
      const pin = new THREE.Mesh(pinGeo, amberAccentMat);
      pin.position.set((loopInnerR + loopOuterR) * 0.52, 0, 0.26);
      unit.add(pin);
    }

    const orbitRadius = i % 2 === 0 ? 2.6 : 1.95;
    const orbitPhase = angle + i * 0.22;
    const orbitY = loopCenterY + Math.sin(angle * 2) * 0.85;
    const orbitZ = ((i % 3) - 1) * 1.15 - 0.3;

    const targetPos = new THREE.Vector3(0, loopCenterY, 0);
    const targetRot = new THREE.Euler(0, 0, angle);
    const startRot = new THREE.Euler(
      (i % 2 === 0 ? 1 : -1) * 0.65,
      (i % 3 - 1) * 0.8,
      angle + (i % 2 === 0 ? Math.PI * 0.35 : -Math.PI * 0.35),
    );

    unit.position.set(Math.cos(orbitPhase) * orbitRadius, orbitY, Math.sin(orbitPhase) * orbitRadius * 0.55 + orbitZ);
    unit.rotation.copy(startRot);
    assemblyGroup.add(unit);

    modules.push({
      mesh: unit,
      orbitRadius,
      orbitPhase,
      orbitY,
      orbitZ,
      targetPos,
      startRot,
      targetRot,
      startScale: 0.85,
      delay: 0.02 + i * 0.028,
      span: 0.62,
    });
  }

  // Inner optical electric-blue ring + machined inner chrome collar
  const opticalRingGeo = trackGeo(new THREE.TorusGeometry(loopInnerR - 0.03, 0.024, 10, 48));
  const opticalRing = new THREE.Mesh(opticalRingGeo, blueSeamMat);
  opticalRing.position.set(0, loopCenterY, 0.17);
  assemblyGroup.add(opticalRing);

  const innerCollarGeo = trackGeo(new THREE.TorusGeometry(loopInnerR - 0.075, 0.018, 8, 48));
  const innerCollar = new THREE.Mesh(innerCollarGeo, chromeMat);
  innerCollar.position.set(0, loopCenterY, 0.14);
  assemblyGroup.add(innerCollar);

  // =========================================================================
  // 2. DESCENDING STEM & SWEEPING TAIL OF THE 3D "9" — 7 interlocking spine blocks
  // =========================================================================
  const tailWaypoints: Array<{ x: number; y: number; rotZ: number; w: number; h: number }> = [
    { x: 0.82, y: 0.22, rotZ: -0.05, w: 0.49, h: 0.58 },
    { x: 0.78, y: -0.26, rotZ: -0.18, w: 0.49, h: 0.58 },
    { x: 0.65, y: -0.71, rotZ: -0.40, w: 0.48, h: 0.58 },
    { x: 0.40, y: -1.10, rotZ: -0.74, w: 0.47, h: 0.56 },
    { x: 0.04, y: -1.36, rotZ: -1.16, w: 0.46, h: 0.56 },
    { x: -0.38, y: -1.45, rotZ: -1.52, w: 0.45, h: 0.54 },
    { x: -0.78, y: -1.36, rotZ: -1.84, w: 0.42, h: 0.48 },
  ];

  tailWaypoints.forEach((wp, idx) => {
    const unit = new THREE.Group();
    const outerGeo = trackGeo(createBeveledBlockGeometry(wp.w, wp.h, 0.44, 0.032));
    const innerGeo = trackGeo(createBeveledBlockGeometry(wp.w * 0.72, wp.h * 0.82, 0.54, 0.022));
    const seamGeo = trackGeo(createBeveledBlockGeometry(0.048, wp.h * 0.78, 0.06, 0.008));

    const outer = new THREE.Mesh(outerGeo, idx % 2 === 0 ? titaniumMat : gunmetalMat);
    const backing = new THREE.Mesh(innerGeo, gunmetalMat);
    backing.position.z = -0.06;
    const chromeStrip = new THREE.Mesh(seamGeo, idx === 3 || idx === 6 ? amberAccentMat : chromeMat);
    chromeStrip.position.set(wp.w * 0.34, 0, 0.23);

    unit.add(outer, backing, chromeStrip);

    const side = idx % 2 === 0 ? 1 : -1;
    const orbitRadius = 2.45 + idx * 0.16;
    const orbitPhase = idx * 0.85 + Math.PI * 0.4;
    const orbitY = wp.y - 0.25 + (idx - 3) * 0.34;
    const orbitZ = -0.6 + (idx % 3) * 0.75;
    const targetPos = new THREE.Vector3(wp.x, wp.y, 0);
    const startRot = new THREE.Euler(
      side * 0.55,
      -side * 0.85,
      wp.rotZ + side * Math.PI * 0.6,
    );
    const targetRot = new THREE.Euler(0, 0, wp.rotZ);

    unit.position.set(Math.cos(orbitPhase) * orbitRadius, orbitY, Math.sin(orbitPhase) * orbitRadius * 0.55 + orbitZ);
    unit.rotation.copy(startRot);
    assemblyGroup.add(unit);

    modules.push({
      mesh: unit,
      orbitRadius,
      orbitPhase,
      orbitY,
      orbitZ,
      targetPos,
      startRot,
      targetRot,
      startScale: 0.86,
      delay: 0.08 + idx * 0.038,
      span: 0.62,
    });
  });

  // =========================================================================
  // 3. BACKGROUND INDUSTRIAL TRUSS RIBS (visible 0-0.9s, retract cleanly)
  // =========================================================================
  const trussGroup = new THREE.Group();
  scene.add(trussGroup);
  const beamGeo = trackGeo(createBeveledBlockGeometry(5.6, 0.15, 0.24, 0.02));
  const strutGeo = trackGeo(createBeveledBlockGeometry(0.16, 4.4, 0.24, 0.02));
  const trussBeams: THREE.Mesh[] = [
    new THREE.Mesh(beamGeo, gunmetalMat),
    new THREE.Mesh(beamGeo, gunmetalMat),
    new THREE.Mesh(strutGeo, gunmetalMat),
    new THREE.Mesh(strutGeo, gunmetalMat),
  ];
  trussBeams[0].position.set(0, 1.85, -1.6);
  trussBeams[1].position.set(0, -1.85, -1.6);
  trussBeams[2].position.set(-2.35, 0, -1.5);
  trussBeams[3].position.set(2.35, 0, -1.5);
  trussBeams.forEach((b) => trussGroup.add(b));

  const state: The9State = {
    flashX: -7.5,
    flashIntensity: 0,
    ambientLevel: 0.08,
    orbitAngle: Math.PI * 1.45,
    assemble: 0,
    lockPulse: 0,
    morphToLogo: 0,
    camX: -1.8,
    camY: -0.55,
    camZ: isMobile ? 8.6 : 6.8,
    camRoll: -0.12,
    lookX: 0,
    lookY: -0.1,
    sweepX: -6,
    amberPulse: 0,
  };

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.fov = camera.aspect < 0.85 ? 46 : camera.aspect < 1.2 ? 40 : 35;
    camera.updateProjectionMatrix();
  };
  resize();

  const renderFrame = () => {
    flashLight.position.set(state.flashX, 0.25, 3.6);
    flashLight.intensity = state.flashIntensity * 36;
    ambientLight.intensity = state.ambientLevel;
    sweepLight.position.set(state.sweepX, 3.2, 5.2);
    sweepLight.intensity = 1.8 + state.lockPulse * 3.8;
    amberRimLight.intensity = 1.4 + state.amberPulse * 5.2;

    blueSeamMat.emissiveIntensity = 0.4 + clamp01((state.assemble - 0.55) / 0.45) * 2.2 + state.lockPulse * 3.5;
    const ringScale = 0.6 + 0.4 * easeOutExpo(clamp01((state.assemble - 0.35) / 0.65));
    opticalRing.scale.setScalar(ringScale);
    innerCollar.scale.setScalar(ringScale);
    amberAccentMat.emissiveIntensity = 0.9 + state.amberPulse * 3.4;

    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      const localT = clamp01((state.assemble - m.delay) / m.span);
      const k = easeInOutQuart(localT);
      const theta = m.orbitPhase + state.orbitAngle;
      const orbX = Math.cos(theta) * m.orbitRadius;
      const orbY = m.orbitY + Math.sin(theta * 0.5) * 0.35;
      const orbZ = Math.sin(theta) * m.orbitRadius * 0.55 + m.orbitZ;
      m.mesh.position.set(
        THREE.MathUtils.lerp(orbX, m.targetPos.x, k),
        THREE.MathUtils.lerp(orbY, m.targetPos.y, k),
        THREE.MathUtils.lerp(orbZ, m.targetPos.z, k),
      );
      m.mesh.rotation.set(
        THREE.MathUtils.lerp(m.startRot.x, m.targetRot.x, k),
        THREE.MathUtils.lerp(m.startRot.y + state.orbitAngle * 0.45, m.targetRot.y, k),
        THREE.MathUtils.lerp(m.startRot.z + state.orbitAngle * 0.35, m.targetRot.z, k),
      );
      m.mesh.scale.setScalar(THREE.MathUtils.lerp(m.startScale, 1, k));
    }

    const retract = easeInOutQuart(clamp01((state.assemble - 0.25) / 0.65));
    trussBeams[0].position.y = 1.85 + retract * 3.2;
    trussBeams[1].position.y = -1.85 - retract * 3.2;
    trussBeams[2].position.x = -2.35 - retract * 4.0;
    trussBeams[3].position.x = 2.35 + retract * 4.0;
    trussGroup.visible = retract < 0.99;

    const morph = easeInOutQuart(clamp01(state.morphToLogo));
    assemblyGroup.rotation.y = morph * Math.PI * 0.48;
    assemblyGroup.rotation.x = morph * -0.12;
    assemblyGroup.scale.setScalar(1 - morph * 0.36);
    assemblyGroup.position.z = -morph * 2.2;
    assemblyGroup.position.y = morph * 0.14;

    const aspectPull = camera.aspect < 0.85 ? 1.85 : camera.aspect < 1.15 ? 0.8 : 0;
    camera.position.set(state.camX, state.camY, state.camZ + aspectPull);
    camera.lookAt(state.lookX, state.lookY, 0);
    camera.rotation.z += state.camRoll;

    renderer.render(scene, camera);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    titaniumMat.dispose();
    gunmetalMat.dispose();
    chromeMat.dispose();
    blueSeamMat.dispose();
    amberAccentMat.dispose();
    brushedBump.dispose();
    brushedRough.dispose();
    envMap.dispose();
    renderer.dispose();
  };

  return { state, resize, renderFrame, dispose };
}
