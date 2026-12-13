import * as THREE from "three";
import { buildNormalFromHeight, makeCanvas } from "./proceduralTextures.js";

// Procedural PBR texture library for the ship interior.
// Surfaces tile at 2 m x 2 m (UV-mapped in metres) with 512x512 resolution for fast startup,
// crisp mipmaps, and clean normal-mapped micro-relief without pixel noise.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tex(canvas, isColor, { repeat = true, anisotropy = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = anisotropy;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

function brush(ctx, size, rand, alpha, horizontal = true) {
  const count = Math.floor(size * 0.9);
  for (let i = 0; i < count; i++) {
    const a = rand() * size;
    const b = rand() * size;
    const len = 24 + rand() * (size * 0.28);
    const v = rand() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * rand()})`;
    if (horizontal) {
      ctx.fillRect(a, b, len, 1);
      if (a + len > size) ctx.fillRect(a - size, b, len, 1);
    } else {
      ctx.fillRect(b, a, 1, len);
      if (a + len > size) ctx.fillRect(b, a - size, 1, len);
    }
  }
}

function microGrain(ctx, size, rand, count, alpha) {
  for (let i = 0; i < count; i++) {
    const v = rand() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * rand()})`;
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 1.5, 1 + rand() * 1.5);
  }
}

// Smooth chamfered seam groove (soft AO + beveled height transition) so normal maps look machined.
function drawBevelPanel(c, h, r, x0, y0, pw, ph, { seamW = 3, chamfer = 7, shade = 0.48, roughGroove = "#c8c8c8" } = {}) {
  // Raised panel body in heightmap with chamfered border
  h.fillStyle = "#b0b0b0";
  h.fillRect(x0 + seamW, y0 + seamW, pw - seamW * 2, ph - seamW * 2);
  h.fillStyle = "#cfcfcf";
  h.fillRect(x0 + chamfer, y0 + chamfer, pw - chamfer * 2, ph - chamfer * 2);

  // Dark recessed seam groove
  h.fillStyle = "#181818";
  h.fillRect(x0, y0, pw, seamW);
  h.fillRect(x0, y0, seamW, ph);
  h.fillRect(x0 + pw - seamW, y0, seamW, ph);
  h.fillRect(x0, y0 + ph - seamW, pw, seamW);

  // Color AO in seam + subtle top/left chamfer specular catch
  c.fillStyle = `rgba(8,12,18,${shade})`;
  c.fillRect(x0, y0, pw, seamW);
  c.fillRect(x0, y0, seamW, ph);
  c.fillRect(x0 + pw - seamW, y0, seamW, ph);
  c.fillRect(x0, y0 + ph - seamW, pw, seamW);

  c.fillStyle = "rgba(255,255,255,0.12)";
  c.fillRect(x0 + seamW, y0 + seamW, pw - seamW * 2, 2);
  c.fillRect(x0 + seamW, y0 + seamW, 2, ph - seamW * 2);
  c.fillStyle = "rgba(0,0,0,0.12)";
  c.fillRect(x0 + seamW, y0 + ph - seamW - 2, pw - seamW * 2, 2);
  c.fillRect(x0 + pw - seamW - 2, y0 + seamW, 2, ph - seamW * 2);

  // Rougher matte finish inside seams
  r.fillStyle = roughGroove;
  r.fillRect(x0, y0, pw, seamW + 2);
  r.fillRect(x0, y0, seamW + 2, ph);
  r.fillRect(x0 + pw - seamW - 2, y0, seamW + 2, ph);
  r.fillRect(x0, y0 + ph - seamW - 2, pw, seamW + 2);
}

function drawFastener(c, h, r, gx, gy) {
  c.fillStyle = "rgba(18,22,28,0.55)";
  c.beginPath();
  c.arc(gx, gy, 3.6, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "rgba(205,214,224,0.55)";
  c.beginPath();
  c.arc(gx - 0.5, gy - 0.5, 2.2, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "rgba(20,26,32,0.55)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(gx - 1.6, gy);
  c.lineTo(gx + 1.6, gy);
  c.stroke();
  h.fillStyle = "#555555";
  h.beginPath();
  h.arc(gx, gy, 4.0, 0, Math.PI * 2);
  h.fill();
  h.fillStyle = "#dfdfdf";
  h.beginPath();
  h.arc(gx, gy, 2.2, 0, Math.PI * 2);
  h.fill();
  r.fillStyle = "#505050";
  r.beginPath();
  r.arc(gx, gy, 3.2, 0, Math.PI * 2);
  r.fill();
}

// Aerospace satin bulkhead composite & structural hull panels (512x512).
function buildPanelSet({
  seed,
  base,
  roughBase = "#8a8a8a",
  accent = "#4aa8d8",
  vents = true,
  acoustic = false,
  wear = 0.35,
  normalStrength = 2.2
}) {
  const S = 512;
  const P = S / 2;
  const rand = rng(seed);
  const [color, c] = makeCanvas(S);
  const [height, h] = makeCanvas(S);
  const [rough, r] = makeCanvas(S);

  c.fillStyle = base;
  c.fillRect(0, 0, S, S);
  h.fillStyle = "#a0a0a0";
  h.fillRect(0, 0, S, S);
  r.fillStyle = roughBase;
  r.fillRect(0, 0, S, S);

  for (let py = 0; py < 2; py++) {
    for (let px = 0; px < 2; px++) {
      const x0 = px * P;
      const y0 = py * P;
      // Subtle panel-to-panel batch tone shift
      const shift = (rand() - 0.5) * 0.08;
      c.fillStyle = shift > 0 ? `rgba(255,255,255,${shift})` : `rgba(0,0,0,${-shift})`;
      c.fillRect(x0, y0, P, P);

      // Subtle roughness variance per panel
      const rv = Math.round(125 + (rand() - 0.5) * 26);
      r.fillStyle = `rgb(${rv},${rv},${rv})`;
      r.fillRect(x0 + 4, y0 + 4, P - 8, P - 8);

      drawBevelPanel(c, h, r, x0, y0, P, P, { seamW: 3, chamfer: 8, shade: 0.52 });

      // Secondary horizontal sub-seam on alternating panels
      if ((px + py) % 2 === 1) {
        const midY = y0 + Math.round(P * 0.62);
        h.fillStyle = "#3a3a3a";
        h.fillRect(x0 + 10, midY, P - 20, 2);
        c.fillStyle = "rgba(0,0,0,0.28)";
        c.fillRect(x0 + 10, midY, P - 20, 2);
        c.fillStyle = "rgba(255,255,255,0.08)";
        c.fillRect(x0 + 10, midY + 2, P - 20, 1);
      }

      // Recessed corner fasteners
      const ins = 18;
      for (const [sx, sy] of [[ins, ins], [P - ins, ins], [ins, P - ins], [P - ins, P - ins]]) {
        drawFastener(c, h, r, x0 + sx, y0 + sy);
      }

      const kind = (px * 2 + py + (seed % 4)) % 4;
      if (vents && kind === 0) {
        // Precision machined intake louvers
        const vx = x0 + 48;
        const vw = P - 96;
        c.fillStyle = "rgba(10,14,20,0.25)";
        c.fillRect(vx - 6, y0 + 74, vw + 12, 108);
        h.fillStyle = "#888888";
        h.fillRect(vx - 6, y0 + 74, vw + 12, 108);
        for (let i = 0; i < 8; i++) {
          const yy = y0 + 82 + i * 12;
          h.fillStyle = "#181818";
          h.fillRect(vx, yy, vw, 5);
          h.fillStyle = "#d8d8d8";
          h.fillRect(vx, yy + 5, vw, 3);
          c.fillStyle = "rgba(6,9,14,0.82)";
          c.fillRect(vx, yy, vw, 5);
          c.fillStyle = "rgba(255,255,255,0.09)";
          c.fillRect(vx, yy + 5, vw, 2);
        }
      } else if (acoustic && kind === 1) {
        // Subtle acoustic micro-perforated ceramic inset
        const ax = x0 + 36;
        const ay = y0 + 44;
        const aw = P - 72;
        const ah = P - 88;
        c.strokeStyle = "rgba(0,0,0,0.22)";
        c.lineWidth = 1.5;
        c.strokeRect(ax, ay, aw, ah);
        c.fillStyle = "rgba(12,18,24,0.28)";
        h.fillStyle = "#686868";
        for (let yy = ay + 8; yy < ay + ah - 4; yy += 8) {
          for (let xx = ax + 8; xx < ax + aw - 4; xx += 8) {
            c.fillRect(xx, yy, 2, 2);
            h.fillRect(xx, yy, 2, 2);
          }
        }
      } else if (kind === 2) {
        // Flush service latch recess + discreet aerospace color code stripe
        const lx = x0 + P * 0.32;
        const ly = y0 + P * 0.44;
        const lw = P * 0.36;
        h.fillStyle = "#484848";
        h.fillRect(lx, ly, lw, 14);
        h.fillStyle = "#e0e0e0";
        h.fillRect(lx + 4, ly + 4, lw - 8, 6);
        c.fillStyle = "rgba(12,16,22,0.55)";
        c.fillRect(lx, ly, lw, 14);
        c.fillStyle = "rgba(180,192,204,0.38)";
        c.fillRect(lx + 4, ly + 4, lw - 8, 5);
        // Tasteful small stencil bar
        c.fillStyle = accent;
        c.globalAlpha = 0.72;
        c.fillRect(lx, ly + 24, 34, 4);
        c.fillStyle = "rgba(210,220,232,0.4)";
        c.fillRect(lx + 40, ly + 24, 18, 4);
        c.globalAlpha = 1;
      } else if (kind === 3 && wear > 0.4) {
        // Subtle technical service stencil marks at lower corner
        c.fillStyle = "rgba(225,170,65,0.48)";
        c.fillRect(x0 + 22, y0 + P - 32, 28, 5);
        c.fillStyle = "rgba(200,210,220,0.28)";
        c.fillRect(x0 + 56, y0 + P - 32, 14, 5);
        c.fillRect(x0 + 74, y0 + P - 32, 8, 5);
      }
    }
  }

  brush(c, S, rand, 0.032);
  brush(h, S, rand, 0.04);
  brush(r, S, rand, 0.06);
  microGrain(c, S, rand, 700 * wear, 0.08);
  microGrain(r, S, rand, 1200 * wear, 0.18);

  // Subtle vertical contact-wear streaks below horizontal panel seams
  for (let i = 0; i < 18; i++) {
    const x = rand() * S;
    const y = (rand() > 0.5 ? 1 : 0) * P;
    const len = 24 + rand() * 34;
    const g = c.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, `rgba(0,0,0,${0.08 * wear * rand()})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g;
    c.fillRect(x, y, 6 + rand() * 18, len);
  }

  return {
    map: tex(color, true),
    normal: tex(buildNormalFromHeight(height, normalStrength), false),
    rough: tex(rough, false)
  };
}

// Modular aerospace composite deck plating: grouped anti-slip tread ribs + bolted seams + foot-wear sheen.
function buildFloorSet() {
  const S = 512;
  const P = S / 2;
  const rand = rng(99);
  const [color, c] = makeCanvas(S);
  const [height, h] = makeCanvas(S);
  const [rough, r] = makeCanvas(S);

  c.fillStyle = "#2b323c";
  c.fillRect(0, 0, S, S);
  h.fillStyle = "#8a8a8a";
  h.fillRect(0, 0, S, S);
  r.fillStyle = "#888888";
  r.fillRect(0, 0, S, S);

  for (let py = 0; py < 2; py++) {
    for (let px = 0; px < 2; px++) {
      const x0 = px * P;
      const y0 = py * P;
      drawBevelPanel(c, h, r, x0, y0, P, P, { seamW: 4, chamfer: 10, shade: 0.72, roughGroove: "#dcdcdc" });

      // Inner framed anti-slip tread zone (keeps a clean satin metal border around each tile)
      const pad = 22;
      c.fillStyle = "rgba(18,22,28,0.42)";
      c.fillRect(x0 + pad, y0 + pad, P - pad * 2, P - pad * 2);
      h.fillStyle = "#767676";
      h.fillRect(x0 + pad, y0 + pad, P - pad * 2, P - pad * 2);
      r.fillStyle = "#9c9c9c";
      r.fillRect(x0 + pad, y0 + pad, P - pad * 2, P - pad * 2);

      // Precision parallel ribbed tread blocks (alternating orientation per quadrant like real aviation deck)
      const horizontal = (px + py) % 2 === 0;
      const step = 12;
      for (let yy = y0 + pad + 6; yy < y0 + P - pad - 6; yy += step) {
        for (let xx = x0 + pad + 6; xx < x0 + P - pad - 6; xx += step) {
          const rw = horizontal ? 8 : 3;
          const rh = horizontal ? 3 : 8;
          h.fillStyle = "#d4d4d4";
          h.fillRect(xx, yy, rw, rh);
          c.fillStyle = "rgba(128,142,158,0.22)";
          c.fillRect(xx, yy, rw, rh);
          r.fillStyle = "#626262";
          r.fillRect(xx, yy, rw, rh);
        }
      }

      // Corner deck hold-down bolts
      for (const [dx, dy] of [[14, 14], [P - 14, 14], [14, P - 14], [P - 14, P - 14]]) {
        drawFastener(c, h, r, x0 + dx, y0 + dy);
      }
    }
  }

  // Subtle boot-traffic scuff sheen variation
  brush(c, S, rand, 0.035);
  brush(r, S, rand, 0.08, false);
  microGrain(c, S, rand, 1400, 0.07);
  microGrain(r, S, rand, 1800, 0.16);

  return {
    map: tex(color, true),
    normal: tex(buildNormalFromHeight(height, 2.0), false),
    rough: tex(rough, false)
  };
}

// Quilted aerospace leather / bolstered crew seat upholstery (256x256).
function buildUpholsterySet() {
  const S = 256;
  const rand = rng(404);
  const [color, c] = makeCanvas(S);
  const [height, h] = makeCanvas(S);
  const [rough, r] = makeCanvas(S);

  c.fillStyle = "#323c4a";
  c.fillRect(0, 0, S, S);
  h.fillStyle = "#989898";
  h.fillRect(0, 0, S, S);
  r.fillStyle = "#909090";
  r.fillRect(0, 0, S, S);

  // Horizontal bolster ribs with gentle pillow gradient
  const bandH = 32;
  for (let y = 0; y < S; y += bandH) {
    const hg = h.createLinearGradient(0, y, 0, y + bandH);
    hg.addColorStop(0, "#383838");
    hg.addColorStop(0.18, "#c2c2c2");
    hg.addColorStop(0.5, "#e0e0e0");
    hg.addColorStop(0.82, "#c2c2c2");
    hg.addColorStop(1, "#383838");
    h.fillStyle = hg;
    h.fillRect(0, y, S, bandH);

    const cg = c.createLinearGradient(0, y, 0, y + bandH);
    cg.addColorStop(0, "rgba(0,0,0,0.34)");
    cg.addColorStop(0.22, "rgba(255,255,255,0.05)");
    cg.addColorStop(0.5, "rgba(255,255,255,0.08)");
    cg.addColorStop(0.85, "rgba(0,0,0,0.08)");
    cg.addColorStop(1, "rgba(0,0,0,0.34)");
    c.fillStyle = cg;
    c.fillRect(0, y, S, bandH);

    // Fine thread stitching along bolster groove
    c.fillStyle = "rgba(180,195,212,0.28)";
    for (let x = 2; x < S; x += 8) {
      c.fillRect(x, y + 2, 4, 1);
    }
  }

  // Fine leather pebble grain
  microGrain(c, S, rand, 2200, 0.06);
  microGrain(h, S, rand, 2600, 0.12);
  microGrain(r, S, rand, 2000, 0.15);

  return {
    map: tex(color, true, { anisotropy: 4 }),
    normal: tex(buildNormalFromHeight(height, 1.8), false, { anisotropy: 4 }),
    rough: tex(rough, false, { anisotropy: 4 })
  };
}

// Weathered painted industrial hazard threshold plate for the airlock deck.
function buildHazardPlateTexture() {
  const w = 512;
  const h = 128;
  const [canvas, c] = makeCanvas(w);
  canvas.height = h;
  const rand = rng(712);

  c.fillStyle = "#262d36";
  c.fillRect(0, 0, w, h);

  // Diagonal matte industrial amber/black caution stripes inset
  c.save();
  c.beginPath();
  c.rect(14, 18, w - 28, h - 36);
  c.clip();
  c.fillStyle = "#1b2027";
  c.fillRect(14, 18, w - 28, h - 36);
  c.fillStyle = "#c88d32";
  for (let i = -4; i < 24; i++) {
    c.beginPath();
    c.moveTo(i * 34, h);
    c.lineTo(i * 34 + 17, h);
    c.lineTo(i * 34 + 54, 0);
    c.lineTo(i * 34 + 37, 0);
    c.closePath();
    c.fill();
  }
  c.restore();

  // Metallic border + bolts
  c.strokeStyle = "#5c6876";
  c.lineWidth = 4;
  c.strokeRect(4, 4, w - 8, h - 8);
  // Subtle deck scuffing over paint
  for (let i = 0; i < 350; i++) {
    c.fillStyle = `rgba(38,45,54,${0.15 + rand() * 0.35})`;
    c.fillRect(rand() * w, rand() * h, 2 + rand() * 14, 1 + rand() * 3);
  }
  return tex(canvas, true, { repeat: false, anisotropy: 4 });
}

// Single shared texture atlas for all brushed-metal bulkhead plaques (1 draw call for all cabin signage).
export const PLAQUE_SLOTS = {
  vessel: 0,
  nav: 1,
  engineering: 2,
  quarters: 3,
  hydro: 4,
  airlock: 5,
  bridge: 6,
  caution: 7
};

function buildPlaqueAtlas() {
  const W = 1024;
  const H = 512;
  const cols = 2;
  const rows = 4;
  const cw = W / cols;
  const ch = H / rows;
  const [canvas, c] = makeCanvas(W);
  canvas.height = H;

  const entries = [
    { title: "USV APHELION-01", sub: "DEEP SPACE EXPLORATION VESSEL · DECK A", accent: "#62c8eb", code: "01" },
    { title: "ASTROMETRICS", sub: "STAR NAVIGATION · ORBITAL TELEMETRY", accent: "#62c8eb", code: "02" },
    { title: "ENGINEERING BAY", sub: "FUSION CORE · SHIP CONFIGURATION", accent: "#e5a04d", code: "03" },
    { title: "CREW BERTHING", sub: "HABITATION PODS · DECK A PORT", accent: "#9fb8cf", code: "04" },
    { title: "HYDROPONICS", sub: "CLOSED-LOOP LIFE SUPPORT · O2", accent: "#6ad18c", code: "05" },
    { title: "AFT AIRLOCK", sub: "PRESSURE BULKHEAD · EVA ACCESS", accent: "#e5a04d", code: "06" },
    { title: "FLIGHT DECK", sub: "COMMAND & HELM OPERATIONS", accent: "#62c8eb", code: "00" },
    { title: "AIRLOCK CHAMBER", sub: "VERIFY EXTERIOR PRESSURE BEFORE EVA", accent: "#e5a04d", code: "!" }
  ];

  entries.forEach((e, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x0 = col * cw;
    const y0 = row * ch;
    const pad = 8;
    const pw = cw - pad * 2;
    const ph = ch - pad * 2;

    // Satin dark-anodized metal plate background
    const g = c.createLinearGradient(x0, y0, x0, y0 + ch);
    g.addColorStop(0, "#1c232d");
    g.addColorStop(0.5, "#151b23");
    g.addColorStop(1, "#10151c");
    c.fillStyle = g;
    c.fillRect(x0 + pad, y0 + pad, pw, ph);

    // Subtle machined border
    c.strokeStyle = "rgba(180,198,218,0.34)";
    c.lineWidth = 2;
    c.strokeRect(x0 + pad + 2, y0 + pad + 2, pw - 4, ph - 4);

    // Left aerospace color-key bar + bay code
    c.fillStyle = e.accent;
    c.fillRect(x0 + pad + 14, y0 + pad + 18, 6, ph - 36);
    c.fillStyle = "rgba(255,255,255,0.06)";
    c.fillRect(x0 + pad + 28, y0 + pad + 18, 52, ph - 36);
    c.fillStyle = e.accent;
    c.font = '700 26px Oxanium, "JetBrains Mono", monospace';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(e.code, x0 + pad + 54, y0 + ch * 0.5);

    // Main stencil title + subtitle
    c.textAlign = "left";
    c.fillStyle = "#e6eef6";
    c.font = '700 32px Oxanium, "JetBrains Mono", monospace';
    c.fillText(e.title, x0 + pad + 98, y0 + ch * 0.39);
    c.fillStyle = "rgba(176,196,216,0.78)";
    c.font = '500 15px "JetBrains Mono", monospace';
    c.fillText(e.sub, x0 + pad + 98, y0 + ch * 0.69);

    // Corner mounting rivets
    c.fillStyle = "rgba(190,206,222,0.45)";
    for (const [rx, ry] of [[10, 10], [pw - 10, 10], [10, ph - 10], [pw - 10, ph - 10]]) {
      c.beginPath();
      c.arc(x0 + pad + rx, y0 + pad + ry, 2.5, 0, Math.PI * 2);
      c.fill();
    }
  });

  return tex(canvas, true, { repeat: false, anisotropy: 8 });
}

// Smooth subtle pulse texture for architectural recessed light conduits.
function buildFlowTexture() {
  const [canvas, ctx] = makeCanvas(256);
  canvas.height = 8;
  ctx.fillStyle = "#7a7a7a";
  ctx.fillRect(0, 0, 256, 8);
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(0.55, "rgba(255,255,255,0.32)");
  g.addColorStop(0.88, "rgba(255,255,255,0.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 8);
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  return t;
}

// Studio-lit spacecraft cabin PMREM environment map:
// Warm-white overhead light coffers, crisp cool-white viewport daylight, soft slate walls, dark deck.
function buildInteriorEnvironment(renderer) {
  const scene = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.BoxGeometry(16, 7, 30),
    new THREE.MeshBasicMaterial({ color: 0x262e39, side: THREE.BackSide })
  );
  scene.add(room);

  // Dark deck floor reflection
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 30),
    new THREE.MeshBasicMaterial({ color: 0x10141b, side: THREE.DoubleSide })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -3.45;
  scene.add(floor);

  const panel = (w, hgt, color, intensity, x, y, z, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, hgt),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
        toneMapped: false
      })
    );
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    scene.add(m);
  };

  // Warm-white overhead architectural light coffers (realistic brushed-metal reflections)
  for (let i = -2; i <= 2; i++) {
    panel(4.2, 1.3, 0xfff2e0, 5.2, 0, 3.42, i * 5.2, Math.PI / 2);
  }
  // Subtle cool-blue viewport reflections forward & starboard/port
  panel(7.5, 2.8, 0xb8dcff, 2.8, 0, 0.5, -14.8, 0, 0);
  panel(5.5, 2.0, 0xa8d4f8, 2.2, 7.9, 0.7, -3.5, 0, Math.PI / 2);
  panel(5.5, 2.0, 0xa8d4f8, 1.8, -7.9, 0.7, -3.5, 0, Math.PI / 2);
  // Subtle warm aft habitation glow + cyan holo console bounce
  panel(4.0, 1.6, 0xffd2a4, 2.4, 0, 1.4, 14.8, 0, 0);
  panel(2.6, 2.6, 0x56d8ff, 2.6, 0, -1.6, -4.0, Math.PI / 2);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.035);
  pmrem.dispose();
  scene.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return rt;
}

export function createInteriorTextures(renderer) {
  const wallLight = buildPanelSet({
    seed: 7,
    base: "#c8cfd8",
    roughBase: "#969696",
    accent: "#4aa8d8",
    vents: false,
    acoustic: true,
    wear: 0.28,
    normalStrength: 1.9
  });
  const wallDark = buildPanelSet({
    seed: 21,
    base: "#404a56",
    roughBase: "#7a7a7a",
    accent: "#e29a42",
    vents: true,
    acoustic: false,
    wear: 0.52,
    normalStrength: 2.3
  });
  const ceiling = buildPanelSet({
    seed: 33,
    base: "#bcc4ce",
    roughBase: "#9a9a9a",
    accent: "#62b4d8",
    vents: false,
    acoustic: true,
    wear: 0.2,
    normalStrength: 1.6
  });
  const floor = buildFloorSet();
  const upholstery = buildUpholsterySet();
  const hazardPlate = buildHazardPlateTexture();
  const plaqueAtlas = buildPlaqueAtlas();
  const flowCyan = buildFlowTexture();
  const envRT = buildInteriorEnvironment(renderer);
  const sets = [wallLight, wallDark, ceiling, floor, upholstery];

  return {
    wallLight,
    wallDark,
    ceiling,
    floor,
    upholstery,
    hazardPlate,
    plaqueAtlas,
    flowCyan,
    env: envRT.texture,
    dispose() {
      for (const set of sets) for (const k of Object.keys(set)) set[k].dispose();
      hazardPlate.dispose();
      plaqueAtlas.dispose();
      flowCyan.dispose();
      envRT.dispose();
    }
  };
}
