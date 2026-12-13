import * as THREE from "three";
import { createPRNG } from "./prng.js";
function makeCanvas(size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  return [canvas, ctx];
}
function configureTexture(canvas, isColor, anisotropy, repeat = 1, clamp = false) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
function buildNormalFromHeight(heightCanvas, strength) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext("2d");
  const src = srcCtx.getImageData(0, 0, w, h).data;
  const [outCanvas, outCtx] = makeCanvas(w);
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;
  const sample = (x, y) => {
    const wx = (x % w + w) % w;
    const wy = (y % h + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((dy * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}
function createSuitFabric() {
  const size = 256;
  const [cloth, ctx] = makeCanvas(size);
  const [height, hctx] = makeCanvas(size);
  const color = ctx.createImageData(size, size);
  const relief = hctx.createImageData(size, size);
  const random = createPRNG(731);
  const tau = Math.PI * 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const u = tau * x / size;
      const v = tau * y / size;
      const weave = Math.cos(32 * u) * Math.cos(32 * v);
      const folds = Math.sin(6 * v + 2 * Math.sin(3 * u)) + 0.5 * Math.cos(11 * v - 4 * u);
      const seam = x % 64 < 3 || y % 128 < 3;
      const stitch = x % 64 === 5 && y % 6 < 4;
      const tone = 235 + 8 * weave + 7 * folds + random() * 10 - (seam ? 45 : 0);
      color.data.set([tone, tone, tone + 2, 255], i);
      relief.data[i] = 125 + 10 * weave + 36 * folds + (stitch ? 40 : seam ? -46 : 0);
      relief.data[i + 3] = 255;
    }
  }
  ctx.putImageData(color, 0, 0);
  hctx.putImageData(relief, 0, 0);
  return {
    map: configureTexture(cloth, true, 4),
    normalMap: configureTexture(buildNormalFromHeight(height, 1.8), false, 4)
  };
}
function computeLinearMeanRGB(canvas) {
  const ctx = canvas.getContext("2d");
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let sr = 0;
  let sg = 0;
  let sb = 0;
  const count = canvas.width * canvas.height;
  const linear = Array.from({ length: 256 }, (_, i) => {
    const x = i / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  for (let i = 0; i < data.length; i += 4) {
    sr += linear[data[i]];
    sg += linear[data[i + 1]];
    sb += linear[data[i + 2]];
  }
  return [
    Math.max(0.01, sr / count),
    Math.max(0.01, sg / count),
    Math.max(0.01, sb / count)
  ];
}
function makeTileNoise2D(period, seed) {
  const rng = createPRNG(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const at = (ix, iy) => {
    const x = (ix % period + period) % period;
    const y = (iy % period + period) % period;
    return grid[y * period + x];
  };
  return (u, v) => {
    const x = u * period;
    const y = v * period;
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const sx = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const sy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const a = at(ix, iy);
    const b = at(ix + 1, iy);
    const c = at(ix, iy + 1);
    const d = at(ix + 1, iy + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}
// Tileable Worley / Voronoi noise. Returns a reused object { f1, f2, id }:
// f1 = distance to nearest feature point, f2 = second nearest (f2 - f1 gives cell borders),
// id = random per-cell value in [0,1) for tonal variation between plates / clods.
function makeTileWorley2D(period, seed) {
  const rng = createPRNG(seed);
  const px = new Float32Array(period * period);
  const py = new Float32Array(period * period);
  const pid = new Float32Array(period * period);
  for (let i = 0; i < period * period; i++) {
    px[i] = rng();
    py[i] = rng();
    pid[i] = rng();
  }
  const out = { f1: 0, f2: 0, id: 0 };
  return (u, v) => {
    const x = u * period;
    const y = v * period;
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    let f1 = 1e9;
    let f2 = 1e9;
    let id = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const cx = ix + dx;
        const cy = iy + dy;
        const wx = ((cx % period) + period) % period;
        const wy = ((cy % period) + period) % period;
        const idx = wy * period + wx;
        const ex = cx + px[idx] - x;
        const ey = cy + py[idx] - y;
        const d = Math.sqrt(ex * ex + ey * ey);
        if (d < f1) {
          f2 = f1;
          f1 = d;
          id = pid[idx];
        } else if (d < f2) {
          f2 = d;
        }
      }
    }
    out.f1 = f1;
    out.f2 = f2;
    out.id = id;
    return out;
  };
}
function fbmTile2D(u, v, layers) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  for (const fn of layers) {
    sum += fn(u, v) * amp;
    norm += amp;
    amp *= 0.5;
  }
  return sum / norm;
}
function createSpaceEnvironmentMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const w = 256;
  const h = 128;
  const [canvas, ctx] = makeCanvas(w);
  canvas.width = w;
  canvas.height = h;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#070b14");
  grad.addColorStop(0.35, "#263445");
  grad.addColorStop(0.46, "#7591ad");
  grad.addColorStop(0.49, "#c0d1df");
  grad.addColorStop(0.52, "#495969");
  grad.addColorStop(0.72, "#222832");
  grad.addColorStop(1, "#090b10");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const sunGlow = ctx.createRadialGradient(w * 0.25, h * 0.34, 2, w * 0.25, h * 0.34, 42);
  sunGlow.addColorStop(0, "rgba(255, 246, 232, 0.95)");
  sunGlow.addColorStop(0.28, "rgba(220, 232, 255, 0.38)");
  sunGlow.addColorStop(1, "rgba(220, 232, 255, 0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);
  const rimGlow = ctx.createRadialGradient(w * 0.75, h * 0.58, 4, w * 0.75, h * 0.58, 56);
  rimGlow.addColorStop(0, "rgba(95, 148, 214, 0.42)");
  rimGlow.addColorStop(1, "rgba(95, 148, 214, 0)");
  ctx.fillStyle = rimGlow;
  ctx.fillRect(0, 0, w, h);
  const eqTex = new THREE.CanvasTexture(canvas);
  eqTex.mapping = THREE.EquirectangularReflectionMapping;
  eqTex.colorSpace = THREE.SRGBColorSpace;
  eqTex.needsUpdate = true;
  const envRT = pmrem.fromEquirectangular(eqTex);
  eqTex.dispose();
  pmrem.dispose();
  return envRT.texture;
}
function createCloudNoise() {
  const size = 64;
  const rng = createPRNG(6173);
  const data = new Uint8Array(size ** 3 * 4);
  // Bake three independent turbulence channels and a rounded cell field.
  // Wrapping the lattice, not the sample, keeps all four channels seamless.
  const period = 8;
  const grid = new Float32Array(period ** 3 * 3);
  for (let i = 0; i < grid.length; ++i) grid[i] = rng();
  const mask = period - 1;
  const index = (x, y, z) => (((z & mask) * period + (y & mask)) * period + (x & mask)) * 3;
  const fade = t => t * t * (3 - 2 * t);
  const sum = new Float32Array(3);
  let offset = 0;
  for (let z = 0; z < size; z++) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        sum.fill(0);
        let nearest = 1;
        for (let octave = 0; octave < 3; octave++) {
          const scale = (period << octave) / size;
          const px = x * scale, py = y * scale, pz = z * scale;
          const ix = Math.floor(px), iy = Math.floor(py), iz = Math.floor(pz);
          const fx = fade(px - ix), fy = fade(py - iy), fz = fade(pz - iz);
          const start = octave === 0 ? -1 : 0;
          for (let dz = start; dz <= 1; dz++) {
            for (let dy = start; dy <= 1; dy++) {
              for (let dx = start; dx <= 1; dx++) {
                const i = index(ix + dx, iy + dy, iz + dz);
                if (octave === 0) {
                  const ex = ix + dx + grid[i] - px;
                  const ey = iy + dy + grid[i + 1] - py;
                  const ez = iz + dz + grid[i + 2] - pz;
                  nearest = Math.min(nearest, ex * ex + ey * ey + ez * ez);
                  if (dx < 0 || dy < 0 || dz < 0) continue;
                }
                const w = (dx ? fx : 1 - fx) * (dy ? fy : 1 - fy) * (dz ? fz : 1 - fz) / (1 << octave);
                for (let c = 0; c < 3; c++) sum[c] += (grid[i + c] - 0.5) * w;
              }
            }
          }
        }
        for (let c = 0; c < 3; c++) data[offset++] = Math.max(0, Math.min(255, 128 + sum[c] * 252));
        data[offset++] = 255 * (1 - Math.sqrt(nearest));
      }
    }
  }
  const noise = new THREE.Data3DTexture(data, size, size, size);
  noise.wrapS = noise.wrapT = noise.wrapR = THREE.RepeatWrapping;
  noise.generateMipmaps = true;
  noise.minFilter = THREE.LinearMipmapLinearFilter;
  noise.magFilter = THREE.LinearFilter;
  noise.needsUpdate = true;
  return noise;
}
function createProceduralTextureLibrary(renderer) {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const rng = createPRNG(1337);
  const [hullAlbedoCanvas, ha] = makeCanvas(512);
  const [hullHeightCanvas, hb] = makeCanvas(512);
  const [hullRoughCanvas, hr] = makeCanvas(512);
  ha.fillStyle = "#dcdcdc";
  ha.fillRect(0, 0, 512, 512);
  hb.fillStyle = "#888888";
  hb.fillRect(0, 0, 512, 512);
  hr.fillStyle = "#707070";
  hr.fillRect(0, 0, 512, 512);
  const grid = [0, 128, 256, 384, 512];
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      const tone = 204 + Math.floor(rng() * 34);
      const cool = Math.floor(rng() * 8);
      ha.fillStyle = `rgb(${tone - cool * 0.4},${tone},${tone + cool * 0.5})`;
      ha.fillRect(gx * 128 + 2, gy * 128 + 2, 124, 124);
      const hVal = 128 + Math.floor(rng() * 20);
      hb.fillStyle = `rgb(${hVal},${hVal},${hVal})`;
      hb.fillRect(gx * 128 + 3, gy * 128 + 3, 122, 122);
      const rShade = 72 + Math.floor(rng() * 68);
      hr.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
      hr.fillRect(gx * 128 + 2, gy * 128 + 2, 124, 124);
      const streak = ha.createLinearGradient(gx * 128, gy * 128, gx * 128, gy * 128 + 42);
      streak.addColorStop(0, "rgba(42, 48, 56, 0.22)");
      streak.addColorStop(1, "rgba(42, 48, 56, 0)");
      ha.fillStyle = streak;
      ha.fillRect(gx * 128 + 2, gy * 128 + 2, 124, 42);
      if ((gx + gy) % 3 === 0) {
        ha.strokeStyle = "rgba(55, 62, 72, 0.65)";
        ha.lineWidth = 2;
        ha.strokeRect(gx * 128 + 22, gy * 128 + 26, 44, 34);
        hb.strokeStyle = "#323232";
        hb.lineWidth = 2.5;
        hb.strokeRect(gx * 128 + 22, gy * 128 + 26, 44, 34);
      }
      for (const ox of [10, 64, 118]) {
        for (const oy of [10, 118]) {
          ha.fillStyle = "rgba(65, 72, 82, 0.55)";
          ha.beginPath();
          ha.arc(gx * 128 + ox, gy * 128 + oy, 2, 0, Math.PI * 2);
          ha.fill();
          hb.fillStyle = "#363636";
          hb.beginPath();
          hb.arc(gx * 128 + ox, gy * 128 + oy, 2.4, 0, Math.PI * 2);
          hb.fill();
        }
      }
    }
  }
  for (let i = 0; i < 2200; i++) {
    const y = Math.floor(rng() * 512);
    const x = Math.floor(rng() * 512);
    const w = 18 + rng() * 90;
    const v = 114 + Math.floor(rng() * 28);
    hb.fillStyle = `rgba(${v},${v},${v},0.35)`;
    hb.fillRect(x, y, w, 1);
    ha.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(20,24,30,0.06)";
    ha.fillRect(x, y, w, 1);
    const rv = 70 + Math.floor(rng() * 55);
    hr.fillStyle = `rgba(${rv},${rv},${rv},0.32)`;
    hr.fillRect(x, y, w, 1);
  }
  ha.strokeStyle = "rgba(34, 40, 48, 0.78)";
  ha.lineWidth = 2.6;
  hb.strokeStyle = "#202020";
  hb.lineWidth = 3.2;
  hr.strokeStyle = "#e0e0e0";
  hr.lineWidth = 3.6;
  for (const pos of grid) {
    for (const c of [ha, hb, hr]) {
      c.beginPath();
      c.moveTo(pos, 0);
      c.lineTo(pos, 512);
      c.stroke();
      c.beginPath();
      c.moveTo(0, pos);
      c.lineTo(512, pos);
      c.stroke();
    }
  }
  const hullNormalCanvas = buildNormalFromHeight(hullHeightCanvas, 2.4);
  const [tpsCanvas, tps] = makeCanvas(512);
  const [tpsBumpCanvas, tpsB] = makeCanvas(512);
  tps.fillStyle = "#12151a";
  tps.fillRect(0, 0, 512, 512);
  tpsB.fillStyle = "#202020";
  tpsB.fillRect(0, 0, 512, 512);
  const hexR = 22;
  const dx = hexR * 1.5;
  const dy = hexR * Math.sqrt(3);
  for (let row = -1; row < 512 / dy + 2; row++) {
    for (let col = -1; col < 512 / dx + 2; col++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy * 0.5);
      const tone = 24 + Math.floor(rng() * 20);
      const warm = Math.floor(rng() * 7);
      tps.fillStyle = `rgb(${tone + warm},${tone + 2},${tone + 5})`;
      tps.strokeStyle = "#080a0d";
      tps.lineWidth = 2.4;
      const bVal = 155 + Math.floor(rng() * 45);
      tpsB.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      tpsB.strokeStyle = "#141414";
      tpsB.lineWidth = 2.8;
      const drawHex = (ctx) => {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = k * Math.PI / 3;
          const vx = cx + Math.cos(a) * (hexR - 1.2);
          const vy = cy + Math.sin(a) * (hexR - 1.2);
          if (k === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };
      drawHex(tps);
      drawHex(tpsB);
    }
  }
  const [foilCanvas, fc] = makeCanvas(256);
  fc.fillStyle = "#808080";
  fc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 480; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    const s = 8 + rng() * 24;
    const v = 45 + Math.floor(rng() * 175);
    fc.fillStyle = `rgba(${v},${v},${v},0.48)`;
    fc.beginPath();
    fc.moveTo(x, y);
    fc.lineTo(x + (rng() - 0.5) * s, y + (rng() - 0.5) * s);
    fc.lineTo(x + (rng() - 0.5) * s, y + (rng() - 0.5) * s);
    fc.closePath();
    fc.fill();
  }
  const [solarCanvas, sc] = makeCanvas(512);
  sc.fillStyle = "#071226";
  sc.fillRect(0, 0, 512, 512);
  const cols = 24;
  const rows = 8;
  const cw = 512 / cols;
  const ch = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = 16 + Math.floor(rng() * 16);
      sc.fillStyle = `rgb(${17 + shade},${31 + shade},${60 + shade * 1.25})`;
      sc.fillRect(c * cw + 1, r * ch + 2, cw - 2, ch - 4);
      sc.fillStyle = "rgba(195, 211, 230, 0.65)";
      sc.fillRect(c * cw, r * ch, 1.35, ch);
      sc.fillRect(c * cw, r * ch, cw, 3);
    }
  }
  sc.fillStyle = "#c8c5b8";
  for (let x = 128; x < 512; x += 128) sc.fillRect(x - 2, 0, 4, 512);
  sc.fillRect(0, 252, 512, 8);
  sc.strokeStyle = "#bebfbd";
  sc.lineWidth = 5;
  sc.strokeRect(2.5, 2.5, 507, 507);
  sc.fillRect(0, 0, 512, 12);
  sc.fillRect(0, 500, 512, 12);
  // Dark ribbed obsidian-graphite starfighter solar-array panels (TIE Interceptor style)
  const [fSolarCanvas, fsc] = makeCanvas(512);
  const [fSolarHgtCanvas, fsh] = makeCanvas(512);
  fsc.fillStyle = "#181e28";
  fsc.fillRect(0, 0, 512, 512);
  fsh.fillStyle = "#484848";
  fsh.fillRect(0, 0, 512, 512);
  const slatCount = 28;
  const slatW = 512 / slatCount;
  for (let s = 0; s < slatCount; s++) {
    const x = s * slatW;
    const tone = 34 + Math.floor(rng() * 14);
    fsc.fillStyle = `rgb(${tone},${tone + 6},${tone + 14})`;
    fsc.fillRect(x + 2, 0, slatW - 4, 512);
    // Crisp metallic specular bevel highlight on each solar louver slat
    fsc.fillStyle = "rgba(175, 192, 214, 0.38)";
    fsc.fillRect(x + 2, 0, 2, 512);
    fsc.fillStyle = "rgba(6, 9, 14, 0.92)";
    fsc.fillRect(x, 0, 2, 512);
    fsh.fillStyle = "#c8c8c8";
    fsh.fillRect(x + 2.5, 0, slatW - 5, 512);
    fsh.fillStyle = "#121212";
    fsh.fillRect(x, 0, 2.5, 512);
  }
  // Fine horizontal solar wafer sub-grid lines + heavy metallic cross bus-bars
  for (let y = 0; y < 512; y += 32) {
    fsc.fillStyle = "rgba(180, 196, 216, 0.26)";
    fsc.fillRect(0, y, 512, 2);
    fsh.fillStyle = "#282828";
    fsh.fillRect(0, y, 512, 2.5);
  }
  for (const y of [128, 256, 384]) {
    fsc.fillStyle = "#566070";
    fsc.fillRect(0, y - 5, 512, 10);
    fsc.fillStyle = "#a8b4c4";
    fsc.fillRect(0, y - 5, 512, 2);
    fsh.fillStyle = "#f0f0f0";
    fsh.fillRect(0, y - 5, 512, 10);
  }
  const fSolarNormCanvas = buildNormalFromHeight(fSolarHgtCanvas, 3.8);
  const TSIZE = 512;
  const [grassAlbCanvas, ga] = makeCanvas(TSIZE);
  const [grassHgtCanvas, gh] = makeCanvas(TSIZE);
  {
    const n1 = makeTileNoise2D(8, 2101);
    const n2 = makeTileNoise2D(16, 2102);
    const n3 = makeTileNoise2D(32, 2103);
    const n4 = makeTileNoise2D(64, 2104);
    const n5g = makeTileNoise2D(160, 2105);
    const imgA = ga.createImageData(TSIZE, TSIZE);
    const imgH = gh.createImageData(TSIZE, TSIZE);
    const dA = imgA.data;
    const dH = imgH.data;
    for (let y = 0; y < TSIZE; y++) {
      const v = y / TSIZE;
      for (let x = 0; x < TSIZE; x++) {
        const u = x / TSIZE;
        const macro = fbmTile2D(u, v, [n1, n2, n3]);
        const micro = n4(u, v) * 0.6 + n5g(u, v) * 0.4;
        const tussock = Math.max(0, Math.min(1, (macro - 0.3) * 2.4));
        const hollow = Math.max(0, Math.min(1, (0.48 - macro) * 2.8));
        const r = 34 + tussock * 96 - hollow * 24 + (micro - 0.5) * 44;
        const g = 62 + macro * 84 - hollow * 32 + (micro - 0.5) * 48;
        const b = 22 + tussock * 32 - hollow * 12 + (micro - 0.5) * 24;
        const idx = (y * TSIZE + x) * 4;
        dA[idx] = Math.max(0, Math.min(255, Math.round(r)));
        dA[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
        dA[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
        dA[idx + 3] = 255;
        const hVal = Math.max(0, Math.min(1, tussock * 0.58 + micro * 0.42));
        const hv = Math.round(hVal * 255);
        dH[idx] = hv;
        dH[idx + 1] = hv;
        dH[idx + 2] = hv;
        dH[idx + 3] = 255;
      }
    }
    ga.putImageData(imgA, 0, 0);
    gh.putImageData(imgH, 0, 0);
    const grng = createPRNG(3031);
    for (let i = 0; i < 16e3; i++) {
      const bx = grng() * TSIZE;
      const by = grng() * TSIZE;
      const len = 5 + grng() * 14;
      const ang = (grng() - 0.5) * 1.65 - Math.PI * 0.5;
      const ex = bx + Math.cos(ang) * len;
      const ey = by + Math.sin(ang) * len;
      const tone = grng();
      const col = tone < 0.34 ? `rgba(${28 + Math.floor(tone * 36)}, ${52 + Math.floor(tone * 48)}, ${20 + Math.floor(tone * 20)}, 0.78)` : tone < 0.76 ? `rgba(${72 + Math.floor(tone * 52)}, ${122 + Math.floor(tone * 48)}, ${38 + Math.floor(tone * 24)}, 0.72)` : `rgba(${148 + Math.floor(tone * 42)}, ${156 + Math.floor(tone * 36)}, ${64 + Math.floor(tone * 24)}, 0.65)`;
      const hcol = tone > 0.45 ? "rgba(235,235,235,0.52)" : "rgba(42,42,42,0.52)";
      const oxList = bx < 20 ? [0, TSIZE] : bx > TSIZE - 20 ? [0, -TSIZE] : [0];
      const oyList = by < 20 ? [0, TSIZE] : by > TSIZE - 20 ? [0, -TSIZE] : [0];
      ga.lineWidth = 1.2 + grng() * 1.1;
      gh.lineWidth = 1.4;
      ga.strokeStyle = col;
      gh.strokeStyle = hcol;
      for (const ox of oxList) {
        for (const oy of oyList) {
          ga.beginPath();
          ga.moveTo(bx + ox, by + oy);
          ga.lineTo(ex + ox, ey + oy);
          ga.stroke();
          gh.beginPath();
          gh.moveTo(bx + ox, by + oy);
          gh.lineTo(ex + ox, ey + oy);
          gh.stroke();
        }
      }
    }
  }
  const grassNormCanvas = buildNormalFromHeight(grassHgtCanvas, 4.8);
  const [rockAlbCanvas, ra] = makeCanvas(TSIZE);
  const [rockHgtCanvas, rh] = makeCanvas(TSIZE);
  const [rockRoughCanvas, rr] = makeCanvas(TSIZE);
  {
    const n1 = makeTileNoise2D(6, 4101);
    const n2 = makeTileNoise2D(12, 4102);
    const n3 = makeTileNoise2D(24, 4103);
    const n4 = makeTileNoise2D(48, 4104);
    const n5 = makeTileNoise2D(96, 4105);
    const n6 = makeTileNoise2D(192, 4106);
    const plates = makeTileWorley2D(9, 4107);
    const pits = makeTileWorley2D(31, 4108);
    const imgA = ra.createImageData(TSIZE, TSIZE);
    const imgH = rh.createImageData(TSIZE, TSIZE);
    const imgR = rr.createImageData(TSIZE, TSIZE);
    const dA = imgA.data;
    const dH = imgH.data;
    const dR = imgR.data;
    for (let y = 0; y < TSIZE; y++) {
      const v = y / TSIZE;
      for (let x = 0; x < TSIZE; x++) {
        const u = x / TSIZE;
        const warp = fbmTile2D(u, v, [n1, n2]) * 0.14;
        const base = fbmTile2D(u + warp, v * 1 + warp * 0.5, [n1, n2, n3, n4]);
        const r1v = n3(u + warp, v + warp) * 2 - 1;
        const r2v = n4(u, v) * 2 - 1;
        const ridge1 = Math.max(0, 1 - Math.sqrt(r1v * r1v + 0.025));
        const ridge2 = Math.max(0, 1 - Math.sqrt(r2v * r2v + 0.025));
        const crack = Math.pow(ridge1 * 0.65 + ridge2 * 0.35, 2.2);
        const grain = n5(u, v) * 0.6 + n6(u, v) * 0.4;
        // Voronoi plates: fractured rock with dark seams between blocks and per-plate tone shifts
        const pl = plates(u, v);
        const seam = Math.max(0, Math.min(1, (pl.f2 - pl.f1) / 0.09));
        const seamSoft = seam * seam * (3 - 2 * seam);
        // Pitting: small dark vesicles scattered over the surface
        const pt = pits(u, v);
        const pit = Math.max(0, Math.min(1, pt.f1 / 0.16));
        const height = Math.max(0, Math.min(1,
          base * 0.42 + crack * 0.26 + grain * 0.15 + seamSoft * 0.12 - (1 - seamSoft) * 0.10 - (1 - pit) * 0.05 + 0.02));
        const crevice = crack < 0.22 ? 0.55 + crack * 2 : 1;
        const plateTone = (pl.id - 0.5) * 30;
        const lum = (88 + height * 100 + (grain - 0.5) * 38 + plateTone) * crevice * (0.6 + 0.4 * seamSoft) * (0.74 + 0.26 * pit);
        const idx = (y * TSIZE + x) * 4;
        dA[idx] = Math.max(0, Math.min(255, Math.round(lum * 1.02)));
        dA[idx + 1] = Math.max(0, Math.min(255, Math.round(lum * 0.99)));
        dA[idx + 2] = Math.max(0, Math.min(255, Math.round(lum * 0.94)));
        dA[idx + 3] = 255;
        const hv = Math.round(height * 255);
        dH[idx] = hv;
        dH[idx + 1] = hv;
        dH[idx + 2] = hv;
        dH[idx + 3] = 255;
        const rv = Math.max(120, Math.min(250, Math.round((0.66 + (1 - height) * 0.28 + (1 - pit) * 0.06) * 255)));
        dR[idx] = rv;
        dR[idx + 1] = rv;
        dR[idx + 2] = rv;
        dR[idx + 3] = 255;
      }
    }
    ra.putImageData(imgA, 0, 0);
    rh.putImageData(imgH, 0, 0);
    rr.putImageData(imgR, 0, 0);
  }
  const rockNormCanvas = buildNormalFromHeight(rockHgtCanvas, 5.2);
  const [soilAlbCanvas, sa] = makeCanvas(TSIZE);
  const [soilHgtCanvas, sh] = makeCanvas(TSIZE);
  {
    const n1 = makeTileNoise2D(8, 5101);
    const n2 = makeTileNoise2D(20, 5102);
    const n3 = makeTileNoise2D(48, 5103);
    const n4 = makeTileNoise2D(96, 5104);
    const n5 = makeTileNoise2D(192, 5105);
    const clods = makeTileWorley2D(22, 5106);
    const imgA = sa.createImageData(TSIZE, TSIZE);
    const imgH = sh.createImageData(TSIZE, TSIZE);
    const dA = imgA.data;
    const dH = imgH.data;
    for (let y = 0; y < TSIZE; y++) {
      const v = y / TSIZE;
      for (let x = 0; x < TSIZE; x++) {
        const u = x / TSIZE;
        const base = fbmTile2D(u, v, [n1, n2, n3]);
        const fine = n4(u, v) * 0.65 + n5(u, v) * 0.35;
        const cl = clods(u, v);
        const clodEdge = Math.max(0, Math.min(1, (cl.f2 - cl.f1) / 0.12));
        const clodSoft = clodEdge * clodEdge * (3 - 2 * clodEdge);
        const h = Math.max(0, Math.min(1, base * 0.56 + fine * 0.24 + clodSoft * 0.20));
        const lum = 106 + h * 88 + (fine - 0.5) * 34 + (cl.id - 0.5) * 22 - (1 - clodSoft) * 16;
        const idx = (y * TSIZE + x) * 4;
        dA[idx] = Math.max(0, Math.min(255, Math.round(lum * 1.08)));
        dA[idx + 1] = Math.max(0, Math.min(255, Math.round(lum * 0.96)));
        dA[idx + 2] = Math.max(0, Math.min(255, Math.round(lum * 0.8)));
        dA[idx + 3] = 255;
        const hv = Math.round(Math.max(0, Math.min(1, h)) * 255);
        dH[idx] = hv;
        dH[idx + 1] = hv;
        dH[idx + 2] = hv;
        dH[idx + 3] = 255;
      }
    }
    sa.putImageData(imgA, 0, 0);
    sh.putImageData(imgH, 0, 0);
    const prng = createPRNG(5501);
    for (let i = 0; i < 2400; i++) {
      const px = prng() * TSIZE;
      const py = prng() * TSIZE;
      const rad = 1 + prng() * 2.9;
      const v = 86 + Math.floor(prng() * 124);
      const ry = rad * (0.58 + prng() * 0.5);
      const rot = prng() * Math.PI;
      const hShade = 168 + Math.floor(prng() * 82);
      sa.fillStyle = `rgba(${v},${Math.round(v * 0.94)},${Math.round(v * 0.86)},0.66)`;
      sh.fillStyle = `rgba(${hShade},${hShade},${hShade},0.75)`;
      const oxList = px < 10 ? [0, TSIZE] : px > TSIZE - 10 ? [0, -TSIZE] : [0];
      const oyList = py < 10 ? [0, TSIZE] : py > TSIZE - 10 ? [0, -TSIZE] : [0];
      for (const ox of oxList) {
        for (const oy of oyList) {
          sa.beginPath();
          sa.ellipse(px + ox, py + oy, rad, ry, rot, 0, Math.PI * 2);
          sa.fill();
          sh.beginPath();
          sh.arc(px + ox, py + oy, rad, 0, Math.PI * 2);
          sh.fill();
        }
      }
    }
  }
  const soilNormCanvas = buildNormalFromHeight(soilHgtCanvas, 4.4);
  const [sandAlbCanvas, nda] = makeCanvas(TSIZE);
  const [sandHgtCanvas, ndh] = makeCanvas(TSIZE);
  {
    const n1 = makeTileNoise2D(6, 6101);
    const n2 = makeTileNoise2D(16, 6102);
    const n3 = makeTileNoise2D(40, 6103);
    const n4 = makeTileNoise2D(112, 6104);
    const imgA = nda.createImageData(TSIZE, TSIZE);
    const imgH = ndh.createImageData(TSIZE, TSIZE);
    const dA = imgA.data;
    const dH = imgH.data;
    for (let y = 0; y < TSIZE; y++) {
      const v = y / TSIZE;
      for (let x = 0; x < TSIZE; x++) {
        const u = x / TSIZE;
        const warp = fbmTile2D(u, v, [n1, n2]) * 0.11;
        const wavePhase = (u * 18 + v * 3 + warp * 9.5) * Math.PI * 2;
        const ripple = Math.pow(0.5 + 0.5 * Math.sin(wavePhase + 0.35 * Math.sin(wavePhase)), 1.25);
        const crossRipple = 0.5 + 0.5 * Math.sin((u * 9 - v * 6 + warp * 5) * Math.PI * 2);
        const dune = fbmTile2D(u, v, [n1, n2, n3]);
        const quartz = n4(u, v);
        const h = Math.max(0, Math.min(1, ripple * 0.52 + crossRipple * 0.14 + dune * 0.24 + quartz * 0.1));
        const lum = 148 + h * 68 + (quartz - 0.5) * 26;
        const idx = (y * TSIZE + x) * 4;
        dA[idx] = Math.max(0, Math.min(255, Math.round(lum * 1.08)));
        dA[idx + 1] = Math.max(0, Math.min(255, Math.round(lum * 0.98)));
        dA[idx + 2] = Math.max(0, Math.min(255, Math.round(lum * 0.8)));
        dA[idx + 3] = 255;
        const hv = Math.round(h * 255);
        dH[idx] = hv;
        dH[idx + 1] = hv;
        dH[idx + 2] = hv;
        dH[idx + 3] = 255;
      }
    }
    nda.putImageData(imgA, 0, 0);
    ndh.putImageData(imgH, 0, 0);
  }
  const sandNormCanvas = buildNormalFromHeight(sandHgtCanvas, 4.2);
  const detailMeans = {
    grass: computeLinearMeanRGB(grassAlbCanvas),
    rock: computeLinearMeanRGB(rockAlbCanvas),
    soil: computeLinearMeanRGB(soilAlbCanvas),
    sand: computeLinearMeanRGB(sandAlbCanvas)
  };
  const [pineCanvas, pc] = makeCanvas(512);
  pc.clearRect(0, 0, 512, 512);
  {
    const prng = createPRNG(7001);
    const drawNeedleSprig = (x0, y0, angle, length, depth) => {
      const x1 = x0 + Math.cos(angle) * length;
      const y1 = y0 + Math.sin(angle) * length;
      pc.strokeStyle = depth === 0 ? "#423524" : "#3a3320";
      pc.lineWidth = depth === 0 ? 7 : 3.5;
      pc.lineCap = "round";
      pc.beginPath();
      pc.moveTo(x0, y0);
      pc.lineTo(x1, y1);
      pc.stroke();
      const steps = Math.max(14, Math.floor(length * 0.26));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const px = x0 + (x1 - x0) * t;
        const py = y0 + (y1 - y0) * t;
        const fanWidth = Math.sin(Math.min(1, t * 0.92 + 0.08) * Math.PI * 0.78) * (depth === 0 ? 1.15 : 0.92);
        for (const side of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            const nAng = angle + side * (0.42 + prng() * 0.78) + (prng() - 0.5) * 0.28;
            const nLen = (8 + prng() * 18) * (0.55 + fanWidth * 0.65);
            const nx = px + Math.cos(nAng) * nLen;
            const ny = py + Math.sin(nAng) * nLen;
            const bright = 0.42 + t * 0.34 + prng() * 0.24;
            const cr = Math.min(255, Math.round(40 * bright + 18));
            const cg = Math.min(255, Math.round(74 * bright + 28));
            const cb = Math.min(255, Math.round(38 * bright + 16));
            pc.strokeStyle = `rgb(${cr},${cg},${cb})`;
            pc.lineWidth = 1.4 + prng() * 1.6;
            pc.beginPath();
            pc.moveTo(px, py);
            pc.lineTo(nx, ny);
            pc.stroke();
          }
        }
      }
      if (depth === 0) {
        for (let b = 0; b < 9; b++) {
          const bt = 0.08 + b / 8 * 0.8;
          const bx = x0 + (x1 - x0) * bt;
          const by = y0 + (y1 - y0) * bt;
          const sideLen = length * (0.54 - bt * 0.46);
          drawNeedleSprig(bx, by, angle - 1.1 - prng() * 0.42, sideLen, 1);
          drawNeedleSprig(bx, by, angle + 1.1 + prng() * 0.42, sideLen, 1);
        }
      }
    };
    drawNeedleSprig(256, 492, -Math.PI * 0.5, 448, 0);
    drawNeedleSprig(256, 476, -Math.PI * 0.5 - 0.42, 290, 1);
    drawNeedleSprig(256, 476, -Math.PI * 0.5 + 0.42, 290, 1);
  }
  const [jungleCanvas, jc] = makeCanvas(512);
  jc.clearRect(0, 0, 512, 512);
  {
    const jrng = createPRNG(7209);
    jc.strokeStyle = "#3d2d1d";
    jc.lineWidth = 6;
    jc.lineCap = "round";
    for (let b = 0; b < 5; b++) {
      const a = -Math.PI * 0.5 + (b - 2) * 0.36;
      jc.beginPath();
      jc.moveTo(256, 485);
      jc.lineTo(256 + Math.cos(a) * 320, 485 + Math.sin(a) * 320);
      jc.stroke();
    }
    for (let i = 0; i < 280; i++) {
      const r = Math.pow(jrng(), 0.65) * 205;
      const a = jrng() * Math.PI * 2;
      const lx = 256 + Math.cos(a) * r;
      const ly = 250 + Math.sin(a) * r * 0.92;
      const lw = 14 + jrng() * 18;
      const lh = 26 + jrng() * 34;
      const rot = a + (jrng() - 0.5) * 0.8;
      const shade = 0.45 + (1 - r / 240) * 0.25 + jrng() * 0.42;
      jc.save();
      jc.translate(lx, ly);
      jc.rotate(rot);
      jc.fillStyle = `rgb(${Math.min(255, Math.round(46 * shade + 18))},${Math.min(255, Math.round(145 * shade + 34))},${Math.min(255, Math.round(78 * shade + 20))})`;
      jc.beginPath();
      jc.moveTo(0, -lh * 0.5);
      jc.quadraticCurveTo(lw * 0.65, 0, 0, lh * 0.5);
      jc.quadraticCurveTo(-lw * 0.65, 0, 0, -lh * 0.5);
      jc.fill();
      jc.restore();
    }
  }
  const [grassBladeCanvas, gb] = makeCanvas(512);
  gb.clearRect(0, 0, 512, 512);
  {
    const brng = createPRNG(8123);
    for (let i = 0; i < 95; i++) {
      const baseX = 56 + brng() * 400;
      const baseY = 508;
      const h = 150 + brng() * 310;
      const lean = (brng() - 0.5) * 220;
      const w = 6 + brng() * 11;
      const grad = gb.createLinearGradient(baseX, baseY, baseX + lean, baseY - h);
      const warmTip = brng();
      grad.addColorStop(0, "rgb(34, 48, 22)");
      grad.addColorStop(0.45, `rgb(${68 + Math.floor(warmTip * 28)}, ${108 + Math.floor(warmTip * 28)}, ${34 + Math.floor(warmTip * 16)})`);
      grad.addColorStop(1, `rgb(${128 + Math.floor(warmTip * 46)}, ${154 + Math.floor(warmTip * 36)}, ${56 + Math.floor(warmTip * 24)})`);
      gb.fillStyle = grad;
      gb.beginPath();
      gb.moveTo(baseX - w * 0.5, baseY);
      gb.quadraticCurveTo(baseX + lean * 0.35 - w * 0.35, baseY - h * 0.55, baseX + lean, baseY - h);
      gb.quadraticCurveTo(baseX + lean * 0.35 + w * 0.35, baseY - h * 0.55, baseX + w * 0.5, baseY);
      gb.closePath();
      gb.fill();
    }
  }
  const [barkAlbCanvas, ba] = makeCanvas(256);
  const [barkHgtCanvas, bh] = makeCanvas(256);
  {
    const brng = createPRNG(9101);
    ba.fillStyle = "#3d2d20";
    ba.fillRect(0, 0, 256, 256);
    bh.fillStyle = "#707070";
    bh.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = brng() * 256;
      const y = brng() * 256;
      const w = 2 + brng() * 6;
      const h = 24 + brng() * 88;
      const dark = brng() < 0.48;
      ba.fillStyle = dark ? "rgba(26, 18, 12, 0.55)" : "rgba(92, 72, 54, 0.45)";
      ba.fillRect(x, y, w, h);
      bh.fillStyle = dark ? "rgba(30,30,30,0.6)" : "rgba(205,205,205,0.55)";
      bh.fillRect(x, y, w, h);
    }
  }
  const barkNormCanvas = buildNormalFromHeight(barkHgtCanvas, 3.8);
  const [shadowCanvas, sctx] = makeCanvas(128);
  const sgrad = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  sgrad.addColorStop(0, "rgba(10, 18, 13, 0.46)");
  sgrad.addColorStop(0.42, "rgba(10, 18, 13, 0.22)");
  sgrad.addColorStop(0.76, "rgba(10, 18, 13, 0.06)");
  sgrad.addColorStop(1, "rgba(10, 18, 13, 0.0)");
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 128, 128);
  const [pineBbCanvas, pbc] = makeCanvas(256);
  pbc.clearRect(0, 0, 256, 256);
  {
    const pbrng = createPRNG(6411);
    pbc.fillStyle = "#261a10";
    pbc.fillRect(123, 28, 10, 228);
    for (let k = 0; k < 34; k++) {
      const t = k / 34;
      const length = (112 - 86 * t) * (0.62 + pbrng() * 0.48);
      for (const side of [-1, 1]) {
        pbc.save();
        pbc.translate(128, 194 - 170 * t);
        pbc.rotate(side * (1.93 - 0.92 * t + (pbrng() - 0.5) * 0.48));
        pbc.drawImage(pineCanvas, -length * 0.29, -length, length * 0.58, length);
        pbc.restore();
      }
    }
  }
  const [jungleBbCanvas, jbc] = makeCanvas(256);
  jbc.clearRect(0, 0, 256, 256);
  {
    const jbrng = createPRNG(7417);
    jbc.fillStyle = "#412e1d";
    jbc.fillRect(119, 138, 18, 114);
    for (let i = 0; i < 95; i++) {
      const a = jbrng() * Math.PI * 2;
      const rad = Math.pow(jbrng(), 0.55) * 86;
      const cx = 128 + Math.cos(a) * rad;
      const cy = 96 + Math.sin(a) * rad * 0.68;
      const cr = 18 + jbrng() * 20;
      const shade = 0.48 + (1 - cy / 180) * 0.4 + jbrng() * 0.22;
      jbc.fillStyle = `rgb(${Math.min(255, Math.round(44 * shade + 16))},${Math.min(255, Math.round(138 * shade + 30))},${Math.min(255, Math.round(74 * shade + 18))})`;
      jbc.beginPath();
      jbc.arc(cx, cy, cr, 0, Math.PI * 2);
      jbc.fill();
    }
  }
  const [spireBbCanvas, sbc] = makeCanvas(256);
  sbc.clearRect(0, 0, 256, 256);
  {
    // Irregular, seeded spire silhouettes (4-6 per sheet) so far impostors don't read as one repeated shape.
    // Tones are kept close to the dusty ground so the spires sit in the terrain rather than popping off it.
    const srng = createPRNG(4421);
    const count = 4 + Math.floor(srng() * 3);
    const spires = [];
    for (let i = 0; i < count; i++) {
      const bx = 20 + srng() * 216;
      const w = 22 + srng() * 36;
      const tipX = bx + (srng() - 0.5) * 60;
      const tipY = 14 + srng() * 110;
      const tone = 0.7 + srng() * 0.3;
      spires.push({
        bx,
        w,
        tipX,
        tipY,
        mid: tipX + (srng() - 0.5) * 10,
        c1: `rgb(${Math.round(190 * tone)},${Math.round(184 * tone)},${Math.round(176 * tone)})`,
        c2: `rgb(${Math.round(130 * tone)},${Math.round(124 * tone)},${Math.round(118 * tone)})`
      });
    }
    spires.sort((a, b) => a.tipY - b.tipY);
    for (const sp of spires) {
      // Light face (left) with a jagged notch partway down.
      sbc.fillStyle = sp.c1;
      sbc.beginPath();
      sbc.moveTo(sp.tipX, sp.tipY);
      sbc.lineTo(sp.mid, sp.tipY + (254 - sp.tipY) * 0.45);
      sbc.lineTo(sp.bx - sp.w, 254);
      sbc.lineTo(sp.bx, 254);
      sbc.closePath();
      sbc.fill();
      // Shadowed face (right).
      sbc.fillStyle = sp.c2;
      sbc.beginPath();
      sbc.moveTo(sp.tipX, sp.tipY);
      sbc.lineTo(sp.bx, 254);
      sbc.lineTo(sp.bx + sp.w, 254);
      sbc.closePath();
      sbc.fill();
    }
  }
  const [rockBbCanvas, rbc] = makeCanvas(128);
  rbc.clearRect(0, 0, 128, 128);
  {
    // Low, rounded boulder silhouettes (2-4 lumps, flat base). No peaks, so distant rocks don't read as spikes.
    // Light neutral tones: the instance colour supplies the terrain-matched hue.
    const brng = createPRNG(5279);
    const lumps = 2 + Math.floor(brng() * 3);
    for (let i = 0; i < lumps; i++) {
      const cx = 34 + brng() * 60;
      const baseY = 116 - brng() * 6;
      const rx = 16 + brng() * 20;
      const ry = 10 + brng() * 12;
      const tone = 0.72 + brng() * 0.28;
      rbc.fillStyle = `rgb(${Math.round(176 * tone)},${Math.round(172 * tone)},${Math.round(166 * tone)})`;
      rbc.beginPath();
      rbc.ellipse(cx, baseY, rx, ry, 0, Math.PI, 2 * Math.PI);
      rbc.lineTo(cx + rx, baseY + 4);
      rbc.lineTo(cx - rx, baseY + 4);
      rbc.closePath();
      rbc.fill();
    }
    // Soft shadow along the base so the lumps sit on the ground.
    rbc.fillStyle = "rgba(40, 38, 35, 0.35)";
    rbc.fillRect(10, 118, 108, 8);
  }
  const hullPanelMap = configureTexture(hullAlbedoCanvas, true, maxAniso, 2);
  const hullPanelNormal = configureTexture(hullNormalCanvas, false, maxAniso, 2);
  const hullPanelRoughness = configureTexture(hullRoughCanvas, false, maxAniso, 2);
  const heatshieldMap = configureTexture(tpsCanvas, true, maxAniso, 2);
  const heatshieldBump = configureTexture(tpsBumpCanvas, false, maxAniso, 2);
  const goldFoilBump = configureTexture(foilCanvas, false, maxAniso, 3);
  const solarCellMap = configureTexture(solarCanvas, true, maxAniso, 1);
  const fighterSolarMap = configureTexture(fSolarCanvas, true, maxAniso, 1);
  const fighterSolarNormal = configureTexture(fSolarNormCanvas, false, maxAniso, 1);
  const grassAlbedo = configureTexture(grassAlbCanvas, true, maxAniso, 1);
  const grassNormal = configureTexture(grassNormCanvas, false, maxAniso, 1);
  const rockAlbedo = configureTexture(rockAlbCanvas, true, maxAniso, 1);
  const rockNormal = configureTexture(rockNormCanvas, false, maxAniso, 1);
  const soilAlbedo = configureTexture(soilAlbCanvas, true, maxAniso, 1);
  const soilNormal = configureTexture(soilNormCanvas, false, maxAniso, 1);
  const sandAlbedo = configureTexture(sandAlbCanvas, true, maxAniso, 1);
  const sandNormal = configureTexture(sandNormCanvas, false, maxAniso, 1);
  const pineBoughMap = configureTexture(pineCanvas, true, maxAniso, 1, true);
  const jungleLeafMap = configureTexture(jungleCanvas, true, maxAniso, 1, true);
  const pineBillboardMap = configureTexture(pineBbCanvas, true, maxAniso, 1, true);
  const jungleBillboardMap = configureTexture(jungleBbCanvas, true, maxAniso, 1, true);
  const spireBillboardMap = configureTexture(spireBbCanvas, true, maxAniso, 1, true);
  const rockBillboardMap = configureTexture(rockBbCanvas, true, maxAniso, 1, true);
  const grassBladeMap = configureTexture(grassBladeCanvas, true, maxAniso, 1, true);
  const barkMap = configureTexture(barkAlbCanvas, true, maxAniso, 1);
  const barkNormal = configureTexture(barkNormCanvas, false, maxAniso, 1);
  const softShadowDisc = configureTexture(shadowCanvas, true, maxAniso, 1, true);
  const terrainDetailBump = configureTexture(rockHgtCanvas, false, maxAniso, 4);
  const terrainDetailRoughness = configureTexture(rockRoughCanvas, false, maxAniso, 4);
  const cloudNoise = createCloudNoise();
  return {
    cloudNoise,
    hullPanelMap,
    hullPanelNormal,
    hullPanelRoughness,
    heatshieldMap,
    heatshieldBump,
    goldFoilBump,
    solarCellMap,
    fighterSolarMap,
    fighterSolarNormal,
    grassAlbedo,
    grassNormal,
    rockAlbedo,
    rockNormal,
    soilAlbedo,
    soilNormal,
    sandAlbedo,
    sandNormal,
    detailMeans,
    pineBoughMap,
    jungleLeafMap,
    pineBillboardMap,
    jungleBillboardMap,
    spireBillboardMap,
    rockBillboardMap,
    grassBladeMap,
    barkMap,
    barkNormal,
    softShadowDisc,
    terrainDetailBump,
    terrainDetailRoughness,
    dispose: () => {
      cloudNoise.dispose();
      hullPanelMap.dispose();
      hullPanelNormal.dispose();
      hullPanelRoughness.dispose();
      heatshieldMap.dispose();
      heatshieldBump.dispose();
      goldFoilBump.dispose();
      solarCellMap.dispose();
      fighterSolarMap.dispose();
      fighterSolarNormal.dispose();
      grassAlbedo.dispose();
      grassNormal.dispose();
      rockAlbedo.dispose();
      rockNormal.dispose();
      soilAlbedo.dispose();
      soilNormal.dispose();
      sandAlbedo.dispose();
      sandNormal.dispose();
      pineBoughMap.dispose();
      jungleLeafMap.dispose();
      pineBillboardMap.dispose();
      jungleBillboardMap.dispose();
      spireBillboardMap.dispose();
      rockBillboardMap.dispose();
      grassBladeMap.dispose();
      barkMap.dispose();
      barkNormal.dispose();
      softShadowDisc.dispose();
      terrainDetailBump.dispose();
      terrainDetailRoughness.dispose();
    }
  };
}
export {
  makeCanvas,
  buildNormalFromHeight,
  createProceduralTextureLibrary,
  createSuitFabric,
  createSpaceEnvironmentMap
};
