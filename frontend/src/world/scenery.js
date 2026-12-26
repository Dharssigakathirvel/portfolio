import * as THREE from "three";
import { ACADEMY_KEEP, BRIDGE_CONFIG, BUILDINGS_DATA, LAKE_CONFIG, WATERFALL_CONFIG } from "./buildingsData";
import { distanceToAnyPath, getTerrainHeight, isInLake } from "./terrain";

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSoftDotTexture(core = "rgba(255,244,210,1)", mid = "rgba(244,200,120,0.4)") {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0.0, core);
  g.addColorStop(0.45, mid);
  g.addColorStop(1.0, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Golden-hour sunlit sky dome: royal blue zenith, airy lavender mid-sky & warm amber horizon. */
export function buildSkyDome() {
  const skyGeo = new THREE.SphereGeometry(175, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color("#21447f") },
      uMidColor: { value: new THREE.Color("#698eb8") },
      uHorizonColor: { value: new THREE.Color("#f0c893") },
      uSunDir: { value: new THREE.Vector3(-0.52, 0.24, -0.82).normalize() },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));
        float sunAmt = max(dot(dir, uSunDir), 0.0);
        col += vec3(1.0, 0.84, 0.56) * pow(sunAmt, 10.0) * 0.48;
        col += vec3(1.0, 0.96, 0.84) * smoothstep(0.992, 0.9985, sunAmt) * 0.85;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(skyGeo, skyMat);
}

/** Sunlit warm cumulus clouds drifting serenely above the highland peaks. */
export function buildClouds() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: "#f7ece0",
    emissive: "#d9b48a",
    emissiveIntensity: 0.22,
    roughness: 0.96,
  });
  const puffGeo = new THREE.SphereGeometry(1, 14, 12);
  const rand = mulberry32(717);

  const clouds = [];
  for (let i = 0; i < 12; i++) {
    const c = new THREE.Group();
    const n = 4 + Math.floor(rand() * 3);
    for (let p = 0; p < n; p++) {
      const m = new THREE.Mesh(puffGeo, mat);
      const s = 2.0 + rand() * 2.2;
      m.scale.set(s * 1.45, s * 0.52, s * 0.95);
      m.position.set((p - (n - 1) / 2) * 2.5, rand() * 0.75, (rand() - 0.5) * 1.2);
      c.add(m);
    }
    c.position.set(-78 + rand() * 156, 26 + rand() * 13, -76 + rand() * 110);
    clouds.push({ c, speed: 0.26 + rand() * 0.28, baseY: c.position.y, phase: rand() * Math.PI * 2 });
    group.add(c);
  }

  const update = (time) => {
    for (const item of clouds) {
      item.c.position.x += item.speed * 0.015;
      if (item.c.position.x > 92) item.c.position.x = -92;
      item.c.position.y = item.baseY + Math.sin(time * 0.3 + item.phase) * 0.25;
    }
  };
  return { group, update };
}

/** Natural multi-cluster broadleaf oak tree (organic rounded crown, zero sharp cones!). */
function makeBroadleafTree(scale = 1, rand, palette) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: "#5c432c", roughness: 0.94 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.4, 2.5, 8), trunkMat);
  trunk.position.y = 1.15;
  trunk.castShadow = true;
  g.add(trunk);

  // Subtle branching limb
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 1.3, 6), trunkMat);
  b1.position.set(0.45, 2.15, 0.2);
  b1.rotation.z = -0.65;
  g.add(b1);

  const canopy = new THREE.Group();
  canopy.position.y = 3.0;
  const clusters = [
    [0, 0.72, 0, 1.65],
    [-1.08, 0.15, 0.38, 1.18],
    [1.12, 0.25, -0.25, 1.24],
    [0.25, 0.2, 0.98, 1.08],
    [-0.3, 0.3, -0.95, 1.05],
    [0.45, 1.18, 0.25, 0.98],
  ];
  clusters.forEach(([x, y, z, r], i) => {
    const col = palette[(i + Math.floor(rand() * palette.length)) % palette.length];
    const m = new THREE.Mesh(
      new THREE.DodecahedronGeometry(r * (0.92 + rand() * 0.16), 1),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.88 })
    );
    m.scale.set(1.08, 0.82 + rand() * 0.18, 1.04);
    m.position.set(x, y, z);
    m.rotation.set(rand() * 1.2, rand() * 2.0, 0);
    m.castShadow = true;
    m.receiveShadow = true;
    canopy.add(m);
  });
  g.add(canopy);
  g.scale.setScalar(scale);
  return { tree: g, canopy };
}

/** Graceful weeping lakeside willow tree with drooping olive-sage fronds. */
function makeWillowTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: "#5c4a35", roughness: 0.94 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 2.7, 8), trunkMat);
  trunk.position.set(0, 1.28, 0);
  trunk.rotation.z = 0.08;
  trunk.castShadow = true;
  g.add(trunk);

  const canopy = new THREE.Group();
  canopy.position.set(0.18, 3.0, 0);
  const leafCols = ["#5e8244", "#709451", "#4d7038"];
  const crown = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.68, 1),
    new THREE.MeshStandardMaterial({ color: "#688c4b", roughness: 0.9 })
  );
  crown.scale.set(1.22, 0.78, 1.22);
  crown.castShadow = true;
  canopy.add(crown);
  for (const [ox, oy, oz, rr] of [[-0.85, 0.22, 0.45, 0.92], [0.9, 0.18, -0.35, 0.88], [0.1, 0.48, 0.2, 0.96]]) {
    const puff = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rr, 1),
      new THREE.MeshStandardMaterial({ color: leafCols[1], roughness: 0.9 })
    );
    puff.position.set(ox, oy, oz);
    puff.castShadow = true;
    canopy.add(puff);
  }

  // Hanging curtain fronds around the canopy rim
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2;
    const frond = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.08, 2.25, 6),
      new THREE.MeshStandardMaterial({ color: leafCols[i % leafCols.length], roughness: 0.9 })
    );
    frond.position.set(Math.cos(ang) * 1.48, -0.78, Math.sin(ang) * 1.48);
    frond.castShadow = true;
    canopy.add(frond);
  }
  g.add(canopy);
  g.scale.setScalar(scale);
  return { tree: g, canopy };
}

function isClear(x, z, pad = 2.6, bPad = 3.2) {
  if (isInLake(x, z, 2.2)) return false;
  if (distanceToAnyPath(x, z) < pad) return false;
  if (Math.hypot(x - ACADEMY_KEEP.x, z - ACADEMY_KEEP.z) < 12.2) return false;
  if (Math.hypot(x - BRIDGE_CONFIG.x, z - BRIDGE_CONFIG.z) < 6.0) return false;
  if (Math.hypot(x - WATERFALL_CONFIG.x, z - WATERFALL_CONFIG.z) < 7.2) return false;
  for (const b of BUILDINGS_DATA) {
    if (Math.hypot(x - b.x, z - b.z) < b.padRadius + bPad) return false;
  }
  return true;
}

/** Populates the academy grounds with organic oaks, willows, amber beeches, wildflowers & lanterns. */
export function buildScenery() {
  const group = new THREE.Group();
  const rand = mulberry32(9099);
  const swaying = [];

  const oakPalette = ["#3f6b32", "#4f7d3a", "#5f8a42", "#355a2c"];
  const beechPalette = ["#7d6938", "#9c7238", "#6d7d38", "#8f5f35"];
  const olivePalette = ["#4b7341", "#5d874e", "#3d5e37"];

  // Hand-placed hero trees framing the Castle Keep, Lake, Waterfall & 4 Wings
  const heroTrees = [
    { x: -13.5, z: -15.5, type: "oak", s: 1.25 },
    { x: 11.8, z: -15.0, type: "beech", s: 1.18 },
    { x: -27.5, z: -2.0, type: "oak", s: 1.32 },
    { x: 27.5, z: -6.5, type: "oak", s: 1.28 },
    { x: -14.8, z: 10.6, type: "willow", s: 1.15 },
    { x: 12.6, z: 14.2, type: "willow", s: 1.22 },
    { x: 15.8, z: 12.0, type: "beech", s: 1.0 },
    { x: -24.5, z: 21.5, type: "oak", s: 1.12 },
    { x: 4.5, z: 21.5, type: "beech", s: 0.96 },
    { x: -16.8, z: 23.0, type: "oak", s: 1.08 },
    { x: 26.5, z: 12.5, type: "oak", s: 1.15 },
  ];
  heroTrees.forEach((h, i) => {
    const y = getTerrainHeight(h.x, h.z);
    if (h.type === "willow") {
      const { tree, canopy } = makeWillowTree(h.s);
      tree.position.set(h.x, y - 0.14, h.z);
      swaying.push({ g: canopy, phase: i * 1.1 });
      group.add(tree);
    } else {
      const pal = h.type === "beech" ? beechPalette : oakPalette;
      const { tree, canopy } = makeBroadleafTree(h.s, rand, pal);
      tree.position.set(h.x, y - 0.16, h.z);
      swaying.push({ g: canopy, phase: i * 0.9 });
      group.add(tree);
    }
  });

  // Natural rolling woodland clusters bordering the hills & mountains
  for (let i = 0; i < 68; i++) {
    const ang = (i / 68) * Math.PI * 2 + (rand() - 0.5) * 0.18;
    const rad = 31 + rand() * 32;
    const x = Math.cos(ang) * rad;
    const z = -2 + Math.sin(ang) * (rad * 0.95);
    if (!isClear(x, z, 2.8, 3.2)) continue;
    const roll = rand();
    const pal = roll < 0.55 ? oakPalette : roll < 0.8 ? olivePalette : beechPalette;
    const { tree, canopy } = makeBroadleafTree(0.95 + rand() * 0.72, rand, pal);
    tree.position.set(x, getTerrainHeight(x, z) - 0.22, z);
    tree.rotation.y = rand() * Math.PI * 2;
    if (i % 3 === 0) swaying.push({ g: canopy, phase: rand() * 6.28 });
    group.add(tree);
  }

  // Natural flower garden beds along pathways & lakeside meadows
  const flowerCols = ["#9b7ec9", "#f2cf66", "#f2efe9", "#c9748b", "#7ca4d9"];
  const bushMat = new THREE.MeshStandardMaterial({ color: "#436e34", roughness: 0.92 });
  for (let i = 0; i < 42; i++) {
    const x = -28 + rand() * 56;
    const z = -24 + rand() * 48;
    if (!isClear(x, z, 1.4, 0.8)) continue;
    const dPath = distanceToAnyPath(x, z);
    if (dPath > 4.2 && !isInLake(x, z, 4.2)) continue;
    const fg = new THREE.Group();
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + rand() * 0.25, 0), bushMat);
    bush.scale.set(1.25, 0.62, 1.15);
    bush.castShadow = true;
    fg.add(bush);
    for (let f = 0; f < 4; f++) {
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.14 + rand() * 0.05, 6, 6),
        new THREE.MeshStandardMaterial({ color: flowerCols[(i + f) % flowerCols.length], roughness: 0.7 })
      );
      fl.position.set((rand() - 0.5) * 0.8, 0.28 + rand() * 0.16, (rand() - 0.5) * 0.8);
      fg.add(fl);
    }
    fg.position.set(x, getTerrainHeight(x, z) + 0.05, z);
    group.add(fg);
  }

  // Mossy boulders around the shoreline & hillside slopes
  const rockMat = new THREE.MeshStandardMaterial({ color: "#7c8079", roughness: 0.94 });
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const x = LAKE_CONFIG.x + Math.cos(a) * (LAKE_CONFIG.radiusX + 0.9 + rand() * 1.4);
    const z = LAKE_CONFIG.z + Math.sin(a) * (LAKE_CONFIG.radiusZ + 0.8 + rand() * 1.2);
    if (distanceToAnyPath(x, z) < 2.2) continue;
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + rand() * 0.45, 0), rockMat);
    r.scale.set(1.3, 0.62, 1.0);
    r.position.set(x, Math.max(LAKE_CONFIG.waterY - 0.1, getTerrainHeight(x, z)) + 0.1, z);
    r.rotation.y = rand() * 3.14;
    r.castShadow = true;
    r.receiveShadow = true;
    group.add(r);
  }

  // Warm wrought-iron courtyard & path lanterns with golden candlelight glow
  const ironMat = new THREE.MeshStandardMaterial({ color: "#2b2824", metalness: 0.6, roughness: 0.45 });
  const amberMat = new THREE.MeshStandardMaterial({
    color: "#fff3c4",
    emissive: "#f5b041",
    emissiveIntensity: 1.5,
  });
  const lanternCoords = [
    [-4.2, -5.2],
    [4.2, -5.2],
    [-11.8, -3.5],
    [12.4, 0.4],
    [-10.2, 15.6],
    [10.8, -8.5],
  ];
  lanternCoords.forEach(([lx, lz]) => {
    const lg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.55, 8), ironMat);
    pole.position.y = 1.25;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 6), ironMat);
    cap.position.y = 2.75;
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.22), amberMat);
    bulb.position.y = 2.52;
    lg.add(pole, bulb, cap);
    lg.position.set(lx, getTerrainHeight(lx, lz), lz);
    group.add(lg);
  });

  // Subtle golden sunlit pollen / floating magical dust particles
  const moteTex = makeSoftDotTexture("rgba(255,244,210,1)", "rgba(232,190,110,0.45)");
  const moteCount = 95;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = -32 + rand() * 64;
    motePos[i * 3 + 1] = 2.2 + rand() * 11.5;
    motePos[i * 3 + 2] = -26 + rand() * 48;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ map: moteTex, color: "#ffebc2", size: 0.42, transparent: true, opacity: 0.72, depthWrite: false })
  );
  group.add(motes);

  const update = (time) => {
    for (const s of swaying) {
      s.g.rotation.z = Math.sin(time * 0.72 + s.phase) * 0.022;
    }
    motes.position.y = Math.sin(time * 0.3) * 0.28;
  };

  return { group, update };
}
