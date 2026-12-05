/**
 * 100% Pure Procedural Infinite Icelandic World Geology & Settlement Generator.
 *
 * Every seed (default or random) runs through the exact same unified procedural
 * macro-cell generator (800m x 800m cells) creating coherent Icelandic landscapes:
 * - Stepped flat-topped basalt escarpments & concave mossy talus aprons
 * - Escarpment waterfalls pouring from recessed rock clefts into boulder plunge pools
 * - Braided glacial outflow rivers flowing naturally from waterfall plunge pools across valleys
 * - Small Icelandic coastal/valley villages (turf cottages, corrugated Nordic houses, kirkja church)
 * - Geothermal silica hot springs, steaming fumaroles, basalt column outcrops, stone cairns,
 *   weathered timber footbridges, rusted hydro-relays, and distant research outposts.
 */
import * as THREE from 'three';
import {
  clamp,
  mix,
  smoothstep,
  smootherstep,
  seedFromString,
  hash2i,
  fbm2,
  ridged2,
  warpedFbm2,
  worley2,
  distToPolyline2D
} from './noise.js';

export const DEFAULT_SEED_STR = 'ICELAND-01';
export const CELL_SIZE = 800;
export const TRUNK_SPACING = 1600; // Infinite unbroken continental glacial trunk river spacing
export const MACRO_LAKE_CELL = 14000; // Multi-kilometer Grand Glacial Lake grid (1.8km..10km lakes!)
export const MED_LAKE_CELL = 1550;   // Medium Alpine & Valley Glacial Lake grid (230m..1000m lakes!)

let _seedStr = DEFAULT_SEED_STR;
let _seedInt = seedFromString(DEFAULT_SEED_STR);

/**
 * Continuous, infinite C-infinity meandering X centerline of glacial trunk river band `bandIdx` at world `z`.
 * Never ends or disconnects across cell boundaries!
 */
export function getTrunkRiverX(z, bandIdx = 0) {
  return trunkBaseX(z, bandIdx) + trunkValleySteer(z, bandIdx);
}

// ---- Valley-following: the river seeks low ground instead of tunnelling under every mountain ----
const TRUNK_SLICE = 32.0;
const STEER_RANGE = 180.0;
const _steerRawCache = new Map();
const _steerSmoothCache = new Map();
const _trunkRawElevCache = new Map();
const _trunkElevCache = new Map();
const _trunkWaterCache = new Map();
const _STEER_W = (() => { const w = []; let s = 0; for (let k = -16; k <= 16; k++) { const g = Math.exp(-(k * k) / (2 * 6.0 * 6.0)); w.push(g); s += g; } return w.map((g) => g / s); })();
const _WATER_W = (() => { const w = []; let s = 0; for (let k = -8; k <= 8; k++) { const g = Math.exp(-(k * k) / (2 * 4.0 * 4.0)); w.push(g); s += g; } return w.map((g) => g / s); })();

function _cacheKey(bandIdx, si) { return ((bandIdx + 256) << 18) ^ (si + 131072); }
function _cacheSet(map, key, v) { if (map.size > 65536) map.clear(); map.set(key, v); return v; }
function _catmull(p0, p1, p2, p3, t) {
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
}

/** Raw lateral offset (toward the lowest base terrain) for one z-slice. Uses trunk-independent base elevation (no recursion). */
function _steerRaw(bandIdx, si) {
  const key = _cacheKey(bandIdx, si);
  const c = _steerRawCache.get(key);
  if (c !== undefined) return c;
  const z = si * TRUNK_SLICE;
  const bx = trunkBaseX(z, bandIdx);
  let best = 1e9, bestO = 0;
  for (let o = -STEER_RANGE; o <= STEER_RANGE + 0.01; o += 20.0) {
    const cost = sampleTerrainBaseElevation(bx + o, z) + Math.abs(o) * 0.03;
    if (cost < best) { best = cost; bestO = o; }
  }
  return _cacheSet(_steerRawCache, key, bestO);
}
function _steerSmooth(bandIdx, si) {
  const key = _cacheKey(bandIdx, si);
  const c = _steerSmoothCache.get(key);
  if (c !== undefined) return c;
  let v = 0;
  for (let k = -16; k <= 16; k++) v += _steerRaw(bandIdx, si + k) * _STEER_W[k + 16];
  return _cacheSet(_steerSmoothCache, key, v);
}
function trunkValleySteer(z, bandIdx) {
  const zf = z / TRUNK_SLICE;
  const si = Math.floor(zf);
  const t = zf - si;
  return _catmull(_steerSmooth(bandIdx, si - 1), _steerSmooth(bandIdx, si), _steerSmooth(bandIdx, si + 1), _steerSmooth(bandIdx, si + 2), t);
}

function _trunkRawElev(bandIdx, si) {
  const key = _cacheKey(bandIdx, si);
  const c = _trunkRawElevCache.get(key);
  if (c !== undefined) return c;
  const z = si * TRUNK_SLICE;
  let m = 1e9;
  for (let k = -1; k <= 1; k++) {
    const zz = z + k * TRUNK_SLICE * 0.5;
    m = Math.min(m, sampleTerrainBaseElevation(getTrunkRiverX(zz, bandIdx), zz));
  }
  return _cacheSet(_trunkRawElevCache, key, m);
}

/**
 * Valley-bridging river elevation: connects upstream & downstream valley floors along a smooth chord
 * underneath mountains so underground cave rivers flow gently at valley level instead of climbing mountain slopes!
 */
function _trunkElev(bandIdx, si) {
  const key = _cacheKey(bandIdx, si);
  const c = _trunkElevCache.get(key);
  if (c !== undefined) return c;
  const rawHere = _trunkRawElev(bandIdx, si);
  let minUp = rawHere;
  let kUp = 1;
  let minDown = rawHere;
  let kDown = 1;
  for (let k = 1; k <= 64; k++) {
    const u = _trunkRawElev(bandIdx, si - k);
    if (u < minUp) { minUp = u; kUp = k; }
    const d = _trunkRawElev(bandIdx, si + k);
    if (d < minDown) { minDown = d; kDown = k; }
  }
  const chordY = (kDown * minUp + kUp * minDown) / (kUp + kDown);
  const bridged = Math.min(rawHere, chordY + 0.75);
  return _cacheSet(_trunkElevCache, key, bridged);
}
function _trunkWaterSlice(bandIdx, si) {
  const key = _cacheKey(bandIdx, si);
  const c = _trunkWaterCache.get(key);
  if (c !== undefined) return c;
  let v = 0;
  for (let k = -8; k <= 8; k++) v += _trunkElev(bandIdx, si + k) * _WATER_W[k + 8];
  return _cacheSet(_trunkWaterCache, key, Math.max(13.5, v - 0.8));
}

function trunkBaseX(z, bandIdx) {
  const baseX = bandIdx * TRUNK_SPACING + (hash2i(bandIdx, 17, _seedInt + 211) - 0.5) * 140.0;
  const w1 = (fbm2(z * 0.00072 + bandIdx * 7.3, bandIdx * 3.1 + 1.7, 3, _seedInt + 223) - 0.5) * 280.0;
  const w2 = Math.sin(z * 0.0021 + bandIdx * 2.1 + (_seedInt % 97) * 0.1) * 92.0;
  const w3 = (fbm2(z * 0.0036 - bandIdx * 4.1, 9.4, 2, _seedInt + 239) - 0.5) * 44.0;
  // Tight, lively meander bends (wavelength ~600-900m) with slowly varying amplitude so the river snakes instead of running straight.
  // Max curvature (amp * k^2) stays far below 1/halfW so the water ribbon never folds over itself.
  const ampMod = 0.45 + 0.9 * fbm2(z * 0.0011 + bandIdx * 2.7, 6.2, 2, _seedInt + 263);
  const w4 = Math.sin(z * 0.0083 + bandIdx * 1.3 + (_seedInt % 89) * 0.17) * 48.0 * ampMod;
  const w5 = Math.sin(z * 0.0157 + bandIdx * 3.7 + 1.9 + (_seedInt % 53) * 0.11) * 14.0 * ampMod;
  return baseX + w1 + w2 + w3 + w4 + w5;
}

/**
 * Natural varying half-width of the trunk river channel (no cave blending) - narrows into pinch points, swells into broad pools.
 * Range ~7m..21m. Shared by terrain carving AND the water ribbon mesh so they always agree.
 */
export function getTrunkBaseHalfW(z, bandIdx = 0) {
  const n = fbm2(z * 0.0021 + bandIdx * 5.3, 3.3 + bandIdx * 1.1, 3, _seedInt + 251);
  const ripple = Math.sin(z * 0.011 + bandIdx * 2.9) * 1.6;
  return 7.0 + 14.0 * smoothstep(0.30, 0.70, n) + ripple;
}

/** Trunk half-width that eases to the fixed cave-tunnel width wherever a mountain closes overhead. */
export function getTrunkHalfW(z, bandIdx = 0) {
  const base = getTrunkBaseHalfW(z, bandIdx);
  const rc = getNearestRiverCaveForBand(bandIdx, z);
  const rx = getTrunkRiverX(z, bandIdx);
  const dIn = rc ? evalRiverCaveIntoDist(rc, rx, z) : -999.0;
  return mix(base, 7.6, smoothstep(-24.0, -1.0, dIn));
}

/** Smooth continuous water surface elevation for the infinite glacial trunk river. */
export function getTrunkWaterY(x, z) {
  // Water surface follows the valley floor along the river (so it doesn't dive under every mountain)
  const bandIdx = Math.round(x / TRUNK_SPACING);
  const zf = z / TRUNK_SLICE;
  const si = Math.floor(zf);
  const t = zf - si;
  return _catmull(
    _trunkWaterSlice(bandIdx, si - 1), _trunkWaterSlice(bandIdx, si),
    _trunkWaterSlice(bandIdx, si + 1), _trunkWaterSlice(bandIdx, si + 2), t
  );
}

const _trunkLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };

/** Trunk river water surface elevation smoothly graded to match any intersecting glacial lake's waterY. */
export function getTrunkWaterYAt(x, z, lk = null) {
  const base = getTrunkWaterY(x, z);
  const s = lk || sampleLake(x, z, _trunkLakeTmp);
  if (s.lake && s.shoreMeters > -s.shoreGrade * 1.5) {
    const t = smoothstep(-s.shoreGrade * 1.5, -6.0, s.shoreMeters);
    return mix(base, s.waterY, t);
  }
  return base;
}

/** Perpendicular distance to the nearest infinite trunk river channel (fast helper for placement & carving). */
export function getNearestTrunkDist(x, z) {
  const band = Math.round(x / TRUNK_SPACING);
  const rx = getTrunkRiverX(z, band);
  const dxdz = (getTrunkRiverX(z + 4.0, band) - getTrunkRiverX(z - 4.0, band)) * 0.125;
  return Math.abs(x - rx) / Math.hypot(1.0, dxdz);
}

const _cellCache = new Map();
const _neighCache = new Map();
const _escarpCache = new Map();
const _escarpNeighCache = new Map();
const _caveCellCache = new Map();
const _caveNeighCache = new Map();
const _riverCaveBlockCache = new Map();
const _trunkOverCache = new Map();
const _macroLakeCache = new Map();
const _medLakeCache = new Map();
const _worleyA = { f1: 0, f2: 0, edge: 0 };
const _worleyB = { f1: 0, f2: 0, edge: 0 };
const _polyTmp = { dist: 0, tx: 0, tz: 1, t: 0 };

let _volcanoCache = null;
const _volcLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };

export function setWorldSeed(seedStr) {
  const clean = (seedStr || DEFAULT_SEED_STR).trim() || DEFAULT_SEED_STR;
  _seedStr = clean;
  _seedInt = seedFromString(clean);
  _cellCache.clear();
  _neighCache.clear();
  _escarpCache.clear();
  _escarpNeighCache.clear();
  _caveCellCache.clear();
  _caveNeighCache.clear();
  _riverCaveBlockCache.clear();
  _trunkOverCache.clear();
  _steerRawCache.clear();
  _steerSmoothCache.clear();
  _trunkRawElevCache.clear();
  _trunkElevCache.clear();
  _trunkWaterCache.clear();
  _macroLakeCache.clear();
  _medLakeCache.clear();
  _volcanoCache = null;
}

export function getVolcanoSpec() {
  if (_volcanoCache) return _volcanoCache;
  const candAngles = [-0.92, -2.25, 0.78, 2.38, -1.55, 1.48];
  let vx = -680;
  let vz = -680;
  for (let i = 0; i < candAngles.length; i++) {
    const a = candAngles[i] + (hash2i(i, 7, _seedInt + 2011) - 0.5) * 0.35;
    const dist = 840 + hash2i(i, 13, _seedInt + 2017) * 240;
    const cx = Math.cos(a) * dist;
    const cz = Math.sin(a) * dist;
    if (getNearestTrunkDist(cx, cz) > 140 && sampleLake(cx, cz, _volcLakeTmp).shoreMeters < -210) {
      vx = cx;
      vz = cz;
      break;
    }
  }
  const baseR = 290;
  const craterR = 54;
  const peakH = 260;
  const craterFloorH = 216;
  const lavaY = 229;
  _volcanoCache = { x: vx, z: vz, baseR, craterR, peakH, craterFloorH, lavaY };
  return _volcanoCache;
}

/**
 * Tier A: Vast Multi-Kilometer Glacial Lakes (1.8 km .. 10.0 km across)
 * Deterministic per 14000m macro-cell with organic fjord bays, peninsulas & occasional basalt islets.
 */
function getMacroLake(mx, mz) {
  const key = ((mx + 4096) << 13) | (mz + 4096);
  if (_macroLakeCache.has(key)) return _macroLakeCache.get(key);

  const isOrigin = mx === 0 && mz === 0;
  const h0 = hash2i(mx, mz, _seedInt + 1201);
  if (!isOrigin && h0 < 0.28) {
    _macroLakeCache.set(key, null);
    return null;
  }

  const h1 = hash2i(mx, mz, _seedInt + 1217);
  const h2 = hash2i(mx, mz, _seedInt + 1231);
  const h3 = hash2i(mx, mz, _seedInt + 1249);
  const h4 = hash2i(mx, mz, _seedInt + 1277);
  const h5 = hash2i(mx, mz, _seedInt + 1291);
  const h6 = hash2i(mx, mz, _seedInt + 1303);
  const h7 = hash2i(mx, mz, _seedInt + 1319);

  let rx, rz, cx, cz, rot;
  if (isOrigin) {
    // Guaranteed sweeping Grand Glacial Lake (3.2km..10.0km diameter) near the origin sector without flooding spawn!
    rx = 1600.0 + h2 * 3400.0;
    rz = rx * (0.48 + h3 * 0.28);
    // Pick an offset direction pointing toward dramatic distant mountain ranges (cleanly >480m clear of origin!)
    const ang = h1 * Math.PI * 2.0;
    const dist = rx * 1.44 + 480.0;
    cx = Math.cos(ang) * dist;
    cz = Math.sin(ang) * dist;
    // Angle the lake organically across the vista so looking from the near shore sweeps across kilometers of blue water!
    rot = ang + Math.PI * 0.35 + (h4 - 0.5) * 0.7;
  } else {
    rx = 900.0 + h2 * 4100.0; // Diameter 1.8 km .. 10.0 km
    rz = rx * (0.44 + h3 * 0.34);
    const maxJit = Math.max(0.0, MACRO_LAKE_CELL * 0.16);
    cx = mx * MACRO_LAKE_CELL + (h1 - 0.5) * 2.0 * maxJit;
    cz = mz * MACRO_LAKE_CELL + (h4 - 0.5) * 2.0 * maxJit;
    rot = h5 * Math.PI;
  }

  const avgR = (rx + rz) * 0.5;
  const shoreGrade = clamp(avgR * 0.24, 110.0, 320.0);
  const boundR = Math.max(rx, rz) * 1.56 + shoreGrade + 20.0;

  // Avoid colliding with the offset origin macro-lake
  if (!isOrigin && Math.abs(mx) <= 1 && Math.abs(mz) <= 1) {
    const om = getMacroLake(0, 0);
    if (om && Math.hypot(cx - om.cx, cz - om.cz) < om.boundR + boundR + 120.0) {
      _macroLakeCache.set(key, null);
      return null;
    }
  }

  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const waterY = computeLakeWaterY(cx, cz, rx, rz, cosR, sinR);
  const maxDepth = 15.0 + h6 * 19.0 + clamp((avgR - 1200.0) * 0.006, 0.0, 16.0); // 15m..50m deep sapphire glacial trough

  // Occasional dramatic mossy basalt islet rising out of deep glacial blue water (~48% of grand lakes)
  const hasIslet = h7 > 0.52;
  const isletAng = h6 * Math.PI * 2.0;
  const isletDist = avgR * (0.14 + h3 * 0.22);

  const lake = {
    id: `M_${mx}_${mz}`,
    tier: 'macro',
    mx,
    mz,
    cx,
    cz,
    rx,
    rz,
    avgR,
    boundR,
    rot,
    cosR,
    sinR,
    waterY,
    maxDepth,
    shelfWidth: clamp(avgR * 0.055, 22.0, 90.0),
    deepWidth: clamp(avgR * 0.24, 95.0, 520.0),
    shoreGrade,
    freq: clamp(1.45 / Math.max(avgR, 900.0), 0.00038, 0.00115),
    seedOff: (mx * 17.3 - mz * 29.1) + h1 * 19.0,
    lobePhase: h4 * Math.PI * 2.0,
    hasIslet,
    isletX: cx + Math.cos(isletAng) * isletDist,
    isletZ: cz + Math.sin(isletAng) * isletDist,
    isletR: 26.0 + h5 * 34.0,
    isletH: 9.0 + h2 * 15.0
  };
  _macroLakeCache.set(key, lake);
  return lake;
}

/**
 * Tier B: Medium Glacial Valley & Alpine Tarn Lakes (230 m .. 1000 m across)
 * Deterministic per 1550m grid cell, automatically avoiding overlap with multi-km Grand Lakes.
 */
function getMediumLake(lx, lz) {
  const key = ((lx + 4096) << 13) | (lz + 4096);
  if (_medLakeCache.has(key)) return _medLakeCache.get(key);

  const isOrigin = lx === 0 && lz === 0;
  const h0 = hash2i(lx, lz, _seedInt + 1409);
  if (!isOrigin && h0 < 0.36) {
    _medLakeCache.set(key, null);
    return null;
  }

  const h1 = hash2i(lx, lz, _seedInt + 1423);
  const h2 = hash2i(lx, lz, _seedInt + 1439);
  const h3 = hash2i(lx, lz, _seedInt + 1451);
  const h4 = hash2i(lx, lz, _seedInt + 1471);
  const h5 = hash2i(lx, lz, _seedInt + 1483);
  const h6 = hash2i(lx, lz, _seedInt + 1499);

  let rx, rz, cx, cz, rot;
  if (isOrigin) {
    // Guaranteed breathtaking 360m..1000m scenic glacial lake right near the origin sector!
    rx = 180.0 + h2 * 320.0;
    rz = rx * (0.54 + h3 * 0.26);
    // Offset cleanly from origin (0,0) and opposite the origin macro-lake direction so both sit in distinct vistas!
    const originMacro = getMacroLake(0, 0);
    const macroAng = originMacro ? Math.atan2(originMacro.cz, originMacro.cx) : 0.0;
    const ang = macroAng + Math.PI * (0.68 + h1 * 0.64);
    const dist = rx * 1.46 + 185.0;
    cx = Math.cos(ang) * dist;
    cz = Math.sin(ang) * dist;
    rot = ang + Math.PI * 0.42 + (h4 - 0.5) * 0.6;
  } else {
    rx = 115.0 + h2 * 385.0; // Diameter 230 m .. 1000 m (1 km)
    rz = rx * (0.48 + h3 * 0.36);
    const maxJit = MED_LAKE_CELL * 0.16;
    cx = lx * MED_LAKE_CELL + (h1 - 0.5) * 2.0 * maxJit;
    cz = lz * MED_LAKE_CELL + (h4 - 0.5) * 2.0 * maxJit;
    rot = h5 * Math.PI;
  }

  const avgR = (rx + rz) * 0.5;
  const shoreGrade = clamp(avgR * 0.36, 55.0, 130.0);
  const boundR = Math.max(rx, rz) * 1.56 + shoreGrade + 20.0;

  // Avoid colliding with any nearby multi-km Grand Glacial Lake
  const pmx = Math.round(cx / MACRO_LAKE_CELL);
  const pmz = Math.round(cz / MACRO_LAKE_CELL);
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const ml = getMacroLake(pmx + dx, pmz + dz);
      if (ml && Math.hypot(cx - ml.cx, cz - ml.cz) < ml.boundR + boundR + 80.0) {
        _medLakeCache.set(key, null);
        return null;
      }
    }
  }

  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const waterY = computeLakeWaterY(cx, cz, rx, rz, cosR, sinR);

  const maxDepth = 7.5 + h6 * 10.5; // 7.5m..18m deep turquoise-to-cobalt glacial lake

  const lake = {
    id: `S_${lx}_${lz}`,
    tier: 'medium',
    mx: lx,
    mz: lz,
    cx,
    cz,
    rx,
    rz,
    avgR,
    boundR,
    rot,
    cosR,
    sinR,
    waterY,
    maxDepth,
    shelfWidth: clamp(avgR * 0.085, 11.0, 26.0),
    deepWidth: clamp(avgR * 0.34, 42.0, 110.0),
    shoreGrade,
    freq: 0.0042,
    seedOff: (lx * 23.7 + lz * 13.9) + h1 * 17.0,
    lobePhase: h4 * Math.PI * 2.0,
    hasIslet: false,
    isletX: cx,
    isletZ: cz,
    isletR: 0,
    isletH: 0
  };
  _medLakeCache.set(key, lake);
  return lake;
}

/** Evaluate exact organic signed distance (in meters; >0 inside lake, <0 outside on land) & bathymetry for one lake. */
export function evalSingleLake(lake, x, z, out) {
  const dx = x - lake.cx;
  const dz = z - lake.cz;
  const dSq = dx * dx + dz * dz;
  if (dSq > lake.boundR * lake.boundR) {
    out.inside = false;
    out.shoreMeters = -9999.0;
    out.bedDepth = 0.0;
    out.isletBoost = 0.0;
    return false;
  }

  const ux = (dx * lake.cosR + dz * lake.sinR) / lake.rx;
  const vz = (-dx * lake.sinR + dz * lake.cosR) / lake.rz;
  const baseR = Math.hypot(ux, vz);
  if (baseR > 1.62) {
    out.inside = false;
    out.shoreMeters = -9999.0;
    out.bedDepth = 0.0;
    out.isletBoost = 0.0;
    return false;
  }

  const ang = Math.atan2(vz, ux);
  const f = lake.freq;
  const w1 = (fbm2(x * f + lake.seedOff, z * f - lake.seedOff * 0.7, 3, _seedInt + 1103) - 0.5) * 0.44;
  const w2 = (fbm2(x * f * 2.75 - lake.seedOff * 1.3, z * f * 2.75 + lake.seedOff, 2, _seedInt + 1117) - 0.5) * 0.16;
  const lobe = Math.sin(ang * 2.0 + lake.lobePhase) * 0.10 + Math.cos(ang * 3.0 - lake.lobePhase * 1.35) * 0.07;
  const effR = baseR + w1 + w2 + lobe;
  let shoreMeters = (1.0 - effR) * lake.avgR;

  let isletBoost = 0.0;
  if (lake.hasIslet && shoreMeters > 10.0) {
    const id = Math.hypot(x - lake.isletX, z - lake.isletZ);
    if (id < lake.isletR * 1.9) {
      const iw = (fbm2(x * 0.04 + 2.3, z * 0.04 - 1.9, 2, _seedInt + 1163) - 0.5) * lake.isletR * 0.45;
      const ir = id + iw;
      if (ir < lake.isletR * 1.55) {
        const rise = 1.0 - smoothstep(lake.isletR * 0.25, lake.isletR * 1.45, ir);
        isletBoost = rise * rise * (lake.isletH + 6.0);
        // Pull shoreMeters negative right over the emerged rocky islet so foam wraps around the island!
        shoreMeters = Math.min(shoreMeters, (ir - lake.isletR * 0.85));
      }
    }
  }

  let bedDepth = 0.0;
  if (shoreMeters > 0.0) {
    const tShelf = smoothstep(0.0, lake.shelfWidth, shoreMeters);
    const tDeep = smoothstep(lake.shelfWidth * 0.5, lake.deepWidth, shoreMeters);
    const bedVar = (fbm2(x * 0.015 + 3.1, z * 0.015 - 4.7, 2, _seedInt + 1151) - 0.5) * 2.2 * tShelf;
    bedDepth = Math.max(0.0, tShelf * 3.6 + tDeep * (lake.maxDepth - 3.6) + bedVar);
  }

  out.inside = shoreMeters > 0.0;
  out.shoreMeters = shoreMeters;
  out.bedDepth = bedDepth;
  out.isletBoost = isletBoost;
  return shoreMeters > -lake.shoreGrade;
}

const _lakeEvalTmp = { inside: false, shoreMeters: -9999, bedDepth: 0, isletBoost: 0 };

/**
 * Sample combined glacial lake influence at world (x, z).
 * Fast bounding-sphere early-out across 3x3 macro + 3x3 medium lake grids.
 */
export function sampleLake(x, z, out = null) {
  const res = out || {
    lake: null,
    shoreMeters: -9999.0,
    bedDepth: 0.0,
    waterY: 16.0,
    shoreGrade: 60.0,
    isletBoost: 0.0
  };
  res.lake = null;
  res.shoreMeters = -9999.0;
  res.bedDepth = 0.0;
  res.waterY = 16.0;
  res.shoreGrade = 60.0;
  res.isletBoost = 0.0;

  const pmx = Math.round(x / MACRO_LAKE_CELL);
  const pmz = Math.round(z / MACRO_LAKE_CELL);
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const ml = getMacroLake(pmx + dx, pmz + dz);
      if (!ml) continue;
      if (evalSingleLake(ml, x, z, _lakeEvalTmp)) {
        if (_lakeEvalTmp.shoreMeters > res.shoreMeters) {
          res.lake = ml;
          res.shoreMeters = _lakeEvalTmp.shoreMeters;
          res.bedDepth = _lakeEvalTmp.bedDepth;
          res.waterY = ml.waterY;
          res.shoreGrade = ml.shoreGrade;
          res.isletBoost = _lakeEvalTmp.isletBoost;
        }
      }
    }
  }

  const plx = Math.round(x / MED_LAKE_CELL);
  const plz = Math.round(z / MED_LAKE_CELL);
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const sl = getMediumLake(plx + dx, plz + dz);
      if (!sl) continue;
      if (evalSingleLake(sl, x, z, _lakeEvalTmp)) {
        if (_lakeEvalTmp.shoreMeters > res.shoreMeters) {
          res.lake = sl;
          res.shoreMeters = _lakeEvalTmp.shoreMeters;
          res.bedDepth = _lakeEvalTmp.bedDepth;
          res.waterY = sl.waterY;
          res.shoreGrade = sl.shoreGrade;
          res.isletBoost = _lakeEvalTmp.isletBoost;
        }
      }
    }
  }

  return res;
}

/** Return all active glacial lakes (both multi-km macro and several-hundred-meter medium) within `radius` meters of (x, z). */
export function getActiveLakesAround(x, z, radius = 6800) {
  const out = [];
  const mSpan = Math.ceil((radius + 8500) / MACRO_LAKE_CELL);
  const pmx = Math.round(x / MACRO_LAKE_CELL);
  const pmz = Math.round(z / MACRO_LAKE_CELL);
  for (let dz = -mSpan; dz <= mSpan; dz++) {
    for (let dx = -mSpan; dx <= mSpan; dx++) {
      const ml = getMacroLake(pmx + dx, pmz + dz);
      if (!ml) continue;
      const d = Math.hypot(x - ml.cx, z - ml.cz);
      if (d - ml.boundR <= radius) out.push(ml);
    }
  }

  const sSpan = Math.ceil((radius + 950) / MED_LAKE_CELL);
  const plx = Math.round(x / MED_LAKE_CELL);
  const plz = Math.round(z / MED_LAKE_CELL);
  for (let dz = -sSpan; dz <= sSpan; dz++) {
    for (let dx = -sSpan; dx <= sSpan; dx++) {
      const sl = getMediumLake(plx + dx, plz + dz);
      if (!sl) continue;
      const d = Math.hypot(x - sl.cx, z - sl.cz);
      if (d - sl.boundR <= radius) out.push(sl);
    }
  }
  return out;
}

/** Convenience helper returning the origin sector's scenic medium glacial lake and grand multi-km lake. */
export function getOriginLakes() {
  return {
    medium: getMediumLake(0, 0),
    grand: getMacroLake(0, 0)
  };
}

function sampleBroadPlateau(x, z) {
  // Huge 2.5km..5km+ sweeping Icelandic table-plateaus with gentle rolling hills between distant mountains
  const plateauField = warpedFbm2(x * 0.00024 + 7.2, z * 0.00024 - 4.1, 0.52, 3, _seedInt + 911);
  const plateauGuard = smoothstep(240.0, 680.0, Math.hypot(x, z));
  const mask = smootherstep(0.42, 0.55, plateauField) * plateauGuard;
  if (mask <= 0.001) return { height: 0, rimCliff: 0 };

  const gentleHills =
    (fbm2(x * 0.0024 + 1.5, z * 0.0024 - 2.3, 4, _seedInt + 929) - 0.5) * 24.0 +
    (fbm2(x * 0.0075 - 3.1, z * 0.0075 + 5.2, 3, _seedInt + 937) - 0.5) * 9.0;
  const rimCliff = smoothstep(0.06, 0.35, mask) * (1.0 - smoothstep(0.62, 0.94, mask));
  return {
    height: mask * (54.0 + gentleHills),
    rimCliff
  };
}

function computeLakeWaterY(cx, cz, rx, rz, cosR, sinR) {
  let minShoreH = sampleTerrainBaseElevation(cx, cz);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2.0;
    const lx = Math.cos(a) * rx * 0.85;
    const lz = Math.sin(a) * rz * 0.85;
    const wx = cx + lx * cosR - lz * sinR;
    const wz = cz + lx * sinR + lz * cosR;
    const sh = sampleTerrainBaseElevation(wx, wz);
    if (sh < minShoreH) minShoreH = sh;
  }
  return Math.max(14.0, minShoreH - 1.2);
}

/**
 * Base continental elevation (valleys, ridges, plateaus, massifs, mountains) without escarpments or lakes.
 * Safe to call during lake/feature generation without cell-feature recursion.
 */
function sampleTerrainBaseElevation(x, z) {
  const valleyLow = fbm2(x * 0.0014, z * 0.0014, 4, _seedInt + 7);
  const broadRidge = ridged2(x * 0.0016 + 4.2, z * 0.0016 - 2.1, 4, _seedInt + 23);
  const medSwell = fbm2(x * 0.0085, z * 0.0085, 4, _seedInt + 41);
  const rollingMound = (fbm2(x * 0.022 + 2.3, z * 0.022 - 3.7, 3, _seedInt + 59) - 0.5) * 3.6;

  const rangeNoise = warpedFbm2(x * 0.00014 + 3.1, z * 0.00014 - 5.4, 0.56, 3, _seedInt + 811);
  const valleyOpenGuard = smoothstep(1100.0, 2200.0, Math.hypot(x, z));
  const rangePresence = smoothstep(0.60, 0.82, rangeNoise) * valleyOpenGuard;

  // Mid-to-tall broad Icelandic highland massifs (distinct 120m..235m+ volcanic mountains spaced far apart)
  const massifField = warpedFbm2(x * 0.00028 - 4.7, z * 0.00028 + 2.3, 0.48, 3, _seedInt + 823);
  const massifGuard = smoothstep(850.0, 1750.0, Math.hypot(x, z));
  const massifPresence = smoothstep(0.64, 0.88, massifField) * massifGuard;
  const massifShape = fbm2(x * 0.0014 + 1.3, z * 0.0014 - 2.9, 3, _seedInt + 829);
  const massifRidge = ridged2(x * 0.0012 - 3.4, z * 0.0012 + 1.8, 3, _seedInt + 833);
  const highlandMassifH =
    Math.pow(massifPresence, 1.28) * (105.0 + Math.pow(massifShape * 0.55 + massifRidge * 0.45, 1.15) * 105.0);

  const rangeRoll = fbm2(x * 0.00072 - 1.9, z * 0.00072 + 4.3, 4, _seedInt + 839);
  const rangeCrest = ridged2(x * 0.00058 + 2.1, z * 0.00058 - 3.7, 3, _seedInt + 853);
  const broadMountainH =
    Math.pow(rangePresence, 1.35) * 305.0 +
    rangePresence * Math.pow(rangeRoll * 0.60 + rangeCrest * 0.40, 1.18) * 205.0;

  const glacierTrough =
    (1.0 - smoothstep(0.16, 0.50, ridged2(x * 0.00095 + 6.2, z * 0.00095 - 2.8, 3, _seedInt + 877))) *
    smoothstep(0.26, 0.72, rangePresence);

  const ridgeCapped = Math.min(Math.pow(broadRidge, 1.55), 0.74);
  const broadPlateau = sampleBroadPlateau(x, z);
  return (
    12.5 +
    valleyLow * 16.0 +
    ridgeCapped * 24.0 +
    broadPlateau.height +
    highlandMassifH +
    broadMountainH -
    glacierTrough * 22.0 +
    (medSwell - 0.5) * 10.0 +
    rollingMound
  );
}

/**
 * Pure macro geological elevation (valley + broad glaciated mountain ranges + cell basalt escarpments)
 * BEFORE any river carving or micro hummocks. Used to determine clean, smooth mountain overburden for river caves!
 */
export function sampleMacroHeight(x, z) {
  let h = sampleTerrainBaseElevation(x, z);

  const cx = Math.round(x / CELL_SIZE);
  const cz = Math.round(z / CELL_SIZE);
  const neighbors = getNeighborCells(cx, cz);
  for (let ni = 0; ni < 9; ni++) {
    const f = neighbors[ni];
    if (!f.hasEscarpment) continue;
    const relX = x - f.centerX;
    const relZ = z - f.centerZ;
    const distCell = Math.hypot(relX, relZ);
    const cellMask = 1.0 - smoothstep(420, 760, distCell);
    if (cellMask <= 0.001) continue;

    const curve = sampleEscarpmentCurve(x, z, _seedInt);
    const signedD = relX * f.nx + relZ * f.nz + curve;
    const talusU = clamp((signedD + 86.0) / 88.0, 0, 1);
    const fanRib = (fbm2(x * 0.044, z * 0.044, 3, _seedInt + 209) - 0.5) * 5.2 * talusU * (1.0 - talusU * 0.35);
    const talusH = Math.pow(talusU, 2.3) * (f.cliffHeight * 0.38) + fanRib;

    const lowerTier = smootherstep(-8.0, 13.0, signedD);
    const midTier = smootherstep(10.0, 28.0, signedD);
    const upperTier = smootherstep(24.0, 46.0, signedD);
    const strataBench = Math.sin(lowerTier * Math.PI * 4.0) * 2.1 * lowerTier * (1.0 - lowerTier);
    const mesaRaw = fbm2(x * 0.024, z * 0.024, 3, _seedInt + 227);
    const mesaSteps = (Math.floor(mesaRaw * 5.0) + smoothstep(0.18, 0.82, (mesaRaw * 5.0) % 1)) * 2.2;
    const crownCrag = ridged2(x * 0.036, z * 0.036, 3, _seedInt + 251);
    const plateauHill = (fbm2(x * 0.0055, z * 0.0055, 3, _seedInt + 263) - 0.5) * 14.0 * smoothstep(20, 65, signedD);

    const wallH = f.cliffHeight * 0.62;
    let escarpH =
      talusH +
      lowerTier * (wallH * 0.56) +
      midTier * (wallH * 0.28) +
      upperTier * (wallH * 0.16) +
      strataBench +
      smoothstep(-5.0, 22.0, signedD) * (mesaSteps + (crownCrag - 0.5) * 4.0) +
      plateauHill;

    if (f.waterfall) {
      const wRelX = x - f.waterfall.x;
      const wRelZ = z - f.waterfall.z;
      const alongWf = Math.abs(wRelX * f.tx + wRelZ * f.tz);
      const wfCleft = Math.exp(-Math.pow(alongWf / 12.0, 2)) * smoothstep(-6, 46, signedD) * 12.0;
      const plungeD = Math.hypot(x - f.waterfall.plungeX, z - f.waterfall.plungeZ);
      const plungeBasin = (1.0 - smoothstep(10, 28, plungeD)) * 5.2;
      escarpH -= (wfCleft + plungeBasin);
    }
    h += escarpH * cellMask;
  }

  // Respect glacial lake basins so subterranean river cave overburden stays 100% consistent (no cave roofs over lakes!)
  const lk = sampleLake(x, z, _macroLakeTmp);
  if (lk.lake && lk.shoreMeters > -lk.shoreGrade) {
    if (lk.shoreMeters > 0.0) {
      h = lk.waterY - lk.bedDepth;
    } else {
      const uS = clamp(-lk.shoreMeters / lk.shoreGrade, 0.0, 1.0);
      const hDry = Math.max(h, lk.waterY + smoothstep(0.0, 0.35, uS) * 2.2);
      h = mix(lk.waterY, hDry, smoothstep(0.0, 1.0, uS));
    }
  }
  return h;
}
const _macroLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };

function sampleTrunkOverSlice(bandIdx, zi) {
  const key = ((bandIdx + 256) << 18) ^ (zi + 131072);
  let v = _trunkOverCache.get(key);
  if (v !== undefined) return v;
  const z = zi * 4.0;
  const rx = getTrunkRiverX(z, bandIdx);
  // Suppress subterranean cave overburden near/inside glacial lakes so hills at lake shores never open cave cutouts
  const lk = sampleLake(rx, z, _trunkLakeTmp);
  if (lk.lake && lk.shoreMeters > -lk.shoreGrade * 0.6) {
    v = 0.0;
    if (_trunkOverCache.size > 32768) _trunkOverCache.clear();
    _trunkOverCache.set(key, v);
    return v;
  }
  // 3-point smoothed macro overburden directly along the river centerline -> zero lateral canyon wall artifacts!
  const h0 = sampleMacroHeight(rx, z);
  const hPrev = sampleMacroHeight(getTrunkRiverX(z - 8.0, bandIdx), z - 8.0);
  const hNext = sampleMacroHeight(getTrunkRiverX(z + 8.0, bandIdx), z + 8.0);
  const smoothH = h0 * 0.50 + (hPrev + hNext) * 0.25;
  v = smoothH - getTrunkWaterYAt(rx, z, lk);
  if (lk.lake && lk.shoreMeters > -lk.shoreGrade * 1.4) {
    v *= 1.0 - smoothstep(-lk.shoreGrade * 1.4, -lk.shoreGrade * 0.6, lk.shoreMeters);
  }
  if (_trunkOverCache.size > 32768) _trunkOverCache.clear();
  _trunkOverCache.set(key, v);
  return v;
}

/** Smooth, cached mountain overburden directly along the trunk river centerline at world z. */
export function getTrunkCenterOverburden(z, bandIdx = 0) {
  const zf = z * 0.25;
  const zi = Math.floor(zf);
  const frac = zf - zi;
  return mix(sampleTrunkOverSlice(bandIdx, zi), sampleTrunkOverSlice(bandIdx, zi + 1), frac);
}

function getCellEscarpment(cx, cz) {
  const k = ((cx + 4096) << 13) | (cz + 4096);
  let esc = _escarpCache.get(k);
  if (esc) return esc;

  const h0 = hash2i(cx, cz, _seedInt + 11);
  const h1 = hash2i(cx, cz, _seedInt + 29);
  const h2 = hash2i(cx, cz, _seedInt + 47);
  const h3 = hash2i(cx, cz, _seedInt + 71);
  const h4 = hash2i(cx, cz, _seedInt + 97);

  const originX = cx * CELL_SIZE;
  const originZ = cz * CELL_SIZE;
  const isOriginCell = cx === 0 && cz === 0;

  // Stepped Basalt Escarpment (~76% of all cells; always present near origin valley)
  const hasEscarpment = isOriginCell || h0 > 0.24;
  // Normal (nx, nz) points FROM the mossy valley UP onto the basalt escarpment plateau
  const angle = (h1 - 0.5) * Math.PI * 2.0;
  const nx = Math.cos(angle);
  const nz = Math.sin(angle);
  const tx = -nz; // Tangent along escarpment wall
  const tz = nx;

  // Offset escarpment center slightly to one side so a generous mossy valley lies in front of it
  const centerX = originX + nx * (70 + (h2 - 0.5) * 110) + tx * ((h3 - 0.5) * 140);
  const centerZ = originZ + nz * (70 + (h2 - 0.5) * 110) + tz * ((h3 - 0.5) * 140);
  const cliffHeight = 72 + h4 * 56; // 72m..128m dramatic Icelandic basalt cliff walls

  esc = { hasEscarpment, centerX, centerZ, nx, nz, tx, tz, cliffHeight };
  if (_escarpCache.size > 4096) _escarpCache.clear();
  _escarpCache.set(k, esc);
  return esc;
}

function getNeighborEscarpments(cx, cz) {
  const k = ((cx + 4096) << 13) | (cz + 4096);
  let arr = _escarpNeighCache.get(k);
  if (arr) return arr;
  arr = [];
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      arr.push(getCellEscarpment(cx + dx, cz + dz));
    }
  }
  if (_escarpNeighCache.size > 4096) _escarpNeighCache.clear();
  _escarpNeighCache.set(k, arr);
  return arr;
}

function getNeighborCells(cx, cz) {
  const k = ((cx + 4096) << 13) | (cz + 4096);
  let arr = _neighCache.get(k);
  if (arr) return arr;
  arr = [];
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      arr.push(getCellFeatures(cx + dx, cz + dz));
    }
  }
  _neighCache.set(k, arr);
  return arr;
}

export function getWorldSeed() {
  return _seedStr;
}

/**
 * Compute smooth organic lateral curvature along a cell's escarpment fault line
 * so the cliff edge weaves into natural headlands & recessed amphitheaters.
 */
function sampleEscarpmentCurve(x, z, seedBase) {
  const w = (warpedFbm2(x * 0.0042, z * 0.0042, 0.78, 3, seedBase + 109) - 0.5) * 112.0;
  const r = (ridged2(x * 0.015, z * 0.015, 3, seedBase + 157) - 0.5) * 20.0;
  return w + r;
}

/**
 * Deterministic macro-geology, hydrology, villages & landmarks for an 800m x 800m cell (cx, cz).
 * Purely procedural for ALL seeds — zero hardcoded special-case layouts!
 */
export function getCellFeatures(cx, cz) {
  const key = `${cx},${cz}`;
  let feat = _cellCache.get(key);
  if (feat) return feat;

  const h0 = hash2i(cx, cz, _seedInt + 11);
  const h1 = hash2i(cx, cz, _seedInt + 29);
  const h2 = hash2i(cx, cz, _seedInt + 47);
  const h3 = hash2i(cx, cz, _seedInt + 71);
  const h4 = hash2i(cx, cz, _seedInt + 97);
  const h5 = hash2i(cx, cz, _seedInt + 131);
  const h6 = hash2i(cx, cz, _seedInt + 167);
  const h7 = hash2i(cx, cz, _seedInt + 199);

  const originX = cx * CELL_SIZE;
  const originZ = cz * CELL_SIZE;
  const isOriginCell = cx === 0 && cz === 0;

  const { hasEscarpment, centerX, centerZ, nx, nz, tx, tz, cliffHeight } = getCellEscarpment(cx, cz);

  // 2. Waterfall & Hydrologically Connected Tributary Stream merging seamlessly into the Infinite Trunk River!
  const hasRiver = isOriginCell || h2 > 0.26;
  const hasWaterfall = hasEscarpment && hasRiver && (isOriginCell || h3 > 0.30);

  let waterfall = null;
  const riverPts = [];

  if (hasWaterfall) {
    // Place waterfall notch right on the curved escarpment edge (keep clear of trunk river channel)
    const alongT = (h5 - 0.5) * 160;
    const approxX = centerX + tx * alongT;
    const approxZ = centerZ + tz * alongT;
    const curveOff = sampleEscarpmentCurve(approxX, approxZ, _seedInt);
    const wfX = approxX - nx * curveOff;
    const wfZ = approxZ - nz * curveOff;

    // Valley floor plunge pool directly out in front of the cliff face (-nx, -nz)
    const plungeX = wfX - nx * 24.0;
    const plungeZ = wfZ - nz * 24.0;

    // Never spawn a waterfall if a glacial lake basin has carved away the escarpment cliff or plunge valley
    const _wfLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };
    sampleLake(wfX, wfZ, _wfLakeTmp);
    const wfInLake = _wfLakeTmp.lake !== null && _wfLakeTmp.shoreMeters > -Math.max(48.0, _wfLakeTmp.shoreGrade * 0.55);
    sampleLake(wfX + nx * 18.0, wfZ + nz * 18.0, _wfLakeTmp);
    const crestInLake = _wfLakeTmp.lake !== null && _wfLakeTmp.shoreMeters > -32.0;
    sampleLake(plungeX, plungeZ, _wfLakeTmp);
    const plungeInLake = _wfLakeTmp.lake !== null && _wfLakeTmp.shoreMeters > -18.0;

    if (!wfInLake && !crestInLake && !plungeInLake) {
      waterfall = {
        x: wfX,
        z: wfZ,
        plungeX,
        plungeZ,
        nx: -nx, // Points OUT from cliff toward valley plunge pool
        nz: -nz,
        cliffHeight,
        yaw: Math.atan2(-nx, -nz)
      };

      // Route waterfall outflow tributary DOWNSTREAM (+Z, the same flow direction as every trunk river) and
      // weave it into the nearest trunk. The path is built in trunk-relative coordinates: z advances monotonically,
      // and the lateral offset from the trunk centerline decays smoothly to zero without ever changing sign.
      // => unified flow direction, tributaries never cross the trunk or loop back on themselves, and they
      //    always merge tangent-aligned with the trunk flow.
      const tBand = Math.round(plungeX / TRUNK_SPACING);
      const confLen = 170.0 + h1 * 230.0;
      const startZ = plungeZ;
      const confZ = plungeZ + confLen;
      const off0 = plungeX - getTrunkRiverX(plungeZ, tBand);
      const phase = h7 * 6.283;
      const wobbleCycles = 1.4 + h3 * 1.3;
      const confHalf = getTrunkBaseHalfW(confZ, tBand);
      const startHalf = 4.6 + h5 * 2.6;
      const steps = 40;
      for (let i = 0; i <= steps + 1; i++) {
        const t = Math.min(1.0, i / steps);
        const pz = i <= steps ? startZ + (confZ - startZ) * t : confZ + 22.0;
        // Smooth decay of the lateral offset (zero slope at both ends), modulated by meander wobble (always > 0 => sign preserved)
        const decay = 1.0 - smoothstep(0.0, 1.0, t);
        const wobble = 1.0 + 0.42 * Math.sin(t * 6.283 * wobbleCycles + phase) * Math.sin(Math.PI * Math.min(1.0, t * 1.15));
        const off = i <= steps ? off0 * decay * wobble : 0.0;
        // Short bulge so the stream first peels away from the cliff foot along the waterfall's outward direction
        const exitK = i <= steps ? 16.0 * Math.sin(Math.PI * clamp(t / 0.4, 0.0, 1.0)) : 0.0;
        const rx = getTrunkRiverX(pz, tBand) + off - nx * exitK;
        // Width varies along the stream: narrow near the plunge pool, widening toward the confluence, plus pinch/pool noise
        const grow = smoothstep(0.0, 1.0, t);
        const vary = 0.72 + 0.56 * fbm2(t * 5.5 + h2 * 9.0, h6 * 7.0, 2, _seedInt + 421);
        const rw = mix(startHalf, Math.max(confHalf * 0.82, startHalf + 2.0), grow) * vary;
        const rz = pz - nz * exitK;
        riverPts.push({ x: rx, z: rz, w: rw });
        // Terminate tributary cleanly at the lake shore so it never crosses a glacial lake
        sampleLake(rx, rz, _wfLakeTmp);
        if (_wfLakeTmp.lake && _wfLakeTmp.shoreMeters > 4.0) {
          break;
        }
      }
    }
  }

  let riverMinX = Infinity, riverMaxX = -Infinity, riverMinZ = Infinity, riverMaxZ = -Infinity;
  for (let i = 0; i < riverPts.length; i++) {
    const p = riverPts[i];
    if (p.x < riverMinX) riverMinX = p.x;
    if (p.x > riverMaxX) riverMaxX = p.x;
    if (p.z < riverMinZ) riverMinZ = p.z;
    if (p.z > riverMaxZ) riverMaxZ = p.z;
  }
  const riverPad = 120.0;
  riverMinX -= riverPad;
  riverMaxX += riverPad;
  riverMinZ -= riverPad;
  riverMaxZ += riverPad;

  // Helper: check distance from rivers AND ensure landmarks never spawn underwater inside glacial lakes!
  const riverDistAt = (px, pz) => {
    let bestD = getNearestTrunkDist(px, pz);
    if (riverPts.length >= 2) {
      distToPolyline2D(px, pz, riverPts, _polyTmp);
      if (_polyTmp.dist < bestD) bestD = _polyTmp.dist;
    }
    return bestD;
  };
  const _cellLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };
  const isWetInLake = (px, pz, margin = 16.0) => {
    sampleLake(px, pz, _cellLakeTmp);
    return _cellLakeTmp.lake !== null && _cellLakeTmp.shoreMeters > -margin;
  };

  // 3. Small Icelandic Village (~58% of cells; always spawned in origin cell valley so players can discover it!)
  let village = null;
  const hasVillage = isOriginCell || h5 > 0.42;
  if (hasVillage) {
    // Place village in the scenic valley in front of the cliff, offset safely to one side of the river & dry of any lake
    const vSide = h6 > 0.5 ? -1 : 1; // Opposite side of river drift for natural scenic balance
    let vx = originX - nx * (155 + h3 * 90) + tx * (vSide * (78 + h7 * 75));
    let vz = originZ - nz * (155 + h3 * 90) + tz * (vSide * (78 + h7 * 75));

    // Nudge smoothly away if too close to river channel
    if (riverDistAt(vx, vz) < 42) {
      vx += tx * vSide * 58;
      vz += tz * vSide * 58;
    }
    // If candidate village lands in a glacial lake, try nudging cleanly onto the scenic dry lakeshore!
    if (isWetInLake(vx, vz, 58.0)) {
      const altVx = originX - nx * (155 + h3 * 90) - tx * (vSide * (92 + h7 * 75));
      const altVz = originZ - nz * (155 + h3 * 90) - tz * (vSide * (92 + h7 * 75));
      if (!isWetInLake(altVx, altVz, 54.0)) {
        vx = altVx;
        vz = altVz;
      }
    }

    if (!isWetInLake(vx, vz, 46.0)) {
    const houseCount = 13 + Math.floor(h7 * 5); // 13..17 varied Icelandic buildings + church
    const buildings = [];
    const baseYaw = Math.atan2(nx, nz); // Oriented organically relative to valley & escarpment

    // Iconic Black-Timber Icelandic Church (Búðakirkja style) standing prominently on village eastern rise
    if (!isWetInLake(vx + tx * 34.0 + nx * 12.0, vz + tz * 34.0 + nz * 12.0, 15.0)) {
      buildings.push({
        kind: 'church',
        x: vx + tx * 34.0 + nx * 12.0,
        z: vz + tz * 34.0 + nz * 12.0,
        yaw: baseYaw + Math.PI * 0.5 + (h1 - 0.5) * 0.35,
        radius: 10.5
      });
    }

    // Stately Nordic Country Manor (~18% of villages — rare village estate)
    const hasManor = hash2i(cx, cz, _seedInt + 613) > 0.82;
    const manorPaintIdx = Math.floor(h4 * 4) % 4;
    if (hasManor) {
      const manorCandidates = [
        [vx - tx * 36.0 + nx * 24.0, vz - tz * 36.0 + nz * 24.0, baseYaw + Math.PI + (h2 - 0.5) * 0.28],
        [vx - tx * 40.0 - nx * 24.0, vz - tz * 40.0 - nz * 24.0, baseYaw + (h2 - 0.5) * 0.28],
        [vx + tx * 22.0 + nx * 36.0, vz + tz * 22.0 + nz * 36.0, baseYaw + Math.PI + (h2 - 0.5) * 0.28]
      ];
      for (const [mx, mz, myaw] of manorCandidates) {
        const clear = buildings.every((ex) => Math.hypot(ex.x - mx, ex.z - mz) >= 22.0);
        if (clear && riverDistAt(mx, mz) >= 26 && !isWetInLake(mx, mz, 18.0)) {
          buildings.push({
            kind: 'manor',
            x: mx,
            z: mz,
            yaw: myaw,
            scale: 1.0,
            roofStyle: h3,
            paintIdx: manorPaintIdx,
            hasSmoke: true,
            radius: 12.5
          });
          break;
        }
      }
    }

    // Grand Estate Mansion (~10% of villages — very rare landmark home)
    const hasMansion = hash2i(cx, cz, _seedInt + 641) > 0.90;
    if (hasMansion) {
      const mansionPaintIdx = (manorPaintIdx + 2) % 4;
      const mansionCandidates = [
        [vx + tx * 6.0 + nx * 46.0, vz + tz * 6.0 + nz * 46.0, baseYaw + Math.PI + (h5 - 0.5) * 0.22],
        [vx - tx * 52.0 - nx * 8.0, vz - tz * 52.0 - nz * 8.0, baseYaw + Math.PI * 0.5 + (h5 - 0.5) * 0.22],
        [vx + tx * 52.0 - nx * 12.0, vz + tz * 52.0 - nz * 12.0, baseYaw - Math.PI * 0.5 + (h5 - 0.5) * 0.22]
      ];
      for (const [msx, msz, msyaw] of mansionCandidates) {
        const clear = buildings.every((ex) => Math.hypot(ex.x - msx, ex.z - msz) >= 25.0);
        if (clear && riverDistAt(msx, msz) >= 28 && !isWetInLake(msx, msz, 20.0)) {
          buildings.push({
            kind: 'mansion',
            x: msx,
            z: msz,
            yaw: msyaw,
            scale: 1.0,
            roofStyle: h6,
            paintIdx: mansionPaintIdx,
            hasSmoke: true,
            radius: 15.0
          });
          break;
        }
      }
    }

    // Extended village main lane + intersecting cross-lane meeting at the central well plaza
    const villageLanePts = [
      { x: vx - tx * 64 - nx * 18, z: vz - tz * 64 - nz * 18 },
      { x: vx - tx * 30 - nx * 7,  z: vz - tz * 30 - nz * 7 },
      { x: vx - tx * 2  - nx * 2,  z: vz - tz * 2  - nz * 2 },
      { x: vx + tx * 28 + nx * 2,  z: vz + tz * 28 + nz * 2 },
      { x: vx + tx * 62 + nx * 8,  z: vz + tz * 62 + nz * 8 }
    ];
    const crossLanePts = [
      { x: vx - tx * 6 - nx * 28, z: vz - tz * 6 - nz * 28 },
      { x: vx - tx * 2 - nx * 2,  z: vz - tz * 2 - nz * 2 },
      { x: vx + tx * 4 + nx * 36, z: vz + tz * 4 + nz * 36 }
    ];

    // Central stone well near the lane intersection plaza
    const wellX = vx - tx * 7.5 - nx * 8.5;
    const wellZ = vz - tz * 7.5 - nz * 8.5;
    const well = (!isWetInLake(wellX, wellZ, 12.0) && riverDistAt(wellX, wellZ) >= 20)
      ? { x: wellX, z: wellZ, yaw: baseYaw + (h2 - 0.5) * 0.6 }
      : null;

    for (let b = 0; b < houseCount; b++) {
      // Distribute buildings organically along both sides of the main lane and cross-lane
      const isFrontRow = b % 3 === 0;
      const isCrossWing = b >= houseCount - 3;
      const along = isCrossWing
        ? ((b - (houseCount - 2)) * 16.0 + (hash2i(cx * 17 + b, cz, _seedInt + 401) - 0.5) * 8.0)
        : (((b / Math.max(houseCount - 1, 1)) - 0.5) * 116.0 + (hash2i(cx * 17 + b, cz, _seedInt + 401) - 0.5) * 10.0);
      const depth = isCrossWing
        ? (22.0 + hash2i(b, cz * 19, _seedInt + 419) * 18.0)
        : (isFrontRow
          ? (-18.0 - hash2i(b, cz * 19, _seedInt + 419) * 16.0)
          : (9.0 + hash2i(cx, b * 23, _seedInt + 421) * 26.0));
      const bx = vx + tx * along + nx * depth;
      const bz = vz + tz * along + nz * depth;

      let overlap = false;
      for (const ex of buildings) {
        const minSep = ex.radius ? Math.max(16.5, ex.radius + 9.2) : 16.5;
        if (Math.hypot(ex.x - bx, ex.z - bz) < minSep) {
          overlap = true;
          break;
        }
      }
      if (well && Math.hypot(well.x - bx, well.z - bz) < 11.5) overlap = true;
      if (overlap || riverDistAt(bx, bz) < 22 || isWetInLake(bx, bz, 15.0)) continue;

      const styleR = hash2i(cx + b * 7, cz + b * 13, _seedInt + 439);
      let kind;
      if (isFrontRow && b < 4) {
        kind = styleR < 0.5 ? 'weathered_barn' : 'storehouse';
      } else if (styleR < 0.34) {
        kind = 'turf_cottage';
      } else if (styleR < 0.64) {
        kind = 'nordic_house';
      } else if (styleR < 0.80) {
        kind = 'weathered_barn';
      } else if (styleR < 0.91) {
        kind = 'smithy';
      } else {
        kind = 'storehouse';
      }

      const roofStyle = hash2i(b, cx * 19 + cz * 23, _seedInt + 467);
      const paintIdx = Math.floor(hash2i(b * 11, cx + cz * 7, _seedInt + 479) * 4) % 4;
      const faceYaw = isFrontRow ? baseYaw : baseYaw + Math.PI;
      buildings.push({
        kind,
        x: bx,
        z: bz,
        yaw: faceYaw + (hash2i(b, cx, _seedInt + 491) - 0.5) * 0.52,
        scale: 0.95 + hash2i(cz, b, _seedInt + 509) * 0.20,
        roofStyle,
        paintIdx,
        hasSmoke: (kind === 'turf_cottage' || kind === 'nordic_house' || kind === 'smithy') && b < 9,
        radius: kind === 'nordic_house' ? 8.6 : 7.8
      });
    }

    // Subtle rustic dark-iron yard lanterns along main lane, cross-lane & well plaza
    const lamps = [];
    for (let l = 0; l < villageLanePts.length; l++) {
      const pt = villageLanePts[l];
      if (!isWetInLake(pt.x + nx * 3.8, pt.z + nz * 3.8, 10.0)) {
        lamps.push({ x: pt.x + nx * 3.8, z: pt.z + nz * 3.8 });
      }
    }
    if (!isWetInLake(crossLanePts[2].x - tx * 3.2, crossLanePts[2].z - tz * 3.2, 10.0)) {
      lamps.push({ x: crossLanePts[2].x - tx * 3.2, z: crossLanePts[2].z - tz * 3.2 });
    }

    if (buildings.length > 0) {
      village = {
        x: vx,
        z: vz,
        radius: 86.0,
        yaw: baseYaw,
        tx,
        tz,
        nx,
        nz,
        well,
        lanePts: villageLanePts,
        crossLanePts,
        buildings,
        lamps
      };
    }
    }
  }

  // 4. Bridges Research Outpost Dome + Trail Guide Beacons (always present in origin cell, ~48% of other cells)
  const outposts = [];
  const beacons = [];
  if (h0 > 0.52 || isOriginCell) {
    const oSide = h6 > 0.5 ? 1 : -1;
    let ox = originX - nx * (190 + h4 * 75) + tx * (oSide * (125 + h2 * 65));
    let oz = originZ - nz * (190 + h4 * 75) + tz * (oSide * (125 + h2 * 65));
    if (village && Math.hypot(ox - village.x, oz - village.z) < 95) {
      ox += tx * oSide * 90;
      oz += tz * oSide * 90;
    }
    if (isOriginCell && (riverDistAt(ox, oz) <= 26 || getNearestTrunkDist(ox, oz) <= 26 || isWetInLake(ox, oz, 30.0))) {
      for (let step = 1; step <= 6; step++) {
        const candX = originX - nx * (160 + step * 32) + tx * (oSide * (110 + step * 25));
        const candZ = originZ - nz * (160 + step * 32) + tz * (oSide * (110 + step * 25));
        if (riverDistAt(candX, candZ) > 26 && getNearestTrunkDist(candX, candZ) > 26 && !isWetInLake(candX, candZ, 30.0)) {
          ox = candX;
          oz = candZ;
          break;
        }
      }
    }
    if (isOriginCell || (riverDistAt(ox, oz) > 26 && getNearestTrunkDist(ox, oz) > 26 && !isWetInLake(ox, oz, 30.0))) {
      outposts.push({ x: ox, z: oz, yaw: h1 * Math.PI * 2 });
      for (let b = 1; b <= 5; b++) {
        const bx = ox - tx * oSide * b * 28 + nx * Math.sin(b * 0.7) * 10;
        const bz = oz - tz * oSide * b * 28 + nz * Math.sin(b * 0.7) * 10;
        if (riverDistAt(bx, bz) > 16 && !isWetInLake(bx, bz, 12.0)) {
          beacons.push({ x: bx, z: bz, kind: b === 3 ? 'amber' : 'cyan' });
        }
      }
    }
  }

  // 4b. Monumental Nordic Basalt Fortress Castle Keep (rare regional stronghold: ~12% of cells)
  const castles = [];
  const hasCastle = hash2i(cx, cz, _seedInt + 677) > 0.88;
  if (hasCastle) {
    const cSide = h6 > 0.5 ? -1 : 1;
    const castleCandidates = [
      [originX - nx * (132 + h4 * 62) + tx * (cSide * (145 + h5 * 45)), originZ - nz * (132 + h4 * 62) + tz * (cSide * (145 + h5 * 45))],
      [originX - nx * (225 + h3 * 55) - tx * (cSide * (120 + h1 * 45)), originZ - nz * (225 + h3 * 55) - tz * (cSide * (120 + h1 * 45))],
      [originX - nx * 165 + tx * (cSide * 195), originZ - nz * 165 + tz * (cSide * 195)],
      [originX - nx * 245 + tx * (cSide * 55), originZ - nz * 245 + tz * (cSide * 55)]
    ];
    for (let rad = 115; rad <= 265; rad += 35) {
      for (let ai = 0; ai < 8; ai++) {
        const ang = (ai / 8) * Math.PI * 2 + h1;
        castleCandidates.push([originX + Math.cos(ang) * rad, originZ + Math.sin(ang) * rad]);
      }
    }
    for (const [kx, kz] of castleCandidates) {
      const clearVillage = !village || Math.hypot(kx - village.x, kz - village.z) >= 108;
      const clearOutpost = outposts.every((op) => Math.hypot(kx - op.x, kz - op.z) >= 78);
      if (clearVillage && clearOutpost && riverDistAt(kx, kz) > 34 && getNearestTrunkDist(kx, kz) > 34 && !isWetInLake(kx, kz, 34.0)) {
        const kyaw = Math.atan2(nx, nz) + Math.PI + (h7 - 0.5) * 0.55;
        castles.push({ x: kx, z: kz, yaw: kyaw, scale: 1.0, radius: 32.0 });
        break;
      }
    }
  }

  // 5. Weathered Rusted Hydro-Relay / Weather Station (~62% of cells, often perched on a mossy knoll near river)
  const relays = [];
  if (isOriginCell || h1 > 0.38) {
    const rSide = h6 > 0.5 ? 1 : -1;
    let rx = originX - nx * (95 + h7 * 75) + tx * (rSide * (70 + h3 * 70));
    let rz = originZ - nz * (95 + h7 * 75) + tz * (rSide * (70 + h3 * 70));
    if (riverDistAt(rx, rz) < 20) {
      rx += tx * rSide * 28;
      rz += tz * rSide * 28;
    }
    if ((!village || Math.hypot(rx - village.x, rz - village.z) > 48) && !isWetInLake(rx, rz, 18.0)) {
      relays.push({ x: rx, z: rz, yaw: h4 * Math.PI * 2 });
    }
  }

  // 6. Geothermal Hot Springs (steaming milky-turquoise pools with sinter crust) & Fumaroles
  const hotSprings = [];
  const fumaroles = [];
  if (h4 > 0.32 || isOriginCell) {
    const hsCount = 1 + (h7 > 0.65 ? 1 : 0);
    for (let i = 0; i < hsCount; i++) {
      const hsx = originX - nx * (115 + hash2i(cx + i, cz, _seedInt + 601) * 145) + tx * ((hash2i(cx, cz + i, _seedInt + 617) - 0.5) * 320);
      const hsz = originZ - nz * (115 + hash2i(cx + i, cz, _seedInt + 601) * 145) + tz * ((hash2i(cx, cz + i, _seedInt + 617) - 0.5) * 320);
      if (
        riverDistAt(hsx, hsz) > 24 &&
        getNearestTrunkDist(hsx, hsz) > 24 &&
        (!village || Math.hypot(hsx - village.x, hsz - village.z) > 52) &&
        outposts.every((op) => Math.hypot(hsx - op.x, hsz - op.z) > 45) &&
        !isWetInLake(hsx, hsz, 22.0)
      ) {
        const hsRad = 5.5 + hash2i(i, cx, _seedInt + 641) * 4.5;
        const hC = sampleTerrainBaseElevation(hsx, hsz);
        const hN = sampleTerrainBaseElevation(hsx, hsz + hsRad * 2.2);
        const hS = sampleTerrainBaseElevation(hsx, hsz - hsRad * 2.2);
        const hE = sampleTerrainBaseElevation(hsx + hsRad * 2.2, hsz);
        const hW = sampleTerrainBaseElevation(hsx - hsRad * 2.2, hsz);
        const relief = Math.max(hC, hN, hS, hE, hW) - Math.min(hC, hN, hS, hE, hW);
        if (relief < 4.5) {
          hotSprings.push({ x: hsx, z: hsz, radius: hsRad });
        }
      }
    }
  }
  if (isOriginCell || h3 > 0.30) {
    const count = isOriginCell ? 5 : (2 + Math.floor(h2 * 4));
    for (let i = 0; i < count; i++) {
      const fx = originX - nx * (85 + hash2i(cx + i, cz, _seedInt + 313) * 195) + tx * ((hash2i(cx, cz + i, _seedInt + 521) - 0.5) * 360);
      const fz = originZ - nz * (85 + hash2i(cx + i, cz, _seedInt + 313) * 195) + tz * ((hash2i(cx, cz + i, _seedInt + 521) - 0.5) * 360);
      if (riverDistAt(fx, fz) > 16 && !isWetInLake(fx, fz, 14.0)) fumaroles.push({ x: fx, z: fz });
    }
  }

  // 7. Hexagonal Basalt Column Clusters (iconic Svartifoss/Reynisdrangar volcanic organ pipes!)
  const basaltColumns = [];
  if (hasEscarpment) {
    const colCount = 3 + Math.floor(h5 * 3);
    for (let i = 0; i < colCount; i++) {
      const along = (hash2i(cx * 17 + i, cz * 29, _seedInt + 701) - 0.5) * 320;
      const ax = centerX + tx * along;
      const az = centerZ + tz * along;
      const cOff = sampleEscarpmentCurve(ax, az, _seedInt);
      // Nestled right at the rocky foot of the escarpment talus
      const bx = ax - nx * (cOff + 34 + hash2i(i, cx, _seedInt + 719) * 28);
      const bz = az - nz * (cOff + 34 + hash2i(i, cx, _seedInt + 719) * 28);
      if (riverDistAt(bx, bz) > 18 && (!village || Math.hypot(bx - village.x, bz - village.z) > 45) && !isWetInLake(bx, bz, 10.0)) {
        basaltColumns.push({
          x: bx,
          z: bz,
          scale: 0.85 + hash2i(cz, i, _seedInt + 733) * 0.75,
          seed: cx * 97 + cz * 53 + i * 19
        });
      }
    }
  }

  // 8. Natural Winding Footpath linking Village -> River Crossing / Valley Trail -> Outpost
  const pathPts = [];
  const bridges = [];
  const cairns = [];

  if (village) {
    const targetX = outposts.length > 0 ? outposts[0].x : (waterfall ? waterfall.plungeX - nx * 95 : village.x + tx * 160);
    const targetZ = outposts.length > 0 ? outposts[0].z : (waterfall ? waterfall.plungeZ - nz * 95 : village.z + tz * 160);
    const dx = targetX - village.x;
    const dz = targetZ - village.z;
    const len = Math.hypot(dx, dz) || 1;
    const pnx = -dz / len;
    const pnz = dx / len;
    for (let i = 0; i <= 7; i++) {
      const f = i / 7;
      const sway = Math.sin(f * Math.PI * 1.8 + h0 * 3.0) * 16.0 * Math.sin(f * Math.PI);
      const px = mix(village.x, targetX, f) + pnx * sway;
      const pz = mix(village.z, targetZ, f) + pnz * sway;
      pathPts.push({ x: px, z: pz });
    }

    // Place a weathered timber footbridge if the river passes within walkable distance of the village
    if (riverPts.length >= 4) {
      const midIdx = Math.min(Math.floor(riverPts.length * 0.4), riverPts.length - 2);
      const ra = riverPts[midIdx];
      const rb = riverPts[midIdx + 1];
      const mx = (ra.x + rb.x) * 0.5;
      const mz = (ra.z + rb.z) * 0.5;
      const rtx = rb.x - ra.x;
      const rtz = rb.z - ra.z;
      // Span perpendicular (across) the river channel rather than along its flow tangent
      const crossYaw = Math.atan2(-rtz, rtx);
      if (!isWetInLake(mx, mz, 14.0)) {
        bridges.push({ x: mx, z: mz, yaw: crossYaw, span: Math.max(28.0, (ra.w + rb.w) * 1.45 + 10.0) });
      }
    }

    // Traditional stacked basalt stone traveler cairns (vörður) along trail
    for (let c = 1; c <= 4; c++) {
      const pt = pathPts[Math.min(c * 2 - 1, pathPts.length - 1)];
      if (pt && riverDistAt(pt.x, pt.z) > 16 && !isWetInLake(pt.x, pt.z, 12.0)) {
        cairns.push({
          x: pt.x + pnx * (c % 2 === 0 ? 3.5 : -3.5),
          z: pt.z + pnz * (c % 2 === 0 ? 3.5 : -3.5),
          seed: cx * 41 + cz * 73 + c * 17
        });
      }
    }
  } else {
    // Wilderness trail cairns even in uninhabited highland cells
    for (let c = 0; c < 3; c++) {
      const cxp = originX - nx * (120 + c * 55) + tx * ((hash2i(cx + c, cz, _seedInt + 811) - 0.5) * 220);
      const czp = originZ - nz * (120 + c * 55) + tz * ((hash2i(cx, cz + c, _seedInt + 827) - 0.5) * 220);
      if (riverDistAt(cxp, czp) > 18 && !isWetInLake(cxp, czp, 12.0)) {
        cairns.push({ x: cxp, z: czp, seed: cx * 31 + cz * 67 + c * 23 });
      }
    }
  }

  // 9. Procedural Orographic Cliff-Clinging Mist Banks along the cell's basalt escarpment crest
  const cliffMist = [];
  if (hasEscarpment) {
    const mistCount = 6;
    for (let m = 0; m < mistCount; m++) {
      const along = ((m / (mistCount - 1)) - 0.5) * 440;
      const ax = centerX + tx * along;
      const az = centerZ + tz * along;
      const cOff = sampleEscarpmentCurve(ax, az, _seedInt);
      const mx = ax - nx * (cOff + 14.0);
      const mz = az - nz * (cOff + 14.0);
      cliffMist.push({
        x: mx,
        z: mz,
        yOffset: cliffHeight * (0.72 + hash2i(m, cx * 13 + cz * 19, _seedInt + 907) * 0.24),
        sx: 78 + hash2i(m, 1, _seedInt + 911) * 68,
        sy: 26 + hash2i(m, 2, _seedInt + 911) * 16,
        op: 0.28 + hash2i(m, 3, _seedInt + 911) * 0.14
      });
    }
  }

  feat = {
    cx,
    cz,
    hasEscarpment,
    nx,
    nz,
    tx,
    tz,
    centerX,
    centerZ,
    cliffHeight,
    hasRiver,
    riverPts,
    riverMinX,
    riverMaxX,
    riverMinZ,
    riverMaxZ,
    waterfall,
    village,
    outposts,
    castles,
    relays,
    beacons,
    hotSprings,
    fumaroles,
    basaltColumns,
    bridges,
    cairns,
    pathPts,
    cliffMist
  };
  _cellCache.set(key, feat);
  return feat;
}

// ============================================================================
// UNIFIED PROCEDURAL CAVES: SUBTERRANEAN RIVER TUNNELS + NATURAL TERRAIN CAVES
// ============================================================================

const RIVER_CAVE_BLOCK = 3200.0;
const RIVER_CAVE_PAD = 1920.0;
const RIVER_CAVE_SLICE = 8.0;
const RIVER_PORTAL_RX = 11.8;
const RIVER_PORTAL_RY = 9.0;

const _rcLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };

/**
 * Evaluate canonical river-cave cross-section (walkable side ledges + shallow wading river channel).
 */
export function evalRiverCaveProfile(z, bandIdx, latOffset, waterY, dIntoSpan = 20.0) {
  const portalLock = smoothstep(2.0, 18.0, dIntoSpan);
  const rxVar = (fbm2(z * 0.024 + bandIdx * 3.7, 4.3, 2, _seedInt + 1601) - 0.5) * 2.4;
  const ryVar = (fbm2(z * 0.021 - bandIdx * 2.9, 8.7, 2, _seedInt + 1607) - 0.5) * 2.6;
  const rx = RIVER_PORTAL_RX + rxVar * portalLock;
  const ry = RIVER_PORTAL_RY + ryVar * portalLock;

  const absLat = Math.abs(latOffset);
  const chanHalf = 8.1;
  let floorY;
  if (absLat <= chanHalf) {
    const u = absLat / chanHalf;
    floorY = mix(waterY - 0.86, waterY + 0.05, u * u);
  } else {
    const ledgeU = clamp((absLat - chanHalf) / Math.max(rx - chanHalf, 1.0), 0.0, 1.0);
    floorY = waterY + 0.05 + 0.60 * smoothstep(0.0, 1.0, ledgeU);
  }
  const archU = clamp(absLat / rx, 0.0, 0.998);
  const ceilingY = waterY + ry * Math.sqrt(Math.max(0.0, 1.0 - archU * archU));
  return { rx, ry, chanHalf, floorY, ceilingY };
}

function getRiverCavesInBlock(bandIdx, blockIdx) {
  const key = `${bandIdx},${blockIdx}`;
  const cached = _riverCaveBlockCache.get(key);
  if (cached) return cached;

  const bStart = blockIdx * RIVER_CAVE_BLOCK;
  const bEnd = bStart + RIVER_CAVE_BLOCK;
  const ziStart = Math.floor((bStart - RIVER_CAVE_PAD) / RIVER_CAVE_SLICE);
  const ziEnd = Math.ceil((bEnd + RIVER_CAVE_PAD) / RIVER_CAVE_SLICE);

  const rawSpans = [];
  let inSpan = false;
  let s0 = 0;
  let maxOver = 0;

  for (let zi = ziStart; zi <= ziEnd; zi++) {
    const z = zi * RIVER_CAVE_SLICE;
    const over = getTrunkCenterOverburden(z, bandIdx);
    if (over >= 16.2) {
      if (!inSpan) {
        inSpan = true;
        s0 = zi;
        maxOver = over;
      } else if (over > maxOver) {
        maxOver = over;
      }
    } else if (inSpan) {
      inSpan = false;
      rawSpans.push({ zi0: s0, zi1: zi - 1, maxOver });
    }
  }
  if (inSpan) rawSpans.push({ zi0: s0, zi1: ziEnd, maxOver });

  // Merge spans separated by <= 32m so narrow saddle dips never create awkward thin bridges
  const merged = [];
  for (let i = 0; i < rawSpans.length; i++) {
    const cur = rawSpans[i];
    if (merged.length > 0 && cur.zi0 - merged[merged.length - 1].zi1 <= 4) {
      const prev = merged[merged.length - 1];
      prev.zi1 = cur.zi1;
      prev.maxOver = Math.max(prev.maxOver, cur.maxOver);
    } else {
      merged.push({ zi0: cur.zi0, zi1: cur.zi1, maxOver: cur.maxOver });
    }
  }

  const out = [];
  for (let i = 0; i < merged.length; i++) {
    const sp = merged[i];
    const z0 = sp.zi0 * RIVER_CAVE_SLICE;
    const z1 = sp.zi1 * RIVER_CAVE_SLICE;
    if (z1 - z0 < 32.0 || sp.maxOver < 20.5) continue;

    const midZ = 0.5 * (z0 + z1);
    if (Math.floor(midZ / RIVER_CAVE_BLOCK) !== blockIdx) continue;

    const rx0 = getTrunkRiverX(z0, bandIdx);
    const rx1 = getTrunkRiverX(z1, bandIdx);
    sampleLake(rx0, z0, _rcLakeTmp);
    if (_rcLakeTmp.lake && _rcLakeTmp.shoreMeters > -40.0) continue;
    sampleLake(rx1, z1, _rcLakeTmp);
    if (_rcLakeTmp.lake && _rcLakeTmp.shoreMeters > -40.0) continue;

    const s0Slope = (getTrunkRiverX(z0 + 4.0, bandIdx) - getTrunkRiverX(z0 - 4.0, bandIdx)) * 0.125;
    const inv0 = 1.0 / Math.hypot(1.0, s0Slope);
    const s1Slope = (getTrunkRiverX(z1 + 4.0, bandIdx) - getTrunkRiverX(z1 - 4.0, bandIdx)) * 0.125;
    const inv1 = 1.0 / Math.hypot(1.0, s1Slope);

    const wY0 = getTrunkWaterYAt(rx0, z0);
    const wY1 = getTrunkWaterYAt(rx1, z1);

    let minX = Math.min(rx0, rx1);
    let maxX = Math.max(rx0, rx1);
    for (let z = z0; z <= z1; z += RIVER_CAVE_SLICE) {
      const rx = getTrunkRiverX(z, bandIdx);
      if (rx < minX) minX = rx;
      if (rx > maxX) maxX = rx;
    }
    const padX = RIVER_PORTAL_RX + 16.0;

    out.push({
      id: `rc_${bandIdx}_${sp.zi0}`,
      kind: 'river',
      bandIdx,
      z0,
      z1,
      minX: minX - padX,
      maxX: maxX + padX,
      minZ: z0 - 6.0,
      maxZ: z1 + 6.0,
      length: z1 - z0,
      archRx: RIVER_PORTAL_RX,
      archRy: RIVER_PORTAL_RY,
      portals: [
        {
          x: rx0, y: wY0, z: z0,
          inX: s0Slope * inv0, inZ: inv0,
          rx: RIVER_PORTAL_RX, ry: RIVER_PORTAL_RY,
          isRiver: true
        },
        {
          x: rx1, y: wY1, z: z1,
          inX: -s1Slope * inv1, inZ: -inv1,
          rx: RIVER_PORTAL_RX, ry: RIVER_PORTAL_RY,
          isRiver: true
        }
      ]
    });
  }

  if (_riverCaveBlockCache.size > 2048) _riverCaveBlockCache.clear();
  _riverCaveBlockCache.set(key, out);
  return out;
}

/** Return all canonical river caves on `bandIdx` overlapping `[zMin, zMax]`. */
export function getRiverCavesInZRange(bandIdx, zMin, zMax) {
  const b0 = Math.floor((zMin - RIVER_CAVE_PAD) / RIVER_CAVE_BLOCK);
  const b1 = Math.floor((zMax + RIVER_CAVE_PAD) / RIVER_CAVE_BLOCK);
  const res = [];
  for (let b = b0; b <= b1; b++) {
    const list = getRiverCavesInBlock(bandIdx, b);
    for (let i = 0; i < list.length; i++) {
      const rc = list[i];
      if (rc.z1 >= zMin && rc.z0 <= zMax) res.push(rc);
    }
  }
  return res;
}

/**
 * Exact perpendicular signed distance into a canonical River Cave `rc` at world `(x, z)`.
 * Near portals `z0` and `z1`, projects onto the true river-tangent portal plane `(inX, inZ)`
 * so meandering river bends (up to 50 deg!) never skew the cliff headwall diagonally across the portal!
 */
export function evalRiverCaveIntoDist(rc, x, z) {
  if (!rc) return -999.0;
  const p0 = rc.portals[0];
  const p1 = rc.portals[1];
  const d0 = (x - p0.x) * p0.inX + (z - p0.z) * p0.inZ;
  const d1 = (x - p1.x) * p1.inX + (z - p1.z) * p1.inZ;
  if (z <= rc.z0 + 28.0 && d0 < d1) return d0;
  if (z >= rc.z1 - 28.0 && d1 <= d0) return d1;
  return Math.min(d0, d1, z - rc.z0, rc.z1 - z);
}

export function getNearestRiverCaveForBand(bandIdx, z) {
  const b0 = Math.floor(z / RIVER_CAVE_BLOCK);
  let best = null;
  let bestDist = 1e9;
  for (let db = -1; db <= 1; db++) {
    const list = getRiverCavesInBlock(bandIdx, b0 + db);
    for (let i = 0; i < list.length; i++) {
      const rc = list[i];
      if (z >= rc.z0 && z <= rc.z1) return rc;
      const d = z < rc.z0 ? rc.z0 - z : z - rc.z1;
      if (d < bestDist) {
        bestDist = d;
        best = rc;
      }
    }
  }
  return best;
}

/**
 * Deterministic natural terrain caves (shallow cliff grottos, winding basalt lava tubes,
 * and deep chambered subterranean caverns) for an 800m x 800m cell (cx, cz).
 */
export function getCellCaves(cx, cz) {
  const key = `${cx},${cz}`;
  const cached = _caveCellCache.get(key);
  if (cached) return cached;

  const f = getCellFeatures(cx, cz);
  const ox = cx * CELL_SIZE;
  const oz = cz * CELL_SIZE;
  const isNearOrigin = Math.abs(cx) <= 1 && Math.abs(cz) <= 1;
  const cellRoll = hash2i(cx * 13 + 5, cz * 17 - 3, _seedInt + 1701);
  const targetCount = isNearOrigin ? 3 : (1 + Math.floor(cellRoll * 3.4)); // 1..4 natural caves per cell
  const caves = [];
  const volc = getVolcanoSpec();
  const _cLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };
  const _cPolyTmp = { dist: 0, tx: 0, tz: 1, t: 0 };

  for (let slot = 0; slot < 40 && caves.length < targetCount; slot++) {
    const hA = hash2i(cx * 31 + slot, cz * 19 - slot * 3, _seedInt + 1709);
    const hB = hash2i(cx * 23 - slot * 5, cz * 37 + slot, _seedInt + 1721);
    const hC = hash2i(slot * 17 + cx, cz * 29 + slot * 7, _seedInt + 1733);
    const hD = hash2i(slot * 11 - cz, cx * 41 + slot * 13, _seedInt + 1741);
    const hE = hash2i(cx + slot * 23, cz - slot * 19, _seedInt + 1747);

    let px, pz;
    if (f.hasEscarpment && slot < 12) {
      // Target the natural stepped basalt escarpment toe / lower cliff face
      const along = (hA - 0.5) * 620.0;
      const baseX = f.centerX + f.tx * along;
      const baseZ = f.centerZ + f.tz * along;
      const curveOff = sampleEscarpmentCurve(baseX, baseZ, _seedInt);
      const toeShift = -14.0 + hB * 20.0;
      px = baseX + f.nx * (toeShift - curveOff);
      pz = baseZ + f.nz * (toeShift - curveOff);
    } else {
      // Sample natural highland massifs, ridges, volcano outer flanks & plateau rims
      px = ox + (hA - 0.5) * 670.0;
      pz = oz + (hB - 0.5) * 670.0;
    }

    // Keep portal safely inside cell interior (60m margin => adjacent cells never collide >= 120m!)
    if (Math.abs(px - ox) > CELL_SIZE * 0.5 - 60.0 || Math.abs(pz - oz) > CELL_SIZE * 0.5 - 60.0) continue;

    // Spacing between cave mouths in the same cell
    let tooClose = false;
    for (let ci = 0; ci < caves.length; ci++) {
      if (Math.hypot(px - caves[ci].px, pz - caves[ci].pz) < 115.0) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    // Measure local macro uphill gradient -> cave bores naturally straight into the rising cliff/hillside!
    const gStep = 9.0;
    let hE1 = sampleMacroHeight(px + gStep, pz);
    let hW1 = sampleMacroHeight(px - gStep, pz);
    let hN1 = sampleMacroHeight(px, pz + gStep);
    let hS1 = sampleMacroHeight(px, pz - gStep);
    let gx = (hE1 - hW1) / (2.0 * gStep);
    let gz = (hN1 - hS1) / (2.0 * gStep);
    let gradMag = Math.hypot(gx, gz);
    if (gradMag < 0.25) continue;

    let inX = gx / gradMag;
    let inZ = gz / gradMag;

    // Walk downhill along (-inX, -inZ) so the cave portal snaps naturally to the CONCAVE CLIFF TOE
    // where the walkable valley floor meets the rising cliff wall (never perched halfway up a steep slope!)
    for (let step = 0; step < 12; step++) {
      const hCur = sampleMacroHeight(px, pz);
      const hDown = sampleMacroHeight(px - inX * 10.0, pz - inZ * 10.0);
      const hUp = sampleMacroHeight(px + inX * 16.0, pz + inZ * 16.0);
      if (hCur - hDown <= 2.4 || hUp - hCur < 8.5) break;
      px -= inX * 5.0;
      pz -= inZ * 5.0;
    }

    if (Math.abs(px - ox) > CELL_SIZE * 0.5 - 60.0 || Math.abs(pz - oz) > CELL_SIZE * 0.5 - 60.0) continue;
    for (let ci = 0; ci < caves.length; ci++) {
      if (Math.hypot(px - caves[ci].px, pz - caves[ci].pz) < 115.0) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    // Re-align inward axis with the rising cliff face right ahead of the toe
    hE1 = sampleMacroHeight(px + inX * 6.0 + gStep, pz + inZ * 6.0);
    hW1 = sampleMacroHeight(px + inX * 6.0 - gStep, pz + inZ * 6.0);
    hN1 = sampleMacroHeight(px + inX * 6.0, pz + inZ * 6.0 + gStep);
    hS1 = sampleMacroHeight(px + inX * 6.0, pz + inZ * 6.0 - gStep);
    gx = (hE1 - hW1) / (2.0 * gStep);
    gz = (hN1 - hS1) / (2.0 * gStep);
    gradMag = Math.hypot(gx, gz);
    if (gradMag < 0.24) continue;
    inX = gx / gradMag;
    inZ = gz / gradMag;

    const floorY0 = sampleMacroHeight(px - inX * 3.5, pz - inZ * 3.5);
    const hValleyFront = sampleMacroHeight(px - inX * 14.0, pz - inZ * 14.0);
    // Ensure slope in front is naturally walkable (no sheer drop-off cliff below the cave mouth!)
    if (floorY0 - hValleyFront > 7.4 || hValleyFront - floorY0 > 3.2) continue;

    // Hydrological & landmark clearances
    sampleLake(px, pz, _cLakeTmp);
    if (_cLakeTmp.lake && (_cLakeTmp.shoreMeters > -28.0 || floorY0 < _cLakeTmp.waterY + 2.6)) continue;
    sampleLake(px - inX * 16.0, pz - inZ * 16.0, _cLakeTmp);
    if (_cLakeTmp.lake && _cLakeTmp.shoreMeters > -18.0) continue;

    if (getNearestTrunkDist(px, pz) < 44.0) continue;
    if (getNearestTrunkDist(px - inX * 14.0, pz - inZ * 14.0) < 34.0) continue;
    if (f.riverPts && f.riverPts.length >= 2) {
      distToPolyline2D(px, pz, f.riverPts, _cPolyTmp);
      if (_cPolyTmp.dist < 30.0) continue;
    }
    if (f.waterfall && Math.hypot(px - f.waterfall.x, pz - f.waterfall.z) < 48.0) continue;
    if (f.village) {
      if (Math.hypot(px - f.village.x, pz - f.village.z) < 92.0) continue;
      let hitBld = false;
      for (let bi = 0; bi < f.village.buildings.length; bi++) {
        if (Math.hypot(px - f.village.buildings[bi].x, pz - f.village.buildings[bi].z) < 34.0) {
          hitBld = true;
          break;
        }
      }
      if (hitBld) continue;
    }
    let hitLandmark = false;
    for (let oi = 0; oi < f.outposts.length; oi++) {
      if (Math.hypot(px - f.outposts[oi].x, pz - f.outposts[oi].z) < 58.0) hitLandmark = true;
    }
    if (f.castles) {
      for (let ci = 0; ci < f.castles.length; ci++) {
        if (Math.hypot(px - f.castles[ci].x, pz - f.castles[ci].z) < 76.0) hitLandmark = true;
      }
    }
    for (let hi = 0; hi < f.hotSprings.length; hi++) {
      if (Math.hypot(px - f.hotSprings[hi].x, pz - f.hotSprings[hi].z) < f.hotSprings[hi].radius + 32.0) hitLandmark = true;
    }
    if (hitLandmark) continue;
    if (Math.hypot(px - volc.x, pz - volc.z) < volc.craterR * 2.3) continue;

    // Choose varied natural size & depth class (shallow grotto, medium lava tube, or deep cavern)
    const tierPick = (caves.length === 0 && isNearOrigin)
      ? (0.45 + hC * 0.54) // Guarantee a medium/large impressive cave first near spawn
      : ((hC * 0.68 + (caves.length * 0.37)) % 1.0);

    let sizeClass, rx0, ry0, targetLen;
    if (tierPick < 0.34) {
      sizeClass = 'small';
      rx0 = 2.9 + hD * 1.5;      // 5.8m..8.8m wide grotto
      ry0 = 2.7 + hE * 1.1;      // 2.7m..3.8m tall
      targetLen = 15.0 + hC * 15.0; // 15m..30m deep
    } else if (tierPick < 0.74) {
      sizeClass = 'medium';
      rx0 = 4.5 + hD * 2.2;      // 9.0m..13.4m wide lava tube
      ry0 = 3.8 + hE * 1.8;      // 3.8m..5.6m tall
      targetLen = 36.0 + hC * 42.0; // 36m..78m deep
    } else {
      sizeClass = 'large';
      rx0 = 6.8 + hD * 3.4;      // 13.6m..20.4m wide volcanic cavern
      ry0 = 5.5 + hE * 3.3;      // 5.5m..8.8m tall
      targetLen = 82.0 + hC * 82.0; // 82m..164m deep
    }

    // Verify natural rock mass rises steeply right behind the cliff toe so no boxy artificial mound is ever needed!
    const hCheck12 = sampleMacroHeight(px + inX * 12.0, pz + inZ * 12.0);
    const hCheck24 = sampleMacroHeight(px + inX * Math.min(24.0, targetLen), pz + inZ * Math.min(24.0, targetLen));
    const availH = Math.min(hCheck12 + 1.8, hCheck24 - 1.5) - floorY0 - 2.8;
    if (availH < 2.6) continue;
    if (ry0 > availH) {
      const shrink = clamp(availH / ry0, 0.45, 1.0);
      ry0 = Math.max(2.6, ry0 * shrink);
      rx0 = Math.max(2.8, rx0 * mix(0.65, 1.0, shrink));
      if (ry0 < 3.8) sizeClass = 'small';
      else if (ry0 < 5.4) sizeClass = 'medium';
    }

    // March curved 3D cave spine into the mountain, verifying solid rock overburden at every step!
    const ds = 3.5;
    const maxSteps = Math.ceil(targetLen / ds);
    const yaw0 = Math.atan2(inX, inZ);
    const turnSign = hA > 0.5 ? 1.0 : -1.0;
    const turnAmp = (sizeClass === 'small' ? 0.24 : sizeClass === 'medium' ? 0.52 : 0.68) * turnSign;
    const turnFreq = 0.032 + hB * 0.026;
    const floorGrade = (hE - 0.56) * 0.085; // Slight natural descent or climb (-0.048..+0.037)

    const rawNodes = [];
    let curX = px;
    let curZ = pz;

    for (let k = 0; k <= maxSteps; k++) {
      const s = k * ds;
      const bendGate = smoothstep(7.0, 24.0, s);
      const meander = Math.sin(s * turnFreq + hD * 5.1) * turnAmp
        + (fbm2(s * 0.026 + hA * 11.0, hB * 7.3, 2, _seedInt + 1759) - 0.5) * 0.48 * bendGate;
      const yaw = yaw0 + meander * bendGate;
      const tx = Math.sin(yaw);
      const tz = Math.cos(yaw);
      const nx = -tz;
      const nz = tx;

      const sGrade = Math.max(0.0, s - 5.5);
      const floorUndul = (fbm2(s * 0.055 + hC * 8.0, hD * 4.0, 2, _seedInt + 1777) - 0.5) * 0.62 * smoothstep(4.0, 14.0, s);
      const nodeFloorY = floorY0 + sGrade * floorGrade + floorUndul;

      const swellN = fbm2(s * 0.042 + hE * 6.0, hA * 5.0, 2, _seedInt + 1783);
      const wScale = 1.0 + (swellN - 0.46) * 0.44 * smoothstep(5.0, 18.0, s);
      const hScale = 1.0 + (swellN - 0.44) * 0.36 * smoothstep(5.0, 18.0, s);
      const nodeRx = rx0 * clamp(wScale, 0.76, 1.38);
      const nodeRy = ry0 * clamp(hScale, 0.80, 1.34);

      if (k >= 3) {
        const mCenter = sampleMacroHeight(curX, curZ);
        const mLeft = sampleMacroHeight(curX - nx * (nodeRx + 1.8), curZ - nz * (nodeRx + 1.8));
        const mRight = sampleMacroHeight(curX + nx * (nodeRx + 1.8), curZ + nz * (nodeRx + 1.8));
        const minRockRoof = Math.min(mCenter, mLeft, mRight);
        if (minRockRoof < nodeFloorY + nodeRy + 3.0) break;
        if (getNearestTrunkDist(curX, curZ) < nodeRx + 20.0) break;
        sampleLake(curX, curZ, _cLakeTmp);
        if (_cLakeTmp.lake && (_cLakeTmp.shoreMeters > -20.0 || nodeFloorY < _cLakeTmp.waterY + 1.5)) break;
      }

      rawNodes.push({
        s,
        x: curX,
        z: curZ,
        tx,
        tz,
        nx,
        nz,
        floorY: nodeFloorY,
        rx: nodeRx,
        ry: nodeRy
      });

      curX += tx * ds;
      curZ += tz * ds;
    }

    if (rawNodes.length < 5) continue; // Minimum ~14m real cave depth

    const finalLen = rawNodes[rawNodes.length - 1].s;
    const hasPool = sizeClass !== 'small' && finalLen >= 38.0 && hB > 0.58;
    let poolWaterY = -1e6;

    // Sculpt terminal sanctuary chamber expansion + smooth rounded closed rock dome at s -> finalLen
    let minX = px - 28.0, maxX = px + 28.0, minZ = pz - 28.0, maxZ = pz + 28.0;
    for (let k = 0; k < rawNodes.length; k++) {
      const nd = rawNodes[k];
      const u = nd.s / finalLen;
      // Swell into a natural inner chamber at u in [0.64, 0.88], then close into a rounded dome over final 6.5m
      const chamberBell = Math.sin(clamp((u - 0.52) / 0.42, 0.0, 1.0) * Math.PI);
      const chamberBoost = sizeClass === 'small' ? 0.14 : (sizeClass === 'medium' ? 0.28 : 0.36);
      nd.rx *= (1.0 + chamberBell * chamberBoost);
      nd.ry *= (1.0 + chamberBell * chamberBoost * 0.82);

      // Portal mouth subtle natural bell flare
      const mouthFlare = (1.0 - smoothstep(0.0, 5.5, nd.s)) * 0.06;
      nd.rx = mix(nd.rx, rx0 * (1.0 + mouthFlare), 1.0 - smoothstep(0.0, 6.0, nd.s));
      nd.ry = mix(nd.ry, ry0 * (1.0 + mouthFlare * 0.7), 1.0 - smoothstep(0.0, 6.0, nd.s));

      // Subterranean shallow mineral pool in back chamber (walkable ankle/shin depth ~0.38m)
      if (hasPool && u > 0.62 && u < 0.94) {
        const poolMask = Math.sin(((u - 0.62) / 0.32) * Math.PI);
        nd.floorY -= poolMask * 0.46;
      }

      const pad = nd.rx + 24.0;
      if (nd.x - pad < minX) minX = nd.x - pad;
      if (nd.x + pad > maxX) maxX = nd.x + pad;
      if (nd.z - pad < minZ) minZ = nd.z - pad;
      if (nd.z + pad > maxZ) maxZ = nd.z + pad;
    }

    if (hasPool) {
      let minPoolFloor = 1e9;
      for (let k = Math.floor(rawNodes.length * 0.64); k < rawNodes.length - 1; k++) {
        if (rawNodes[k].floorY < minPoolFloor) minPoolFloor = rawNodes[k].floorY;
      }
      if (minPoolFloor < 1e8) poolWaterY = minPoolFloor + 0.38;
    }

    caves.push({
      id: `lc_${cx}_${cz}_${caves.length}`,
      kind: 'land',
      sizeClass,
      px,
      pz,
      floorY0,
      inX,
      inZ,
      latX: -inZ,
      latZ: inX,
      rx0,
      ry0,
      length: finalLen,
      ds,
      nodes: rawNodes,
      hasPool,
      poolWaterY,
      minX,
      maxX,
      minZ,
      maxZ,
      portal: {
        x: px,
        y: floorY0,
        z: pz,
        inX,
        inZ,
        rx: rx0,
        ry: ry0,
        isRiver: false
      }
    });
  }

  _caveCellCache.set(key, caves);
  return caves;
}

function getNeighborCaves(cx, cz) {
  const k = ((cx + 4096) << 13) | (cz + 4096);
  let arr = _caveNeighCache.get(k);
  if (arr) return arr;
  arr = [];
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const list = getCellCaves(cx + dx, cz + dz);
      for (let i = 0; i < list.length; i++) arr.push(list[i]);
    }
  }
  if (_caveNeighCache.size > 2048) _caveNeighCache.clear();
  _caveNeighCache.set(k, arr);
  return arr;
}

const _geoState = {
  h: 0,
  cliffInfluence: 0,
  talusScree: 0,
  wfSprayWet: 0,
  rangePresence: 0,
  glacierTrough: 0,
  riverMask: 0,
  riverDepth: 0,
  flowX: 0,
  flowZ: 1,
  pathMask: 0,
  lakeMask: 0,
  lakeDepth: 0,
  lakeWaterY: 16.0,
  lakeShoreDist: -9999.0,
  volcanoHeat: 0.0
};

function evalContinentalBase(x, z, s) {
  const valleyLow = fbm2(x * 0.0014, z * 0.0014, 4, _seedInt + 7);
  const broadRidge = ridged2(x * 0.0016 + 4.2, z * 0.0016 - 2.1, 4, _seedInt + 23);
  const steepCrag = ridged2(x * 0.013 - 1.7, z * 0.013 + 3.9, 4, _seedInt + 37);
  const medSwell = fbm2(x * 0.0085, z * 0.0085, 4, _seedInt + 41);
  const rollingMound = (fbm2(x * 0.022 + 2.3, z * 0.022 - 3.7, 3, _seedInt + 59) - 0.5) * 3.6;

  const rangeNoise = warpedFbm2(x * 0.00014 + 3.1, z * 0.00014 - 5.4, 0.56, 3, _seedInt + 811);
  const valleyOpenGuard = smoothstep(1100.0, 2200.0, Math.hypot(x, z));
  const rangePresence = smoothstep(0.60, 0.82, rangeNoise) * valleyOpenGuard;

  const massifField = warpedFbm2(x * 0.00028 - 4.7, z * 0.00028 + 2.3, 0.48, 3, _seedInt + 823);
  const massifGuard = smoothstep(850.0, 1750.0, Math.hypot(x, z));
  const massifPresence = smoothstep(0.64, 0.88, massifField) * massifGuard;
  const massifShape = fbm2(x * 0.0014 + 1.3, z * 0.0014 - 2.9, 3, _seedInt + 829);
  const massifRidge = ridged2(x * 0.0012 - 3.4, z * 0.0012 + 1.8, 3, _seedInt + 833);
  const highlandMassifH =
    Math.pow(massifPresence, 1.28) * (105.0 + Math.pow(massifShape * 0.55 + massifRidge * 0.45, 1.15) * 105.0);

  const rangeRoll = fbm2(x * 0.00072 - 1.9, z * 0.00072 + 4.3, 4, _seedInt + 839);
  const rangeCrest = ridged2(x * 0.00058 + 2.1, z * 0.00058 - 3.7, 3, _seedInt + 853);
  const broadMountainH =
    Math.pow(rangePresence, 1.35) * 305.0 +
    rangePresence * Math.pow(rangeRoll * 0.60 + rangeCrest * 0.40, 1.18) * 205.0;

  const glacierTrough =
    (1.0 - smoothstep(0.16, 0.50, ridged2(x * 0.00095 + 6.2, z * 0.00095 - 2.8, 3, _seedInt + 877))) *
    smoothstep(0.26, 0.72, rangePresence);

  const ridgeCapped = Math.min(Math.pow(broadRidge, 1.55), 0.74);
  const broadPlateau = sampleBroadPlateau(x, z);
  const h =
    12.5 +
    valleyLow * 16.0 +
    ridgeCapped * 24.0 +
    broadPlateau.height +
    highlandMassifH +
    broadMountainH -
    glacierTrough * 22.0 +
    (medSwell - 0.5) * 10.0 +
    rollingMound;

  s.h = h;
  s.cliffInfluence = Math.max(
    smoothstep(0.50, 0.78, broadRidge) * smoothstep(0.42, 0.74, steepCrag),
    broadPlateau.rimCliff * 0.88
  );
  s.talusScree = glacierTrough * smoothstep(115.0, 175.0, h) * 0.55;
  s.wfSprayWet = 0;
  s.rangePresence = rangePresence;
  s.glacierTrough = glacierTrough;
  s.riverMask = 0;
  s.riverDepth = 0;
  s.flowX = 0;
  s.flowZ = 1;
  s.pathMask = 0;
  s.lakeMask = 0;
  s.lakeDepth = 0;
  s.lakeWaterY = 16.0;
  s.lakeShoreDist = -9999.0;
  s.volcanoHeat = 0.0;
}

function evalEscarpmentContribution(x, z, f, waterfall, s) {
  const relX = x - f.centerX;
  const relZ = z - f.centerZ;
  const distCell = Math.hypot(relX, relZ);
  const cellMask = 1.0 - smoothstep(420, 760, distCell);
  if (cellMask <= 0.001) return;

  const curve = sampleEscarpmentCurve(x, z, _seedInt);
  const signedD = relX * f.nx + relZ * f.nz + curve;

  const talusU = clamp((signedD + 86.0) / 88.0, 0, 1);
  const fanRib = (fbm2(x * 0.044, z * 0.044, 3, _seedInt + 209) - 0.5) * 5.2 * talusU * (1.0 - talusU * 0.35);
  const talusH = Math.pow(talusU, 2.3) * (f.cliffHeight * 0.38) + fanRib;

  const lowerTier = smootherstep(-8.0, 13.0, signedD);
  const midTier = smootherstep(10.0, 28.0, signedD);
  const upperTier = smootherstep(24.0, 46.0, signedD);
  const strataBench = Math.sin(lowerTier * Math.PI * 4.0) * 2.1 * lowerTier * (1.0 - lowerTier);
  const mesaRaw = fbm2(x * 0.024, z * 0.024, 3, _seedInt + 227);
  const mesaSteps = (Math.floor(mesaRaw * 5.0) + smoothstep(0.18, 0.82, (mesaRaw * 5.0) % 1)) * 2.2;
  const crownCrag = ridged2(x * 0.036, z * 0.036, 3, _seedInt + 251);
  const plateauHill = (fbm2(x * 0.0055, z * 0.0055, 3, _seedInt + 263) - 0.5) * 14.0 * smoothstep(20, 65, signedD);

  const wallH = f.cliffHeight * 0.62;
  let escarpH =
    talusH +
    lowerTier * (wallH * 0.56) +
    midTier * (wallH * 0.28) +
    upperTier * (wallH * 0.16) +
    strataBench +
    smoothstep(-5.0, 22.0, signedD) * (mesaSteps + (crownCrag - 0.5) * 4.0) +
    plateauHill;

  if (waterfall) {
    const wRelX = x - waterfall.x;
    const wRelZ = z - waterfall.z;
    const alongWf = Math.abs(wRelX * f.tx + wRelZ * f.tz);
    const wfCleft = Math.exp(-Math.pow(alongWf / 12.0, 2)) * smoothstep(-6, 46, signedD) * 12.0;
    const plungeD = Math.hypot(x - waterfall.plungeX, z - waterfall.plungeZ);
    const plungeBasin = (1.0 - smoothstep(10, 28, plungeD)) * 5.2;
    escarpH -= (wfCleft + plungeBasin);
    s.wfSprayWet = Math.max(s.wfSprayWet, (1.0 - smoothstep(16, 62, plungeD)) * 0.90);
  }

  s.h += escarpH * cellMask;

  const steepBand = smoothstep(-9.0, 11.0, signedD) * (1.0 - smoothstep(32.0, 68.0, signedD) * 0.35);
  const screeChutes =
    smoothstep(0.50, 0.78, ridged2(x * 0.065, z * 0.065, 3, _seedInt + 283)) *
    smoothstep(-62, -4, signedD) *
    (1.0 - lowerTier * 0.65);
  s.cliffInfluence = Math.max(s.cliffInfluence, (steepBand + screeChutes * 0.42) * cellMask);
  s.talusScree = Math.max(s.talusScree, screeChutes * 0.85 * cellMask);
}

function applyLakeBasin(x, z, s) {
  const lk = sampleLake(x, z, _sampleWorldLakeTmp);
  if (lk.lake && lk.shoreMeters > -lk.shoreGrade) {
    const sm = lk.shoreMeters;
    const wY = lk.waterY;
    s.lakeWaterY = wY;
    s.lakeShoreDist = sm;

    if (sm > 0.0) {
      s.h = wY - lk.bedDepth;
      s.lakeDepth = lk.bedDepth;
      s.lakeMask = smoothstep(0.0, 2.5, sm);
      s.riverMask *= (1.0 - smoothstep(0.0, 4.0, sm));
      s.riverDepth *= (1.0 - smoothstep(0.0, 4.0, sm));
    } else {
      const uShore = clamp(-sm / lk.shoreGrade, 0.0, 1.0);
      const riverKeep = clamp(s.riverMask * 1.35, 0.0, 1.0);
      let hDry = Math.max(s.h, mix(wY + smoothstep(0.0, 0.35, uShore) * 2.2, wY - 1.15, riverKeep));
      if (lk.isletBoost > 0.0) {
        hDry = Math.max(hDry, wY + lk.isletBoost);
      }
      const shoreProfile = smootherstep(0.0, 1.0, uShore);
      const gentleCurve = Math.pow(uShore, 1.15);
      s.h = mix(wY, hDry, mix(shoreProfile, gentleCurve, 0.35));
    }

    const beachBand = smoothstep(-15.0, 1.5, sm);
    s.talusScree = Math.max(s.talusScree, beachBand * 0.96);
    s.wfSprayWet = Math.max(s.wfSprayWet, smoothstep(-5.5, 0.6, sm) * 0.96);
    if (sm > -3.5) {
      s.pathMask *= (1.0 - smoothstep(-3.5, 0.2, sm));
    }
  }
}

function applyVolcanoCone(x, z, s) {
  const volc = getVolcanoSpec();
  const vdx = x - volc.x;
  const vdz = z - volc.z;
  if (Math.abs(vdx) < volc.baseR && Math.abs(vdz) < volc.baseR) {
    const vd = Math.hypot(vdx, vdz);
    if (vd < volc.baseR) {
      const flankNoise = (ridged2(x * 0.018 + 3.1, z * 0.018 - 5.4, 3, _seedInt + 2029) - 0.35) * 26.0;
      const coneT = smoothstep(volc.baseR, volc.craterR, vd);
      const coneShape = Math.pow(coneT, 1.32);
      const rimRidge = smoothstep(volc.craterR * 1.45, volc.craterR, vd) * (fbm2(x * 0.032, z * 0.032, 2, _seedInt + 2039) - 0.5) * 14.0;
      const targetConeH = volc.peakH + flankNoise * (1.0 - coneT * 0.45) + rimRidge;
      s.h = mix(s.h, Math.max(s.h, targetConeH), coneShape);

      if (vd < volc.craterR) {
        const bowlT = 1.0 - smoothstep(volc.craterR * 0.28, volc.craterR, vd);
        s.h = mix(s.h, volc.craterFloorH, bowlT);
      }
      const ashMask = smoothstep(volc.baseR * 0.88, volc.craterR * 1.15, vd);
      s.cliffInfluence = Math.max(s.cliffInfluence, ashMask * 0.94);
      s.talusScree = Math.max(s.talusScree, ashMask * 0.90);
      s.volcanoHeat = smoothstep(volc.craterR * 2.2, volc.craterR * 0.9, vd);
      s.pathMask *= (1.0 - ashMask);
    }
  }
}

function finalizeSurfaceMasks(x, z, s, res, padFlatten, hummockAO) {
  const slopeSuppress = 1.0 - smoothstep(0.32, 0.82, s.cliffInfluence);
  const hMoss = s.h + (fbm2(x * 0.0075 + 2.1, z * 0.0075 - 4.7, 2, _seedInt + 953) - 0.5) * 48.0;
  const altitudeMoss = (1.0 - smoothstep(130, 225, hMoss)) * slopeSuppress;
  const lakeMossClear = 1.0 - smoothstep(-8.0, 0.5, s.lakeShoreDist);

  const subtleScreePocket = smoothstep(0.79, 0.94, fbm2(x * 0.032 + 11.4, z * 0.032 - 6.2, 3, _seedInt + 521)) * 0.38;
  const highRidgeScree = smoothstep(120.0, 210.0, hMoss) * 0.46;

  const scree = clamp(
    subtleScreePocket +
    highRidgeScree +
    s.talusScree +
    s.riverMask * 0.96 +
    s.lakeMask * 0.98 +
    smoothstep(0.68, 0.96, s.cliffInfluence) * 0.50,
    0,
    1
  );
  const moss = clamp(
    altitudeMoss * lakeMossClear * (1.0 - scree * 0.72) * (1.0 - s.pathMask * 0.80) * (1.0 - padFlatten * 0.32),
    0,
    1
  );

  const snowMacroWarp = (warpedFbm2(x * 0.0016 + 5.1, z * 0.0016 - 3.4, 0.58, 3, _seedInt + 967) - 0.5) * 124.0;
  const snowMidWarp   = (fbm2(x * 0.0072 - 2.7, z * 0.0072 + 6.3, 3, _seedInt + 971) - 0.5) * 74.0;
  const snowFineWarp  = (fbm2(x * 0.024 + 8.1, z * 0.024 - 1.9, 3, _seedInt + 983) - 0.5) * 42.0;
  const gullyField    = 1.0 - ridged2(x * 0.014 + 1.4, z * 0.014 - 4.2, 3, _seedInt + 977);
  const gullyShift    = (gullyField - 0.48) * 96.0;
  const hSnow         = s.h + snowMacroWarp + snowMidWarp + snowFineWarp + gullyShift;

  const rangeGate = smoothstep(0.20, 0.58, s.rangePresence);
  const bigMountainGate = mix(0.45, 1.0, rangeGate);

  const alpineSnow = smoothstep(285.0, 412.0, hSnow) * bigMountainGate * (1.0 - smoothstep(0.40, 0.85, s.cliffInfluence) * 0.58);
  const highIceCap = smoothstep(338.0, 435.0, hSnow) * rangeGate * smoothstep(0.26, 0.72, fbm2(x * 0.006, z * 0.006, 2, _seedInt + 991)) * 0.88;
  const valleyGlacier = s.glacierTrough * smoothstep(246.0, 328.0, hSnow) * (1.0 - smoothstep(0.50, 0.86, s.cliffInfluence) * 0.72);
  const glacier = clamp(Math.max(highIceCap, valleyGlacier), 0, 1);
  const snow = clamp(Math.max(alpineSnow, glacier * 0.45) * (1.0 - s.volcanoHeat), 0, 1);
  const mossFinal = clamp(moss * (1.0 - snow * 0.96) * (1.0 - glacier * 0.98) * (1.0 - s.volcanoHeat), 0, 1);
  const wetness = clamp(s.riverMask * 0.96 + s.wfSprayWet + s.pathMask * 0.32 + glacier * 0.40 + (1.0 - altitudeMoss) * 0.15, 0, 1);

  res.height = s.h;
  res.moss = mossFinal;
  res.cliff = s.cliffInfluence;
  res.path = s.pathMask;
  res.scree = scree;
  res.riverDepth = s.riverDepth;
  res.riverMask = s.riverMask;
  res.lakeDepth = s.lakeDepth;
  res.lakeMask = s.lakeMask;
  res.lakeWaterY = s.lakeWaterY;
  res.lakeShoreDist = s.lakeShoreDist;
  res.flowX = s.flowX;
  res.flowZ = s.flowZ;
  res.snow = snow;
  res.glacier = glacier;
  res.wetness = wetness;
  res.hummockAO = hummockAO;
}

/**
 * Unified Pure Procedural Icelandic Terrain & Surface Sampler at world (x, z).
 */
export function sampleWorld(x, z, out = null) {
  const res = out || {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5
  };

  const cx = Math.round(x / CELL_SIZE);
  const cz = Math.round(z / CELL_SIZE);

  // 1. Broad Icelandic Highland Valley & Occasional Colossal, Gently-Sloped Mountain Ranges (2.5km..4.5km wide!)
  evalContinentalBase(x, z, _geoState);
  let h = _geoState.h;
  let cliffInfluence = _geoState.cliffInfluence;
  let talusScree = _geoState.talusScree;
  let wfSprayWet = 0;
  let padFlatten = 0;
  let padTargetY = h;

  // 2. Blend Stepped Basalt Escarpments, Talus Aprons, Waterfall Gorges & Settlement Pads from Nearby Cells
  let riverMask = 0;
  let riverDepth = 0;
  let flowX = 0;
  let flowZ = 1;
  let pathMask = 0;

  const neighbors = getNeighborCells(cx, cz);
  for (let ni = 0; ni < 9; ni++) {
    const f = neighbors[ni];

      if (f.hasEscarpment) {
        _geoState.h = h;
        _geoState.cliffInfluence = cliffInfluence;
        _geoState.talusScree = talusScree;
        _geoState.wfSprayWet = wfSprayWet;
        evalEscarpmentContribution(x, z, f, f.waterfall, _geoState);
        h = _geoState.h;
        cliffInfluence = _geoState.cliffInfluence;
        talusScree = _geoState.talusScree;
        wfSprayWet = _geoState.wfSprayWet;
      }

      // Gently level natural terrace pads for villages, outposts, and geothermal hot springs
      // Also paint organic worn gravel/earth farmyard lanes & doorway aprons around village buildings!
      if (f.village) {
        const vd = Math.hypot(x - f.village.x, z - f.village.z);
        if (vd < 155) {
          const wPad = 1.0 - smootherstep(45, 150, vd);
          const vBase = sampleMacroHeight(f.village.x, f.village.z);
          // Retain gentle natural meadow micro-undulation instead of a rigid flat tabletop
          const meadowRoll = (fbm2(x * 0.035, z * 0.035, 2, _seedInt + 731) - 0.5) * 1.4;
          if (wPad > padFlatten) {
            padFlatten = wPad * 0.82;
            padTargetY = vBase + meadowRoll * (1.0 - wPad * 0.6);
          }

          // Worn village gravel lane & cross-lane weaving past houses, well & church
          if (f.village.lanePts && f.village.lanePts.length >= 2) {
            distToPolyline2D(x, z, f.village.lanePts, _polyTmp);
            const laneWarp = (fbm2(x * 0.16, z * 0.16, 2, _seedInt + 751) - 0.5) * 2.2;
            const laneM = 1.0 - smoothstep(1.8, 4.4, Math.abs(_polyTmp.dist + laneWarp * 0.5));
            pathMask = Math.max(pathMask, laneM * 0.92);
          }
          if (f.village.crossLanePts && f.village.crossLanePts.length >= 2) {
            distToPolyline2D(x, z, f.village.crossLanePts, _polyTmp);
            const laneWarp = (fbm2(x * 0.16, z * 0.16, 2, _seedInt + 757) - 0.5) * 1.8;
            const laneM = 1.0 - smoothstep(1.6, 3.8, Math.abs(_polyTmp.dist + laneWarp * 0.5));
            pathMask = Math.max(pathMask, laneM * 0.88);
          }

          // Worn earthy gravel farmyard aprons right around building foundations & doorways
          for (let bi = 0; bi < f.village.buildings.length; bi++) {
            const bld = f.village.buildings[bi];
            const bd = Math.hypot(x - bld.x, z - bld.z);
            if (bd < bld.radius + 5.5) {
              const yardNoise = fbm2(x * 0.22 + bi * 3.1, z * 0.22 - bi * 1.7, 2, _seedInt + 769);
              const apron = (1.0 - smoothstep(bld.radius * 0.65, bld.radius + 4.8, bd)) * smoothstep(0.25, 0.72, yardNoise);
              pathMask = Math.max(pathMask, apron * 0.82);
              talusScree = Math.max(talusScree, (1.0 - smoothstep(bld.radius * 0.5, bld.radius + 2.2, bd)) * 0.55);
            }
          }
        }
      }

      for (let oi = 0; oi < f.outposts.length; oi++) {
        const op = f.outposts[oi];
        const od = Math.hypot(x - op.x, z - op.z);
        if (od < 80) {
          const wPad = 1.0 - smootherstep(18, 76, od);
          const oBase = sampleMacroHeight(op.x, op.z);
          if (wPad > padFlatten) {
            padFlatten = wPad * 0.86;
            padTargetY = oBase;
          }
        }
      }

      if (f.castles) {
        for (let ci = 0; ci < f.castles.length; ci++) {
          const cs = f.castles[ci];
          const cd = Math.hypot(x - cs.x, z - cs.z);
          if (cd < 112) {
            const wPad = 1.0 - smootherstep(34, 108, cd);
            const cBase = sampleMacroHeight(cs.x, cs.z);
            if (wPad > padFlatten) {
              padFlatten = wPad * 1.0;
              padTargetY = cBase;
            }
            if (cd < 38) {
              const apron = 1.0 - smoothstep(22, 38, cd);
              pathMask = Math.max(pathMask, apron * 0.72);
              talusScree = Math.max(talusScree, apron * 0.65);
            }
          }
        }
      }

      for (let hi = 0; hi < f.hotSprings.length; hi++) {
        const hs = f.hotSprings[hi];
        const hd = Math.hypot(x - hs.x, z - hs.z);
        if (hd < hs.radius * 4.0) {
          const hsBase = sampleMacroHeight(hs.x, hs.z);
          const rimFlat = 1.0 - smootherstep(hs.radius * 1.35, hs.radius * 3.8, hd);
          h = mix(h, hsBase, rimFlat);
          const basin = 1.0 - smoothstep(hs.radius * 0.55, hs.radius * 1.08, hd);
          h -= basin * 1.25;
          talusScree = Math.max(talusScree, (1.0 - smoothstep(hs.radius * 0.8, hs.radius * 2.0, hd)) * 0.85);
          wfSprayWet = Math.max(wfSprayWet, (1.0 - smoothstep(hs.radius * 0.6, hs.radius * 2.2, hd)) * 0.92);
        }
      }

      // Carve waterfall outflow tributary channel connecting seamlessly into the infinite trunk river!
      if (f.hasRiver && f.riverPts.length >= 2) {
        if (x >= f.riverMinX && x <= f.riverMaxX && z >= f.riverMinZ && z <= f.riverMaxZ) {
          distToPolyline2D(x, z, f.riverPts, _polyTmp);
          const rJit = (fbm2(x * 0.08, z * 0.08, 2, _seedInt + 409) - 0.5) * 1.6;
          // Interpolate the per-point varying channel half-width along the stream (shared with the water mesh)
          const wf = clamp(_polyTmp.t, 0, 1) * (f.riverPts.length - 1);
          const wi = Math.min(f.riverPts.length - 2, Math.floor(wf));
          const halfW = mix(f.riverPts[wi].w, f.riverPts[wi + 1].w, wf - wi) + rJit;
          if (_polyTmp.dist < halfW * 4.6) {
            const bankF = 1.0 - smoothstep(halfW * 0.55, halfW * 1.48, _polyTmp.dist);
            const valleyF = 1.0 - smootherstep(halfW * 0.85, halfW * 4.4, _polyTmp.dist);
            const p0 = f.riverPts[0];
            const pEnd = f.riverPts[f.riverPts.length - 1];
            const endWaterY = getTrunkWaterYAt(pEnd.x, pEnd.z);
            const startWaterY = Math.max(
              endWaterY + 1.8,
              getTrunkWaterY(p0.x, p0.z) + 1.4,
              13.5 + fbm2(p0.x * 0.0014, p0.z * 0.0014, 4, _seedInt + 7) * 14.0
            );
            const targetWaterY = mix(startWaterY, endWaterY, _polyTmp.t);
            const targetBedY = targetWaterY - 0.35;

            h = mix(h, Math.min(h, targetBedY + 2.4), valleyF * 0.78);
            // Wide black volcanic sandur shingle/gravel outwash flats flanking braided river channels!
            talusScree = Math.max(talusScree, valleyF * 0.92);
            if (bankF > 0.001) {
              const chanC = 1.0 - smoothstep(0, halfW * 0.84, _polyTmp.dist);
              const bedProf = mix(targetWaterY + 0.35, targetWaterY - 1.15, chanC);
              h = mix(h, bedProf, bankF);

              const braid = smoothstep(0.54, 0.78, fbm2(x * 0.12 + 4.1, z * 0.09 - 2.3, 3, _seedInt + 433));
              const bar = braid * (1.0 - chanC * 0.55) * smoothstep(0.10, 0.85, _polyTmp.t);
              h += bar * 0.96;

              const d = clamp((chanC * 1.45 + bankF * 0.35 - bar * 1.05) * 1.15, 0, 1.85);
              if (bankF > riverMask) {
                riverMask = bankF;
                riverDepth = d;
                flowX = _polyTmp.tx;
                flowZ = _polyTmp.tz;
              }
            }
          }
        }
      }

      // Subtle worn volcanic dirt footpath linking village & landmarks
      if (f.pathPts.length >= 2) {
        if (Math.abs(x - f.cx * CELL_SIZE) < 520 && Math.abs(z - f.cz * CELL_SIZE) < 520) {
          distToPolyline2D(x, z, f.pathPts, _polyTmp);
          if (_polyTmp.dist < 6.0) {
            const pw = (fbm2(x * 0.25, z * 0.25, 2, _seedInt + 591) - 0.5) * 1.3;
            const pb = smoothstep(0.24, 0.76, fbm2(x * 0.18 + 6.2, z * 0.18 - 3.1, 2, _seedInt + 609));
            const width = mix(0.85, 1.55, pb);
            const pm = (1.0 - smoothstep(width * 0.38, width * 1.35, Math.abs(_polyTmp.dist + pw * 0.45))) * mix(0.60, 0.95, pb);
            pathMask = Math.max(pathMask, pm);
          }
        }
      }
    }

  // 2b. Continuous Infinite Glacial Trunk River: Open Valley River OR Subterranean Mountain Cave Tunnel!
  // Uses canonical pre-validated river cave spans so mountains stay 100% intact overhead while short hills carve clean gorges!
  const tBand = Math.round(x / TRUNK_SPACING);
  const trunkCenterX = getTrunkRiverX(z, tBand);
  const rawDx = x - trunkCenterX;
  const roughDx = Math.abs(rawDx);
  let caveSignedD = 99.0;
  let caveWaterY = 16.0;
  let caveOverburden = 0.0;
  let caveApronSuppress = 0.0;

  if (roughDx < 170.0) {
    const dxdz = (getTrunkRiverX(z + 4.0, tBand) - getTrunkRiverX(z - 4.0, tBand)) * 0.125;
    const invSlope = 1.0 / Math.hypot(1.0, dxdz);
    caveSignedD = rawDx * invSlope;
    const perpD = Math.abs(caveSignedD);
    const tWaterY = getTrunkWaterYAt(trunkCenterX, z);
    caveWaterY = tWaterY;

    const rc = getNearestRiverCaveForBand(tBand, z);
    const dIntoCave = rc ? evalRiverCaveIntoDist(rc, x, z) : -999.0;
    caveOverburden = dIntoCave > -12.0 ? Math.max(0.0, 16.5 + dIntoCave * 0.85) : 0.0;

    // Keep open river channel 100% carved 3.8m past the portal plane (> 3.33m LOD0 grid step!) so NO triangle ever jumps early!
    const openCarve = rc ? (1.0 - smootherstep(3.8, 9.6, dIntoCave)) : 1.0;
    const tJit = (fbm2(x * 0.065, z * 0.065, 2, _seedInt + 467) - 0.5) * 3.8;
    const portalNarrow = smoothstep(-24.0, -1.0, dIntoCave);
    const halfW = mix(getTrunkBaseHalfW(z, tBand), 7.6, portalNarrow) + tJit * 0.6 * openCarve * (1.0 - portalNarrow * 0.85);

    if (openCarve > 0.001 && perpD < halfW * 5.2) {
      const bankF = (1.0 - smoothstep(halfW * 0.55, halfW * 1.48, perpD)) * openCarve;
      const gorgeF = (1.0 - smootherstep(halfW * 0.95, halfW * 5.0, perpD)) * openCarve;

      // Gently shape lowland riverbanks & broad black volcanic sandur gravel bars
      h = mix(h, Math.min(h, tWaterY + 2.8), gorgeF * 0.82);
      talusScree = Math.max(talusScree, gorgeF * 0.95);
      if (bankF > 0.001) {
        const chanC = 1.0 - smoothstep(0.0, halfW * 0.85, perpD);
        const bedProf = mix(tWaterY + 0.42, tWaterY - 1.25, chanC);
        h = mix(h, bedProf, bankF * 0.99);

        const braid = smoothstep(0.56, 0.80, fbm2(x * 0.095 + 3.7, z * 0.078 - 1.9, 3, _seedInt + 479));
        const bar = braid * (1.0 - chanC * 0.56) * (1.0 - portalNarrow * 0.92);
        h += bar * 0.94 * openCarve;

        const d = clamp((chanC * 1.55 + bankF * 0.32 - bar * 0.95) * 1.12, 0, 1.95);
        if (bankF > riverMask) {
          riverMask = bankF;
          riverDepth = d;
          flowX = dxdz * invSlope;
          flowZ = invSlope;
        }
      }
    }

    if (rc && dIntoCave > -16.0 && perpD < rc.archRx + 14.0) {
      // Grade riverbanks across the full 11.8m portal width down to the exact cave ledge floorY across [-14m, +4.0m]
      // so cutting at sAx = +0.32m NEVER slices open a raised bank cross-section!
      if (dIntoCave < 5.0) {
        const ledgeS = smoothstep(-15.5, -2.5, dIntoCave) * (1.0 - smootherstep(3.8, 5.0, dIntoCave));
        const ledgeLat = 1.0 - smootherstep(rc.archRx * 1.02, rc.archRx + 6.5, perpD);
        const ledgeW = ledgeS * ledgeLat;
        if (ledgeW > 0.001) {
          const prof = evalRiverCaveProfile(z, tBand, perpD, tWaterY, 0.0);
          const targetLedgeY = prof.floorY - 0.04;
          if (h > targetLedgeY) {
            h = mix(h, targetLedgeY, ledgeW);
          }
          talusScree = Math.max(talusScree, ledgeW * 0.92);
          caveApronSuppress = Math.max(caveApronSuppress, ledgeW);
        }
      }

      // Domed craggy basalt rockhead directly over the arch (starts at +4.0m so zero grid triangle rises before sAx=0.32!)
      if (dIntoCave > 3.8) {
        const browRise = smootherstep(4.0, 9.2, dIntoCave) * (1.0 - smoothstep(24.0, 40.0, dIntoCave));
        const archDomed = Math.sqrt(Math.max(0.0, 1.0 - Math.pow(perpD / (rc.archRx * 1.28), 2.0)));
        if (archDomed > 0.001 && browRise > 0.001) {
          const cragTop = (ridged2(x * 0.08, z * 0.08, 2, _seedInt + 1831) - 0.4) * 2.2;
          const minHeadwallY = tWaterY + (rc.archRy + 3.4 + cragTop) * archDomed;
          if (h < minHeadwallY) {
            h = mix(h, minHeadwallY, browRise);
          }
        }
      }
      const rimMask = (1.0 - smoothstep(rc.archRx * 0.90, rc.archRx + 12.0, perpD))
        * smoothstep(-4.0, 2.2, dIntoCave) * (1.0 - smoothstep(16.0, 36.0, dIntoCave));
      cliffInfluence = Math.max(cliffInfluence, rimMask * 0.98);
    }
  }

  // 2b-ii. Natural Random Terrain Caves: Carve-Only Cliff-Toe Recess + Domed Basalt Headwall!
  const nearCaves = getNeighborCaves(cx, cz);
  for (let ci = 0; ci < nearCaves.length; ci++) {
    const lc = nearCaves[ci];
    if (x < lc.minX || x > lc.maxX || z < lc.minZ || z > lc.maxZ) continue;
    const dxC = x - lc.px;
    const dzC = z - lc.pz;
    const sP = dxC * lc.inX + dzC * lc.inZ;
    if (sP < -18.0 || sP > 20.0) continue;
    const latP = Math.abs(dxC * lc.latX + dzC * lc.latZ);
    const maxW = lc.rx0 * 1.9 + 6.5;
    if (latP > maxW) continue;

    // Carve-only recess extending 3.8m past the portal plane (> 3.33m grid step!) so headwall rises strictly inside cutout!
    if (sP < 4.8) {
      const sIn = smoothstep(-16.5, -2.5, sP) * (1.0 - smootherstep(3.6, 4.8, sP));
      const lIn = 1.0 - smootherstep(lc.rx0 * 1.04, lc.rx0 * 1.75 + 4.0, latP);
      const apronW = sIn * lIn;
      if (apronW > 0.001) {
        const targetRecessY = lc.floorY0 - 0.04;
        const mouthLock = smoothstep(-4.0, -0.2, sP) * (1.0 - smoothstep(lc.rx0 * 0.95, lc.rx0 * 1.25, latP));
        const carvedTarget = mix(Math.min(h, targetRecessY), targetRecessY, mouthLock * 0.85);
        h = mix(h, carvedTarget, apronW * 0.98);
        caveApronSuppress = Math.max(caveApronSuppress, apronW);
        talusScree = Math.max(talusScree, apronW * 0.72 * smoothstep(-10.0, -1.0, sP));
      }
      const trailM = smoothstep(-15.0, -2.0, sP) * (1.0 - smoothstep(0.1, 1.5, sP))
        * (1.0 - smoothstep(lc.rx0 * 0.28, lc.rx0 * 0.72, latP));
      pathMask = Math.max(pathMask, trailM * 0.72);
    }

    // Domed craggy basalt rockhead directly above the arch (starts cleanly behind sP = 3.8m!)
    if (sP > 3.8) {
      const browRise = smootherstep(4.0, 8.6, sP) * (1.0 - smoothstep(14.0, 21.5, sP));
      const archDomed = Math.sqrt(Math.max(0.0, 1.0 - Math.pow(latP / (lc.rx0 * 1.30), 2.0)));
      if (archDomed > 0.001 && browRise > 0.001) {
        const cragTop = (ridged2(x * 0.09, z * 0.09, 2, _seedInt + 1847) - 0.4) * 1.8;
        const minBrowH = lc.floorY0 + (lc.ry0 + 2.6 + cragTop) * archDomed;
        if (h < minBrowH) {
          h = mix(h, minBrowH, browRise);
        }
      }
    }

    const mouthCliff = smoothstep(-2.5, 1.2, sP) * (1.0 - smoothstep(9.5, 18.0, sP))
      * (1.0 - smoothstep(lc.rx0 * 0.95, lc.rx0 + 6.5, latP));
    cliffInfluence = Math.max(cliffInfluence, mouthCliff * 0.98);
  }

  // Apply village/outpost gentle ground terrace flattening
  if (padFlatten > 0.001) {
    h = mix(h, padTargetY, padFlatten);
  }

  _geoState.h = h;
  _geoState.cliffInfluence = cliffInfluence;
  _geoState.talusScree = talusScree;
  _geoState.wfSprayWet = wfSprayWet;
  _geoState.riverMask = riverMask;
  _geoState.riverDepth = riverDepth;
  _geoState.flowX = flowX;
  _geoState.flowZ = flowZ;
  _geoState.pathMask = pathMask;

  // 2c. Glacial Lake Basins (several hundred meters to several kilometers!)
  applyLakeBasin(x, z, _geoState);

  // Suppress footpaths inside rivers or steep cliffs
  _geoState.pathMask *= (1.0 - _geoState.riverMask) * (1.0 - _geoState.lakeMask) * (1.0 - smoothstep(0.30, 0.70, _geoState.cliffInfluence));
  _geoState.h -= _geoState.pathMask * 0.11;

  // 2d. Towering Stratovolcano Cone & Sunken Caldera Basin
  applyVolcanoCone(x, z, _geoState);

  // 3. Tactile Bulbous Icelandic Eldhraun Pillow-Moss Hummocks
  const wx = x + (fbm2(x * 0.14, z * 0.14, 2, _seedInt + 301) - 0.5) * 2.6;
  const wz = z + (fbm2(x * 0.14 + 9.2, z * 0.14 - 4.1, 2, _seedInt + 307) - 0.5) * 2.6;
  worley2(wx * 0.28, wz * 0.28, _seedInt + 319, _worleyA);
  worley2(wx * 0.62 + 1.9, wz * 0.62 - 3.4, _seedInt + 331, _worleyB);
  const puffA = clamp(1.0 - _worleyA.f1 * 1.12, 0, 1);
  const puffB = clamp(1.0 - _worleyB.f1 * 1.10, 0, 1);
  const hummock = Math.pow(puffA, 0.68) * 0.78 + Math.pow(puffB, 0.82) * 0.34;
  const macroHummock = fbm2(x * 0.11 - 2.3, z * 0.11 + 5.7, 3, _seedInt + 349);

  const slopeSuppress = 1.0 - smoothstep(0.32, 0.82, _geoState.cliffInfluence);
  const hMossPre = _geoState.h + (fbm2(x * 0.0075 + 2.1, z * 0.0075 - 4.7, 2, _seedInt + 953) - 0.5) * 48.0;
  const altitudeMossPre = (1.0 - smoothstep(115, 205, hMossPre)) * slopeSuppress;
  const lakeMossClearPre = 1.0 - smoothstep(-8.0, 0.5, _geoState.lakeShoreDist);
  const mossClear = altitudeMossPre * (1.0 - _geoState.riverMask) * lakeMossClearPre * (1.0 - _geoState.pathMask * 0.88) * (1.0 - padFlatten * 0.98) * (1.0 - caveApronSuppress * 0.98);
  _geoState.h += (hummock * 1.02 + (macroHummock - 0.5) * 1.15) * mossClear;

  // 4 & 5. Scree, Moss, Organic Snowline & Glaciers
  finalizeSurfaceMasks(x, z, _geoState, res, padFlatten, clamp(hummock * 0.8 + macroHummock * 0.25, 0, 1));
  res.caveSignedD = caveSignedD;
  res.caveWaterY = caveWaterY;
  res.caveOverburden = caveOverburden;
  return res;
}

/**
 * Lightweight far-horizon sampler (r >= 1400m) for the outer terrain ring.
 * Matches continental geology, escarpments, lakes, volcano, snow & glaciers without generating distant villages or caves.
 */
export function sampleFarWorld(x, z, out = null) {
  const res = out || {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5,
    caveSignedD: 99, caveWaterY: 16, caveOverburden: 0
  };

  evalContinentalBase(x, z, _geoState);
  const cx = Math.round(x / CELL_SIZE);
  const cz = Math.round(z / CELL_SIZE);
  const escs = getNeighborEscarpments(cx, cz);
  for (let ni = 0; ni < 9; ni++) {
    const f = escs[ni];
    if (f.hasEscarpment) {
      evalEscarpmentContribution(x, z, f, null, _geoState);
    }
  }

  // Match open lowland trunk-river valleys across the 1200..1540m chunk-to-far handoff without carving cave ridges
  const tBand = Math.round(x / TRUNK_SPACING);
  const trunkCenterX = getTrunkRiverX(z, tBand);
  const rawDx = x - trunkCenterX;
  const roughDx = Math.abs(rawDx);
  if (roughDx < 170.0) {
    const tWaterY = getTrunkWaterYAt(trunkCenterX, z);
    if (_geoState.h < tWaterY + 28.0) {
      const dxdz = (getTrunkRiverX(z + 4.0, tBand) - getTrunkRiverX(z - 4.0, tBand)) * 0.125;
      const perpD = Math.abs(rawDx / Math.hypot(1.0, dxdz));
      const halfW = getTrunkBaseHalfW(z, tBand);
      if (perpD < halfW * 5.2) {
        const bankF = 1.0 - smoothstep(halfW * 0.55, halfW * 1.48, perpD);
        const gorgeF = 1.0 - smoothstep(halfW * 0.95, halfW * 5.0, perpD);
        _geoState.h = mix(_geoState.h, Math.min(_geoState.h, tWaterY + 2.8), gorgeF * 0.82);
        _geoState.talusScree = Math.max(_geoState.talusScree, gorgeF * 0.95);
        if (bankF > 0.001) {
          const chanC = 1.0 - smoothstep(0.0, halfW * 0.85, perpD);
          _geoState.h = mix(_geoState.h, mix(tWaterY + 0.42, tWaterY - 1.25, chanC), bankF * 0.99);
          _geoState.riverMask = Math.max(_geoState.riverMask, bankF);
        }
      }
    }
  }

  applyLakeBasin(x, z, _geoState);
  applyVolcanoCone(x, z, _geoState);
  finalizeSurfaceMasks(x, z, _geoState, res, 0.0, 0.5);
  res.caveSignedD = 99.0;
  res.caveWaterY = 16.0;
  res.caveOverburden = 0.0;
  return res;
}

const _sampleWorldLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };

const _tmpSample = {
  height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
  riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
  flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5,
  caveSignedD: 99, caveWaterY: 16, caveOverburden: 0
};

/**
 * Return up to `maxCount` nearest cave portals (both river-cave mouths and natural terrain-cave mouths)
 * within `maxRadius` meters of `(x, z)` for pixel-accurate GPU portal arch cutouts in `terrain.js`.
 */
export function getActiveCavePortalsNear(x, z, maxRadius = 2200.0, maxCount = 24) {
  const candidates = [];
  const maxR2 = maxRadius * maxRadius;

  // 1. River cave portals across nearby trunk bands
  const centerBand = Math.round(x / TRUNK_SPACING);
  const bandSpan = Math.ceil(maxRadius / TRUNK_SPACING) + 1;
  for (let db = -bandSpan; db <= bandSpan; db++) {
    const band = centerBand + db;
    const list = getRiverCavesInZRange(band, z - maxRadius, z + maxRadius);
    for (let i = 0; i < list.length; i++) {
      const rc = list[i];
      for (let p = 0; p < rc.portals.length; p++) {
        const pt = rc.portals[p];
        const dx = pt.x - x;
        const dz = pt.z - z;
        const d2 = dx * dx + dz * dz;
        if (d2 <= maxR2) {
          candidates.push({ portal: pt, d2 });
        }
      }
    }
  }

  // 2. Natural terrain cave portals across nearby 800m cells
  const pcx = Math.round(x / CELL_SIZE);
  const pcz = Math.round(z / CELL_SIZE);
  const cellSpan = Math.ceil(maxRadius / CELL_SIZE);
  for (let dz = -cellSpan; dz <= cellSpan; dz++) {
    for (let dx = -cellSpan; dx <= cellSpan; dx++) {
      const list = getCellCaves(pcx + dx, pcz + dz);
      for (let i = 0; i < list.length; i++) {
        const pt = list[i].portal;
        const ddx = pt.x - x;
        const ddz = pt.z - z;
        const d2 = ddx * ddx + ddz * ddz;
        if (d2 <= maxR2) {
          candidates.push({ portal: pt, d2 });
        }
      }
    }
  }

  candidates.sort((a, b) => a.d2 - b.d2);
  const count = Math.min(maxCount, candidates.length);
  const out = new Array(count);
  for (let i = 0; i < count; i++) out[i] = candidates[i].portal;
  return out;
}

/**
 * Project a 2D point `(x, z)` onto a natural land cave's curved 3D spine.
 */
function projectOntoLandCave(lc, x, z, out) {
  const dx0 = x - lc.px;
  const dz0 = z - lc.pz;
  const sPortal = dx0 * lc.inX + dz0 * lc.inZ;
  const latPortal = dx0 * lc.latX + dz0 * lc.latZ;

  if (sPortal <= 0.0) {
    out.s = sPortal;
    out.lat = latPortal;
    out.tx = lc.inX;
    out.tz = lc.inZ;
    out.nx = lc.latX;
    out.nz = lc.latZ;
    out.baseFloorY = lc.floorY0;
    out.rawRx = lc.rx0;
    out.rawRy = lc.ry0;
    out.effRx = lc.rx0;
    out.effRy = lc.ry0;
    const latFrac = clamp(Math.abs(latPortal) / Math.max(lc.rx0, 0.5), 0.0, 1.0);
    out.floorY = lc.floorY0 + 0.16 * Math.pow(latFrac, 2.2) * smoothstep(-3.0, 0.0, sPortal);
    const archU = clamp(Math.abs(latPortal) / Math.max(lc.rx0, 0.4), 0.0, 0.998);
    out.ceilingY = lc.floorY0 + lc.ry0 * Math.sqrt(Math.max(0.0, 1.0 - archU * archU));
    return out;
  }

  const nodes = lc.nodes;
  let bestD2 = 1e18;
  let bestK = 0;
  let bestT = 0.0;

  for (let k = 0; k < nodes.length - 1; k++) {
    const a = nodes[k];
    const b = nodes[k + 1];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const len2 = abx * abx + abz * abz || 1.0;
    let t = ((x - a.x) * abx + (z - a.z) * abz) / len2;
    if (k === nodes.length - 2) t = Math.max(0.0, t);
    else t = clamp(t, 0.0, 1.0);
    const qx = a.x + abx * t;
    const qz = a.z + abz * t;
    const d2 = (x - qx) * (x - qx) + (z - qz) * (z - qz);
    if (d2 < bestD2) {
      bestD2 = d2;
      bestK = k;
      bestT = t;
    }
  }

  const a = nodes[bestK];
  const b = nodes[bestK + 1];
  const tClamped = clamp(bestT, 0.0, 1.0);
  let tx = mix(a.tx, b.tx, tClamped);
  let tz = mix(a.tz, b.tz, tClamped);
  const tLen = Math.hypot(tx, tz) || 1.0;
  tx /= tLen;
  tz /= tLen;
  const nx = -tz;
  const nz = tx;

  const cx = a.x + (b.x - a.x) * bestT;
  const cz = a.z + (b.z - a.z) * bestT;
  const s = (bestK + bestT) * lc.ds;
  const lat = (x - cx) * nx + (z - cz) * nz;
  const baseFloorY = mix(a.floorY, b.floorY, tClamped);
  const rawRx = mix(a.rx, b.rx, tClamped);
  const rawRy = mix(a.ry, b.ry, tClamped);

  const capLen = Math.min(6.5, lc.length * 0.28);
  const capStart = lc.length - capLen;
  let effRx = rawRx;
  let effRy = rawRy;
  if (s > capStart) {
    const uCap = clamp((s - capStart) / Math.max(capLen, 0.5), 0.0, 1.0);
    const dome = Math.sqrt(Math.max(0.0, 1.0 - uCap * uCap));
    effRx = rawRx * dome;
    effRy = rawRy * Math.sqrt(Math.max(0.02, 1.0 - uCap * uCap * 0.90));
  }

  const latFrac = clamp(Math.abs(lat) / Math.max(effRx, 0.4), 0.0, 1.0);
  const floorY = baseFloorY + 0.22 * Math.pow(latFrac, 2.2);
  const archU = clamp(Math.abs(lat) / Math.max(effRx, 0.35), 0.0, 0.998);
  const ceilingY = baseFloorY + effRy * Math.sqrt(Math.max(0.0, 1.0 - archU * archU));

  out.s = s;
  out.lat = lat;
  out.tx = tx;
  out.tz = tz;
  out.nx = nx;
  out.nz = nz;
  out.baseFloorY = baseFloorY;
  out.rawRx = rawRx;
  out.rawRy = rawRy;
  out.effRx = effRx;
  out.effRy = effRy;
  out.floorY = floorY;
  out.ceilingY = ceilingY;
  return out;
}

const _projTmp = {
  s: 0, lat: 0, tx: 0, tz: 1, nx: -1, nz: 0,
  baseFloorY: 0, rawRx: 4, rawRy: 4, effRx: 4, effRy: 4, floorY: 0, ceilingY: 0
};

/** Fast AABB test for whether a chunk overlaps any river-cave portal/tunnel or natural land cave. */
export function hasTerrainCaveInBox(minX, maxX, minZ, maxZ) {
  const b0 = Math.round((minX - 64) / TRUNK_SPACING);
  const b1 = Math.round((maxX + 64) / TRUNK_SPACING);
  for (let b = b0; b <= b1; b++) {
    const rcs = getRiverCavesInZRange(b, minZ - 32.0, maxZ + 32.0);
    for (let i = 0; i < rcs.length; i++) {
      const rc = rcs[i];
      if (rc.maxZ + 32.0 >= minZ && rc.minZ - 32.0 <= maxZ) {
        const midZ = clamp(0.5 * (minZ + maxZ), rc.minZ, rc.maxZ);
        const rx = getTrunkRiverX(midZ, b);
        if (rx + 110.0 >= minX && rx - 110.0 <= maxX) return true;
      }
    }
  }
  const cx = Math.round(0.5 * (minX + maxX) / CELL_SIZE);
  const cz = Math.round(0.5 * (minZ + maxZ) / CELL_SIZE);
  const nearCaves = getNeighborCaves(cx, cz);
  for (let i = 0; i < nearCaves.length; i++) {
    const lc = nearCaves[i];
    if (lc.maxX >= minX && lc.minX <= maxX && lc.maxZ >= minZ && lc.minZ <= maxZ) {
      return true;
    }
  }
  return false;
}

/**
 * Fast per-vertex & per-prop cave metadata lookup at `(x, z)` for `terrain.js`:
 * - `nearPortal`: 1.0 if within portal arch cutout radius (activates pixel-exact portal discard in shader)
 * - `inApron`: true if in cave mouth or approach apron (suppresses boulders/spires/bushes blocking cave mouths)
 * - `skirtCeilY`: max underlying cave ceiling height at `(x, z)` so 64m chunk skirts never hang inside caves!
 */
export function sampleTerrainCaveMeta(x, z, out = null) {
  const res = out || { nearPortal: 0.0, inApron: false, skirtCeilY: -1e6 };
  res.nearPortal = 0.0;
  res.inApron = false;
  res.skirtCeilY = -1e6;

  // 1. Check trunk river caves
  const tBand = Math.round(x / TRUNK_SPACING);
  const rx = getTrunkRiverX(z, tBand);
  if (Math.abs(x - rx) < 42.0) {
    const rc = getNearestRiverCaveForBand(tBand, z);
    if (rc) {
      const dxdz = (getTrunkRiverX(z + 4.0, tBand) - getTrunkRiverX(z - 4.0, tBand)) * 0.125;
      const perpD = Math.abs(x - rx) / Math.hypot(1.0, dxdz);
      const dIn = evalRiverCaveIntoDist(rc, x, z);
      if (Math.abs(dIn) < 24.0 && perpD < rc.archRx + 14.0) {
        res.nearPortal = 1.0;
        if (perpD < rc.archRx + 5.0 && dIn < 8.0 && dIn > -16.0) res.inApron = true;
      }
      if (dIn > -4.0 && perpD < rc.archRx + 2.5) {
        const wY = getTrunkWaterYAt(rx, z);
        const prof = evalRiverCaveProfile(z, tBand, perpD, wY, Math.max(0.0, dIn));
        if (prof.ceilingY > res.skirtCeilY) res.skirtCeilY = prof.ceilingY;
      }
    }
  }

  // 2. Check natural terrain caves
  const cx = Math.round(x / CELL_SIZE);
  const cz = Math.round(z / CELL_SIZE);
  const nearCaves = getNeighborCaves(cx, cz);
  for (let i = 0; i < nearCaves.length; i++) {
    const lc = nearCaves[i];
    if (x < lc.minX || x > lc.maxX || z < lc.minZ || z > lc.maxZ) continue;
    const dxP = x - lc.px;
    const dzP = z - lc.pz;
    const sP = dxP * lc.inX + dzP * lc.inZ;
    const latP = Math.abs(dxP * lc.latX + dzP * lc.latZ);

    if (sP > -16.0 && sP < 22.0 && latP < lc.rx0 + 14.0) {
      res.nearPortal = 1.0;
      if (sP > -15.0 && sP < 6.0 && latP < lc.rx0 + 3.5) {
        res.inApron = true;
      }
    }

    projectOntoLandCave(lc, x, z, _projTmp);
    if (_projTmp.s >= -2.0 && _projTmp.s <= lc.length + 1.0 && Math.abs(_projTmp.lat) < _projTmp.effRx + 2.2) {
      if (_projTmp.ceilingY > res.skirtCeilY) res.skirtCeilY = _projTmp.ceilingY;
    }
  }

  return res;
}

/**
 * Unified 3D Cave State at `(x, curY, z)` for BOTH subterranean River Caves AND random Land Caves!
 * Distinguishes underground cave interior from the overhead mountain surface cleanly using `curY`.
 */
export function sampleCaveState(x, curY, z, out = null) {
  const sWorld = sampleWorld(x, z, _tmpSample);
  const res = out || {
    inCave: false,
    inPortalZone: false,
    kind: 'none',
    caveId: '',
    floorY: sWorld.height,
    ceilingY: 1e6,
    waterY: -1e6,
    isWet: false,
    darkness: 0.0,
    portalDist: 0.0,
    normX: 0.0,
    normY: 1.0,
    normZ: 0.0,
    caveRef: null
  };

  res.inCave = false;
  res.inPortalZone = false;
  res.kind = 'none';
  res.caveId = '';
  res.floorY = sWorld.height;
  res.ceilingY = 1e6;
  res.waterY = -1e6;
  res.isWet = false;
  res.darkness = 0.0;
  res.portalDist = 0.0;
  res.normX = 0.0;
  res.normY = 1.0;
  res.normZ = 0.0;
  res.caveRef = null;

  // 1. Check Canonical River Caves
  const tBand = Math.round(x / TRUNK_SPACING);
  const rx = getTrunkRiverX(z, tBand);
  if (Math.abs(x - rx) < 34.0) {
    const rc = getNearestRiverCaveForBand(tBand, z);
    if (rc) {
      const dIn = evalRiverCaveIntoDist(rc, x, z);
      if (dIn > -8.0) {
        const dxdz = (getTrunkRiverX(z + 4.0, tBand) - getTrunkRiverX(z - 4.0, tBand)) * 0.125;
        const invL = 1.0 / Math.hypot(1.0, dxdz);
        const signedLat = (x - rx) * invL;
        const absLat = Math.abs(signedLat);
        const wY = getTrunkWaterYAt(rx, z);
        const prof = evalRiverCaveProfile(z, tBand, signedLat, wY, Math.max(0.0, dIn));

        // Vertical ownership: inside/entering tunnel (curY below arch crown + margin), NOT on mountain summit overhead!
        const maxAcceptY = prof.rx > 0 ? (wY + prof.ry + 1.8) : (wY + 11.0);
        if (absLat < prof.rx + 3.2 && curY < maxAcceptY) {
          if (dIn >= -0.6) {
            const blendIn = smoothstep(-0.6, 1.2, dIn);
            res.inCave = true;
            res.inPortalZone = dIn < 8.0;
            res.kind = 'river';
            res.caveId = rc.id;
            res.floorY = mix(sWorld.height, prof.floorY, blendIn);
            res.ceilingY = dIn > 0.2 ? prof.ceilingY : mix(1e6, prof.ceilingY, smoothstep(-0.4, 0.8, dIn));
            res.waterY = wY;
            res.isWet = wY - res.floorY > 0.14;
            res.portalDist = Math.max(0.0, dIn);
            res.darkness = smoothstep(2.0, 26.0, dIn);
            res.caveRef = rc;
            return res;
          } else if (absLat < prof.rx + 2.0) {
            res.inPortalZone = true;
            res.waterY = wY;
          }
        }
      }
    }
  }

  // 2. Check Natural Random Terrain Caves
  const cx = Math.round(x / CELL_SIZE);
  const cz = Math.round(z / CELL_SIZE);
  const nearCaves = getNeighborCaves(cx, cz);
  for (let i = 0; i < nearCaves.length; i++) {
    const lc = nearCaves[i];
    if (x < lc.minX || x > lc.maxX || z < lc.minZ || z > lc.maxZ) continue;
    projectOntoLandCave(lc, x, z, _projTmp);

    if (_projTmp.s > -8.0 && _projTmp.s <= lc.length + 2.5 && Math.abs(_projTmp.lat) < _projTmp.rawRx + 3.0) {
      const crownY = _projTmp.baseFloorY + _projTmp.rawRy;
      if (curY < crownY + 1.5) {
        if (_projTmp.s >= -0.4) {
          const blendIn = smoothstep(-0.4, 1.1, _projTmp.s);
          res.inCave = true;
          res.inPortalZone = _projTmp.s < 7.0;
          res.kind = 'land';
          res.caveId = lc.id;
          res.floorY = mix(sWorld.height, _projTmp.floorY, blendIn);
          res.ceilingY = _projTmp.s > 0.2 ? _projTmp.ceilingY : 1e6;
          res.portalDist = Math.max(0.0, _projTmp.s);
          res.darkness = smoothstep(2.5, 22.0, _projTmp.s);
          if (lc.hasPool && lc.poolWaterY > res.floorY + 0.05) {
            res.waterY = lc.poolWaterY;
            res.isWet = lc.poolWaterY - res.floorY > 0.12;
          }
          // Gentle analytical cave floor normal along spine
          const sNext = Math.min(lc.length, Math.max(0.0, _projTmp.s) + 1.5);
          const idxF = clamp(sNext / lc.ds, 0, lc.nodes.length - 1.001);
          const k0 = Math.floor(idxF);
          const nextFloor = mix(lc.nodes[k0].floorY, lc.nodes[k0 + 1].floorY, idxF - k0);
          const slopeAlong = (nextFloor - _projTmp.baseFloorY) / 1.5;
          const nLen = Math.hypot(slopeAlong, 1.0);
          res.normX = (-_projTmp.tx * slopeAlong) / nLen;
          res.normY = 1.0 / nLen;
          res.normZ = (-_projTmp.tz * slopeAlong) / nLen;
          res.caveRef = lc;
          return res;
        } else if (Math.abs(_projTmp.lat) < lc.rx0 + 2.2) {
          res.inPortalZone = true;
        }
      }
    }
  }

  return res;
}

/**
 * Resolve 3D capsule-vs-cave wall & closed end-chamber collision with smooth tangential wall sliding.
 * Prevents ever walking/riding through cave walls OR snapping onto the overhead mountain roof!
 */
export function resolveCaveCollision(pos, vel, radius = 0.42, clearanceH = 1.70, refY = pos.y) {
  // 1. Check River Caves
  const tBand = Math.round(pos.x / TRUNK_SPACING);
  const rx = getTrunkRiverX(pos.z, tBand);
  if (Math.abs(pos.x - rx) < 34.0) {
    const rc = getNearestRiverCaveForBand(tBand, pos.z);
    if (rc) {
      const dIn = evalRiverCaveIntoDist(rc, pos.x, pos.z);
      if (dIn > 0.1) {
        const dxdz = (getTrunkRiverX(pos.z + 4.0, tBand) - getTrunkRiverX(pos.z - 4.0, tBand)) * 0.125;
        const invL = 1.0 / Math.hypot(1.0, dxdz);
        const nx = invL;
        const nz = -dxdz * invL;
        const signedLat = (pos.x - rx) * nx + 0.0;
        const wY = getTrunkWaterYAt(rx, pos.z);
        const prof = evalRiverCaveProfile(pos.z, tBand, signedLat, wY, dIn);
        if (refY < wY + prof.ry + 1.8 && Math.abs(signedLat) < prof.rx + 4.0) {
          const hRatio = clamp((clearanceH + 0.55) / Math.max(prof.ry, 2.5), 0.0, 0.94);
          const maxLat = Math.max(1.6, prof.rx * Math.sqrt(1.0 - hRatio * hRatio) - radius - 0.15);
          const absLat = Math.abs(signedLat);
          if (absLat > maxLat) {
            const sign = signedLat >= 0 ? 1.0 : -1.0;
            const push = absLat - maxLat;
            const inNx = -sign * nx;
            const inNz = -sign * nz;
            pos.x += inNx * push;
            pos.z += inNz * push;
            if (vel) {
              const vn = vel.x * inNx + vel.z * inNz;
              if (vn < 0) {
                vel.x -= inNx * vn;
                vel.z -= inNz * vn;
              }
            }
          }
          return true;
        }
      }
    }
  }

  // 2. Check Natural Random Terrain Caves
  const cx = Math.round(pos.x / CELL_SIZE);
  const cz = Math.round(pos.z / CELL_SIZE);
  const nearCaves = getNeighborCaves(cx, cz);
  for (let i = 0; i < nearCaves.length; i++) {
    const lc = nearCaves[i];
    if (pos.x < lc.minX || pos.x > lc.maxX || pos.z < lc.minZ || pos.z > lc.maxZ) continue;
    projectOntoLandCave(lc, pos.x, pos.z, _projTmp);

    if (_projTmp.s > 0.15 && _projTmp.s <= lc.length + 3.0) {
      const crownY = _projTmp.baseFloorY + _projTmp.rawRy;
      if (refY < crownY + 1.5 && Math.abs(_projTmp.lat) < _projTmp.rawRx + 3.5) {
        const hRatio = clamp((clearanceH + 0.22) / Math.max(_projTmp.rawRy, 2.0), 0.0, 0.93);
        const maxLat = Math.max(0.75, _projTmp.rawRx * Math.sqrt(1.0 - hRatio * hRatio) - radius - 0.12);

        const capLen = Math.min(6.5, lc.length * 0.28);
        const capStart = lc.length - capLen;
        const maxCapDepth = Math.max(0.8, capLen - radius - 0.25);

        if (_projTmp.s <= capStart) {
          const absLat = Math.abs(_projTmp.lat);
          if (absLat > maxLat) {
            const sign = _projTmp.lat >= 0 ? 1.0 : -1.0;
            const push = absLat - maxLat;
            const inNx = -sign * _projTmp.nx;
            const inNz = -sign * _projTmp.nz;
            pos.x += inNx * push;
            pos.z += inNz * push;
            if (vel) {
              const vn = vel.x * inNx + vel.z * inNz;
              if (vn < 0) {
                vel.x -= inNx * vn;
                vel.z -= inNz * vn;
              }
            }
          }
        } else {
          // Smooth elliptical closed back-chamber dome wall
          const dsCap = _projTmp.s - capStart;
          const uAx = dsCap / maxCapDepth;
          const uLat = _projTmp.lat / maxLat;
          const ellR = Math.hypot(uAx, uLat);
          if (ellR > 1.0) {
            const scale = 1.0 / ellR;
            const targetDs = dsCap * scale;
            const targetLat = _projTmp.lat * scale;
            const deltaS = targetDs - dsCap; // <= 0 (pushes back toward entrance)
            const deltaLat = targetLat - _projTmp.lat;
            const dxPush = _projTmp.tx * deltaS + _projTmp.nx * deltaLat;
            const dzPush = _projTmp.tz * deltaS + _projTmp.nz * deltaLat;
            pos.x += dxPush;
            pos.z += dzPush;
            const pLen = Math.hypot(dxPush, dzPush);
            if (vel && pLen > 1e-4) {
              const inNx = dxPush / pLen;
              const inNz = dzPush / pLen;
              const vn = vel.x * inNx + vel.z * inNz;
              if (vn < 0) {
                vel.x -= inNx * vn;
                vel.z -= inNz * vn;
              }
            }
          }
        }
        return true;
      }
    }
  }

  return false;
}

/**
 * Constrain a third-person camera position strictly within cave 3D rock walls/arch ceiling
 * when inside a cave, or cleanly outside terrain/cliff rock surfaces near portals & hills.
 */
export function resolveCaveCameraPos(targetPos, camPos, refY, radius = 0.44) {
  let clamped = false;
  const targetCave = sampleCaveState(targetPos.x, refY, targetPos.z);

  const projectInsideCave3D = (px, py, pz) => {
    // 1. Land Caves
    const cx = Math.round(px / CELL_SIZE);
    const cz = Math.round(pz / CELL_SIZE);
    const nearCaves = getNeighborCaves(cx, cz);
    for (let i = 0; i < nearCaves.length; i++) {
      const lc = nearCaves[i];
      if (px < lc.minX || px > lc.maxX || pz < lc.minZ || pz > lc.maxZ) continue;
      projectOntoLandCave(lc, px, pz, _projTmp);
      if (_projTmp.s >= -0.35 && _projTmp.s <= lc.length + 2.5 && Math.abs(_projTmp.lat) < _projTmp.rawRx + 4.5) {
        if (refY < _projTmp.baseFloorY + _projTmp.rawRy + 1.8) {
          const capLen = Math.min(6.5, lc.length * 0.28);
          const capStart = lc.length - capLen;
          const maxCapDepth = Math.max(0.75, capLen - radius - 0.25);
          const maxRx = Math.max(0.55, _projTmp.effRx - radius);
          const maxRy = Math.max(0.75, _projTmp.effRy - radius);

          let nx = px;
          let nz = pz;
          let lat = _projTmp.lat;
          let s = _projTmp.s;
          let changed = false;

          if (s > capStart) {
            const dsCap = Math.max(0, s - capStart);
            const uAx = dsCap / maxCapDepth;
            const uLat = lat / Math.max(0.55, _projTmp.rawRx - radius);
            const uY = Math.max(0, py - _projTmp.baseFloorY) / Math.max(0.75, _projTmp.rawRy - radius);
            const ell3 = Math.hypot(uAx, uLat, uY * 0.65);
            if (ell3 > 1.0) {
              const sc = 1.0 / ell3;
              const deltaS = dsCap * (sc - 1.0);
              const deltaLat = lat * (sc - 1.0);
              nx += _projTmp.tx * deltaS + _projTmp.nx * deltaLat;
              nz += _projTmp.tz * deltaS + _projTmp.nz * deltaLat;
              s += deltaS;
              lat += deltaLat;
              changed = true;
            }
          }

          let ny = py;
          const minY = Math.max(
            _projTmp.floorY + radius,
            (lc.hasPool && lc.poolWaterY > _projTmp.floorY + 0.05) ? lc.poolWaterY + radius * 0.85 : -1e6
          );
          if (ny < minY) {
            ny = minY;
            changed = true;
          }

          const dy = Math.max(0.0, ny - _projTmp.baseFloorY);
          const archR = Math.hypot(lat / maxRx, dy / maxRy);
          if (archR > 1.0) {
            const sc = 1.0 / archR;
            const targetLat = lat * sc;
            const dLat = targetLat - lat;
            nx += _projTmp.nx * dLat;
            nz += _projTmp.nz * dLat;
            ny = Math.max(minY, _projTmp.baseFloorY + dy * sc);
            changed = true;
          }
          return { inside: true, x: nx, y: ny, z: nz, changed };
        }
      }
    }

    // 2. River Caves
    const tBand = Math.round(px / TRUNK_SPACING);
    const rx = getTrunkRiverX(pz, tBand);
    if (Math.abs(px - rx) < 34.0) {
      const rc = getNearestRiverCaveForBand(tBand, pz);
      if (rc) {
        const dIn = evalRiverCaveIntoDist(rc, px, pz);
        if (dIn >= -0.35) {
          const dxdz = (getTrunkRiverX(pz + 4.0, tBand) - getTrunkRiverX(pz - 4.0, tBand)) * 0.125;
          const invL = 1.0 / Math.hypot(1.0, dxdz);
          const lnx = invL;
          const lnz = -dxdz * invL;
          const signedLat = (px - rx) * lnx;
          const wY = getTrunkWaterYAt(rx, pz);
          const prof = evalRiverCaveProfile(pz, tBand, signedLat, wY, Math.max(0.0, dIn));
          if (refY < wY + prof.ry + 1.8 && Math.abs(signedLat) < prof.rx + 4.5) {
            const maxRx = Math.max(1.2, prof.rx - radius);
            const maxRy = Math.max(1.2, prof.ry - radius);
            const minY = Math.max(prof.floorY + radius, wY + radius * 0.85);
            let nx = px;
            let nz = pz;
            let ny = Math.max(minY, py);
            let changed = ny !== py;
            const dy = Math.max(0.0, ny - wY);
            const archR = Math.hypot(signedLat / maxRx, dy / maxRy);
            if (archR > 1.0) {
              const sc = 1.0 / archR;
              const dLat = signedLat * (sc - 1.0);
              nx += lnx * dLat;
              nz += lnz * dLat;
              ny = Math.max(minY, wY + dy * sc);
              changed = true;
            }
            return { inside: true, x: nx, y: ny, z: nz, changed };
          }
        }
      }
    }

    return { inside: false, x: px, y: py, z: pz, changed: false };
  };

  if (targetCave.inCave) {
    // Ray-march from targetPos inside cave toward camPos to catch side walls, back chamber, and cliff brow before tunneling out
    const dx = camPos.x - targetPos.x;
    const dy = camPos.y - targetPos.y;
    const dz = camPos.z - targetPos.z;
    const steps = 10;
    let lastValidT = 0.0;
    let exitedOutPortal = false;
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const sx = targetPos.x + dx * t;
      const sy = targetPos.y + dy * t;
      const sz = targetPos.z + dz * t;
      const c = sampleCaveState(sx, refY, sz);
      if (!c.inCave) {
        const gH = getTerrainHeight(sx, sz) + radius;
        if (c.inPortalZone && sy >= gH) {
          exitedOutPortal = true;
          break;
        }
        // Punched into solid rock outside side wall, back chamber, or portal brow cliff -> stop inside!
        const safeT = Math.max(0.12, lastValidT);
        camPos.x = targetPos.x + dx * safeT;
        camPos.y = targetPos.y + dy * safeT;
        camPos.z = targetPos.z + dz * safeT;
        clamped = true;
        break;
      }
      lastValidT = t;
    }

    if (!exitedOutPortal) {
      const proj = projectInsideCave3D(camPos.x, camPos.y, camPos.z);
      if (proj.inside && proj.changed) {
        camPos.x = proj.x;
        camPos.y = proj.y;
        camPos.z = proj.z;
        clamped = true;
      }
    } else {
      const gH = getTerrainHeight(camPos.x, camPos.z) + radius;
      if (camPos.y < gH) {
        camPos.y = gH;
        clamped = true;
      }
    }
    return clamped;
  }

  // Outside cave: prevent camera from punching through cave brow overhangs or exterior terrain slopes
  const dx = camPos.x - targetPos.x;
  const dy = camPos.y - targetPos.y;
  const dz = camPos.z - targetPos.z;
  const steps = 8;
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    const sx = targetPos.x + dx * t;
    const sy = targetPos.y + dy * t;
    const sz = targetPos.z + dz * t;
    const proj = projectInsideCave3D(sx, sy, sz);
    const inOpenArch = proj.inside && !proj.changed && sy >= getTerrainHeight(targetPos.x, targetPos.z) - 2.0;
    const isPortalClip = proj.inside && proj.changed;
    if (inOpenArch) continue;
    const gH = getTerrainHeight(sx, sz) + radius;
    if (isPortalClip || (sy < gH && (targetCave.inPortalZone || gH - sy > 0.65))) {
      // Pull camera cleanly forward or lift above hillside/cave surface
      const liftT = Math.max(0.18, (s - 1) / steps);
      if (liftT < 0.99 && Math.hypot(dx, dz) > 2.4) {
        const pullX = targetPos.x + dx * liftT;
        const pullY = targetPos.y + dy * liftT;
        const pullZ = targetPos.z + dz * liftT;
        const pullG = getTerrainHeight(pullX, pullZ) + radius;
        if (pullY >= pullG) {
          camPos.x = pullX;
          camPos.y = pullY;
          camPos.z = pullZ;
          clamped = true;
          break;
        }
      }
    }
  }

  const endProj = projectInsideCave3D(camPos.x, camPos.y, camPos.z);
  if (!(endProj.inside && !endProj.changed)) {
    const endGroundY = getTerrainHeight(camPos.x, camPos.z) + radius;
    if (camPos.y < endGroundY) {
      camPos.y = endGroundY;
      clamped = true;
    }
  }
  return clamped;
}

/**
 * Backwards-compatible unified cave state query (works seamlessly for BOTH river caves and land caves!).
 */
export function getRiverCaveState(x, z, curY) {
  return sampleCaveState(x, curY, z);
}

/**
 * Locate a scenic walkable vantage directly in front of the nearest cave or river-cave portal!
 */
export function findNearestCaveOverlook(fromX = 0, fromZ = 0, preferKind = 'land') {
  const pcx = Math.round(fromX / CELL_SIZE);
  const pcz = Math.round(fromZ / CELL_SIZE);

  if (preferKind !== 'river') {
    let bestLC = null;
    let bestScore = -1e9;
    for (let r = 0; r <= 3; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const list = getCellCaves(pcx + dx, pcz + dz);
          for (let i = 0; i < list.length; i++) {
            const lc = list[i];
            const dist = Math.hypot(lc.px - fromX, lc.pz - fromZ);
            // Cycle nicely if player is already right at this cave (< 42m away -> pick another cave!)
            if (dist < 42.0) continue;
            const sizeBonus = lc.sizeClass === 'large' ? 180 : (lc.sizeClass === 'medium' ? 90 : 0);
            const score = sizeBonus - dist * 0.45;
            if (score > bestScore) {
              bestScore = score;
              bestLC = lc;
            }
          }
        }
      }
      if (bestLC && r >= 1) break;
    }
    if (bestLC) {
      const standDist = Math.max(19.0, bestLC.rx0 * 2.6);
      const sx = bestLC.px - bestLC.inX * standDist;
      const sz = bestLC.pz - bestLC.inZ * standDist;
      const sy = getTerrainHeight(sx, sz);
      const yaw = Math.atan2(bestLC.inX, bestLC.inZ);
      const aimPitch = clamp(Math.atan2((sy + 1.6) - (bestLC.floorY0 + bestLC.ry0 * 0.45), standDist), -0.26, 0.14);
      return {
        x: sx,
        y: sy,
        z: sz,
        yaw,
        aimPitch,
        kind: 'land',
        sizeClass: bestLC.sizeClass,
        length: Math.round(bestLC.length),
        caveId: bestLC.id
      };
    }
  }

  // Search nearest canonical river cave portal
  const baseBand = Math.round(fromX / TRUNK_SPACING);
  let bestPortal = null;
  let bestRC = null;
  let bestPIdx = 0;
  let bestDist = 1e9;
  for (let db = -2; db <= 2; db++) {
    const band = baseBand + db;
    const list = getRiverCavesInZRange(band, fromZ - 4800, fromZ + 4800);
    for (let i = 0; i < list.length; i++) {
      const rc = list[i];
      for (let p = 0; p < rc.portals.length; p++) {
        const pt = rc.portals[p];
        const d = Math.hypot(pt.x - fromX, pt.z - fromZ);
        if (d > 48.0 && d < bestDist) {
          bestDist = d;
          bestPortal = pt;
          bestRC = rc;
          bestPIdx = p;
        }
      }
    }
  }
  if (bestPortal && bestRC) {
    const zOut = bestPIdx === 0 ? bestRC.z0 - 28.0 : bestRC.z1 + 28.0;
    const rxOut = getTrunkRiverX(zOut, bestRC.bandIdx);
    const dxdz = (getTrunkRiverX(zOut + 4.0, bestRC.bandIdx) - getTrunkRiverX(zOut - 4.0, bestRC.bandIdx)) * 0.125;
    const invL = 1.0 / Math.hypot(1.0, dxdz);
    // Stand on the scenic gravel riverbank right beside the flowing river looking straight into the portal arch!
    const bankHalf = getTrunkHalfW(zOut, bestRC.bandIdx) + 2.5;
    const sx = rxOut + invL * bankHalf;
    const sz = zOut - dxdz * invL * bankHalf;
    const yaw = Math.atan2(bestPortal.x - sx, bestPortal.z - sz);
    return { x: sx, y: getTerrainHeight(sx, sz), z: sz, yaw, kind: 'river' };
  }

  return findSpawnPosition();
}

export function getTerrainHeight(x, z) {
  return sampleWorld(x, z, _tmpSample).height;
}

export function getTerrainNormal(x, z, target = new THREE.Vector3(), eps = 0.6) {
  const hL = getTerrainHeight(x - eps, z);
  const hR = getTerrainHeight(x + eps, z);
  const hD = getTerrainHeight(x, z - eps);
  const hU = getTerrainHeight(x, z + eps);
  return target.set(hL - hR, 2.0 * eps, hD - hU).normalize();
}

export function getRiverSurfaceY(x, z) {
  const s = sampleWorld(x, z, _tmpSample);
  return s.height + Math.max(0.18, s.riverDepth * 0.82);
}

/**
 * Find a dramatic, walkable valley spawn position for ANY procedural seed,
 * framing the cell's waterfall, basalt cliff escarpment, braided river, and Icelandic village!
 */
export function findSpawnPosition() {
  const f = getCellFeatures(0, 0);
  if (f.outposts && f.outposts.length > 0) {
    const op = f.outposts[0];
    const gateDist = 17.8;
    const sx = op.x + Math.sin(op.yaw) * gateDist;
    const sz = op.z + Math.cos(op.yaw) * gateDist;
    const sy = getTerrainHeight(sx, sz);
    return { x: sx, y: sy, z: sz, yaw: op.yaw + Math.PI };
  }
  const n = new THREE.Vector3();

  // Aim toward the midpoint of waterfall/cliff & village for an unforgettable initial vista
  let focusX = f.centerX;
  let focusZ = f.centerZ;
  if (f.waterfall && f.village) {
    focusX = mix(f.waterfall.plungeX, f.village.x, 0.42);
    focusZ = mix(f.waterfall.plungeZ, f.village.z, 0.42);
  } else if (f.waterfall) {
    focusX = f.waterfall.plungeX;
    focusZ = f.waterfall.plungeZ;
  } else if (f.village) {
    focusX = f.village.x;
    focusZ = f.village.z;
  }

  // Search scenic vantage arc in the mossy valley 135m..220m in front of the cliff/focus
  const baseBackX = f.hasEscarpment ? -f.nx : 0;
  const baseBackZ = f.hasEscarpment ? -f.nz : 1;
  const sideX = -baseBackZ;
  const sideZ = baseBackX;

  let best = null;
  let bestScore = -1e9;

  for (let d = 135; d <= 235; d += 18) {
    for (let s = -110; s <= 110; s += 22) {
      const px = focusX + baseBackX * d + sideX * s;
      const pz = focusZ + baseBackZ * d + sideZ * s;
      const smp = sampleWorld(px, pz, _tmpSample);
      getTerrainNormal(px, pz, n, 1.0);
      if (n.y < 0.86 || smp.riverMask > 0.08 || smp.lakeShoreDist > -8.0 || smp.cliff > 0.25) continue;

      // Keep clear of village buildings & hot springs
      let blocked = false;
      if (f.village) {
        for (const b of f.village.buildings) {
          if (Math.hypot(px - b.x, pz - b.z) < b.radius + 9.0) {
            blocked = true;
            break;
          }
        }
      }
      for (const hs of f.hotSprings) {
        if (Math.hypot(px - hs.x, pz - hs.z) < hs.radius + 8.0) blocked = true;
      }
      if (blocked) continue;

      // Prefer gently elevated mossy ground with crisp sightline to focus
      const distPref = 1.0 - Math.abs(d - 175) / 100.0;
      const score = smp.moss * 3.0 + distPref * 2.0 + clamp((smp.height - 14.0) * 0.12, -1.5, 2.5) - Math.abs(s) * 0.008;
      if (score > bestScore) {
        bestScore = score;
        const lookYaw = Math.atan2(focusX - px, focusZ - pz);
        best = { x: px, y: smp.height, z: pz, yaw: lookYaw };
      }
    }
  }

  if (best) return best;

  // Fallback spiral search
  for (let r = 0; r < 240; r += 16) {
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      const px = Math.cos(ang) * r;
      const pz = Math.sin(ang) * r;
      const s = sampleWorld(px, pz, _tmpSample);
      getTerrainNormal(px, pz, n, 1.0);
      if (n.y > 0.85 && s.riverDepth < 0.15 && s.lakeShoreDist < -6.0 && s.height < 65) {
        return { x: px, y: s.height, z: pz, yaw: Math.atan2(focusX - px, focusZ - pz) };
      }
    }
  }
  return { x: 0, y: getTerrainHeight(0, 0), z: 0, yaw: 0 };
}

/**
 * Find a breathtaking panoramic dry shoreline overlook for any glacial lake,
 * framing the longest sweep of turquoise-to-sapphire water and towering mountains beyond.
 */
export function findLakeOverlook(lake) {
  if (!lake) return findSpawnPosition();
  const n = new THREE.Vector3();
  const s = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5,
    caveSignedD: 99, caveWaterY: 16, caveOverburden: 0
  };
  let best = null;
  let bestScore = -1e9;

  // Scan 24 radial bearings around the lake perimeter to find an elevated scenic dry shore vantage
  for (let ai = 0; ai < 24; ai++) {
    const ang = (ai / 24) * Math.PI * 2.0;
    const dirX = Math.cos(ang);
    const dirZ = Math.sin(ang);

    // Walk outward from lake center along (dirX, dirZ) to locate exact shoreline crossing
    const maxR = lake.boundR + 120.0;
    const step = lake.tier === 'macro' ? 28.0 : 12.0;
    let shoreR = -1;
    for (let r = lake.avgR * 0.25; r <= maxR; r += step) {
      const px = lake.cx + dirX * r;
      const pz = lake.cz + dirZ * r;
      sampleLake(px, pz, _sampleWorldLakeTmp);
      if (!_sampleWorldLakeTmp.lake || _sampleWorldLakeTmp.shoreMeters <= 0.0) {
        shoreR = r;
        break;
      }
    }
    if (shoreR < 0) continue;

    // Test scenic shoreline bank distances (14m..48m back from waterline)
    for (const backOff of [14, 28, 46]) {
      const px = lake.cx + dirX * (shoreR + backOff);
      const pz = lake.cz + dirZ * (shoreR + backOff);
      sampleWorld(px, pz, s);
      if (s.lakeDepth > 0.0 || s.lakeShoreDist > -4.0 || s.riverMask > 0.15) continue;
      getTerrainNormal(px, pz, n, 1.0);
      if (n.y < 0.78) continue;

      const elevAboveWater = s.height - lake.waterY;
      if (elevAboveWater < 1.2 || elevAboveWater > 42.0) continue;

      // Prefer sweeping panoramic views looking slightly down over the water (4m..16m above lake surface!)
      const elevScore = 4.0 - Math.abs(elevAboveWater - (lake.tier === 'macro' ? 12.0 : 6.5)) * 0.22;
      // Bonus for looking across the lake's long axis AND toward taller mountains on the opposite shore!
      const oppX = lake.cx - dirX * (lake.avgR * 1.45);
      const oppZ = lake.cz - dirZ * (lake.avgR * 1.45);
      const oppH = sampleMacroHeight(oppX, oppZ);
      const mountainBackdrop = clamp((oppH - lake.waterY) * 0.035, 0.0, 9.0);
      const score = elevScore + mountainBackdrop + s.moss * 1.5;

      if (score > bestScore) {
        bestScore = score;
        const lookYaw = Math.atan2(lake.cx - px, lake.cz - pz);
        best = { x: px, y: s.height, z: pz, yaw: lookYaw, lake };
      }
    }
  }

  if (best) return best;
  const fx = lake.cx + lake.rx * 1.35;
  const fz = lake.cz;
  return { x: fx, y: getTerrainHeight(fx, fz), z: fz, yaw: Math.atan2(lake.cx - fx, lake.cz - fz), lake };
}

export function findVolcanoOverlook() {
  const v = getVolcanoSpec();
  const n = new THREE.Vector3();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const dist = v.craterR + 24.0;
    const px = v.x + Math.cos(a) * dist;
    const pz = v.z + Math.sin(a) * dist;
    getTerrainNormal(px, pz, n, 1.0);
    if (n.y > 0.68) {
      return { x: px, y: getTerrainHeight(px, pz), z: pz, yaw: Math.atan2(v.x - px, v.z - pz) };
    }
  }
  const fx = v.x + v.craterR + 22;
  const fz = v.z;
  return { x: fx, y: getTerrainHeight(fx, fz), z: fz, yaw: Math.atan2(v.x - fx, v.z - fz) };
}
