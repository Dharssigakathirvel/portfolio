import * as THREE from "three";
import { ACADEMY_KEEP, BUILDINGS_DATA } from "./buildingsData";
import { getTerrainHeight } from "./terrain";
import {
  createMasonryTexture,
  createShingleTexture,
  createSignTexture,
  createWoodTexture,
} from "./textures";
import { books } from "../data/books";
import { poems } from "../data/poems";

/** Warm candlelit Gothic mullioned window common across the academy architecture. */
function makeCandleWindow(w = 0.78, h = 1.65, frameColor = "#5c5346") {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.78 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#ffe7b0",
    emissive: "#f5b041",
    emissiveIntensity: 0.62,
    roughness: 0.25,
  });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), glassMat));
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.12, 0.16), frameMat);
  top.position.y = h / 2;
  const bot = top.clone();
  bot.position.y = -h / 2;
  const l = new THREE.Mesh(new THREE.BoxGeometry(0.11, h + 0.1, 0.16), frameMat);
  l.position.x = -w / 2;
  const r = l.clone();
  r.position.x = w / 2;
  const mV = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, 0.11), frameMat);
  const mH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.11), frameMat);
  g.add(top, bot, l, r, mV, mH);
  return g;
}

/** Grounded weathered limestone foundation base. */
function addStoneFoundation(group, w, d, h = 1.35, hex = "#a89d8a") {
  const mat = new THREE.MeshStandardMaterial({ map: createMasonryTexture(hex, 3, 1), roughness: 0.88 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  base.position.y = h * 0.22 - 0.55;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);
}

/**
 * CENTRAL LANDMARK: The Great Academy Keep (preserved identically from Stage 1)
 */
export function buildAcademyKeep() {
  const g = new THREE.Group();
  const animated = [];

  const stoneMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#cfc2ab", 3, 2), roughness: 0.85 });
  const darkStone = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#948a78", 2, 1), roughness: 0.9 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleTexture("#34455e", 3, 2), roughness: 0.62 });
  const goldMat = new THREE.MeshStandardMaterial({ color: "#d4a853", metalness: 0.72, roughness: 0.28 });
  const oakMat = new THREE.MeshStandardMaterial({ map: createWoodTexture("#5f3f26", 1, 1), roughness: 0.78 });

  const terrace = new THREE.Mesh(new THREE.BoxGeometry(18.5, 2.2, 12.0), darkStone);
  terrace.position.set(0, -0.35, 0.2);
  terrace.receiveShadow = true;
  terrace.castShadow = true;
  g.add(terrace);

  const hall = new THREE.Mesh(new THREE.BoxGeometry(11.6, 5.8, 6.8), stoneMat);
  hall.position.set(0, 3.6, -0.4);
  hall.castShadow = true;
  hall.receiveShadow = true;
  g.add(hall);

  const hallRoof = new THREE.Mesh(new THREE.ConeGeometry(8.6, 4.2, 4), slateRoof);
  hallRoof.position.set(0, 8.6, -0.4);
  hallRoof.rotation.y = Math.PI / 4;
  hallRoof.scale.set(1.06, 1, 0.62);
  hallRoof.castShadow = true;
  g.add(hallRoof);

  for (let i = -2; i <= 2; i++) {
    if (i === 0) continue;
    const w = makeCandleWindow(0.86, 2.15, "#5c5243");
    w.position.set(i * 2.15, 4.0, 3.04);
    g.add(w);
  }

  const gate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.8, 1.5), darkStone);
  gate.position.set(0, 2.6, 3.35);
  gate.castShadow = true;
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.95, 2.8, 0.2), oakMat);
  door.position.set(0, 2.15, 4.12);
  g.add(gate, door);

  const mainTower = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.45, 9.8, 8), stoneMat);
  mainTower.position.set(0, 7.6, -2.2);
  mainTower.castShadow = true;
  const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(2.65, 5.4, 8), slateRoof);
  mainSpire.position.set(0, 15.1, -2.2);
  mainSpire.castShadow = true;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), goldMat);
  finial.position.set(0, 17.95, -2.2);
  const clockWin = new THREE.Mesh(
    new THREE.CircleGeometry(0.82, 20),
    new THREE.MeshStandardMaterial({ color: "#ffe7b0", emissive: "#f5b041", emissiveIntensity: 0.72 })
  );
  clockWin.position.set(0, 10.2, 0.08);
  g.add(mainTower, mainSpire, finial, clockWin);

  for (const [tx, tz, th, r] of [
    [-6.6, 1.8, 7.6, 1.75],
    [6.6, 1.8, 7.6, 1.75],
    [-6.8, -3.2, 9.2, 1.45],
    [6.8, -3.2, 9.2, 1.45],
  ]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 1.05, th, 12), stoneMat);
    t.position.set(tx, th * 0.5 + 0.6, tz);
    t.castShadow = true;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 1.24, r * 2.2, 12), slateRoof);
    cap.position.set(tx, th + 0.6 + r * 1.05, tz);
    cap.castShadow = true;
    const tw = makeCandleWindow(0.52, 1.15);
    tw.position.set(tx, th * 0.7, tz + r * 0.92);
    g.add(t, cap, tw);
  }

  const smokeMat = new THREE.MeshStandardMaterial({ color: "#ece6dc", transparent: true, opacity: 0.36, roughness: 1 });
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.45 + i * 0.14, 8, 8), smokeMat);
    puff.position.set(3.8, 10.2 + i * 0.95, -1.6);
    animated.push({ type: "float", obj: puff, baseY: puff.position.y, phase: i * 1.2 });
    g.add(puff);
  }

  g.position.set(ACADEMY_KEEP.x, ACADEMY_KEEP.elevation - 0.15, ACADEMY_KEEP.z);
  return {
    group: g,
    update: (time) => {
      for (const a of animated) {
        a.obj.position.y = a.baseY + Math.sin(time * 0.9 + a.phase) * 0.25;
        a.obj.position.x = 3.8 + Math.sin(time * 0.6 + a.phase) * 0.35;
      }
    },
  };
}

/**
 * 1. LIBRARY — The Grand Archive (Exterior + Detailed Magical Interior)
 */
function buildLibrary(data) {
  const g = new THREE.Group();
  const reveal = new THREE.Group();
  const animated = [];

  const stoneMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#c8b698", 2, 2), roughness: 0.85, side: THREE.DoubleSide });
  const trimMat = new THREE.MeshStandardMaterial({ color: "#8e7e65", roughness: 0.88 });
  const slateBlue = new THREE.MeshStandardMaterial({ map: createShingleTexture("#2f4668", 2.5, 2), roughness: 0.58 });
  const oakMat = new THREE.MeshStandardMaterial({ map: createWoodTexture("#5c3a21", 1, 1), roughness: 0.76 });
  const warmWood = new THREE.MeshStandardMaterial({ map: createWoodTexture("#734c2e", 2, 2), roughness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({ color: "#d4a853", metalness: 0.72, roughness: 0.26 });

  addStoneFoundation(g, 11.4, 8.2, 1.5, "#9c907b");

  // Back & side permanent walls (shell stays solid when front wall opens!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 4.9, 0.34), stoneMat);
  backWall.position.set(0, 2.75, -2.95);
  backWall.castShadow = true;
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 4.9, 5.8), stoneMat);
  sideL.position.set(-4.45, 2.75, -0.2);
  sideL.castShadow = true;
  const sideR = sideL.clone();
  sideR.position.x = 4.45;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.16, 5.6), warmWood);
  floor.position.set(0, 0.52, -0.2);
  floor.receiveShadow = true;
  g.add(backWall, sideL, sideR, floor);

  // Steep Gothic slate roof & twin corner spirelets
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 3.6, 4), slateBlue);
  roof.position.set(0, 6.9, -0.2);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.12, 1, 0.72);
  roof.castShadow = true;
  g.add(roof);

  for (const sx of [-4.65, 4.65]) {
    const bt = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.6, 1.15), trimMat);
    bt.position.set(sx, 3.1, 2.25);
    bt.castShadow = true;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.3, 6), slateBlue);
    sp.position.set(sx, 7.05, 2.25);
    sp.castShadow = true;
    g.add(bt, sp);
  }

  // Removable front facade (opens smoothly when visiting inside!)
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(9.2, 4.9, 0.34), stoneMat);
  frontWall.position.set(0, 2.75, 2.55);
  reveal.add(frontWall);
  for (const wx of [-2.9, -1.55, 1.55, 2.9]) {
    const win = makeCandleWindow(0.74, 2.25);
    win.position.set(wx, 3.1, 2.74);
    reveal.add(win);
  }
  const porch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.15, 1.25), trimMat);
  porch.position.set(0, 1.88, 3.0);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.35, 0.2), oakMat);
  door.position.set(0, 1.48, 3.65);
  reveal.add(porch, door);
  g.add(reveal);

  // ── DETAILED MAGICAL LIBRARY INTERIOR ──
  const innerLight = new THREE.PointLight("#ffd699", 3.6, 15, 1.1);
  innerLight.position.set(0, 4.2, 0.2);
  g.add(innerLight);

  // Tall floor-to-ceiling oak bookshelves with clothbound colorful spines
  const bookPalette = ["#7d2e2e", "#2b4d6e", "#6b5028", "#3d5e3a", "#5c396b", "#8a5c32", "#2f3e52"];
  for (let s = -1; s <= 1; s++) {
    const shelf = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 3.95, 0.56), oakMat);
    frame.position.y = 1.98;
    shelf.add(frame);

    for (let row = 0; row < 5; row++) {
      for (let bk = 0; bk < 7; bk++) {
        const col = bookPalette[(bk + row * 2 + (s + 1) * 3) % bookPalette.length];
        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.54 + ((bk + row) % 2) * 0.08, 0.36),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 })
        );
        bMesh.position.set(-0.84 + bk * 0.28, 0.54 + row * 0.72, 0.16);
        shelf.add(bMesh);
      }
    }
    shelf.position.set(s * 2.75, 0.6, -2.42);
    g.add(shelf);
  }

  // Rolling wooden library ladder leaning against the bookshelves!
  const ladder = new THREE.Group();
  for (const lx of [-0.26, 0.26]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 4.15, 0.09), brassMat);
    rail.position.x = lx;
    ladder.add(rail);
  }
  for (let r = 0; r < 8; r++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.07), oakMat);
    rung.position.y = -1.6 + r * 0.48;
    ladder.add(rung);
  }
  ladder.position.set(-1.35, 2.55, -1.85);
  ladder.rotation.x = -0.22;
  g.add(ladder);

  // Brass & wrought-iron hanging chandelier
  const chChain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 6), brassMat);
  chChain.position.set(0, 4.85, -0.2);
  const chRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 8, 20), brassMat);
  chRing.rotation.x = Math.PI / 2;
  chRing.position.set(0, 4.18, -0.2);
  g.add(chChain, chRing);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const candle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.06, 0.26, 6),
      new THREE.MeshStandardMaterial({ color: "#fff2cc", emissive: "#f5b041", emissiveIntensity: 1.5 })
    );
    candle.position.set(Math.cos(a) * 0.88, 4.35, -0.2 + Math.sin(a) * 0.88);
    g.add(candle);
  }

  // Grand arched side candlelit windows glowing inside
  for (const sx of [-4.22, 4.22]) {
    const iw = makeCandleWindow(1.15, 2.35, "#5c3a21");
    iw.position.set(sx, 2.65, -0.4);
    iw.rotation.y = Math.PI / 2;
    g.add(iw);
  }

  // Cozy woven crimson-blue rug, oak reading table & velvet reading armchairs
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.05, 2.6),
    new THREE.MeshStandardMaterial({ color: "#4e2831", roughness: 0.92 })
  );
  rug.position.set(0, 0.62, 0.15);
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 1.3), warmWood);
  tableTop.position.set(0, 1.38, 0.15);
  for (const lx of [-1.05, 1.05]) {
    for (const lz of [-0.45, 0.45]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 0.12), oakMat);
      leg.position.set(lx, 0.98, 0.15 + lz);
      g.add(leg);
    }
  }
  g.add(rug, tableTop);

  for (const cx of [-2.0, 2.0]) {
    const chair = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.38, 0.82), new THREE.MeshStandardMaterial({ color: "#5c2f3b", roughness: 0.88 }));
    seat.position.y = 0.36;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.76, 0.2), new THREE.MeshStandardMaterial({ color: "#4a242e", roughness: 0.88 }));
    back.position.set(0, 0.78, -0.3);
    chair.add(seat, back);
    chair.position.set(cx, 0.62, 0.15);
    chair.rotation.y = cx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    g.add(chair);
  }

  // Clickable real books displayed upright on the reading table!
  books.forEach((bk, idx) => {
    const bg = new THREE.Group();
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.78, 0.15),
      new THREE.MeshStandardMaterial({ color: bk.coverColor || "#7d2e2e", roughness: 0.5 })
    );
    const pages = new THREE.Mesh(
      new THREE.BoxGeometry(0.49, 0.71, 0.11),
      new THREE.MeshStandardMaterial({ color: "#f6ecd4", roughness: 0.88 })
    );
    pages.position.x = 0.03;
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.57, 0.14, 0.17),
      new THREE.MeshStandardMaterial({ color: bk.accentColor || "#d4a853", roughness: 0.42 })
    );
    band.position.y = 0.16;
    bg.add(cover, pages, band);
    bg.position.set(-0.62 + idx * 1.24, 1.88, 0.18);
    bg.rotation.y = idx === 0 ? 0.2 : -0.2;
    bg.rotation.x = -0.14;
    bg.traverse((m) => {
      if (m.isMesh) {
        m.userData.buildingId = data.id;
        m.userData.bookId = bk.id;
      }
    });
    animated.push({ type: "float", obj: bg, baseY: 1.88, phase: idx * 1.5 });
    g.add(bg);
  });

  // Floating sunlit dust motes
  [[-2.2, 3.2, -0.4], [0.4, 3.6, 0.3], [2.4, 3.0, -0.3]].forEach(([mx, my, mz], i) => {
    const mote = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 6, 6),
      new THREE.MeshBasicMaterial({ color: "#ffe7b0" })
    );
    mote.position.set(mx, my, mz);
    animated.push({ type: "float", obj: mote, baseY: my, phase: i * 1.9 });
    g.add(mote);
  });

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.8, 0.14),
    new THREE.MeshStandardMaterial({ map: createSignTexture("Library", "The Grand Archive", "#211d18", "#d4a853") })
  );
  sign.position.set(-4.1, 1.85, 3.7);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.85, 8), oakMat);
  post.position.set(-4.1, 0.92, 3.6);
  g.add(sign, post);

  return { group: g, reveal, animated };
}

/**
 * 2. MUSIC SCHOOL — The Conservatory (Exterior + Detailed Music Hall Interior)
 */
function buildMusicSchool() {
  const g = new THREE.Group();
  const reveal = new THREE.Group();
  const animated = [];

  const limeMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#dfd5c2", 2, 2), roughness: 0.78, side: THREE.DoubleSide });
  const copperMat = new THREE.MeshStandardMaterial({ map: createShingleTexture("#447a73", 2, 1.5), roughness: 0.48, metalness: 0.28 });
  const brassMat = new THREE.MeshStandardMaterial({ color: "#d4a853", metalness: 0.78, roughness: 0.24 });
  const darkWood = new THREE.MeshStandardMaterial({ color: "#1c1714", roughness: 0.35, metalness: 0.12 });
  const walnutMat = new THREE.MeshStandardMaterial({ map: createWoodTexture("#5f3e26", 2, 2), roughness: 0.68 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#ffe8bc",
    emissive: "#d99f4c",
    emissiveIntensity: 0.36,
    roughness: 0.18,
  });

  addStoneFoundation(g, 11.2, 8.8, 1.4, "#b8ae9b");

  // Back curved rotunda wall (stays solid while front half reveals cleanly!)
  const rotBack = new THREE.Mesh(
    new THREE.CylinderGeometry(3.6, 3.8, 4.1, 24, 1, false, Math.PI * 0.45, Math.PI * 1.1),
    limeMat
  );
  rotBack.position.set(0, 2.4, 0);
  rotBack.castShadow = true;
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(3.75, 3.75, 0.14, 24), walnutMat);
  floor.position.set(0, 0.48, 0);
  floor.receiveShadow = true;
  g.add(rotBack, floor);

  // Removable front conservatory arc & arched windows
  const rotFront = new THREE.Mesh(
    new THREE.CylinderGeometry(3.6, 3.8, 4.1, 20, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
    limeMat
  );
  rotFront.position.set(0, 2.4, 0);
  reveal.add(rotFront);
  for (const ang of [-0.65, 0, 0.65]) {
    const w = makeCandleWindow(1.1, 2.35, "#7d7262");
    w.position.set(Math.sin(ang) * 3.72, 2.5, Math.cos(ang) * 3.72);
    w.rotation.y = ang;
    reveal.add(w);
  }
  g.add(reveal);

  // Flanking sunlit music wings
  for (const sx of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.2, 4.2), limeMat);
    wing.position.set(sx * 3.8, 1.95, 0);
    wing.castShadow = true;
    const wRoof = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 3.1, 12, 1, false, 0, Math.PI), copperMat);
    wRoof.rotation.z = Math.PI / 2;
    wRoof.rotation.y = Math.PI / 2;
    wRoof.position.set(sx * 3.8, 3.55, 0);
    const wGlass = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.0, 0.1), glassMat);
    wGlass.position.set(sx * 3.8, 2.05, 2.12);
    g.add(wing, wRoof, wGlass);
  }

  // Verdigris copper dome + brass lyre finial
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.65, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54), copperMat);
  dome.position.set(0, 4.35, 0);
  dome.castShadow = true;
  const lyre = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 16, Math.PI * 1.4), brassMat);
  lyre.position.set(0, 8.45, 0);
  lyre.rotation.z = Math.PI * 0.8;
  g.add(dome, lyre);
  animated.push({ type: "spinY", obj: lyre, speed: 0.45 });

  // ── DETAILED MUSIC ACADEMY INTERIOR ──
  const hallLight = new THREE.PointLight("#ffe4b8", 3.6, 14, 1.1);
  hallLight.position.set(0, 3.6, 0.2);
  g.add(hallLight);

  // Grand Acoustic Piano on the conservatory stage!
  const piano = new THREE.Group();
  const pBody = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.24, 1.25), darkWood);
  pBody.position.y = 1.05;
  const pLid = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 1.2), darkWood);
  pLid.position.set(0, 1.45, -0.35);
  pLid.rotation.x = 0.55;
  const keysWhite = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 0.28), new THREE.MeshStandardMaterial({ color: "#f6f2e8" }));
  keysWhite.position.set(0, 1.08, 0.68);
  piano.add(pBody, pLid, keysWhite);
  for (let k = -5; k <= 5; k += 2) {
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.16), darkWood);
    bk.position.set(k * 0.12, 1.14, 0.64);
    piano.add(bk);
  }
  for (const [lx, lz] of [[-0.68, 0.45], [0.68, 0.45], [0, -0.45]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.95, 8), darkWood);
    leg.position.set(lx, 0.52, lz);
    piano.add(leg);
  }
  piano.position.set(-1.15, 0.54, 0.15);
  piano.rotation.y = 0.25;
  g.add(piano);

  // Listening Console with spinning vinyl turntable & headphones
  const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.9), walnutMat);
  consoleTop.position.set(1.35, 1.22, -0.55);
  const legA = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.7), darkWood);
  legA.position.set(0.55, 0.85, -0.55);
  const legB = legA.clone();
  legB.position.x = 2.15;
  g.add(consoleTop, legA, legB);

  const tt = new THREE.Group();
  tt.position.set(1.05, 1.32, -0.52);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 20), darkWood);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 14), brassMat);
  tt.add(disc, label);
  g.add(tt);
  animated.push({ type: "spinY", obj: tt, speed: 1.55 });

  // Headphones
  const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.038, 8, 16, Math.PI), brassMat);
  hpBand.position.set(1.85, 1.4, -0.52);
  g.add(hpBand);

  // Twin acoustic wooden speakers flanking the back wall
  for (const sx of [-2.35, 2.35]) {
    const spk = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.35, 0.55), walnutMat);
    spk.position.set(sx, 1.22, -1.65);
    const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 14), brassMat);
    woofer.rotation.x = Math.PI / 2;
    woofer.position.set(sx, 1.05, -1.36);
    g.add(spk, woofer);
  }

  // Wall-mounted framed vinyl records + gentle gold/blue acoustic wave bars
  for (const [vx, col] of [[-1.5, "#3b5f8c"], [0, "#d4a853"], [1.5, "#8b72c9"]]) {
    const wDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 18), darkWood);
    wDisc.rotation.x = Math.PI / 2;
    wDisc.position.set(vx, 3.05, -2.55);
    const wLab = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 12), new THREE.MeshStandardMaterial({ color: col }));
    wLab.rotation.x = Math.PI / 2;
    wLab.position.set(vx, 3.05, -2.53);
    g.add(wDisc, wLab);
  }

  const eqCols = ["#5b8ec9", "#d4a853", "#8b72c9", "#d4a853", "#5b8ec9"];
  eqCols.forEach((c, i) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.65, 0.08),
      new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.48 })
    );
    bar.position.set(-0.72 + i * 0.36, 2.25, -2.45);
    animated.push({ type: "eq", obj: bar, phase: i * 0.9 });
    g.add(bar);
  });

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.8, 0.14),
    new THREE.MeshStandardMaterial({ map: createSignTexture("Music School", "The Conservatory", "#211d18", "#5b8ec9") })
  );
  sign.position.set(-4.1, 1.85, 3.8);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.85, 8), limeMat);
  post.position.set(-4.1, 0.92, 3.7);
  g.add(sign, post);

  return { group: g, reveal, animated };
}

/**
 * 3. COSMOS — The Celestial Observatory (Exterior + Planetarium & Orrery Interior)
 */
function buildCosmos(data) {
  const g = new THREE.Group();
  const reveal = new THREE.Group();
  const animated = [];

  const stoneMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#9f9b94", 2, 2), roughness: 0.88, side: THREE.DoubleSide });
  const bronzeMat = new THREE.MeshStandardMaterial({ map: createShingleTexture("#5f483b", 2.5, 1.8), roughness: 0.42, metalness: 0.45 });
  const brassMat = new THREE.MeshStandardMaterial({ color: "#d4a853", metalness: 0.78, roughness: 0.24 });

  addStoneFoundation(g, 9.2, 9.2, 1.8, "#7e7a73");

  // Back permanent cylindrical tower shell
  const towerBack = new THREE.Mesh(
    new THREE.CylinderGeometry(2.85, 3.55, 6.2, 20, 1, false, Math.PI * 0.46, Math.PI * 1.08),
    stoneMat
  );
  towerBack.position.set(0, 3.45, 0);
  towerBack.castShadow = true;
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(3.45, 3.45, 0.16, 20),
    new THREE.MeshStandardMaterial({ color: "#1d2740", roughness: 0.55 })
  );
  floor.position.set(0, 0.52, 0);
  g.add(towerBack, floor);

  // Removable front stone arc & climbing candlelit windows
  const towerFront = new THREE.Mesh(
    new THREE.CylinderGeometry(2.85, 3.55, 6.2, 16, 1, false, -Math.PI * 0.46, Math.PI * 0.92),
    stoneMat
  );
  towerFront.position.set(0, 3.45, 0);
  reveal.add(towerFront);
  for (let i = 0; i < 3; i++) {
    const w = makeCandleWindow(0.72, 1.25);
    const rAtY = 3.55 - ((i * 1.85 + 1.55) / 6.2) * (3.55 - 2.85);
    w.position.set(0, 1.9 + i * 1.85, rAtY + 0.14);
    reveal.add(w);
  }
  g.add(reveal);

  const balcony = new THREE.Mesh(new THREE.TorusGeometry(3.12, 0.24, 8, 28), brassMat);
  balcony.rotation.x = Math.PI / 2;
  balcony.position.y = 6.55;
  g.add(balcony);

  // Rotating bronze dome + exterior refractor telescope
  const pivot = new THREE.Group();
  pivot.position.y = 6.6;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.98, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54), bronzeMat);
  dome.castShadow = true;
  const extScope = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.42, 3.8, 12), brassMat);
  extScope.rotation.z = -1.02;
  extScope.position.set(1.9, 1.75, 0);
  pivot.add(dome, extScope);
  g.add(pivot);
  animated.push({ type: "spinY", obj: pivot, speed: 0.16 });

  // Outer armillary sphere sculpture
  const arm = new THREE.Group();
  arm.position.set(3.45, 1.85, 2.25);
  arm.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 20), brassMat));
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 20), brassMat);
  r2.rotation.y = Math.PI / 2;
  arm.add(r2);
  g.add(arm);
  animated.push({ type: "spinY", obj: arm, speed: 0.4 });

  // ── DETAILED PLANETARIUM & OBSERVATORY INTERIOR ──
  const starLight = new THREE.PointLight("#cfe0ff", 3.4, 14, 1.1);
  starLight.position.set(0, 4.6, 0.2);
  g.add(starLight);

  // Starry night-sky planetarium ceiling tucked cleanly under the top bronze dome rim
  const skyCeiling = new THREE.Mesh(
    new THREE.CircleGeometry(2.85, 28),
    new THREE.MeshStandardMaterial({
      color: "#0f1c3b",
      emissive: "#0d1a38",
      emissiveIntensity: 0.65,
      side: THREE.DoubleSide,
      roughness: 0.85,
    })
  );
  skyCeiling.rotation.x = Math.PI / 2;
  skyCeiling.position.set(0, 5.45, -0.15);
  g.add(skyCeiling);
  [[-1.0, 5.2, -1.2], [0.2, 5.22, -0.9], [1.1, 5.18, -1.1], [-0.4, 4.95, -1.65], [0.85, 4.95, -1.55]].forEach(([sx, sy, sz], i) => {
    const st = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), new THREE.MeshBasicMaterial({ color: "#fff5cf" }));
    st.position.set(sx, sy, sz);
    animated.push({ type: "float", obj: st, baseY: sy, phase: i * 1.1 });
    g.add(st);
  });

  // Grand interior brass refractor telescope mounted on a tripod
  const telStand = new THREE.Group();
  telStand.position.set(-1.35, 0.6, 0.25);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.0, 6), new THREE.MeshStandardMaterial({ color: "#4e3624" }));
    leg.position.set(Math.cos(a) * 0.45, 0.92, Math.sin(a) * 0.45);
    leg.rotation.z = Math.cos(a) * 0.34;
    leg.rotation.x = -Math.sin(a) * 0.34;
    telStand.add(leg);
  }
  const telTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 2.45, 14), brassMat);
  telTube.position.set(0.35, 2.25, -0.15);
  telTube.rotation.z = -0.92;
  telStand.add(telTube);
  g.add(telStand);

  // Mounted astronomical star chart panel on the back curved wall
  const chartFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.5, 0.08), brassMat);
  chartFrame.position.set(0, 2.95, -2.55);
  const chartCanvas = new THREE.Mesh(
    new THREE.PlaneGeometry(1.88, 1.32),
    new THREE.MeshStandardMaterial({ color: "#152142", emissive: "#1c2d5c", emissiveIntensity: 0.4 })
  );
  chartCanvas.position.set(0, 2.95, -2.5);
  g.add(chartFrame, chartCanvas);

  // Interactive clickable Solar System Orrery hovering above a stone pedestal!
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 1.05, 16), stoneMat);
  ped.position.set(0.65, 1.05, 0.15);
  g.add(ped);

  const orrery = new THREE.Group();
  orrery.position.set(0.65, 2.25, 0.15);
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 16, 16),
    new THREE.MeshStandardMaterial({ color: "#f4b956", emissive: "#e89c2e", emissiveIntensity: 1.0 })
  );
  sun.userData = { buildingId: data.id, celestialId: "sun" };
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 14, 12),
    new THREE.MeshStandardMaterial({ color: "#4a8ac2", emissive: "#2c5e8a", emissiveIntensity: 0.35 })
  );
  earth.position.set(0.82, 0.08, 0.25);
  earth.userData = { buildingId: data.id, celestialId: "earth" };
  const jup = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    new THREE.MeshStandardMaterial({ color: "#c89d72" })
  );
  jup.position.set(-0.98, 0.18, -0.5);
  jup.userData = { buildingId: data.id, celestialId: "jupiter" };
  const satGroup = new THREE.Group();
  satGroup.position.set(0.15, 0.34, -1.22);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), new THREE.MeshStandardMaterial({ color: "#d4bc84" }));
  const satRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.44, 24),
    new THREE.MeshStandardMaterial({ color: "#e6d3a5", transparent: true, opacity: 0.78, side: THREE.DoubleSide })
  );
  satRing.rotation.x = Math.PI * 0.36;
  sat.userData = { buildingId: data.id, celestialId: "saturn" };
  satRing.userData = { buildingId: data.id, celestialId: "saturn" };
  satGroup.add(sat, satRing);

  const ringOrbit = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.018, 6, 36),
    new THREE.MeshBasicMaterial({ color: "#9db7e0", transparent: true, opacity: 0.55 })
  );
  ringOrbit.rotation.x = Math.PI * 0.45;
  orrery.add(sun, earth, jup, satGroup, ringOrbit);
  g.add(orrery);
  animated.push({ type: "spinY", obj: orrery, speed: 0.28 });

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.8, 0.14),
    new THREE.MeshStandardMaterial({ map: createSignTexture("Cosmos", "Celestial Observatory", "#211d18", "#9c87d9") })
  );
  sign.position.set(-3.9, 1.85, 3.85);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.85, 8), bronzeMat);
  post.position.set(-3.9, 0.92, 3.75);
  g.add(sign, post);

  return { group: g, reveal, animated };
}

/**
 * 4. POETRY SCHOOL — The Writers' Tower (Exterior + Cozy Literary Interior)
 */
function buildPoetrySchool(data) {
  const g = new THREE.Group();
  const reveal = new THREE.Group();
  const animated = [];

  const honeyStone = new THREE.MeshStandardMaterial({ map: createMasonryTexture("#d2b086", 2, 3), roughness: 0.84, side: THREE.DoubleSide });
  const plumSlate = new THREE.MeshStandardMaterial({ map: createShingleTexture("#493d5c", 2.5, 2), roughness: 0.56 });
  const oakMat = new THREE.MeshStandardMaterial({ map: createWoodTexture("#634128", 1, 1), roughness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: "#d4a853", metalness: 0.72, roughness: 0.28 });
  const parchment = new THREE.MeshStandardMaterial({ color: "#f3e6c8", roughness: 0.88, side: THREE.DoubleSide });

  addStoneFoundation(g, 8.2, 8.2, 1.35, "#9c876c");

  // Back permanent octagonal tower wall
  const shaftBack = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.55, 7.6, 8, 1, false, Math.PI * 0.42, Math.PI * 1.16),
    honeyStone
  );
  shaftBack.position.set(0, 4.1, 0);
  shaftBack.castShadow = true;
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.45, 0.14, 12), oakMat);
  floor.position.set(0, 0.48, 0);
  g.add(shaftBack, floor);

  // Removable front octagonal wall with warm arched windows & door
  const shaftFront = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.55, 7.6, 8, 1, false, -Math.PI * 0.42, Math.PI * 0.84),
    honeyStone
  );
  shaftFront.position.set(0, 4.1, 0);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.25, 0.22), oakMat);
  door.position.set(0, 1.5, 2.45);
  const w1 = makeCandleWindow(0.72, 1.45);
  w1.position.set(0, 4.4, 2.26);
  const w2 = makeCandleWindow(0.66, 1.25);
  w2.position.set(0, 7.1, 2.15);
  reveal.add(shaftFront, door, w1, w2);
  g.add(reveal);

  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.35, 0.65, 8), honeyStone);
  balcony.position.set(0, 6.2, 0);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(2.95, 4.5, 8), plumSlate);
  spire.position.set(0, 10.1, 0);
  spire.castShadow = true;
  g.add(balcony, spire);

  // Side reading alcove wing
  const alcove = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.4, 2.6), honeyStone);
  alcove.position.set(2.55, 2.0, -0.3);
  alcove.castShadow = true;
  const alcoveRoof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.85, 4), plumSlate);
  alcoveRoof.position.set(2.55, 4.6, -0.3);
  alcoveRoof.rotation.y = Math.PI / 4;
  g.add(alcove, alcoveRoof);

  // ── COZY WRITERS' TOWER INTERIOR ──
  const towerLight = new THREE.PointLight("#ffdfa8", 3.3, 13, 1.15);
  towerLight.position.set(0, 3.5, 0.2);
  g.add(towerLight);

  // Curved wooden spiral staircase hugging the left side so the poetry wall stays unobstructed
  for (let i = 0; i < 8; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.12, 0.34), oakMat);
    step.position.set(-1.55 + Math.sin(i * 0.4) * 0.25, 0.9 + i * 0.44, 0.5 - i * 0.24);
    step.rotation.y = 0.22;
    g.add(step);
  }

  // Poetry Display Wall frames along back curved wall
  for (let i = -1; i <= 1; i++) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.24, 0.07), brassMat);
    frame.position.set(0.18 + i * 1.0, 2.85, -1.78);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.1), parchment);
    sheet.position.set(0.18 + i * 1.0, 2.85, -1.73);
    sheet.userData.buildingId = data.id;
    if (poems[i + 1]) sheet.userData.poemId = poems[i + 1].id;
    g.add(frame, sheet);
  }

  // Oak Writing Desk with brass inkwell, feather quill & parchment sheet
  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.92), oakMat);
  desk.position.set(0.1, 1.28, -0.15);
  for (const dx of [-0.7, 0.7]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.78, 0.72), oakMat);
    leg.position.set(0.1 + dx, 0.88, -0.15);
    g.add(leg);
  }
  const sheetDesk = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 0.44), parchment);
  sheetDesk.position.set(-0.08, 1.36, -0.12);
  const inkwell = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.14, 10), brassMat);
  inkwell.position.set(0.45, 1.4, -0.25);
  const quill = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.03), new THREE.MeshStandardMaterial({ color: "#f8f1df" }));
  quill.position.set(0.52, 1.66, -0.25);
  quill.rotation.z = -0.35;
  g.add(desk, sheetDesk, inkwell, quill);

  // Cozy plum armchair & small woven rug
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.04, 18), new THREE.MeshStandardMaterial({ color: "#5c4268" }));
  rug.position.set(0, 0.56, 0.1);
  const chair = new THREE.Group();
  const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.36, 0.75), new THREE.MeshStandardMaterial({ color: "#594163" }));
  cSeat.position.y = 0.34;
  const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.68, 0.2), new THREE.MeshStandardMaterial({ color: "#4a3654" }));
  cBack.position.set(0, 0.72, -0.28);
  chair.add(cSeat, cBack);
  chair.position.set(0.15, 0.56, 0.85);
  chair.rotation.y = Math.PI;
  g.add(rug, chair);

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.8, 0.14),
    new THREE.MeshStandardMaterial({ map: createSignTexture("Poetry School", "The Writers' Tower", "#211d18", "#d4956a") })
  );
  sign.position.set(-3.45, 1.85, 3.35);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.85, 8), oakMat);
  post.position.set(-3.45, 0.92, 3.25);
  g.add(sign, post);

  return { group: g, reveal, animated };
}

function buildSingleBuilding(data) {
  const root = new THREE.Group();
  root.userData.buildingId = data.id;

  let built;
  if (data.type === "library") built = buildLibrary(data);
  else if (data.type === "music") built = buildMusicSchool();
  else if (data.type === "cosmos") built = buildCosmos(data);
  else built = buildPoetrySchool(data);

  root.add(built.group);

  const y = getTerrainHeight(data.x, data.z);
  root.position.set(data.x, y - 0.12, data.z);
  const yaw = Math.atan2(data.faceX - data.x, data.faceZ - data.z);
  root.rotation.y = yaw;

  const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const worldPos = new THREE.Vector3(data.x, y, data.z);
  const cameraPose = {
    pos: worldPos
      .clone()
      .addScaledVector(forward, data.id === "poetry" ? 9.8 : data.id === "cosmos" ? 10.6 : 11.4)
      .addScaledVector(right, 1.55)
      .add(new THREE.Vector3(0, data.id === "cosmos" ? 3.5 : 3.2, 0)),
    target: worldPos
      .clone()
      .addScaledVector(right, 1.15)
      .add(new THREE.Vector3(0, data.id === "cosmos" ? 2.75 : 2.35, 0)),
  };

  root.traverse((obj) => {
    if (obj.isMesh && !obj.userData.buildingId) {
      obj.userData.buildingId = data.id;
    }
  });

  let openAmt = 0;
  const update = (time, dt, _isHovered, isActive) => {
    openAmt += ((isActive ? 1 : 0) - openAmt) * Math.min(1, dt * 4.5);
    if (built.reveal) {
      built.reveal.visible = openAmt < 0.25;
    }
    for (const anim of built.animated) {
      if (anim.type === "spinY") anim.obj.rotation.y = time * anim.speed;
      else if (anim.type === "float") {
        anim.obj.position.y = anim.baseY + Math.sin(time * 2.0 + anim.phase) * 0.08;
      } else if (anim.type === "eq") {
        anim.obj.scale.y = 0.35 + (Math.sin(time * 3.8 + anim.phase) * 0.5 + 0.5) * 0.85;
      }
    }
  };

  return { id: data.id, data, root, cameraPose, update };
}

export function buildAllBuildings() {
  const group = new THREE.Group();
  const instances = BUILDINGS_DATA.map((d) => {
    const inst = buildSingleBuilding(d);
    group.add(inst.root);
    return inst;
  });
  return { group, instances };
}
