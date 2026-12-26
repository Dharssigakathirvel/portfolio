import * as THREE from "three";

function makeCanvas(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext("2d") };
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, wrap = THREE.RepeatWrapping, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = wrap;
  tex.wrapT = wrap;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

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

/** Weathered warm limestone & sandstone cobblestone pathway with grassy mossy edges. */
export function createPathTexture() {
  const { canvas, ctx } = makeCanvas(512, 512);
  const rand = mulberry32(117);

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, "#4f723b");
  grad.addColorStop(0.08, "#6a8648");
  grad.addColorStop(0.15, "#8d826e");
  grad.addColorStop(0.5, "#b7ab94");
  grad.addColorStop(0.85, "#8d826e");
  grad.addColorStop(0.92, "#6a8648");
  grad.addColorStop(1.0, "#4f723b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Earthy mortar smudges
  for (let i = 0; i < 160; i++) {
    const x = 68 + rand() * 376;
    const y = rand() * 512;
    ctx.fillStyle = rand() > 0.5 ? "rgba(232, 222, 198, 0.16)" : "rgba(86, 76, 62, 0.16)";
    ctx.beginPath();
    ctx.ellipse(x, y, 14 + rand() * 24, 8 + rand() * 12, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hand-laid rounded flagstone cobbles
  const palette = ["#d4cbb6", "#c4b79e", "#afa38e", "#ded6c3", "#a29a8a"];
  for (let row = 0; row < 14; row++) {
    const yBase = (row / 14) * 512 + 18;
    const cols = 3 + (row % 2);
    for (let col = 0; col < cols; col++) {
      const cx = 104 + (col + 0.5) * (304 / cols) + (rand() - 0.5) * 26;
      const cy = yBase + (rand() - 0.5) * 12;
      const rx = 24 + rand() * 13;
      const ry = 12 + rand() * 6;
      const rot = (rand() - 0.5) * 0.24;

      ctx.save();
      ctx.translate(cx, cy + 2.5);
      ctx.rotate(rot);
      ctx.fillStyle = "rgba(62, 54, 42, 0.34)";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + 2, ry + 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 248, 232, 0.28)";
      ctx.beginPath();
      ctx.ellipse(-rx * 0.16, -ry * 0.25, rx * 0.5, ry * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Mossy tufts along borders
  for (let i = 0; i < 64; i++) {
    const isLeft = i % 2 === 0;
    const x = isLeft ? 48 + rand() * 24 : 440 + rand() * 24;
    const y = rand() * 512;
    ctx.fillStyle = rand() > 0.45 ? "#4c7238" : "#678c47";
    ctx.beginPath();
    ctx.arc(x, y, 5 + rand() * 6, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture(canvas, { repeatX: 1, repeatY: 10, wrap: THREE.RepeatWrapping });
}

/** Tactile sunlit highland meadow grass detail map (blends with vertex colors). */
export function createGrassTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(209);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 95; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(248, 252, 224, 0.16)" : "rgba(182, 200, 152, 0.16)";
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 12 + rand() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 420; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    ctx.strokeStyle = rand() > 0.45 ? "rgba(240, 246, 205, 0.34)" : "rgba(142, 168, 114, 0.36)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 4, y - 5 - rand() * 7);
    ctx.stroke();
  }

  return finalizeTexture(canvas, { repeatX: 22, repeatY: 22 });
}

/** Carved stone castle / manor ashlar masonry texture for believable fantasy architecture. */
export function createMasonryTexture(hexColor = "#c8bba4", repeatX = 2, repeatY = 2) {
  const { canvas, ctx } = makeCanvas(256, 256);
  const base = new THREE.Color(hexColor);
  const darker = base.clone().offsetHSL(0, 0.02, -0.09);
  const lighter = base.clone().offsetHSL(0, -0.02, 0.07);
  const rand = mulberry32(Math.floor(base.r * 900 + base.g * 310 + base.b * 90));

  ctx.fillStyle = `#${darker.getHexString()}`;
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const cols = 4;
  const rh = 256 / rows;
  const cw = 256 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : cw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * rh;
      const shade = base.clone().lerp(rand() > 0.5 ? lighter : darker, rand() * 0.55);
      ctx.fillStyle = `#${shade.getHexString()}`;
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);

      // Subtle weathered bevel highlight
      ctx.fillStyle = "rgba(255, 250, 238, 0.14)";
      ctx.fillRect(x + 2, y + 2, cw - 4, 3);
      ctx.fillStyle = "rgba(40, 34, 28, 0.12)";
      ctx.fillRect(x + 2, y + rh - 5, cw - 4, 3);
    }
  }

  return finalizeTexture(canvas, { repeatX, repeatY });
}

/** Layered slate / shingled roof tiles. */
export function createShingleTexture(hexColor = "#3c4b66", repeatX = 2.5, repeatY = 2.0) {
  const { canvas, ctx } = makeCanvas(256, 256);
  const base = new THREE.Color(hexColor);
  const lighter = base.clone().offsetHSL(0, -0.02, 0.07);
  const darker = base.clone().offsetHSL(0, 0.03, -0.1);
  const rand = mulberry32(Math.floor(base.r * 1000 + base.g * 300 + base.b * 70));

  ctx.fillStyle = `#${darker.getHexString()}`;
  ctx.fillRect(0, 0, 256, 256);

  const rows = 10;
  const cols = 7;
  const rw = 256 / cols;
  const rh = 256 / rows;

  for (let r = 0; r < rows + 1; r++) {
    const y = r * rh;
    const offset = r % 2 === 0 ? 0 : rw * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * rw + offset;
      const shade = base.clone().lerp(rand() > 0.5 ? lighter : darker, rand() * 0.55);
      ctx.fillStyle = `#${shade.getHexString()}`;
      ctx.beginPath();
      ctx.moveTo(x + 1, y);
      ctx.lineTo(x + rw - 1, y);
      ctx.lineTo(x + rw - 1, y + rh * 0.78);
      ctx.quadraticCurveTo(x + rw * 0.5, y + rh * 1.12, x + 1, y + rh * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(18, 22, 30, 0.24)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  return finalizeTexture(canvas, { repeatX, repeatY });
}

/** Alias kept for compatibility with existing imports. */
export function createWallTexture(hexColor = "#c8bba4") {
  return createMasonryTexture(hexColor, 2, 2);
}

/** Rich aged oak planks for doors, bridges, and bookcases. */
export function createWoodTexture(hexColor = "#6f492d", repeatX = 1, repeatY = 1) {
  const { canvas, ctx } = makeCanvas(256, 256);
  const base = new THREE.Color(hexColor);
  const darker = base.clone().offsetHSL(0, 0.02, -0.09);
  const lighter = base.clone().offsetHSL(0, -0.02, 0.07);
  const rand = mulberry32(505);

  ctx.fillStyle = `#${base.getHexString()}`;
  ctx.fillRect(0, 0, 256, 256);

  const planks = 6;
  const pw = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const x = i * pw;
    const col = base.clone().lerp(rand() > 0.5 ? lighter : darker, rand() * 0.45);
    ctx.fillStyle = `#${col.getHexString()}`;
    ctx.fillRect(x, 0, pw - 2, 256);

    ctx.strokeStyle = "rgba(38, 20, 8, 0.18)";
    ctx.lineWidth = 1.4;
    for (let g = 0; g < 6; g++) {
      const gx = x + 4 + rand() * (pw - 10);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx + (rand() - 0.5) * 6, 85, gx + (rand() - 0.5) * 6, 170, gx, 256);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(32, 16, 6, 0.34)";
    ctx.fillRect(x + pw - 2, 0, 2, 256);
  }

  return finalizeTexture(canvas, { repeatX, repeatY });
}

/** Calm highland lake water with sunlit golden-blue shimmer ripples. */
export function createWaterTexture() {
  const { canvas, ctx } = makeCanvas(256, 256);
  const rand = mulberry32(616);

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, "#2f6b8a");
  grad.addColorStop(0.5, "#3e829e");
  grad.addColorStop(1, "#2a5d7a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 46; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    ctx.strokeStyle = rand() > 0.3 ? "rgba(255, 240, 205, 0.28)" : "rgba(175, 224, 242, 0.26)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x, y, 20 + rand() * 32, 5 + rand() * 8, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
    ctx.stroke();
  }

  return finalizeTexture(canvas, { repeatX: 3, repeatY: 2 });
}

/** Classic brass-and-oak academy estate signpost texture. */
export function createSignTexture(title, subtitle = "", bg = "#211d18", accent = "#d4a853") {
  const { canvas, ctx } = makeCanvas(512, 192);

  ctx.fillStyle = "#14110e";
  roundRect(ctx, 4, 4, 504, 184, 22);
  ctx.fill();

  ctx.fillStyle = bg;
  roundRect(ctx, 16, 16, 480, 160, 16);
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  roundRect(ctx, 26, 26, 460, 140, 12);
  ctx.stroke();

  ctx.fillStyle = "#f5ecd8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 44px Georgia, serif";
  ctx.fillText(title, 256, subtitle ? 80 : 98, 425);

  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = "italic 26px Georgia, serif";
    ctx.fillText(subtitle, 256, 130, 415);
  }

  return finalizeTexture(canvas, { wrap: THREE.ClampToEdgeWrapping });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
