import * as THREE from "three";
import {
  ACADEMY_KEEP,
  BRIDGE_CONFIG,
  BUILDINGS_DATA,
  LAKE_CONFIG,
  PATH_BRANCHES,
  WATERFALL_CONFIG,
} from "./buildingsData";
import { createGrassTexture, createMasonryTexture, createPathTexture, createWaterTexture } from "./textures";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const branchCurves = PATH_BRANCHES.map((branch) => ({
  ...branch,
  curve: new THREE.CatmullRomCurve3(
    branch.points.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    "catmullrom",
    0.45
  ),
}));

const sampledPathPts = [];
for (const b of branchCurves) {
  const count = Math.max(28, Math.round(b.curve.getLength() * 2.2));
  for (let i = 0; i <= count; i++) {
    const p = b.curve.getPoint(i / count);
    sampledPathPts.push({ x: p.x, z: p.z, halfW: b.width * 0.5 });
  }
}

export function distanceToAnyPath(x, z) {
  let minD = 999;
  for (let i = 0; i < sampledPathPts.length; i++) {
    const p = sampledPathPts[i];
    const d = Math.hypot(x - p.x, z - p.z) - p.halfW;
    if (d < minD) minD = d;
  }
  return minD;
}

export function isInLake(x, z, pad = 0) {
  const nx = (x - LAKE_CONFIG.x) / (LAKE_CONFIG.radiusX + pad);
  const nz = (z - LAKE_CONFIG.z) / (LAKE_CONFIG.radiusZ + pad);
  return nx * nx + nz * nz < 1.0;
}

/** Natural rolling green highland valley with lake basin, waterfall cliff & mountain ridges. */
export function getTerrainHeight(x, z) {
  // Base organic highland swells
  let h =
    1.6 +
    Math.sin(x * 0.055) * Math.cos(z * 0.058) * 1.15 +
    Math.sin(x * 0.032 - z * 0.04) * 0.85 +
    Math.cos(x * 0.11 + z * 0.09) * 0.35;

  // Gentle rise toward the north where the Academy Keep & Observatory crown the ridge
  h += smoothstep(14, -22, z) * 3.8;

  // Waterfall cliff shoulder rising sharply behind the western cascade
  const dwf = Math.hypot((x - (WATERFALL_CONFIG.x - 4.5)) / 8.5, (z - WATERFALL_CONFIG.z) / 8.5);
  h += (1 - smoothstep(0.4, 1.35, dwf)) * 7.8;

  // Majestic surrounding highland mountain range framing the horizon
  const dxM = x / 42;
  const dzM = (z + 4) / 40;
  const radial = Math.sqrt(dxM * dxM + dzM * dzM);
  h += smoothstep(0.76, 1.62, radial) * 19.5;
  h += smoothstep(0.82, 1.5, radial) * (Math.sin(x * 0.09 + 1.1) * 2.4 + Math.cos(z * 0.085 - 0.6) * 2.1);

  // Broad flat stone terrace for the central Great Academy Keep
  const dk = Math.hypot(x - ACADEMY_KEEP.x, z - ACADEMY_KEEP.z);
  if (dk < 13.5) {
    const kw = 1 - smoothstep(8.2, 13.5, dk);
    h = h * (1 - kw) + ACADEMY_KEEP.elevation * kw;
  }

  // Smooth natural ground plateaus for each of the 4 destinations
  for (const b of BUILDINGS_DATA) {
    const db = Math.hypot(x - b.x, z - b.z);
    if (db < b.padRadius + 4.2) {
      const bw = 1 - smoothstep(b.padRadius * 0.72, b.padRadius + 4.2, db);
      let target = 3.2;
      if (b.id === "library") target = 4.6;
      else if (b.id === "music") target = 2.0;
      else if (b.id === "cosmos") target = 8.4; // High hilltop observatory!
      else if (b.id === "poetry") target = 2.8;
      h = h * (1 - bw) + target * bw;
    }
  }

  // Carve the serene Highland Lake basin smoothly below water level
  const lx = (x - LAKE_CONFIG.x) / LAKE_CONFIG.radiusX;
  const lz = (z - LAKE_CONFIG.z) / LAKE_CONFIG.radiusZ;
  const ld = Math.sqrt(lx * lx + lz * lz);
  if (ld < 1.38) {
    const lw = 1 - smoothstep(0.65, 1.38, ld);
    h = h * (1 - lw) + -1.25 * lw;
  }

  // Carve gentle connecting stream from waterfall pool toward the lake past the stone bridge
  const dsBridge = Math.abs(z - (9.6 + Math.sin(x * 0.14) * 0.8));
  if (x > WATERFALL_CONFIG.x - 1.5 && x < LAKE_CONFIG.x - 5.5 && dsBridge < 3.4) {
    const sw = 1 - smoothstep(1.1, 3.4, dsBridge);
    h = h * (1 - sw) + -0.65 * sw;
  }

  return h;
}

/** Sunlit natural green highland terrain mesh with rocky cliffs & sandy lakeside shore. */
export function buildTerrainMesh() {
  const geo = new THREE.PlaneGeometry(210, 210, 150, 150);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const colShore = new THREE.Color("#a89a78");
  const colVale = new THREE.Color("#3b6633");
  const colMeadow = new THREE.Color("#588442");
  const colCrest = new THREE.Color("#73974d");
  const colRock = new THREE.Color("#6e736e");
  const colHighPeak = new THREE.Color("#8d9491");
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);

    if (y < 0.72) {
      tmp.copy(colShore).lerp(colVale, smoothstep(-0.2, 0.72, y));
    } else if (y < 5.5) {
      tmp.copy(colVale).lerp(colMeadow, smoothstep(0.7, 3.2, y));
      tmp.lerp(colCrest, smoothstep(3.0, 5.5, y) * 0.65);
    } else {
      tmp.copy(colMeadow).lerp(colRock, smoothstep(6.2, 12.8, y));
      tmp.lerp(colHighPeak, smoothstep(14.0, 23.0, y) * 0.55);
    }

    // Subtle organic meadow variation
    const patch = (Math.sin(x * 0.19) * Math.cos(z * 0.21)) * 0.04;
    tmp.offsetHSL(0, patch * 0.6, patch);

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: createGrassTexture(),
    roughness: 0.94,
    metalness: 0.02,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = "academy-grounds-terrain";
  return mesh;
}

function buildCobbleRibbon(branch, baseTex) {
  const tex = baseTex.clone();
  tex.needsUpdate = true;
  const len = branch.curve.getLength();
  tex.repeat.set(1, Math.max(1.5, len / 4.2));

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.88,
    metalness: 0.04,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const segments = Math.max(30, Math.round(len * 2.5));
  const hw = branch.width * 0.56;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = branch.curve.getPoint(t);
    const tan = branch.curve.getTangent(t);
    const right = new THREE.Vector3(-tan.z, 0, tan.x).normalize();

    const lx = p.x - right.x * hw;
    const lz = p.z - right.z * hw;
    const rx = p.x + right.x * hw;
    const rz = p.z + right.z * hw;

    // Lift smoothly over the arched stone bridge span
    const overBridge = Math.abs(p.x - BRIDGE_CONFIG.x) < 2.2 && Math.abs(p.z - BRIDGE_CONFIG.z) < 4.5;
    const bridgeLift = overBridge ? Math.max(0, 1.0 - Math.abs(p.z - BRIDGE_CONFIG.z) / 4.2) * 1.15 : 0;

    const ly = Math.max(LAKE_CONFIG.waterY + 0.14, getTerrainHeight(lx, lz)) + 0.06 + bridgeLift;
    const cy = Math.max(LAKE_CONFIG.waterY + 0.16, getTerrainHeight(p.x, p.z)) + 0.1 + bridgeLift;
    const ry = Math.max(LAKE_CONFIG.waterY + 0.14, getTerrainHeight(rx, rz)) + 0.06 + bridgeLift;

    positions.push(lx, ly, lz, p.x, cy, p.z, rx, ry, rz);
    uvs.push(0, t, 0.5, t, 1, t);

    if (i < segments) {
      const a = i * 3;
      const b = a + 3;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
      indices.push(a + 1, a + 2, b + 1, b + 1, a + 2, b + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/** Builds cobblestone grounds paths, Highland Lake, Waterfall cascade & old arched stone bridge. */
export function buildGroundsWaterAndPaths() {
  const group = new THREE.Group();
  const pathTex = createPathTexture();
  const waterTex = createWaterTexture();
  const stoneMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#9b9180", 2, 1), roughness: 0.88 });

  // Cobblestone winding paths
  for (const br of branchCurves) {
    group.add(buildCobbleRibbon(br, pathTex));
  }

  // Reflective Highland Lake + connecting stream surface
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: "#3d7f9c",
    roughness: 0.16,
    metalness: 0.35,
    transparent: true,
    opacity: 0.92,
  });

  const lakeGeo = new THREE.CircleGeometry(1, 48);
  lakeGeo.rotateX(-Math.PI / 2);
  lakeGeo.scale(LAKE_CONFIG.radiusX + 1.4, 1, LAKE_CONFIG.radiusZ + 1.2);
  const lake = new THREE.Mesh(lakeGeo, waterMat);
  lake.position.set(LAKE_CONFIG.x, LAKE_CONFIG.waterY, LAKE_CONFIG.z);
  lake.receiveShadow = true;
  group.add(lake);

  // Connecting stream channel between waterfall pool and Highland Lake
  const stream = new THREE.Mesh(new THREE.PlaneGeometry(18, 4.4), waterMat);
  stream.rotation.x = -Math.PI / 2;
  stream.position.set(-12.5, LAKE_CONFIG.waterY - 0.02, 9.6);
  group.add(stream);

  // Cascading Waterfall tumbling down rocky highland cliff into misty foam pool
  const wfGroup = new THREE.Group();
  wfGroup.position.set(WATERFALL_CONFIG.x, 0, WATERFALL_CONFIG.z);
  wfGroup.rotation.y = 0.58;

  const rockMat = new THREE.MeshStandardMaterial({ color: "#686c67", roughness: 0.92 });
  [
    [-2.4, 4.2, -1.2, 3.2, 5.2, 3.0],
    [2.3, 3.8, -1.0, 2.8, 4.8, 2.8],
    [0.0, 6.2, -2.5, 4.6, 4.0, 2.6],
  ].forEach(([rx, ry, rz, sx, sy, sz]) => {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rockMat);
    r.position.set(rx, ry, rz);
    r.scale.set(sx * 0.65, sy * 0.65, sz * 0.65);
    r.castShadow = true;
    r.receiveShadow = true;
    wfGroup.add(r);
  });

  const fallTex = createWaterTexture();
  fallTex.repeat.set(1, 3);
  const fallMat = new THREE.MeshStandardMaterial({
    map: fallTex,
    color: "#c8ecff",
    emissive: "#5ba4c7",
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 0.84,
    roughness: 0.1,
    side: THREE.DoubleSide,
  });
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(3.4, WATERFALL_CONFIG.topY - WATERFALL_CONFIG.poolY), fallMat);
  curtain.position.set(0, (WATERFALL_CONFIG.topY + WATERFALL_CONFIG.poolY) * 0.5 - 0.5, 0.35);
  curtain.rotation.x = -0.14;
  wfGroup.add(curtain);

  // Subtle foaming mist clouds at the waterfall plunge pool
  const mistMat = new THREE.MeshStandardMaterial({ color: "#f0f7fc", transparent: true, opacity: 0.45, roughness: 1 });
  const mistPuffs = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.95 + (i % 2) * 0.35, 10, 8), mistMat);
    m.position.set(-1.6 + i * 0.65, 0.65 + (i % 3) * 0.18, 1.45 + (i % 2) * 0.4);
    m.scale.set(1.2, 0.52, 1.0);
    mistPuffs.push({ m, baseY: m.position.y, phase: i * 1.1 });
    wfGroup.add(m);
  }
  group.add(wfGroup);

  // Old Arched Stone Footbridge spanning the stream outlet
  const bridge = new THREE.Group();
  bridge.position.set(BRIDGE_CONFIG.x, LAKE_CONFIG.waterY + 0.1, BRIDGE_CONFIG.z);
  bridge.rotation.y = BRIDGE_CONFIG.angle;

  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.36, 7.2), stoneMat);
  deck.position.y = 1.18;
  deck.castShadow = true;
  deck.receiveShadow = true;
  bridge.add(deck);

  // Low arched stone parapets on left & right sides
  for (const px of [-1.42, 1.42]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 7.1), stoneMat);
    wall.position.set(px, 1.65, 0);
    wall.castShadow = true;
    bridge.add(wall);

    // Stone end piers + warm amber lanterns
    for (const pz of [-3.35, 3.35]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.32, 0.54), stoneMat);
      pier.position.set(px, 1.72, pz);
      pier.castShadow = true;
      const lamp = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 10, 10),
        new THREE.MeshStandardMaterial({ color: "#fff4cf", emissive: "#f5b041", emissiveIntensity: 1.35 })
      );
      lamp.position.set(px, 2.55, pz);
      bridge.add(pier, lamp);
    }
  }

  // Stone arch abutments plunging naturally into the stream banks
  for (const az of [-2.4, 2.4]) {
    const pierBase = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.8, 1.8), stoneMat);
    pierBase.position.set(0, 0.35, az);
    pierBase.castShadow = true;
    bridge.add(pierBase);
  }
  group.add(bridge);

  const update = (time) => {
    waterTex.offset.x = Math.sin(time * 0.14) * 0.05 + time * 0.01;
    waterTex.offset.y = time * 0.018;
    fallTex.offset.y = -time * 0.55;
    for (const p of mistPuffs) {
      p.m.position.y = p.baseY + Math.sin(time * 1.6 + p.phase) * 0.16;
    }
  };

  return { group, update };
}
