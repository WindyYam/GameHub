/**
 * High-Resolution Procedural Seamless PBR Texture Synthesis Library.
 * Generates DataTextures with height/cavity-AO packed in the alpha channel
 * for height-based material blending, crisp micro-normals, and zero canvas overhead:
 * - Icelandic woolly moss (Racomitrium lanuginosum) cushions + lichen tips
 * - Fractured columnar & stratified dark volcanic basalt cliff rock
 * - Wet volcanic basalt scree, angular gravel & river cobbles
 * - Damp dark volcanic peat/earth footpath with embedded grit
 * - Dual-layer flowing water ripple normal maps
 * - Photographic wispy multi-octave mist/cloud sheet texture
 * - Stretched turbulent waterfall foam & droplet-streak texture
 * - Weathered rusted iron & ribbed Bridges outpost cladding
 */
import * as THREE from 'three';
import { clamp, mix, hash2i } from './noise.js';

function tileHash(ix, iy, period, seed) {
  let px = ix % period;
  if (px < 0) px += period;
  let py = iy % period;
  if (py < 0) py += period;
  let n = Math.imul(px, 374761393) ^ Math.imul(py, 668265263) ^ Math.imul(seed, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) * 2.3283064365386963e-10;
}

function tileNoise(u, v, period, seed) {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = tileHash(ix, iy, period, seed);
  const b = tileHash(ix + 1, iy, period, seed);
  const c = tileHash(ix, iy + 1, period, seed);
  const d = tileHash(ix + 1, iy + 1, period, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function tileFbm(u, v, basePeriod, octaves, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let period = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += amp * tileNoise(u, v, period, seed + i * 97);
    norm += amp;
    period <<= 1;
    amp *= 0.5;
  }
  return sum / norm;
}

function tileRidged(u, v, basePeriod, octaves, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let period = basePeriod;
  let weight = 1.0;
  for (let i = 0; i < octaves; i++) {
    const raw = 1.0 - Math.abs(tileNoise(u, v, period, seed + i * 131) * 2.0 - 1.0);
    const sig = raw * raw * weight;
    weight = clamp(sig * 1.55, 0.25, 1.0);
    sum += amp * sig;
    norm += amp;
    period <<= 1;
    amp *= 0.5;
  }
  return sum / norm;
}

const _wRes = { f1: 0, f2: 0, edge: 0, id: 0 };
function tileWorley(u, v, cells, seed, out = _wRes) {
  const x = u * cells;
  const y = v * cells;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  let f1Sq = 64.0;
  let f2Sq = 64.0;
  let bestId = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = ix + dx;
      const cy = iy + dy;
      const rx = tileHash(cx, cy, cells, seed);
      const ry = tileHash(cx, cy, cells, seed + 577);
      const vx = dx + rx - fx;
      const vy = dy + ry - fy;
      const d2 = vx * vx + vy * vy;
      if (d2 < f1Sq) {
        f2Sq = f1Sq;
        f1Sq = d2;
        bestId = tileHash(cx, cy, cells, seed + 1237);
      } else if (d2 < f2Sq) {
        f2Sq = d2;
      }
    }
  }
  const f1 = Math.sqrt(f1Sq);
  const f2 = Math.sqrt(f2Sq);
  out.f1 = f1;
  out.f2 = f2;
  out.edge = f2 - f1;
  out.id = bestId;
  return out;
}

function makeDataTexture(rgba, size, { srgb = false, repeat = true, anisotropy = 4 } = {}) {
  const tex = new THREE.DataTexture(rgba, size, size, THREE.RGBAFormat);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function heightToNormalDataTexture(heights, size, strength = 3.2, aoMin = 0.35) {
  const rgba = new Uint8Array(size * size * 4);
  const mask = size - 1;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1) & mask;
    const yp = (y + 1) & mask;
    const rowM = ym * size;
    const row0 = y * size;
    const rowP = yp * size;

    for (let x = 0; x < size; x++) {
      const xm = (x - 1) & mask;
      const xp = (x + 1) & mask;

      const tl = heights[rowM + xm];
      const t = heights[rowM + x];
      const tr = heights[rowM + xp];
      const l = heights[row0 + xm];
      const r = heights[row0 + xp];
      const bl = heights[rowP + xm];
      const b = heights[rowP + x];
      const br = heights[rowP + xp];

      const dx = tr + 2 * r + br - (tl + 2 * l + bl);
      const dy = bl + 2 * b + br - (tl + 2 * t + tr);
      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1.0;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (row0 + x) * 4;
      rgba[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      rgba[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      rgba[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      rgba[idx + 3] = Math.round(clamp(aoMin + heights[row0 + x] * (1.0 - aoMin), 0, 1) * 255);
    }
  }
  return makeDataTexture(rgba, size, { srgb: false });
}

/**
 * 0. Shared Multi-Channel Terrain Noise LUT (256x256) & Analytical Slope LUT (128x128).
 * Replaces ~35 per-pixel procedural FBM/Ridged evaluations in shaders with 2-3 hardware-filtered taps!
 * R: macro FBM, G: warped meso FBM, B: ridged erosion/couloir veins, A: micro grain stipple.
 */
function createTerrainNoiseLUTs() {
  const size = 256;
  const count = size * size;
  const rBuf = new Float32Array(count);
  const gBuf = new Float32Array(count);
  const bBuf = new Float32Array(count);
  const aBuf = new Float32Array(count);

  const normalizeBuf = (buf) => {
    let mn = 1e9;
    let mx = -1e9;
    for (let i = 0; i < buf.length; i++) {
      if (buf[i] < mn) mn = buf[i];
      if (buf[i] > mx) mx = buf[i];
    }
    const span = Math.max(mx - mn, 1e-4);
    for (let i = 0; i < buf.length; i++) {
      buf[i] = clamp((buf[i] - mn) / span, 0, 1);
    }
  };

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const wu = (u + (tileFbm(u, v, 3, 2, 3041) - 0.5) * 0.14 + 1.0) % 1.0;
      const wv = (v + (tileFbm(u + 0.37, v - 0.21, 3, 2, 3079) - 0.5) * 0.14 + 1.0) % 1.0;
      const idx = y * size + x;
      rBuf[idx] = tileFbm(u, v, 4, 4, 3101);
      gBuf[idx] = tileFbm(wu, wv, 8, 4, 3203);
      bBuf[idx] = tileRidged(wu, wv, 6, 4, 3307);
      aBuf[idx] = tileFbm(u, v, 24, 3, 3407) * 0.62 + tileNoise(u, v, 64, 3511) * 0.38;
    }
  }

  normalizeBuf(rBuf);
  normalizeBuf(gBuf);
  normalizeBuf(bBuf);
  normalizeBuf(aBuf);

  const rgba = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    rgba[i * 4] = Math.round(rBuf[i] * 255);
    rgba[i * 4 + 1] = Math.round(gBuf[i] * 255);
    rgba[i * 4 + 2] = Math.round(bBuf[i] * 255);
    rgba[i * 4 + 3] = Math.round(aBuf[i] * 255);
  }

  return {
    noiseLUT: makeDataTexture(rgba, size, { srgb: false, repeat: true, anisotropy: 1 })
  };
}

/**
 * 1. Velvety Icelandic Woolly Moss (Racomitrium lanuginosum) & Turf — 512x512.
 * Continuous plush mossy pillows & dense fibrous velvet tufts (zero polygonal cracks or harsh ripples!).
 */
function createMossTextures(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  const hBuf = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const warpU = (tileFbm(u, v, 3, 3, 71) - 0.5) * 0.14 + (tileFbm(u, v, 8, 2, 137) - 0.5) * 0.04;
      const warpV = (tileFbm(u + 0.37, v - 0.21, 3, 3, 89) - 0.5) * 0.14 + (tileFbm(u + 0.19, v - 0.43, 8, 2, 149) - 0.5) * 0.04;
      const wu = (u + warpU + 1.0) % 1.0;
      const wv = (v + warpV + 1.0) % 1.0;

      // Continuous plush Racomitrium woolly moss pillows + dense fine velvet fiber tufts (zero polygonal cracks!)
      const pillowBroad = tileFbm(wu, wv, 5, 4, 271);
      const tuftMid = tileFbm(wu, wv, 13, 4, 293);
      const woolCluster = tileFbm((wu + 0.17) % 1.0, (wv + 0.69) % 1.0, 28, 3, 307);
      const microLeaf = tileFbm(u, v, 64, 2, 409);
      const fuzzGrain = tileNoise(u, v, 192, 463);

      const pillowDome = Math.pow(clamp(pillowBroad * 0.55 + tuftMid * 0.45, 0, 1), 0.85);
      const h = clamp(
        pillowDome * 0.46 +
        woolCluster * 0.28 +
        microLeaf * 0.18 +
        fuzzGrain * 0.08,
        0,
        1
      );
      hBuf[y * size + x] = h;

      // Balanced natural Icelandic olive-moss & turf sRGB albedo (works cleanly for both terrain & turf roofs)
      const tipMask = clamp((h - 0.42) * 1.75, 0, 1);
      const shadeAO = clamp(0.42 + Math.pow(h, 0.90) * 0.62, 0, 1);
      const patchTint = clamp(pillowBroad * 0.52 + woolCluster * 0.32 + microLeaf * 0.16, 0, 1);

      let r = mix(46, mix(112, 138, patchTint), shadeAO);
      let g = mix(54, mix(128, 148, patchTint * 0.86), shadeAO);
      let b = mix(28, mix(66, 80, patchTint * 0.76), shadeAO);

      // Soft sunlit chartreuse-gold moss tips
      const goldTips = clamp(tipMask * (0.45 + 0.55 * microLeaf), 0, 1);
      r = mix(r, 178, goldTips * 0.42);
      g = mix(g, 186, goldTips * 0.40);
      b = mix(b, 122, goldTips * 0.30);

      // Subtle silvery-sage Racomitrium lichen frost on high fuzzy crests
      if (woolCluster > 0.62 && h > 0.56) {
        const lichenAmt = clamp((woolCluster - 0.62) * 2.1 * (h - 0.50), 0, 0.36);
        r = mix(r, 172, lichenAmt);
        g = mix(g, 178, lichenAmt);
        b = mix(b, 152, lichenAmt);
      }

      const idx = (y * size + x) * 4;
      rgba[idx] = clamp(Math.round(r), 0, 255);
      rgba[idx + 1] = clamp(Math.round(g), 0, 255);
      rgba[idx + 2] = clamp(Math.round(b), 0, 255);
      rgba[idx + 3] = clamp(Math.round(h * 255), 0, 255);
    }
  }

  return {
    map: makeDataTexture(rgba, size, { srgb: true }),
    normalMap: heightToNormalDataTexture(hBuf, size, 2.2, 0.28)
  };
}

/**
 * 2. Chiseled & Fractured Icelandic Volcanic Basalt Cliff — 512x512.
 * Blocky fractured rock planes, 3 subtle irregular horizontal bedding joints & sparse vertical columnar fissures.
 */
function createBasaltCliffTextures(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  const hBuf = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;

      // Gentle low-frequency geological dip without wavy zebra distortion
      const warpV = (tileFbm(u, v, 2, 2, 503) - 0.5) * 0.024;
      const warpU = (tileFbm(u + 0.37, v - 0.23, 3, 2, 541) - 0.5) * 0.036;
      const uu = (u + warpU + 1.0) % 1.0;
      const vv = (v + warpV + 1.0) % 1.0;

      // Chunky multi-scale fractured basalt planes & anisotropic strata/columnar fissures (zero repeating horizontal lines!)
      const blockBroad = tileFbm(uu, vv, 4, 3, 607);
      const strataLedge = tileRidged(uu, (vv * 2.0) % 1.0, 3, 3, 577);
      const chiselA = tileRidged(uu, vv, 7, 4, 709);
      const chiselB = tileRidged(uu, vv, 14, 3, 757);
      const vertCrack = tileRidged((uu * 2.0) % 1.0, vv, 5, 2, 653);
      const rockGrain = tileFbm(u, v, 28, 3, 811);
      const microChip = tileNoise(u, v, 144, 907);

      const strataFissure = 1.0 - clamp((strataLedge - 0.72) / 0.28, 0, 1) * 0.38 * (0.45 + 0.55 * blockBroad);
      const vertFissure = 1.0 - clamp((vertCrack - 0.76) / 0.24, 0, 1) * 0.34 * (0.45 + 0.55 * tileFbm((uu + 0.19) % 1.0, vv, 4, 2, 677));

      const faceH = 0.26 + blockBroad * 0.24 + strataLedge * 0.16 + chiselA * 0.18 + chiselB * 0.10 + rockGrain * 0.06;
      const h = clamp(faceH * Math.min(strataFissure, vertFissure) + microChip * 0.04, 0, 1);
      hBuf[y * size + x] = h;

      // Deep fissure (24,27,32) -> primary weathered basalt (54,58,65) -> dry chipped rock edges (94,99,106)
      const tH = Math.pow(h, 0.92);
      let r = mix(24, mix(54, 94, tH), clamp(h * 1.18, 0, 1));
      let g = mix(27, mix(58, 99, tH), clamp(h * 1.18, 0, 1));
      let b = mix(32, mix(65, 106, tH), clamp(h * 1.18, 0, 1));

      const tuffWarm = clamp((tileFbm(u + 0.2, v - 0.1, 4, 3, 859) - 0.52) * 1.8, 0, 0.45);
      r = mix(r, r * 1.10 + 4, tuffWarm);
      g = mix(g, g * 1.02 + 1, tuffWarm);
      b = mix(b, b * 0.92 - 2, tuffWarm);

      const idx = (y * size + x) * 4;
      rgba[idx] = clamp(Math.round(r), 0, 255);
      rgba[idx + 1] = clamp(Math.round(g), 0, 255);
      rgba[idx + 2] = clamp(Math.round(b), 0, 255);
      rgba[idx + 3] = clamp(Math.round(h * 255), 0, 255);
    }
  }

  return {
    map: makeDataTexture(rgba, size, { srgb: true }),
    normalMap: heightToNormalDataTexture(hBuf, size, 3.8, 0.32)
  };
}

/**
 * 3. Volcanic Black Sandur & Angular Basalt Shingle — 512x512.
 * Compacted dark charcoal volcanic sand with half-buried angular basalt chips & dark river shingle (ZERO white polka dots!).
 */
function createScreeTextures(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  const hBuf = new Float32Array(size * size);
  const wA = { f1: 0, f2: 0, edge: 0, id: 0 };
  const wB = { f1: 0, f2: 0, edge: 0, id: 0 };

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const wu = (u + (tileFbm(u, v, 6, 2, 1087) - 0.5) * 0.08 + 1.0) % 1.0;
      const wv = (v + (tileFbm(u + 0.29, v - 0.17, 6, 2, 1093) - 0.5) * 0.08 + 1.0) % 1.0;

      tileWorley(wu, wv, 18, 1103, wA);
      tileWorley(wu, wv, 38, 1201, wB);
      const sandBase = tileFbm(u, v, 16, 4, 1307);
      const fineGrit = tileNoise(u, v, 144, 1361);

      // Flat-topped half-buried angular shingle chips resting on dark volcanic sand
      const chipA = clamp((0.55 - wA.f1) * 2.4, 0, 1) * clamp(wA.edge * 3.6, 0, 1);
      const chipB = clamp((0.52 - wB.f1) * 2.2, 0, 1) * clamp(wB.edge * 3.2, 0, 1);
      const chipHeight = Math.max(chipA * 0.78, chipB * 0.58);
      const h = clamp(sandBase * 0.28 + chipHeight * 0.60 + fineGrit * 0.12, 0, 1);
      hBuf[y * size + x] = h;

      // Cohesive natural dark volcanic basalt shingle tones (34..110 — never stark white speckles!)
      const isChip = clamp(chipHeight * 1.45, 0, 1);
      const chipShade = mix(56, 98, wA.id * 0.65 + wB.id * 0.35) + (fineGrit - 0.5) * 14.0;
      const sandShade = mix(34, 52, sandBase * 0.65 + fineGrit * 0.35);
      const c = mix(sandShade, chipShade, isChip);
      const mineralTint = (wB.id - 0.5) * 6.0;

      const idx = (y * size + x) * 4;
      rgba[idx] = clamp(Math.round(c - 1.5 + mineralTint * 0.5), 0, 255);
      rgba[idx + 1] = clamp(Math.round(c + 0.5 + mineralTint * 0.2), 0, 255);
      rgba[idx + 2] = clamp(Math.round(c + 4.0 - mineralTint * 0.4), 0, 255);
      rgba[idx + 3] = clamp(Math.round(h * 255), 0, 255);
    }
  }

  return {
    map: makeDataTexture(rgba, size, { srgb: true }),
    normalMap: heightToNormalDataTexture(hBuf, size, 3.8, 0.42)
  };
}

/**
 * 4. Compacted Icelandic Volcanic Peat & Fine Grit Footpath — 512x512.
 * Rich damp umber-peat loam with subtle mud undulations and low-contrast embedded volcanic grit.
 */
function createDirtPathTextures(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  const hBuf = new Float32Array(size * size);
  const wGritA = { f1: 0, f2: 0, edge: 0, id: 0 };
  const wGritB = { f1: 0, f2: 0, edge: 0, id: 0 };

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const mud = tileFbm(u, v, 8, 4, 1409);
      tileWorley(u, v, 34, 1511, wGritA);
      tileWorley(u, v, 68, 1559, wGritB);
      const micro = tileNoise(u, v, 144, 1583);

      const gritA = clamp((0.46 - wGritA.f1) * 2.2, 0, 1);
      const gritB = clamp((0.46 - wGritB.f1) * 2.0, 0, 1);
      const h = clamp(mud * 0.56 + gritA * 0.22 + gritB * 0.12 + micro * 0.10, 0, 1);
      hBuf[y * size + x] = h;

      // Damp volcanic umber-peat soil (40,32,24 -> 86,72,54) with subtle dark basalt grit
      const isGrit = clamp(Math.max(gritA, gritB * 0.7) * 1.1, 0, 0.65);
      const soilR = mix(40, 86, h);
      const soilG = mix(32, 72, h);
      const soilB = mix(24, 54, h);
      const rockC = mix(42, 66, wGritA.id);

      const idx = (y * size + x) * 4;
      rgba[idx] = clamp(Math.round(mix(soilR, rockC, isGrit)), 0, 255);
      rgba[idx + 1] = clamp(Math.round(mix(soilG, rockC + 1, isGrit)), 0, 255);
      rgba[idx + 2] = clamp(Math.round(mix(soilB, rockC + 3, isGrit)), 0, 255);
      rgba[idx + 3] = clamp(Math.round(h * 255), 0, 255);
    }
  }

  return {
    map: makeDataTexture(rgba, size, { srgb: true }),
    normalMap: heightToNormalDataTexture(hBuf, size, 3.2, 0.40)
  };
}

/** 5. Smooth Flow-Aligned Water Ripple Normal Maps (256x256) */
function createWaterNormal(size = 256, seed = 1601) {
  const hBuf = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      // Anisotropic ripples elongated along stream flow (V axis)
      const w1 = tileFbm(u, v, 8, 4, seed);
      const w2 = tileRidged(u, v * 0.5, 12, 3, seed + 73);
      const w3 = tileNoise(u, v, 32, seed + 149);
      hBuf[y * size + x] = w1 * 0.56 + w2 * 0.30 + w3 * 0.14;
    }
  }
  return heightToNormalDataTexture(hBuf, size, 1.85);
}

/** 6. Seamless Multi-Octave Wispy Cloud/Mist Texture (512x512, RGB = soft light density, A = wispy alpha) */
function createMistPuffTexture(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    const ny = v * 2 - 1;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const nx = u * 2 - 1;
      const r = Math.sqrt(nx * nx + ny * ny);
      const radial = Math.pow(clamp(1.0 - r, 0, 1), 1.85);

      const wu = (u + (tileFbm(u, v, 4, 3, 1777) - 0.5) * 0.16 + 1) % 1;
      const wv = (v + (tileFbm(u + 0.4, v - 0.2, 4, 3, 1789) - 0.5) * 0.16 + 1) % 1;
      const n1 = tileFbm(wu, wv, 4, 5, 1801);
      const n2 = tileFbm(u, v, 8, 4, 1903);
      const wisp = clamp((n1 * 0.68 + n2 * 0.32 - 0.24) * 1.75, 0, 1);
      const alpha = clamp(radial * wisp * 1.25, 0, 1);

      // Subtle internal self-shadow shading (top slightly brighter than bottom)
      const shade = clamp(0.84 + 0.16 * (1.0 - v) + (n2 - 0.5) * 0.12, 0.7, 1.0);
      const idx = (y * size + x) * 4;
      rgba[idx] = Math.round(234 * shade);
      rgba[idx + 1] = Math.round(240 * shade);
      rgba[idx + 2] = Math.round(246 * shade);
      rgba[idx + 3] = Math.round(alpha * 255);
    }
  }
  return makeDataTexture(rgba, size, { srgb: true, repeat: false });
}

/** 7. Seamless Vertically-Stretched Turbulent Waterfall Foam & Droplet Veil Texture (512x512) */
function createWaterfallFoamTexture(size = 512) {
  const rgba = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      // Vertically stretched multi-scale cascades & fine water-drop filaments
      const warp = (tileFbm(u, v, 4, 3, 2503) - 0.5) * 0.08;
      const uu = (u + warp + 1) % 1;
      const streakWide = tileFbm(uu, v * 0.25, 8, 4, 2531);
      const streakFine = tileRidged(uu, v * 0.25, 16, 4, 2579);
      const spray = tileFbm(u, v, 24, 4, 2617);
      const droplets = tileNoise(u, v * 0.5, 96, 2663);

      const core = clamp(streakWide * 0.55 + streakFine * 0.45, 0, 1);
      const fine = clamp(streakFine * 0.65 + spray * 0.25 + droplets * 0.10, 0, 1);
      const froth = clamp(spray * 0.70 + droplets * 0.30, 0, 1);

      const idx = (y * size + x) * 4;
      rgba[idx] = Math.round(core * 255);     // R: wide frothy water ribbons
      rgba[idx + 1] = Math.round(fine * 255); // G: sharp high-speed water tendrils
      rgba[idx + 2] = Math.round(froth * 255);// B: turbulent mist/droplet breakup
      rgba[idx + 3] = 255;
    }
  }
  return makeDataTexture(rgba, size, { srgb: false, repeat: true });
}

/**
 * 8. Photorealistic Icelandic Architectural & Landmark PBR Textures (512x512):
 * - Weathered rusted iron & ribbed Bridges outpost cladding
 * - Weathered corrugated metal roof sheets (fine subtle ribs + rain streaks & oxidation)
 * - Driftwood silver-grey vertical barn timber planks (knots, seams, damp bottom staining)
 * - Pitch-black tarred Nordic church timber siding
 * - Dry-stacked mossy volcanic basalt rubble stone walls (for authentic turf-house walls!)
 */
function createLandmarkTextures(size = 256) {
  const rustBuf = new Uint8Array(size * size * 4);
  const rustH = new Float32Array(size * size);
  const corrBuf = new Uint8Array(size * size * 4);
  const corrH = new Float32Array(size * size);
  const woodBuf = new Uint8Array(size * size * 4);
  const woodH = new Float32Array(size * size);
  const tarBuf = new Uint8Array(size * size * 4);
  const tarH = new Float32Array(size * size);
  const stoneBuf = new Uint8Array(size * size * 4);
  const stoneH = new Float32Array(size * size);
  const wStone = { f1: 0, f2: 0, edge: 0, id: 0 };

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;

      // 8a. Rusted iron
      const grime = tileFbm(u, v, 8, 4, 2111);
      const streak = tileFbm(u * 2.0, v * 0.4, 12, 3, 2203);
      const rVal = clamp(grime * 0.55 + streak * 0.45, 0, 1);
      rustH[y * size + x] = rVal;
      rustBuf[idx] = clamp(Math.round(mix(44, 118, rVal)), 0, 255);
      rustBuf[idx + 1] = clamp(Math.round(mix(18, 48, rVal)), 0, 255);
      rustBuf[idx + 2] = clamp(Math.round(mix(11, 24, rVal)), 0, 255);
      rustBuf[idx + 3] = 255;

      // 8c. Weathered Icelandic standing-seam / corrugated zinc-iron roofing (clean anti-aliased ribs + rain weathering, zero moiré!)
      const seamPhase = (u * 12) % 1;
      const standingRib = seamPhase < 0.14 ? 0.35 + (seamPhase / 0.14) * 0.65 : seamPhase < 0.24 ? 1.0 - ((seamPhase - 0.14) / 0.10) * 0.55 : 0.45;
      const rainStreak = tileFbm(u * 3.0, v * 0.6, 8, 4, 2411);
      const grimePatch = tileFbm(u, v, 6, 4, 2423);
      const cVal = clamp(standingRib * 0.36 + rainStreak * 0.38 + grimePatch * 0.26, 0, 1);
      corrH[y * size + x] = standingRib * 0.60 + grimePatch * 0.40;
      const cc = mix(112, 198, cVal) * (0.80 + 0.20 * rainStreak);
      corrBuf[idx] = clamp(Math.round(cc - 2), 0, 255);
      corrBuf[idx + 1] = clamp(Math.round(cc), 0, 255);
      corrBuf[idx + 2] = clamp(Math.round(cc + 4), 0, 255);
      corrBuf[idx + 3] = 255;

      // 8d. Weathered Silver-Grey Vertical Barn Planks (driftwood Iceland barn siding!)
      const plankIdx = Math.floor(u * 14);
      const plankLocal = (u * 14) % 1;
      const plankGap = plankLocal < 0.075 || plankLocal > 0.96 ? 0.28 : 1.0;
      const plankVar = tileHash(plankIdx, 0, 14, 2447);
      const vertGrain = tileFbm(u * 6.0, v * 0.65, 14, 4, 2459);
      const dampBot = mix(0.74, 1.04, clamp((1.0 - v) * 1.4, 0, 1));
      const wVal = clamp((0.35 + vertGrain * 0.55 + (plankVar - 0.5) * 0.28) * plankGap, 0, 1);
      woodH[y * size + x] = wVal;
      const wr = mix(88, 178, wVal) * dampBot;
      const wg = mix(86, 175, wVal) * dampBot;
      const wb = mix(82, 168, wVal) * dampBot;
      woodBuf[idx] = clamp(Math.round(wr), 0, 255);
      woodBuf[idx + 1] = clamp(Math.round(wg), 0, 255);
      woodBuf[idx + 2] = clamp(Math.round(wb), 0, 255);
      woodBuf[idx + 3] = 255;

      // 8e. Dark Weathered Tarred Nordic Church Timber Siding (Búðakirkja clapboard with legible grain & seams)
      const boardIdx = Math.floor(v * 16);
      const boardLocal = (v * 16) % 1;
      const boardEdge = boardLocal < 0.09 ? 0.34 : 0.74 + boardLocal * 0.26;
      const boardVar = tileHash(0, boardIdx, 16, 2473);
      const hGrain = tileFbm(u * 0.6, v * 5.0, 12, 3, 2489);
      const tVal = clamp((0.32 + hGrain * 0.45 + (boardVar - 0.5) * 0.22) * boardEdge, 0, 1);
      tarH[y * size + x] = tVal;
      const tc = mix(46, 102, tVal);
      tarBuf[idx] = clamp(Math.round(tc + 2), 0, 255);
      tarBuf[idx + 1] = clamp(Math.round(tc + 1), 0, 255);
      tarBuf[idx + 2] = clamp(Math.round(tc), 0, 255);
      tarBuf[idx + 3] = 255;

      // 8f. Dry-Stacked Volcanic Basalt Rubble Stone Wall with Mossy Mortar Crevices (authentic turf-house walls!)
      const rowOffset = (Math.floor(v * 7) % 2) * 0.5;
      tileWorley((u + rowOffset * 0.14) % 1.0, (v * 1.45) % 1.0, 7, 2521, wStone);
      const stoneEdge = clamp(wStone.edge * 4.8, 0, 1);
      const stoneFace = clamp(1.0 - wStone.f1 * 0.85, 0, 1) * stoneEdge;
      const stoneTex = tileFbm(u, v, 18, 4, 2543);
      const sVal = clamp(stoneFace * (0.55 + 0.45 * stoneTex), 0, 1);
      stoneH[y * size + x] = sVal;

      const isMossCrevice = stoneEdge < 0.36 && stoneTex > 0.38;
      const stoneShade = mix(68, 152, sVal) * mix(0.80, 1.20, wStone.id);
      if (isMossCrevice) {
        stoneBuf[idx] = clamp(Math.round(mix(44, 92, stoneTex)), 0, 255);
        stoneBuf[idx + 1] = clamp(Math.round(mix(64, 122, stoneTex)), 0, 255);
        stoneBuf[idx + 2] = clamp(Math.round(mix(26, 48, stoneTex)), 0, 255);
      } else {
        stoneBuf[idx] = clamp(Math.round(stoneShade - 1), 0, 255);
        stoneBuf[idx + 1] = clamp(Math.round(stoneShade + 1), 0, 255);
        stoneBuf[idx + 2] = clamp(Math.round(stoneShade + 4), 0, 255);
      }
      stoneBuf[idx + 3] = clamp(Math.round(sVal * 255), 0, 255);
    }
  }

  return {
    rustedIron: {
      map: makeDataTexture(rustBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(rustH, size, 2.8)
    },
    corrugatedIron: {
      map: makeDataTexture(corrBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(corrH, size, 2.6)
    },
    weatheredWood: {
      map: makeDataTexture(woodBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(woodH, size, 3.6)
    },
    tarredWood: {
      map: makeDataTexture(tarBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(tarH, size, 3.4)
    },
    dryStone: {
      map: makeDataTexture(stoneBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(stoneH, size, 5.2)
    }
  };
}

/**
 * 8b. High-Detail Bridges Geothermal Research Outpost PBR Textures (512x512):
 * - Modular titanium-ceramic & brushed alloy hull panels (beveled seams, hex rivets, technical stripes, rain weathering)
 * - Cast architectural concrete apron slabs (expansion joints, tie-holes, fine aggregate)
 * - Anti-slip diamond-tread steel decking plates (raised lugs, drainage channels, worn highlights)
 * - Heavy Bridges blast-gate door armor (hazard chevrons, stencil markings, lock bars)
 * - Emissive geothermal/chiral telemetry monitor display
 */
function createOutpostTextures(size = 512) {
  const metalBuf = new Uint8Array(size * size * 4);
  const metalH = new Float32Array(size * size);
  const metalRough = new Uint8Array(size * size * 4);

  const concBuf = new Uint8Array(size * size * 4);
  const concH = new Float32Array(size * size);
  const concRough = new Uint8Array(size * size * 4);

  const floorBuf = new Uint8Array(size * size * 4);
  const floorH = new Float32Array(size * size);
  const floorRough = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;
      const pIdx = y * size + x;

      // --- A. Bridges Modular Composite Hull Plating ---
      const rows = 2;
      const cols = 2;
      const row = Math.floor(v * rows);
      const pv = (v * rows) % 1;
      const uShifted = (u * cols + (row % 2) * 0.5) % cols;
      const col = Math.floor(uShifted);
      const pu = uShifted % 1;

      const edgeDist = Math.min(pu, 1 - pu, pv, 1 - pv);
      const seamGroove = clamp((edgeDist - 0.012) / 0.016, 0, 1);
      const bevelRamp = clamp((edgeDist - 0.022) / 0.032, 0, 1);
      const innerGroove = Math.abs(edgeDist - 0.115) < 0.008 ? 0.45 : 1.0;

      // Deterministic per-panel material variation (ceramic off-white, cool silver, slate titanium)
      const panelRand = tileHash(col, row, 4, 2311);
      const panelTone = panelRand < 0.30 ? 0.87 : (panelRand > 0.72 ? 1.05 : 0.96);

      // Corner & mid-edge flush hex rivets
      let rivetBump = 0;
      let rivetRing = 0;
      const rxList = [0.072, 0.50, 0.928];
      const ryList = [0.082, 0.918];
      for (let ri = 0; ri < rxList.length; ri++) {
        for (let rj = 0; rj < ryList.length; rj++) {
          const d = Math.hypot(pu - rxList[ri], pv - ryList[rj]);
          if (d < 0.022) {
            if (d < 0.013) rivetBump = Math.max(rivetBump, 1.0 - (d / 0.013) * 0.35);
            else rivetRing = 1.0;
          }
        }
      }

      // Brushed alloy micro-grain + rain-streak weathering + subtle mineral oxidation
      const brush = tileFbm(u * 2.0, v * 16.0, 8, 2, 2333);
      const rainStreak = tileFbm(u * 10.0, v * 1.4, 8, 3, 2351);
      const fineNoise = tileFbm(u * 6.0, v * 6.0, 16, 2, 2371);
      const grime = clamp((1.0 - clamp((edgeDist - 0.015) / 0.14, 0, 1)) * (0.45 + 0.55 * rainStreak), 0, 1);

      // Subtle technical accent striping on lower band of row 0 panel 0 & upper micro-hatch on panel 1
      const isTealBand = row === 0 && col === 0 && pv > 0.14 && pv < 0.195 && pu > 0.14 && pu < 0.86;
      const isAmberTab = row === 1 && col === 1 && pv > 0.82 && pv < 0.865 && pu > 0.15 && pu < 0.34;

      const mH = clamp(
        0.18 + 0.62 * seamGroove * (0.85 + 0.15 * bevelRamp) * innerGroove +
        rivetBump * 0.18 - rivetRing * 0.12 +
        (brush - 0.5) * 0.04 + (fineNoise - 0.5) * 0.02,
        0, 1
      );
      metalH[pIdx] = mH;

      let mr = mix(158, 214, 0.45 + 0.35 * brush + 0.20 * bevelRamp) * panelTone;
      let mg = mix(168, 222, 0.45 + 0.35 * brush + 0.20 * bevelRamp) * panelTone;
      let mb = mix(176, 229, 0.45 + 0.35 * brush + 0.20 * bevelRamp) * panelTone;

      if (isTealBand) {
        mr = mix(mr, 58, 0.78);
        mg = mix(mg, 136, 0.78);
        mb = mix(mb, 154, 0.78);
      } else if (isAmberTab) {
        mr = mix(mr, 212, 0.84);
        mg = mix(mg, 124, 0.84);
        mb = mix(mb, 44, 0.84);
      }

      // Seam AO + bevel catchlight + weathering patina
      const seamAO = mix(0.28, 1.0, seamGroove) * mix(0.68, 1.0, innerGroove);
      const bevelCatch = (1.0 - bevelRamp) * seamGroove * 26;
      mr = (mr * seamAO + bevelCatch) * (1.0 - grime * 0.18) + grime * 16;
      mg = (mg * seamAO + bevelCatch) * (1.0 - grime * 0.20) + grime * 13;
      mb = (mb * seamAO + bevelCatch) * (1.0 - grime * 0.24) + grime * 9;

      if (rivetBump > 0) {
        mr = mix(mr, 226, 0.55);
        mg = mix(mg, 232, 0.55);
        mb = mix(mb, 238, 0.55);
      } else if (rivetRing > 0) {
        mr *= 0.65; mg *= 0.65; mb *= 0.65;
      }

      metalBuf[idx] = clamp(Math.round(mr), 0, 255);
      metalBuf[idx + 1] = clamp(Math.round(mg), 0, 255);
      metalBuf[idx + 2] = clamp(Math.round(mb), 0, 255);
      metalBuf[idx + 3] = 255;

      const mRough = clamp(
        mix(0.88, mix(0.32, 0.54, brush), seamGroove) * (1.0 - (1.0 - bevelRamp) * seamGroove * 0.35) +
        grime * 0.24 - rivetBump * 0.16,
        0.18, 0.94
      );
      const mRByte = Math.round(mRough * 255);
      metalRough[idx] = mRByte;
      metalRough[idx + 1] = mRByte;
      metalRough[idx + 2] = mRByte;
      metalRough[idx + 3] = 255;

      // --- B. Architectural Cast Concrete Apron Slabs ---
      const cu = (u * 2.0) % 1;
      const cv = (v * 2.0) % 1;
      const cCol = Math.floor(u * 2.0);
      const cRow = Math.floor(v * 2.0);
      const cEdge = Math.min(cu, 1 - cu, cv, 1 - cv);
      const cJoint = clamp((cEdge - 0.010) / 0.016, 0, 1);
      const cVar = mix(0.92, 1.07, tileHash(cCol, cRow, 4, 2407));
      const agg = tileFbm(u * 12.0, v * 12.0, 16, 3, 2417);
      const dampPatch = tileFbm(u * 2.0, v * 2.0, 6, 3, 2437);
      const tieDist = Math.min(
        Math.hypot(cu - 0.12, cv - 0.12),
        Math.hypot(cu - 0.88, cv - 0.12),
        Math.hypot(cu - 0.12, cv - 0.88),
        Math.hypot(cu - 0.88, cv - 0.88)
      );
      const tieDimple = clamp((tieDist - 0.012) / 0.014, 0, 1);

      const cHVal = clamp(0.18 + 0.65 * cJoint * (0.6 + 0.4 * tieDimple) + (agg - 0.5) * 0.16, 0, 1);
      concH[pIdx] = cHVal;

      const cShade = mix(118, 174, 0.38 + 0.36 * agg + 0.26 * dampPatch) * cVar;
      const cAO = mix(0.40, 1.0, cJoint) * mix(0.55, 1.0, tieDimple);
      concBuf[idx] = clamp(Math.round(cShade * cAO - 2), 0, 255);
      concBuf[idx + 1] = clamp(Math.round(cShade * cAO + 1), 0, 255);
      concBuf[idx + 2] = clamp(Math.round(cShade * cAO + 5), 0, 255);
      concBuf[idx + 3] = 255;

      const cRByte = Math.round(clamp(mix(0.92, 0.72 + agg * 0.16 - dampPatch * 0.10, cJoint), 0.5, 0.96) * 255);
      concRough[idx] = cRByte;
      concRough[idx + 1] = cRByte;
      concRough[idx + 2] = cRByte;
      concRough[idx + 3] = 255;

      // --- C. Anti-Slip Diamond-Tread Steel Floor Decking ---
      const fu = (u * 2.0) % 1;
      const fv = (v * 2.0) % 1;
      const fEdge = Math.min(fu, 1 - fu, fv, 1 - fv);
      const fSeam = clamp((fEdge - 0.012) / 0.018, 0, 1);

      // Alternating perpendicular diamond lugs (10x10 cells per plate)
      const cellX = fu * 10.0;
      const cellY = fv * 10.0;
      const cxIdx = Math.floor(cellX);
      const cyIdx = Math.floor(cellY);
      const fxL = (cellX % 1) - 0.5;
      const fyL = (cellY % 1) - 0.5;
      const rot = ((cxIdx + cyIdx) & 1) === 0 ? 1 : -1;
      const du = (fxL + rot * fyL) * 0.707;
      const dv = (-fxL + rot * fyL) * 0.707;
      const lugDist = Math.max(Math.abs(du) * 1.1, Math.abs(dv) * 3.1);
      const lugRaw = fEdge > 0.05 ? clamp((0.36 - lugDist) / 0.16, 0, 1) : 0;
      const lug = lugRaw * lugRaw * (3 - 2 * lugRaw);

      const fWear = tileFbm(u * 4.0, v * 4.0, 8, 3, 2467);
      const fHVal = clamp(0.18 + 0.38 * fSeam + lug * 0.12 + (fWear - 0.5) * 0.04, 0, 1);
      floorH[pIdx] = fHVal;

      const baseSteel = mix(64, 108, 0.35 + 0.65 * fWear) * mix(0.45, 1.0, fSeam);
      const lugHighlight = lug * mix(28, 46, fWear);
      floorBuf[idx] = clamp(Math.round(baseSteel + lugHighlight - 3), 0, 255);
      floorBuf[idx + 1] = clamp(Math.round(baseSteel + lugHighlight + 2), 0, 255);
      floorBuf[idx + 2] = clamp(Math.round(baseSteel + lugHighlight + 8), 0, 255);
      floorBuf[idx + 3] = 255;

      const fRByte = Math.round(clamp(mix(0.88, 0.72, fSeam) - lug * 0.08, 0.58, 0.94) * 255);
      floorRough[idx] = fRByte;
      floorRough[idx + 1] = fRByte;
      floorRough[idx + 2] = fRByte;
      floorRough[idx + 3] = 255;
    }
  }

  // --- D. Heavy Bridges Blast Gate Door Texture (512x512 Canvas -> flipped DataTexture + Normal/Roughness) ---
  const doorCanvas = document.createElement('canvas');
  doorCanvas.width = size;
  doorCanvas.height = size;
  const dctx = doorCanvas.getContext('2d');

  // Brushed metallic base gradient
  const dGrad = dctx.createLinearGradient(0, 0, 0, size);
  dGrad.addColorStop(0, '#5a6672');
  dGrad.addColorStop(0.5, '#6c7986');
  dGrad.addColorStop(1, '#4b5560');
  dctx.fillStyle = dGrad;
  dctx.fillRect(0, 0, size, size);

  // Subtle horizontal brushed streaks
  for (let i = 0; i < 420; i++) {
    const sy = Math.floor(hash2i(i, 3, 2501) * size);
    const a = 0.03 + hash2i(i, 7, 2501) * 0.05;
    dctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${a})` : `rgba(10,16,22,${a})`;
    dctx.fillRect(0, sy, size, 1);
  }

  // Recessed upper & middle armored panels
  dctx.strokeStyle = '#252c34';
  dctx.lineWidth = 6;
  dctx.strokeRect(24, 24, size - 48, 175);
  dctx.strokeRect(24, 218, size - 48, 185);
  dctx.strokeStyle = '#9aa8b6';
  dctx.lineWidth = 2;
  dctx.strokeRect(28, 28, size - 56, 167);
  dctx.strokeRect(28, 222, size - 56, 177);

  // Teal accent header band & amber lock indicator strip
  dctx.fillStyle = '#336b7d';
  dctx.fillRect(42, 46, size - 84, 22);
  dctx.fillStyle = '#d47c2a';
  dctx.fillRect(42, 236, 120, 10);

  // Stencil markings
  dctx.fillStyle = '#dbe4ec';
  dctx.font = 'bold 26px monospace';
  dctx.fillText('BRIDGES // AIRLOCK', 48, 112);
  dctx.fillStyle = '#9fb2c2';
  dctx.font = 'bold 16px monospace';
  dctx.fillText('GEOTHERMAL OUTPOST  SEC-01', 48, 142);
  dctx.fillText('PRESSURE SEAL ACTIVE', 48, 280);

  // Bottom hazard chevron kickplate
  const hazY = size - 86;
  const hazH = 62;
  dctx.save();
  dctx.beginPath();
  dctx.rect(20, hazY, size - 40, hazH);
  dctx.clip();
  dctx.fillStyle = '#262b30';
  dctx.fillRect(20, hazY, size - 40, hazH);
  dctx.fillStyle = '#d88a28';
  for (let sx = -hazH; sx < size + hazH; sx += 44) {
    dctx.beginPath();
    dctx.moveTo(sx, hazY + hazH);
    dctx.lineTo(sx + 22, hazY + hazH);
    dctx.lineTo(sx + 22 + hazH, hazY);
    dctx.lineTo(sx + hazH, hazY);
    dctx.closePath();
    dctx.fill();
  }
  dctx.restore();
  dctx.strokeStyle = '#1b2026';
  dctx.lineWidth = 4;
  dctx.strokeRect(20, hazY, size - 40, hazH);

  // Corner bolts on door panels
  dctx.fillStyle = '#b4c0cc';
  for (const bx of [40, size - 40]) {
    for (const by of [38, 186, 234, 388]) {
      dctx.beginPath();
      dctx.arc(bx, by, 5, 0, Math.PI * 2);
      dctx.fill();
    }
  }

  const dImg = dctx.getImageData(0, 0, size, size).data;
  const doorBuf = new Uint8Array(size * size * 4);
  const doorH = new Float32Array(size * size);
  const doorRough = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const srcY = size - 1 - y;
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const srcIdx = (srcY * size + x) * 4;
      const dstIdx = (y * size + x) * 4;
      const r = dImg[srcIdx];
      const g = dImg[srcIdx + 1];
      const b = dImg[srcIdx + 2];
      doorBuf[dstIdx] = r;
      doorBuf[dstIdx + 1] = g;
      doorBuf[dstIdx + 2] = b;
      doorBuf[dstIdx + 3] = 255;

      const lum = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
      const grain = tileFbm(u * 4, v * 12, 8, 2, 2531);
      doorH[y * size + x] = clamp(0.35 + lum * 0.50 + (grain - 0.5) * 0.08, 0, 1);
      const dRByte = Math.round(clamp(mix(0.62, 0.34, lum) + (grain - 0.5) * 0.12, 0.22, 0.85) * 255);
      doorRough[dstIdx] = dRByte;
      doorRough[dstIdx + 1] = dRByte;
      doorRough[dstIdx + 2] = dRByte;
      doorRough[dstIdx + 3] = 255;
    }
  }

  // --- E. Geothermal & Chiral Telemetry Screen Display (512x256 CanvasTexture) ---
  const scrCanvas = document.createElement('canvas');
  scrCanvas.width = 512;
  scrCanvas.height = 256;
  const sctx = scrCanvas.getContext('2d');
  sctx.fillStyle = '#061520';
  sctx.fillRect(0, 0, 512, 256);

  // Subtle coordinate grid
  sctx.strokeStyle = 'rgba(56, 210, 240, 0.14)';
  sctx.lineWidth = 1;
  for (let gx = 0; gx <= 512; gx += 32) {
    sctx.beginPath(); sctx.moveTo(gx, 0); sctx.lineTo(gx, 256); sctx.stroke();
  }
  for (let gy = 0; gy <= 256; gy += 32) {
    sctx.beginPath(); sctx.moveTo(0, gy); sctx.lineTo(512, gy); sctx.stroke();
  }

  // Topographic contour rings (left side)
  sctx.strokeStyle = 'rgba(70, 232, 255, 0.72)';
  sctx.lineWidth = 1.8;
  for (let ring = 1; ring <= 5; ring++) {
    sctx.beginPath();
    for (let a = 0; a <= 40; a++) {
      const th = (a / 40) * Math.PI * 2;
      const rad = ring * 18 + Math.sin(th * 3 + ring) * 6 + Math.cos(th * 2) * 5;
      const px = 140 + Math.cos(th) * rad * 1.25;
      const py = 136 + Math.sin(th) * rad * 0.85;
      if (a === 0) sctx.moveTo(px, py);
      else sctx.lineTo(px, py);
    }
    sctx.closePath();
    sctx.stroke();
  }
  sctx.fillStyle = '#ffa438';
  sctx.beginPath();
  sctx.arc(140, 136, 4.5, 0, Math.PI * 2);
  sctx.fill();

  // Telemetry header & bar readouts (right side)
  sctx.fillStyle = '#70efff';
  sctx.font = 'bold 16px monospace';
  sctx.fillText('BRIDGES // GEOTHERMAL TELEMETRY', 260, 34);
  sctx.fillStyle = '#3cc4e0';
  sctx.font = '13px monospace';
  sctx.fillText('CHIRAL LINK: ONLINE   CORE: 342 C', 260, 58);

  // Seismic waveform
  sctx.strokeStyle = '#48f0ff';
  sctx.lineWidth = 2;
  sctx.beginPath();
  for (let wx = 0; wx <= 220; wx += 4) {
    const wy = 112 + Math.sin(wx * 0.14) * 14 * Math.sin(wx * 0.03) + (hash2i(wx, 5, 2609) - 0.5) * 10;
    if (wx === 0) sctx.moveTo(260 + wx, wy);
    else sctx.lineTo(260 + wx, wy);
  }
  sctx.stroke();

  // Thermal bar meters
  const bars = [0.78, 0.62, 0.91, 0.48, 0.84, 0.70, 0.55];
  for (let bi = 0; bi < bars.length; bi++) {
    const bx = 264 + bi * 30;
    const bh = bars[bi] * 68;
    sctx.fillStyle = bi === 2 ? '#ff9d36' : '#32d8f0';
    sctx.fillRect(bx, 224 - bh, 18, bh);
  }

  // Outer bezel frame
  sctx.strokeStyle = '#3ad8f5';
  sctx.lineWidth = 3;
  sctx.strokeRect(6, 6, 500, 244);

  const screenTex = new THREE.CanvasTexture(scrCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = 4;
  screenTex.needsUpdate = true;

  return {
    outpostMetal: {
      map: makeDataTexture(metalBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(metalH, size, 3.0),
      roughnessMap: makeDataTexture(metalRough, size, { srgb: false })
    },
    outpostConcrete: {
      map: makeDataTexture(concBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(concH, size, 2.8),
      roughnessMap: makeDataTexture(concRough, size, { srgb: false })
    },
    outpostFloor: {
      map: makeDataTexture(floorBuf, size, { srgb: true, anisotropy: 8 }),
      normalMap: heightToNormalDataTexture(floorH, size, 1.15),
      roughnessMap: makeDataTexture(floorRough, size, { srgb: false, anisotropy: 8 })
    },
    outpostDoor: {
      map: makeDataTexture(doorBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(doorH, size, 2.8),
      roughnessMap: makeDataTexture(doorRough, size, { srgb: false })
    },
    outpostScreen: screenTex
  };
}

/**
 * 8c. High-Detail Nordic Architectural Interior PBR Textures (512x512):
 * - Warm oiled Nordic oak / pine tongue-and-groove floorboards & furniture planks
 * - Cream-whitewashed beaded timber interior wainscoting / plaster walls
 * - Woven Nordic wool rug & blanket fabric with geometric edge border
 * - Golden dried hay & straw bale texture
 */
function createInteriorTextures(size = 512) {
  const woodBuf = new Uint8Array(size * size * 4);
  const woodH = new Float32Array(size * size);
  const woodRough = new Uint8Array(size * size * 4);

  const plastBuf = new Uint8Array(size * size * 4);
  const plastH = new Float32Array(size * size);
  const plastRough = new Uint8Array(size * size * 4);

  const texBuf = new Uint8Array(size * size * 4);
  const texH = new Float32Array(size * size);
  const texRough = new Uint8Array(size * size * 4);

  const strawBuf = new Uint8Array(size * size * 4);
  const strawH = new Float32Array(size * size);

  const ashBuf = new Uint8Array(size * size * 4);
  const ashH = new Float32Array(size * size);
  const ashRough = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = (y * size + x) * 4;
      const pIdx = y * size + x;

      // --- A. Aged, Smoke-Mellowed Nordic Pine / Oak Planks ---
      const numPlanks = 6;
      const pCol = Math.floor(u * numPlanks);
      const pu = (u * numPlanks) % 1;
      const vOff = (pCol % 2) * 0.5;
      const vScaled = (v * 2.0 + vOff) % 2.0;
      const pRow = Math.floor(vScaled);
      const pv = vScaled % 1;

      const uEdge = Math.min(pu, 1 - pu);
      const vEdge = Math.min(pv, 1 - pv);
      const uSeam = clamp((uEdge - 0.015) / 0.024, 0, 1);
      const vSeam = clamp((vEdge - 0.009) / 0.018, 0, 1);
      const seam = uSeam * vSeam;

      const plankHash = tileHash(pCol, pRow, 12, 2701);
      const plankTone = mix(0.80, 1.15, plankHash);
      const grainWarp = tileFbm(u * 3.0 + plankHash * 2.0, v * 0.8, 6, 3, 2719);
      const ringPhase = Math.sin((pu * 6.5 + grainWarp * 2.8 + plankHash * 4.0) * Math.PI);
      const fineFiber = tileFbm(u * 16.0, v * 1.6, 16, 2, 2731);
      const scuffWear = tileFbm(u * 2.5, v * 2.5, 6, 3, 2753);
      const grainVal = clamp(0.42 + 0.30 * ringPhase + 0.28 * fineFiber, 0, 1);

      woodH[pIdx] = clamp(0.14 + 0.72 * seam + grainVal * 0.09 + (scuffWear - 0.5) * 0.05, 0, 1);
      const seamDark = mix(0.28, 1.0, seam) * mix(0.84, 1.06, scuffWear);
      const wr = mix(88, 146, grainVal) * plankTone * seamDark;
      const wg = mix(64, 108, grainVal) * plankTone * seamDark;
      const wb = mix(44, 74, grainVal) * plankTone * seamDark;
      woodBuf[idx] = clamp(Math.round(wr), 0, 255);
      woodBuf[idx + 1] = clamp(Math.round(wg), 0, 255);
      woodBuf[idx + 2] = clamp(Math.round(wb), 0, 255);
      woodBuf[idx + 3] = 255;

      const wRByte = Math.round(clamp(mix(0.92, mix(0.58, 0.78, grainVal) + (1.0 - scuffWear) * 0.10, seam), 0.50, 0.96) * 255);
      woodRough[idx] = wRByte;
      woodRough[idx + 1] = wRByte;
      woodRough[idx + 2] = wRByte;
      woodRough[idx + 3] = 255;

      // --- B. Aged, Damp-Mottled Limewashed Nordic Beaded Timber Walls ---
      const bCols = 8;
      const bu = (u * bCols) % 1;
      const bIdx = Math.floor(u * bCols);
      const bVar = mix(0.92, 1.05, tileHash(bIdx, 0, 8, 2801));
      const bEdge = Math.min(bu, 1 - bu);
      const bead = clamp((bEdge - 0.025) / 0.042, 0, 1);
      const brushP = tileFbm(u * 4.0, v * 8.0, 8, 3, 2819);
      const plasterGrain = tileFbm(u * 8.0, v * 8.0, 16, 2, 2837);
      const dampMottle = tileFbm(u * 3.0, v * 1.5, 6, 3, 2857);

      plastH[pIdx] = clamp(0.24 + 0.62 * bead + (brushP - 0.5) * 0.10 + (plasterGrain - 0.5) * 0.06, 0, 1);
      const pAO = mix(0.58, 1.0, bead) * mix(0.84, 1.04, dampMottle);
      const pShade = mix(164, 208, 0.40 + 0.35 * brushP + 0.25 * plasterGrain) * bVar * pAO;
      plastBuf[idx] = clamp(Math.round(pShade + 2), 0, 255);
      plastBuf[idx + 1] = clamp(Math.round(pShade - 4), 0, 255);
      plastBuf[idx + 2] = clamp(Math.round(pShade - 16), 0, 255);
      plastBuf[idx + 3] = 255;

      const pRByte = Math.round(clamp(mix(0.92, 0.76 + plasterGrain * 0.14, bead), 0.68, 0.96) * 255);
      plastRough[idx] = pRByte;
      plastRough[idx + 1] = pRByte;
      plastRough[idx + 2] = pRByte;
      plastRough[idx + 3] = 255;

      // --- C. Woven Nordic Wool Textile (tintable neutral base + ivory geometric border) ---
      const weaveX = Math.sin(u * Math.PI * 96);
      const weaveY = Math.sin(v * Math.PI * 96);
      const basket = 0.5 + 0.25 * weaveX * weaveY + 0.25 * Math.cos((u + v) * Math.PI * 48);
      const fuzz = tileFbm(u * 10.0, v * 10.0, 16, 3, 2903);

      // Geometric Nordic diamond/stripe border near u = 0.10..0.16 and 0.84..0.90
      const distBorder = Math.min(Math.abs(u - 0.12), Math.abs(u - 0.88));
      const inStripe = distBorder < 0.022 && distBorder > 0.014;
      const dPhase = Math.abs(((v * 16) % 1) - 0.5) * 2.0;
      const inDiamond = distBorder < 0.011 * (1.0 - dPhase * 0.85);
      const isMotif = inStripe || inDiamond;

      texH[pIdx] = clamp(0.35 + basket * 0.45 + (fuzz - 0.5) * 0.15 + (isMotif ? 0.12 : 0), 0, 1);
      const baseWool = mix(172, 220, 0.4 + 0.35 * basket + 0.25 * fuzz);
      const woolVal = isMotif ? mix(baseWool, 246, 0.78) : baseWool;
      texBuf[idx] = clamp(Math.round(woolVal + (isMotif ? 4 : 0)), 0, 255);
      texBuf[idx + 1] = clamp(Math.round(woolVal), 0, 255);
      texBuf[idx + 2] = clamp(Math.round(woolVal - (isMotif ? 10 : 4)), 0, 255);
      texBuf[idx + 3] = 255;

      const tRByte = Math.round(clamp(0.84 + (1.0 - basket) * 0.12, 0.75, 0.98) * 255);
      texRough[idx] = tRByte;
      texRough[idx + 1] = tRByte;
      texRough[idx + 2] = tRByte;
      texRough[idx + 3] = 255;

      // --- D. Golden Dried Hay & Straw Bale Texture ---
      const stalkA = tileFbm(u * 14.0, v * 2.5, 16, 3, 2953);
      const stalkB = tileFbm(u * 3.0 + v * 2.0, v * 12.0, 16, 3, 2971);
      const stalkC = tileFbm(u * 8.0 - v * 3.0, v * 6.0, 16, 2, 2999);
      const twine = Math.abs(v - 0.28) < 0.020 || Math.abs(v - 0.72) < 0.020;
      const sMix = clamp(stalkA * 0.45 + stalkB * 0.35 + stalkC * 0.20, 0, 1);
      strawH[pIdx] = twine ? 0.22 : clamp(0.25 + sMix * 0.70, 0, 1);

      if (twine) {
        strawBuf[idx] = 112;
        strawBuf[idx + 1] = 86;
        strawBuf[idx + 2] = 52;
      } else {
        strawBuf[idx] = clamp(Math.round(mix(164, 232, sMix)), 0, 255);
        strawBuf[idx + 1] = clamp(Math.round(mix(132, 196, sMix)), 0, 255);
        strawBuf[idx + 2] = clamp(Math.round(mix(56, 108, sMix)), 0, 255);
      }
      strawBuf[idx + 3] = 255;

      // --- E. Centuries-Weathered Volcanic Basalt Ashlar Masonry (chipped edges, moss, rain streaks & iron staining) ---
      const edgeWarpU = (tileFbm(u * 12.0, v * 12.0, 16, 2, 3001) - 0.5) * 0.055;
      const edgeWarpV = (tileFbm(u * 12.0, v * 12.0, 16, 2, 3007) - 0.5) * 0.075;
      const aRows = 4;
      const aCols = 2;
      const vW = (v * aRows + edgeWarpV + aRows) % aRows;
      const aRow = Math.floor(vW);
      const av = vW % 1;
      const aUShifted = (u * aCols + (aRow % 2) * 0.5 + edgeWarpU + aCols) % aCols;
      const aCol = Math.floor(aUShifted);
      const au = aUShifted % 1;

      const aEdgeU = Math.min(au, 1 - au);
      const aEdgeV = Math.min(av, 1 - av);
      const mortarU = clamp((aEdgeU - 0.012) / 0.028, 0, 1);
      const mortarV = clamp((aEdgeV - 0.022) / 0.044, 0, 1);
      const blockMask = mortarU * mortarV;

      const blkRand = tileHash(aCol, aRow, 8, 3011);
      const blkTone = mix(0.76, 1.18, blkRand);
      const chisel = tileFbm(u * 9.0 + blkRand * 3.0, v * 9.0, 16, 3, 3037);
      const pitNoise = tileFbm(u * 18.0, v * 18.0, 16, 2, 3049);
      const rainStreak = tileFbm(u * 10.0, v * 1.1, 8, 3, 3089);
      const lichen = tileFbm(u * 4.5, v * 4.5, 8, 3, 3061);
      const rustStain = clamp((tileFbm(u * 3.5, v * 3.5, 8, 3, 3079) - 0.54) * 2.5, 0, 1);
      const mossTint = clamp((1.0 - blockMask) * 0.80 + (lichen - 0.48) * 1.25, 0, 0.65);

      ashH[pIdx] = clamp(0.14 + 0.62 * blockMask + (chisel - 0.5) * 0.18 + (pitNoise - 0.5) * 0.12, 0, 1);
      const blkShade = mix(64, 118, 0.32 + 0.50 * chisel + 0.18 * pitNoise) * blkTone * mix(0.76, 1.04, rainStreak);
      const jointShade = mix(34, 52, chisel);
      let ar = mix(jointShade, blkShade, blockMask);
      let ag = mix(jointShade + 2, blkShade + 2, blockMask);
      let ab = mix(jointShade + 4, blkShade + 5, blockMask);
      if (rustStain > 0.05) {
        ar = mix(ar, 108, rustStain * 0.34);
        ag = mix(ag, 74, rustStain * 0.34);
        ab = mix(ab, 48, rustStain * 0.34);
      }
      if (mossTint > 0.05) {
        ar = mix(ar, 66, mossTint * 0.65);
        ag = mix(ag, 86, mossTint * 0.72);
        ab = mix(ab, 46, mossTint * 0.60);
      }
      ashBuf[idx] = clamp(Math.round(ar), 0, 255);
      ashBuf[idx + 1] = clamp(Math.round(ag), 0, 255);
      ashBuf[idx + 2] = clamp(Math.round(ab), 0, 255);
      ashBuf[idx + 3] = 255;

      const aRByte = Math.round(clamp(mix(0.96, 0.76 + chisel * 0.18, blockMask), 0.68, 0.98) * 255);
      ashRough[idx] = aRByte;
      ashRough[idx + 1] = aRByte;
      ashRough[idx + 2] = aRByte;
      ashRough[idx + 3] = 255;
    }
  }

  return {
    interiorWood: {
      map: makeDataTexture(woodBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(woodH, size, 3.0),
      roughnessMap: makeDataTexture(woodRough, size, { srgb: false })
    },
    interiorPlaster: {
      map: makeDataTexture(plastBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(plastH, size, 2.4),
      roughnessMap: makeDataTexture(plastRough, size, { srgb: false })
    },
    wovenTextile: {
      map: makeDataTexture(texBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(texH, size, 2.6),
      roughnessMap: makeDataTexture(texRough, size, { srgb: false })
    },
    strawThatch: {
      map: makeDataTexture(strawBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(strawH, size, 3.6)
    },
    ashlarStone: {
      map: makeDataTexture(ashBuf, size, { srgb: true }),
      normalMap: heightToNormalDataTexture(ashH, size, 3.6),
      roughnessMap: makeDataTexture(ashRough, size, { srgb: false })
    }
  };
}

/**
 * Procedural RGBA botanical alpha-cutout textures (lupin raceme + palmate leaf, meadow grass tuft,
 * dwarf-willow bush twig/leaves, and Arctic cotton-grass plume).
 */
function createFloraTextures() {
  const makeCanvasTex = (w, h, drawFn) => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  };

  // 1. Lupin Atlas (256x256): Left half = dense multi-floret lupin raceme spike; Right half = 7-leaflet palmate leaf
  const lupinMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    // Left half (x: 0..128): Floral spike painted in bright neutral lavender-white so instanceColor tints cleanly
    const cx = 64;
    // Central stem
    const stemGrad = ctx.createLinearGradient(cx, h - 8, cx, 18);
    stemGrad.addColorStop(0, 'rgba(130, 165, 115, 1)');
    stemGrad.addColorStop(0.5, 'rgba(165, 185, 145, 1)');
    stemGrad.addColorStop(1, 'rgba(210, 215, 200, 1)');
    ctx.strokeStyle = stemGrad;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, h - 4);
    ctx.lineTo(cx, 20);
    ctx.stroke();

    // 14 whorled tiers of overlapping rounded pea-like lupin florets tapering to bud tip
    const tiers = 14;
    for (let t = 0; t < tiers; t++) {
      const f = t / (tiers - 1);
      const ty = h - 22 - f * (h - 46);
      const maxSpread = mix(36, 9, Math.pow(f, 0.85));
      const fSize = mix(13.5, 5.8, Math.pow(f, 0.78));
      const count = f > 0.82 ? 3 : 5;
      for (let k = 0; k < count; k++) {
        const u = count === 1 ? 0 : (k / (count - 1)) * 2 - 1;
        const jx = (hash2i(t * 7 + k, 11, 31) - 0.5) * 5;
        const jy = (hash2i(t * 7 + k, 19, 31) - 0.5) * 5;
        const fx = cx + u * maxSpread + jx;
        const fy = ty + Math.abs(u) * 5 + jy;

        // Calyx / shadow base (neutral grey so instanceColor tints without blue crushing)
        ctx.fillStyle = `rgba(175, 172, 178, 0.98)`;
        ctx.beginPath();
        ctx.ellipse(fx * 0.35 + cx * 0.65, fy + 2.5, fSize * 0.55, fSize * 0.42, u * 0.35, 0, Math.PI * 2);
        ctx.fill();

        // Main rounded banner + wing petals (neutral white-to-silver so LUPIN_PALETTE tints accurately)
        const bright = Math.round(mix(214, 254, f * 0.6 + (1 - Math.abs(u)) * 0.4));
        const g = ctx.createRadialGradient(fx - u * 2, fy - fSize * 0.3, fSize * 0.15, fx, fy, fSize);
        g.addColorStop(0, `rgba(255, 255, 255, 1)`);
        g.addColorStop(0.55, `rgba(${bright}, ${bright}, ${bright}, 1)`);
        g.addColorStop(1, `rgba(${Math.round(bright * 0.78)}, ${Math.round(bright * 0.76)}, ${Math.round(bright * 0.80)}, 0.96)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(fx, fy, fSize * 0.92, fSize * 0.72, u * 0.45 - 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Right half (x: 128..256): 7-leaflet palmate lupin basal leaf
    const lx = 192;
    const ly = 146;
    // Petiole stem
    ctx.strokeStyle = 'rgba(135, 175, 115, 1)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(lx, h - 4);
    ctx.lineTo(lx, ly);
    ctx.stroke();

    const leaflets = 7;
    for (let i = 0; i < leaflets; i++) {
      const ang = -Math.PI * 0.5 + (i - (leaflets - 1) * 0.5) * 0.40;
      const len = 74 - Math.abs(i - 3) * 8;
      const lw = 11.5 - Math.abs(i - 3) * 1.1;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang + Math.PI * 0.5);
      const lg = ctx.createLinearGradient(0, 0, 0, -len);
      lg.addColorStop(0, 'rgba(110, 155, 98, 1)');
      lg.addColorStop(0.6, 'rgba(155, 200, 138, 1)');
      lg.addColorStop(1, 'rgba(195, 225, 178, 0.98)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-lw, -len * 0.52, 0, -len);
      ctx.quadraticCurveTo(lw, -len * 0.52, 0, 0);
      ctx.fill();
      // Midrib vein
      ctx.strokeStyle = 'rgba(215, 235, 195, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(0, -len * 0.88);
      ctx.stroke();
      ctx.restore();
    }
  });

  // 2. Meadow Grass Tuft Card (256x256): 14 arching sedge blades + 3 delicate seed heads
  const grassMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    const blades = 14;
    for (let i = 0; i < blades; i++) {
      const bx = 46 + (i / (blades - 1)) * 164 + (hash2i(i, 3, 91) - 0.5) * 12;
      const tipX = bx + (i - blades * 0.5) * 9.5 + (hash2i(i, 5, 91) - 0.5) * 28;
      const tipY = 16 + hash2i(i, 7, 91) * 76;
      const midX = (bx + tipX) * 0.5 + (tipX - bx) * 0.15;
      const midY = (h + tipY) * 0.46;
      const bw = 6.5 + hash2i(i, 9, 91) * 4.5;

      const grad = ctx.createLinearGradient(bx, h, tipX, tipY);
      const tint = hash2i(i, 11, 91);
      if (tint > 0.72) {
        grad.addColorStop(0, 'rgba(140, 165, 110, 1)');
        grad.addColorStop(0.55, 'rgba(205, 218, 155, 1)');
        grad.addColorStop(1, 'rgba(248, 240, 185, 0.98)');
      } else {
        grad.addColorStop(0, 'rgba(125, 165, 105, 1)');
        grad.addColorStop(0.55, 'rgba(185, 222, 150, 1)');
        grad.addColorStop(1, 'rgba(225, 244, 182, 0.98)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(bx - bw, h);
      ctx.quadraticCurveTo(midX - bw * 0.45, midY, tipX, tipY);
      ctx.quadraticCurveTo(midX + bw * 0.45, midY, bx + bw, h);
      ctx.closePath();
      ctx.fill();
    }

    // 3 delicate Nordic sedge seed panicles
    for (let s = 0; s < 3; s++) {
      const sx = 84 + s * 44;
      const sy = 26 + (s % 2) * 18;
      ctx.strokeStyle = 'rgba(195, 210, 145, 0.95)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(sx + (s - 1) * 10, h);
      ctx.quadraticCurveTo(sx, h * 0.5, sx, sy);
      ctx.stroke();

      ctx.fillStyle = 'rgba(245, 232, 182, 0.98)';
      for (let g = 0; g < 6; g++) {
        const gy = sy + g * 8;
        const gx = sx + (g % 2 === 0 ? -4 : 4);
        ctx.beginPath();
        ctx.ellipse(gx, gy, 3.2, 5.5, g % 2 === 0 ? -0.4 : 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  // 3. Icelandic Dwarf-Willow / Crowberry Twig & Leaf Cluster (256x256)
  const bushMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    // Woody branching twigs
    ctx.strokeStyle = 'rgba(92, 78, 64, 1)';
    ctx.lineCap = 'round';
    const stems = [
      [128, 252, 128, 34, 6],
      [128, 195, 58, 72, 4.2],
      [128, 180, 198, 66, 4.2],
      [128, 130, 74, 48, 3.2],
      [128, 122, 182, 46, 3.2]
    ];
    for (const [x0, y0, x1, y1, lw] of stems) {
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + x1) * 0.5, (y0 + y1) * 0.55 + 14, x1, y1);
      ctx.stroke();
    }

    // 32 overlapping silvery-sage & deep crowberry oval leaves
    for (let i = 0; i < 32; i++) {
      const lx = 44 + hash2i(i, 3, 141) * 168;
      const ly = 32 + hash2i(i, 7, 141) * 176;
      const ang = (hash2i(i, 11, 141) - 0.5) * 2.6;
      const len = 16 + hash2i(i, 13, 141) * 14;
      const wid = 8 + hash2i(i, 17, 141) * 6;
      const sage = hash2i(i, 19, 141);
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang);
      const lg = ctx.createRadialGradient(-wid * 0.2, -len * 0.2, 2, 0, 0, len);
      if (sage > 0.42) {
        lg.addColorStop(0, 'rgba(225, 240, 224, 1)');
        lg.addColorStop(1, 'rgba(155, 182, 156, 0.98)');
      } else {
        lg.addColorStop(0, 'rgba(175, 208, 155, 1)');
        lg.addColorStop(1, 'rgba(112, 150, 102, 0.98)');
      }
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.ellipse(0, 0, wid, len, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(235, 245, 230, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, len * 0.7);
      ctx.lineTo(0, -len * 0.7);
      ctx.stroke();
      ctx.restore();
    }
  });

  // 4. Arctic Cotton Grass Plume (128x128)
  const cottonMap = makeCanvasTex(128, 128, (ctx, w, h) => {
    const cx = 64;
    const cy = 62;
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2 + (hash2i(i, 3, 211) - 0.5) * 0.25;
      const len = 26 + hash2i(i, 5, 211) * 26;
      const ex = cx + Math.cos(a) * len;
      const ey = cy + Math.sin(a) * len * 0.85 - 6;
      ctx.strokeStyle = `rgba(255, 255, 252, ${0.65 + hash2i(i, 7, 211) * 0.35})`;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy + 8);
      ctx.quadraticCurveTo(cx + Math.cos(a) * len * 0.5, cy + Math.sin(a) * len * 0.35 - 10, ex, ey);
      ctx.stroke();
    }
    const coreG = ctx.createRadialGradient(cx, cy, 4, cx, cy, 28);
    coreG.addColorStop(0, 'rgba(255, 255, 255, 1)');
    coreG.addColorStop(0.7, 'rgba(242, 246, 240, 0.92)');
    coreG.addColorStop(1, 'rgba(225, 232, 224, 0)');
    ctx.fillStyle = coreG;
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fill();
    // Dark bract cup at base
    ctx.fillStyle = 'rgba(72, 60, 44, 1)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 20, 10, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  return { lupinMap, grassMap, bushMap, cottonMap };
}

export function createTextureLibrary() {
  const luts = createTerrainNoiseLUTs();
  const moss = createMossTextures(512);
  const basaltCliff = createBasaltCliffTextures(512);
  const scree = createScreeTextures(512);
  const dirtPath = createDirtPathTextures(512);
  const waterNormalA = createWaterNormal(256, 1601);
  const waterNormalB = createWaterNormal(256, 1733);
  const mistPuff = createMistPuffTexture(512);
  const waterfallFoam = createWaterfallFoamTexture(512);
  const landmarks = createLandmarkTextures(256);
  const outpost = createOutpostTextures(512);
  const interior = createInteriorTextures(512);
  const flora = createFloraTextures();

  return {
    noiseLUT: luts.noiseLUT,
    moss,
    basaltCliff,
    scree,
    dirtPath,
    waterNormalA,
    waterNormalB,
    mistPuff,
    waterfallFoam,
    lupinMap: flora.lupinMap,
    grassMap: flora.grassMap,
    bushMap: flora.bushMap,
    cottonMap: flora.cottonMap,
    rustedIron: landmarks.rustedIron,
    outpostMetal: outpost.outpostMetal,
    outpostConcrete: outpost.outpostConcrete,
    outpostFloor: outpost.outpostFloor,
    outpostDoor: outpost.outpostDoor,
    outpostScreen: outpost.outpostScreen,
    interiorWood: interior.interiorWood,
    interiorPlaster: interior.interiorPlaster,
    wovenTextile: interior.wovenTextile,
    strawThatch: interior.strawThatch,
    ashlarStone: interior.ashlarStone,
    corrugatedIron: landmarks.corrugatedIron,
    weatheredWood: landmarks.weatheredWood,
    tarredWood: landmarks.tarredWood,
    dryStone: landmarks.dryStone
  };
}

let _cachedSurvivalItemTextures = null;

/**
 * Shared procedural PBR texture set (diffuse + height-derived normal maps) for
 * survival pickups & held items: marbled meat, tree trunk bark, and wrapped dry-grass patches.
 */
export function getSurvivalItemTextures() {
  if (_cachedSurvivalItemTextures) return _cachedSurvivalItemTextures;

  const size = 256;
  const count = size * size;

  // --- 1. Meat Texture (Muscle fibers + fat marbling on neutral bright base so color tinting works raw -> cooked) ---
  const meatRgba = new Uint8Array(count * 4);
  const meatH = new Float32Array(count);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = y * size + x;
      const warpU = u + (tileFbm(u, v, 4, 3, 4101) - 0.5) * 0.14;
      const warpV = v + (tileFbm(u, v, 4, 3, 4219) - 0.5) * 0.14;

      // Directional striated muscle grain
      const diag = warpU * 0.85 + warpV * 0.52;
      const fiberWave = Math.sin(diag * Math.PI * 36 + tileNoise(warpU, warpV, 12, 4307) * 3.8) * 0.5 + 0.5;
      const microGrain = tileFbm(warpU * 1.4, warpV * 1.4, 16, 2, 4409);

      // Intersecting pale fat marbling veins
      const veinRaw = tileRidged(warpU, warpV, 4, 4, 4513);
      const fatMask = clamp((veinRaw - 0.54) / 0.24, 0, 1);
      const fatFine = clamp((tileRidged(warpU, warpV, 8, 2, 4603) - 0.68) / 0.20, 0, 1);
      const marbling = clamp(Math.max(fatMask, fatFine * 0.68), 0, 1);

      // Base crimson-friendly light tone + subtle darker myofibril crevices + bright cream fat seams
      const fleshShade = 0.72 + fiberWave * 0.20 + microGrain * 0.08;
      let r = mix(fleshShade * 242, 255, marbling);
      let g = mix(fleshShade * 208, 246, marbling);
      let b = mix(fleshShade * 204, 238, marbling);

      meatH[idx] = clamp(0.32 + fiberWave * 0.28 + marbling * 0.34 + microGrain * 0.06, 0, 1);
      const o = idx * 4;
      meatRgba[o] = clamp(Math.round(r), 0, 255);
      meatRgba[o + 1] = clamp(Math.round(g), 0, 255);
      meatRgba[o + 2] = clamp(Math.round(b), 0, 255);
      meatRgba[o + 3] = 255;
    }
  }
  const meatMap = makeDataTexture(meatRgba, size, { srgb: true });
  meatMap.repeat.set(1.4, 1.4);
  const meatNormalMap = heightToNormalDataTexture(meatH, size, 2.8, 0.45);
  meatNormalMap.repeat.set(1.4, 1.4);

  // --- 2. Tree Trunk Bark Texture (Deep vertical bark plates + rough weathered fissures) ---
  const barkRgba = new Uint8Array(count * 4);
  const barkH = new Float32Array(count);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = y * size + x;
      const grooveWarp = u + (tileFbm(u, v * 0.5, 4, 3, 5107) - 0.5) * 0.08;
      // Vertically elongated ridges for trunk bark
      const ridgeMajor = tileRidged(grooveWarp * 2.6, v * 0.45, 8, 4, 5209);
      const fissure = clamp((0.62 - ridgeMajor) / 0.42, 0, 1);
      const plateDetail = tileFbm(grooveWarp * 3.0, v * 0.85, 10, 3, 5303);
      const knot = tileWorley(u, v, 3, 5413);
      const knotRing = clamp(1.0 - Math.abs(knot.f1 - 0.22) * 14.0, 0, 1) * 0.35;

      // Subtle darker horizontal ring bands near cut ends
      const endFade = clamp(Math.min(v, 1.0 - v) * 8.0, 0, 1);
      const hVal = clamp((1.0 - fissure * 0.78) * (0.55 + plateDetail * 0.45) - knotRing * 0.25, 0, 1);
      barkH[idx] = hVal;

      let r = mix(118, 42, fissure) * (0.85 + plateDetail * 0.30);
      let g = mix(88, 30, fissure) * (0.85 + plateDetail * 0.30);
      let b = mix(64, 21, fissure) * (0.85 + plateDetail * 0.30);
      // Warm moss/lichen flecks on outer bark plates
      const lichen = clamp((plateDetail - 0.66) * (1.0 - fissure) * 3.0, 0, 1);
      r = mix(r, 128, lichen * 0.42) * mix(0.84, 1.0, endFade);
      g = mix(g, 118, lichen * 0.42) * mix(0.84, 1.0, endFade);
      b = mix(b, 86, lichen * 0.42) * mix(0.84, 1.0, endFade);

      const o = idx * 4;
      barkRgba[o] = clamp(Math.round(r), 0, 255);
      barkRgba[o + 1] = clamp(Math.round(g), 0, 255);
      barkRgba[o + 2] = clamp(Math.round(b), 0, 255);
      barkRgba[o + 3] = 255;
    }
  }
  const trunkBarkMap = makeDataTexture(barkRgba, size, { srgb: true });
  trunkBarkMap.repeat.set(1.5, 1.0);
  const trunkBarkNormalMap = heightToNormalDataTexture(barkH, size, 4.2, 0.32);
  trunkBarkNormalMap.repeat.set(1.5, 1.0);

  // --- 3. Dry Grass Blade Texture (Longitudinal fibrous leaf veins on light base for crisp vertexColor tinting) ---
  const grassRgba = new Uint8Array(count * 4);
  const grassH = new Float32Array(count);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = y * size + x;
      const veinWarp = (tileFbm(u * 2.0, v * 0.35, 6, 2, 6101) - 0.5) * 0.04;
      // Fine vertical parallel leaf veins + midrib ridge
      const midrib = clamp(1.0 - Math.abs(u - 0.5) * 9.0, 0, 1);
      const fineVeins = Math.sin((u + veinWarp) * 14.0 * Math.PI * 2) * 0.5 + 0.5;
      const drySpeckle = tileFbm(u * 2.5, v * 1.5, 10, 3, 6217);
      const fiberShade = clamp(0.76 + fineVeins * 0.14 + midrib * 0.08 + (drySpeckle - 0.5) * 0.12, 0.58, 1.0);

      grassH[idx] = clamp(0.28 + fineVeins * 0.38 + midrib * 0.28 + drySpeckle * 0.06, 0, 1);
      const o = idx * 4;
      grassRgba[o] = clamp(Math.round(252 * fiberShade), 0, 255);
      grassRgba[o + 1] = clamp(Math.round(244 * fiberShade), 0, 255);
      grassRgba[o + 2] = clamp(Math.round(218 * fiberShade), 0, 255);
      grassRgba[o + 3] = 255;
    }
  }
  const grassWrapMap = makeDataTexture(grassRgba, size, { srgb: true });
  const grassWrapNormalMap = heightToNormalDataTexture(grassH, size, 3.2, 0.42);

  _cachedSurvivalItemTextures = {
    meatMap,
    meatNormalMap,
    trunkBarkMap,
    trunkBarkNormalMap,
    grassWrapMap,
    grassWrapNormalMap
  };
  return _cachedSurvivalItemTextures;
}

/**
 * Build a merged, vertex-colored hourglass sheaf of dry yellow grass blades pinched & tied
 * with coiled brown twine cord ~30% up from the base (matches real tied grass bundles).
 */
export function createTiedGrassSheafGeometry({
  height = 0.62,
  bladeCount = 50,
  waistRadius = 0.056,
  baseRadius = 0.155,
  topRadius = 0.255,
  waistFrac = 0.30,
  centerOffsetY = 0.0,
  seed = 71
} = {}) {
  const SEGS = 6;
  const baseCol = new THREE.Color();
  const tipCol = new THREE.Color();
  const cordCol = new THREE.Color(0x946b3b);
  const tmpCol = new THREE.Color();

  // Palette of dry yellow / golden-straw grass tones (sRGB -> linear via setHex)
  const palette = [0xe8cc64, 0xd8b84e, 0xf2da7e, 0xc7a33d, 0xdec05b];

  let totalVerts = 0;
  const posChunks = [];
  const normChunks = [];
  const uvChunks = [];
  const colChunks = [];

  for (let i = 0; i < bladeCount; i++) {
    const h0 = hash2i(i, seed);
    const h1 = hash2i(i + 137, seed + 19);
    const h2 = hash2i(i + 293, seed + 43);
    const h3 = hash2i(i + 419, seed + 89);

    // Distribute blades across inner core, mid ring, and outer flaring skirt
    const ringRoll = (i % 5) / 4; // 0..1 radial ring
    const ringFactor = 0.22 + ringRoll * 0.78;
    const ang = (i / bladeCount) * Math.PI * 2 + (h0 - 0.5) * 0.28;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const bladeH = height * (0.86 + (1.0 - ringFactor) * 0.20 + h1 * 0.12);
    const rWaist = waistRadius * (0.28 + ringFactor * 0.72);
    const rBot = baseRadius * (0.30 + ringFactor * 0.78) * (0.88 + h2 * 0.24);
    const rTop = topRadius * (0.24 + ringFactor * 0.92) * (0.86 + h3 * 0.30);
    const droop = height * (0.04 + ringFactor * 0.14) * (0.6 + h1 * 0.7);
    const wMax = (0.022 + h2 * 0.014) * (height / 0.62);

    // Twist leaf face angle so blades catch light from all viewing directions
    const faceAng = ang + (h3 - 0.5) * 1.45;
    const tanX = -Math.sin(faceAng);
    const tanZ = Math.cos(faceAng);

    baseCol.setHex(palette[i % palette.length]);
    tipCol.setHex(palette[(i + 2) % palette.length]).offsetHSL(0.0, -0.05, 0.09);

    // Build strip points for SEGS+1 rings -> SEGS quads (2 tris each)
    const ringPtsL = [];
    const ringPtsR = [];
    const ringCols = [];
    const ringNorms = [];
    const nVec = new THREE.Vector3();

    for (let s = 0; s <= SEGS; s++) {
      const t = s / SEGS;
      let rad;
      if (t < waistFrac) {
        const u = 1.0 - t / waistFrac;
        rad = mix(rWaist, rBot, Math.pow(u, 1.32));
      } else {
        const u = (t - waistFrac) / (1.0 - waistFrac);
        rad = mix(rWaist, rTop, Math.pow(u, 1.15));
      }
      const py = t * bladeH - droop * Math.pow(Math.max(0, (t - 0.45) / 0.55), 2.1) + centerOffsetY;
      const cx = cosA * rad;
      const cz = sinA * rad;

      // Narrow slightly at pinched waist, full mid-blade, sharp tip at t=1
      let halfW;
      if (t < waistFrac) {
        halfW = wMax * mix(0.50, 0.36, t / waistFrac);
      } else {
        const u = (t - waistFrac) / (1.0 - waistFrac);
        halfW = wMax * (0.36 + Math.sin(u * Math.PI * 0.72) * 0.22) * (1.0 - Math.pow(u, 2.2) * 0.90);
      }
      halfW = Math.max(0.0018, halfW);

      ringPtsL.push([cx - tanX * halfW, py, cz - tanZ * halfW]);
      ringPtsR.push([cx + tanX * halfW, py, cz + tanZ * halfW]);

      tmpCol.copy(baseCol).lerp(tipCol, t);
      ringCols.push([tmpCol.r, tmpCol.g, tmpCol.b]);

      nVec.set(cosA * 0.78 + Math.cos(faceAng) * 0.45, 0.35, sinA * 0.78 + Math.sin(faceAng) * 0.45).normalize();
      ringNorms.push([nVec.x, nVec.y, nVec.z]);
    }

    const pArr = new Float32Array(SEGS * 6 * 3);
    const nArr = new Float32Array(SEGS * 6 * 3);
    const uArr = new Float32Array(SEGS * 6 * 2);
    const cArr = new Float32Array(SEGS * 6 * 3);

    for (let s = 0; s < SEGS; s++) {
      const t0 = s / SEGS;
      const t1 = (s + 1) / SEGS;
      const L0 = ringPtsL[s], R0 = ringPtsR[s];
      const L1 = ringPtsL[s + 1], R1 = ringPtsR[s + 1];
      const C0 = ringCols[s], C1 = ringCols[s + 1];
      const N0 = ringNorms[s], N1 = ringNorms[s + 1];

      const verts = [L0, R0, R1, L0, R1, L1];
      const cols = [C0, C0, C1, C0, C1, C1];
      const norms = [N0, N0, N1, N0, N1, N1];
      const uvs = [[0, t0], [1, t0], [1, t1], [0, t0], [1, t1], [0, t1]];

      for (let v = 0; v < 6; v++) {
        const vi = s * 6 + v;
        pArr[vi * 3] = verts[v][0];
        pArr[vi * 3 + 1] = verts[v][1];
        pArr[vi * 3 + 2] = verts[v][2];
        nArr[vi * 3] = norms[v][0];
        nArr[vi * 3 + 1] = norms[v][1];
        nArr[vi * 3 + 2] = norms[v][2];
        cArr[vi * 3] = cols[v][0];
        cArr[vi * 3 + 1] = cols[v][1];
        cArr[vi * 3 + 2] = cols[v][2];
        uArr[vi * 2] = uvs[v][0];
        uArr[vi * 2 + 1] = uvs[v][1];
      }
    }
    posChunks.push(pArr);
    normChunks.push(nArr);
    uvChunks.push(uArr);
    colChunks.push(cArr);
    totalVerts += SEGS * 6;
  }

  // Add 3 coiled hemp/twine wrap rings tightly outside the pinched waist
  const waistY = height * waistFrac + centerOffsetY;
  const cordRadius = waistRadius * 1.16;
  const cordTube = Math.max(0.0055, waistRadius * 0.14);
  const cordOffsets = [-cordTube * 1.7, 0.0, cordTube * 1.7];
  const cordObj = new THREE.Object3D();

  for (let c = 0; c < cordOffsets.length; c++) {
    const rawTorus = new THREE.TorusGeometry(cordRadius, cordTube, 6, 16);
    const nonIdx = rawTorus.toNonIndexed();
    rawTorus.dispose();
    cordObj.position.set(0, waistY + cordOffsets[c], 0);
    cordObj.rotation.set(Math.PI * 0.5 + (c - 1) * 0.03, 0, (c - 1) * 0.02);
    cordObj.scale.set(1, 1, 1);
    cordObj.updateMatrix();
    nonIdx.applyMatrix4(cordObj.matrix);

    const pa = nonIdx.attributes.position;
    const na = nonIdx.attributes.normal;
    const ua = nonIdx.attributes.uv;
    const vc = pa.count;
    const cArr = new Float32Array(vc * 3);
    for (let vi = 0; vi < vc; vi++) {
      cArr[vi * 3] = cordCol.r;
      cArr[vi * 3 + 1] = cordCol.g;
      cArr[vi * 3 + 2] = cordCol.b;
    }
    posChunks.push(pa.array.slice());
    normChunks.push(na.array.slice());
    uvChunks.push(ua.array.slice());
    colChunks.push(cArr);
    totalVerts += vc;
    nonIdx.dispose();
  }

  const outPos = new Float32Array(totalVerts * 3);
  const outNorm = new Float32Array(totalVerts * 3);
  const outUv = new Float32Array(totalVerts * 2);
  const outCol = new Float32Array(totalVerts * 3);
  let off = 0;
  for (let i = 0; i < posChunks.length; i++) {
    const vc = posChunks[i].length / 3;
    outPos.set(posChunks[i], off * 3);
    outNorm.set(normChunks[i], off * 3);
    outUv.set(uvChunks[i], off * 2);
    outCol.set(colChunks[i], off * 3);
    off += vc;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(outUv, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(outCol, 3));
  geo.computeBoundingSphere();
  return geo;
}
