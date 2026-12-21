import * as THREE from "three";

export type The9State = {
  flashX: number;
  flashIntensity: number;
  ambientLevel: number;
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
  startPos: THREE.Vector3;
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

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 112 + Math.floor(((Math.sin(y * 1.7) * 0.5 + 0.5) * 18) + (Math.cos(y * 5.3) * 8));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let i = 0; i < 420; i++) {
      const y = (i * 37) % 256;
      const x = (i * 73) % 256;
      const w = 40 + ((i * 19) % 120);
      const bright = i % 2 === 0 ? 158 : 96;
      ctx.fillStyle = `rgba(${bright},${bright},${bright},0.22)`;
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x03050a);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    pos: [number, number, number],
    look: [number, number, number] = [0, 0, 0],
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...look);
    envScene.add(mesh);
  };

  // Overhead cool-silver softbox strips for photorealistic titanium reflections
  addPanel(18, 3.2, 0xeef4ff, [0, 8.2, 3.5]);
  addPanel(14, 1.8, 0xffffff, [0, 6.8, -3.2]);
  // Front-facing studio key softbox so flat front faces catch rich brushed-silver sheen
  addPanel(14, 4.5, 0x8ea4c2, [0, 2.2, 11.5]);
  addPanel(9, 2.2, 0xd8e6f8, [-3.8, 4.8, 10.2]);
  // Electric-blue high-contrast side rim reflector
  addPanel(4.6, 11, 0x2f63ff, [-9.2, 1.2, 3.2]);
  addPanel(3.0, 8.5, 0x38bdf8, [-7.2, 3.8, -2.6]);
  // Crisp titanium silver fill on opposite flank
  addPanel(4.0, 10, 0xd8e4f2, [9.2, 2.0, 4.0]);
  addPanel(5.5, 2.2, 0x9fb3cc, [5.8, -3.8, 5.2]);
  // Subtle warm industrial amber under-bounce
  addPanel(7.5, 1.8, 0xf59e0b, [2.5, -7.6, 2.8]);

  const envRT = pmrem.fromScene(envScene, 0.03);
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return envRT.texture;
}

function createArcPlateGeometry(
  innerR: number,
  outerR: number,
  arcAngle: number,
  depth: number,
  bevelSize = 0.035,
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
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function createBeveledBlockGeometry(w: number, h: number, d: number, bevel = 0.03): THREE.ExtrudeGeometry {
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(bevel * 1.3, hw * 0.3, hh * 0.3);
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
    bevelSegments: 2,
  });
  geo.translate(0, 0, -d / 2);
  return geo;
}

export function createThe9Scene(canvas: HTMLCanvasElement, isMobile: boolean): The9Controller {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const envMap = buildStudioEnvironment(renderer);
  scene.environment = envMap;

  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 60);

  // Materials
  const brushedTex = createBrushedMetalTexture();
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0xe6eef8,
    metalness: 0.88,
    roughness: 0.24,
    envMapIntensity: 1.65,
    bumpMap: brushedTex,
    bumpScale: 0.009,
  });
  const gunmetalMat = new THREE.MeshStandardMaterial({
    color: 0x3a4a62,
    metalness: 0.86,
    roughness: 0.3,
    envMapIntensity: 1.45,
    bumpMap: brushedTex,
    bumpScale: 0.007,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 1.0,
    roughness: 0.1,
    envMapIntensity: 1.9,
  });
  const blueSeamMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x2f63ff,
    emissiveIntensity: 2.2,
    metalness: 0.2,
    roughness: 0.15,
  });
  const amberAccentMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5,
    metalness: 0.3,
    roughness: 0.2,
  });

  // Lights
  const ambientLight = new THREE.AmbientLight(0x9cb8e0, 0.15);
  scene.add(ambientLight);

  // Traveling electric-blue flash light (0-0.6s) + specular sweep
  const flashLight = new THREE.PointLight(0x3b82f6, 0, 22, 1.3);
  flashLight.position.set(-6, 0.4, 3.8);
  scene.add(flashLight);

  const sweepLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
  sweepLight.position.set(-5, 3.5, 5.5);
  scene.add(sweepLight);

  const keyLight = new THREE.DirectionalLight(0xe2ecff, 1.6);
  keyLight.position.set(3.5, 5.2, 6.0);
  scene.add(keyLight);

  const amberRimLight = new THREE.PointLight(0xf59e0b, 1.6, 14, 1.5);
  amberRimLight.position.set(3.2, -3.4, 2.6);
  scene.add(amberRimLight);

  // Root group for the entire 3D sculpture
  const assemblyGroup = new THREE.Group();
  scene.add(assemblyGroup);

  const modules: MechanicalModule[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // =========================================================================
  // 1. UPPER LOOP OF THE 3D "9" — 8 interlocking machined turbine/ring modules
  // =========================================================================
  const loopCenterY = 0.68;
  const loopInnerR = 0.56;
  const loopOuterR = 1.08;
  const ringSegments = 8;
  const segAngle = (Math.PI * 2) / ringSegments;
  const plateGeo = trackGeo(createArcPlateGeometry(loopInnerR, loopOuterR, segAngle - 0.045, 0.42, 0.03));
  const chassisGeo = trackGeo(createArcPlateGeometry(loopInnerR + 0.06, loopOuterR - 0.04, segAngle - 0.08, 0.54, 0.02));
  const rimTrimGeo = trackGeo(createArcPlateGeometry(loopOuterR - 0.055, loopOuterR + 0.015, segAngle - 0.06, 0.16, 0.012));

  for (let i = 0; i < ringSegments; i++) {
    const angle = i * segAngle;
    const unit = new THREE.Group();

    const outerPlate = new THREE.Mesh(plateGeo, i % 2 === 0 ? titaniumMat : gunmetalMat);
    const backing = new THREE.Mesh(chassisGeo, gunmetalMat);
    backing.position.z = -0.06;
    const rim = new THREE.Mesh(rimTrimGeo, chromeMat);
    rim.position.z = 0.19;

    unit.add(outerPlate, backing, rim);

    // Subtle industrial amber calibration markers on opposing joints
    if (i === 0 || i === 4) {
      const pinGeo = trackGeo(createBeveledBlockGeometry(0.14, 0.055, 0.08, 0.01));
      const pin = new THREE.Mesh(pinGeo, amberAccentMat);
      pin.position.set((loopInnerR + loopOuterR) * 0.5, 0, 0.25);
      unit.add(pin);
    }

    const dirX = Math.cos(angle);
    const dirY = Math.sin(angle);
    const startOffsetR = i % 2 === 0 ? 1.55 : 0.95;
    const startZ = (i % 3 - 1) * 0.95 - 0.4;

    const targetPos = new THREE.Vector3(0, loopCenterY, 0);
    const startPos = new THREE.Vector3(
      dirX * startOffsetR,
      loopCenterY + dirY * startOffsetR * 0.72,
      startZ,
    );
    const targetRot = new THREE.Euler(0, 0, angle);
    const startRot = new THREE.Euler(
      (i % 2 === 0 ? 1 : -1) * 0.55,
      (i % 3 - 1) * 0.65,
      angle + (i % 2 === 0 ? Math.PI * 0.25 : -Math.PI * 0.25),
    );

    unit.position.copy(startPos);
    unit.rotation.copy(startRot);
    assemblyGroup.add(unit);

    modules.push({
      mesh: unit,
      startPos,
      targetPos,
      startRot,
      targetRot,
      startScale: 0.88,
      delay: 0.02 + i * 0.032,
      span: 0.64,
    });
  }

  // Inner optical electric-blue ring seam (inside the 9's eye)
  const opticalRingGeo = trackGeo(new THREE.TorusGeometry(loopInnerR - 0.03, 0.024, 12, 64));
  const opticalRing = new THREE.Mesh(opticalRingGeo, blueSeamMat);
  opticalRing.position.set(0, loopCenterY, 0.16);
  assemblyGroup.add(opticalRing);

  // =========================================================================
  // 2. DESCENDING STEM & SWEEPING TAIL OF THE 3D "9" — 7 interlocking spine blocks
  // =========================================================================
  // Architectural curve from right edge of upper loop sweeping down & left
  const tailWaypoints: Array<{ x: number; y: number; rotZ: number; w: number; h: number }> = [
    { x: 0.82, y: 0.18, rotZ: -0.06, w: 0.48, h: 0.56 },
    { x: 0.78, y: -0.28, rotZ: -0.18, w: 0.48, h: 0.56 },
    { x: 0.65, y: -0.72, rotZ: -0.40, w: 0.48, h: 0.56 },
    { x: 0.40, y: -1.10, rotZ: -0.74, w: 0.47, h: 0.56 },
    { x: 0.04, y: -1.36, rotZ: -1.16, w: 0.46, h: 0.56 },
    { x: -0.38, y: -1.45, rotZ: -1.52, w: 0.45, h: 0.54 },
    { x: -0.78, y: -1.36, rotZ: -1.84, w: 0.42, h: 0.48 },
  ];

  tailWaypoints.forEach((wp, idx) => {
    const unit = new THREE.Group();
    const outerGeo = trackGeo(createBeveledBlockGeometry(wp.w, wp.h, 0.42, 0.032));
    const innerGeo = trackGeo(createBeveledBlockGeometry(wp.w * 0.72, wp.h * 0.82, 0.52, 0.022));
    const seamGeo = trackGeo(createBeveledBlockGeometry(0.045, wp.h * 0.78, 0.06, 0.008));

    const outer = new THREE.Mesh(outerGeo, idx % 2 === 0 ? titaniumMat : gunmetalMat);
    const backing = new THREE.Mesh(innerGeo, gunmetalMat);
    backing.position.z = -0.06;
    const chromeStrip = new THREE.Mesh(seamGeo, idx === 3 || idx === 6 ? amberAccentMat : chromeMat);
    chromeStrip.position.set(wp.w * 0.34, 0, 0.22);

    unit.add(outer, backing, chromeStrip);

    // Start as industrial structural girders / cantilevered trusses across the frame
    const side = idx % 2 === 0 ? 1 : -1;
    const startPos = new THREE.Vector3(
      wp.x + side * (1.8 + idx * 0.14),
      wp.y - 0.55 + (idx - 3) * 0.28,
      -0.9 + (idx % 3) * 0.55,
    );
    const targetPos = new THREE.Vector3(wp.x, wp.y, 0);
    const startRot = new THREE.Euler(
      side * 0.42,
      -side * 0.75,
      wp.rotZ + side * Math.PI * 0.5,
    );
    const targetRot = new THREE.Euler(0, 0, wp.rotZ);

    unit.position.copy(startPos);
    unit.rotation.copy(startRot);
    assemblyGroup.add(unit);

    modules.push({
      mesh: unit,
      startPos,
      targetPos,
      startRot,
      targetRot,
      startScale: 0.9,
      delay: 0.10 + idx * 0.042,
      span: 0.62,
    });
  });

  // =========================================================================
  // 3. BACKGROUND INDUSTRIAL TRUSS RIBS (visible 0-0.9s, retract cleanly)
  // =========================================================================
  const trussGroup = new THREE.Group();
  scene.add(trussGroup);
  const beamGeo = trackGeo(createBeveledBlockGeometry(5.6, 0.14, 0.22, 0.02));
  const strutGeo = trackGeo(createBeveledBlockGeometry(0.16, 4.4, 0.22, 0.02));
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

  // Initial state driven by GSAP timeline
  const state: The9State = {
    flashX: -7.5,
    flashIntensity: 0,
    ambientLevel: 0.04,
    assemble: 0,
    lockPulse: 0,
    morphToLogo: 0,
    camX: -1.8,
    camY: -0.65,
    camZ: isMobile ? 8.2 : 6.4,
    camRoll: -0.14,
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
    // 1. Lights
    flashLight.position.set(state.flashX, 0.25, 3.6);
    flashLight.intensity = state.flashIntensity * 34;
    ambientLight.intensity = state.ambientLevel;
    sweepLight.position.set(state.sweepX, 3.2, 5.2);
    sweepLight.intensity = 1.6 + state.lockPulse * 3.8;
    amberRimLight.intensity = 1.2 + state.amberPulse * 5.2;

    // 2. Optical seam & amber glow
    blueSeamMat.emissiveIntensity = 0.35 + clamp01((state.assemble - 0.55) / 0.45) * 2.2 + state.lockPulse * 3.5;
    const ringScale = 0.6 + 0.4 * easeOutExpo(clamp01((state.assemble - 0.35) / 0.65));
    opticalRing.scale.setScalar(ringScale);
    amberAccentMat.emissiveIntensity = 0.8 + state.amberPulse * 3.4;

    // 3. Mechanical module convergence into 3D "9"
    for (let i = 0; i < modules.length; i++) {
      const m = modules[i];
      const localT = clamp01((state.assemble - m.delay) / m.span);
      const k = easeInOutQuart(localT);
      m.mesh.position.lerpVectors(m.startPos, m.targetPos, k);
      m.mesh.rotation.set(
        THREE.MathUtils.lerp(m.startRot.x, m.targetRot.x, k),
        THREE.MathUtils.lerp(m.startRot.y, m.targetRot.y, k),
        THREE.MathUtils.lerp(m.startRot.z, m.targetRot.z, k),
      );
      const s = THREE.MathUtils.lerp(m.startScale, 1, k);
      m.mesh.scale.setScalar(s);
    }

    // 4. Retract background industrial trusses cleanly as 9 locks in
    const retract = easeInOutQuart(clamp01((state.assemble - 0.25) / 0.65));
    trussBeams[0].position.y = 1.85 + retract * 3.2;
    trussBeams[1].position.y = -1.85 - retract * 3.2;
    trussBeams[2].position.x = -2.35 - retract * 4.0;
    trussBeams[3].position.x = 2.35 + retract * 4.0;
    trussGroup.visible = retract < 0.99;

    // 5. Morph 3D "9" into official MPRO 9 logo (1.5s - 1.95s)
    const morph = easeInOutQuart(clamp01(state.morphToLogo));
    assemblyGroup.rotation.y = morph * Math.PI * 0.48;
    assemblyGroup.rotation.x = morph * -0.12;
    const scaleOut = 1 - morph * 0.36;
    assemblyGroup.scale.setScalar(scaleOut);
    assemblyGroup.position.z = -morph * 2.2;
    assemblyGroup.position.y = morph * 0.14;

    // 6. Camera choreography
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
    brushedTex.dispose();
    envMap.dispose();
    renderer.dispose();
  };

  return { state, resize, renderFrame, dispose };
}
