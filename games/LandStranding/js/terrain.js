/**
 * High-Performance Infinite 4-LOD Terrain Chunk Streamer + Far Horizon Mountain Ring,
 * Branched Non-Repeating Triplanar Basalt & Woolly Moss PBR Shader,
 * Multi-Scale Basalt Boulders, Small Cobbles & Volcanic Stone Clusters,
 * and Multi-Colored Icelandic Lupin Drifts, Sparse Grass, Bushes & Cotton Grass.
 */
import * as THREE from 'three';
import {
  clamp,
  mix,
  smoothstep,
  hash2i,
  fbm2,
  ridged2
} from './noise.js';
import {
  CELL_SIZE,
  getCellFeatures,
  sampleWorld,
  sampleFarWorld,
  getTerrainHeight,
  getTerrainNormal,
  getActiveCavePortalsNear,
  hasTerrainCaveInBox,
  sampleTerrainCaveMeta
} from './world.js';
import { ATMO_UNIFORMS, ATMO_GLSL_PARS, SNOW_FUNCS_GLSL, enhanceMaterialWithAtmo, injectAtmoIndoorLighting } from './atmosphere.js';

export const CHUNK_SIZE = 160;
const SKIRT_DROP = 18.0;
const GRID_RADIUS = 9; // Circular 9-chunk radius (~1470..1550m, generous overlap with farMesh innerR=1200m)
const LOD_SEGS = [48, 30, 20, 14];
const LOD_SEGS_FAST = [28, 16, 10, 6];
const MAX_BUILDS_PER_FRAME = 4;

const chunkIndexCache = new Map();
function getChunkIndices(segs) {
  let cached = chunkIndexCache.get(segs);
  if (cached) return cached;
  const gridN = segs + 1;
  const mainVertCount = gridN * gridN;
  const indices = new Uint32Array(segs * segs * 6 + segs * 4 * 6);
  let ip = 0;
  for (let iz = 0; iz < segs; iz++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iz * gridN + ix;
      const b = a + 1;
      const c = a + gridN;
      const d = c + 1;
      indices[ip++] = a; indices[ip++] = c; indices[ip++] = b;
      indices[ip++] = b; indices[ip++] = c; indices[ip++] = d;
    }
  }
  let sv = mainVertCount;
  const appendSkirtIndices = (reverseWinding) => {
    const startTopSv = sv;
    sv += gridN;
    const startBotSv = sv;
    sv += gridN;
    for (let i = 0; i < segs; i++) {
      const t0 = startTopSv + i;
      const t1 = startTopSv + i + 1;
      const b0 = startBotSv + i;
      const b1 = startBotSv + i + 1;
      if (reverseWinding) {
        indices[ip++] = t0; indices[ip++] = t1; indices[ip++] = b0;
        indices[ip++] = t1; indices[ip++] = b1; indices[ip++] = b0;
      } else {
        indices[ip++] = t0; indices[ip++] = b0; indices[ip++] = t1;
        indices[ip++] = t1; indices[ip++] = b0; indices[ip++] = b1;
      }
    }
  };
  appendSkirtIndices(true);
  appendSkirtIndices(false);
  appendSkirtIndices(false);
  appendSkirtIndices(true);
  chunkIndexCache.set(segs, indices);
  return indices;
}

function getLodForRing(ringDist) {
  if (ringDist <= 1) return 0; // 0..240m
  if (ringDist <= 3) return 1; // 240..560m
  if (ringDist <= 6) return 2; // 560..1040m
  return 3;                    // 1040..1520m
}

function getDetailLodForRing(ringDist) {
  if (ringDist <= 1) return 0; // 0..240m: full foreground flora, grass, cobbles & boulders
  if (ringDist <= 2) return 1; // 240..400m: mid-range lupin colonies, bushes, cushions & outcrops
  if (ringDist <= 4) return 2; // 400..720m: hero basalt outcrops & volcanic spires
  return 3;                    // 720..1520m: pure terrain mesh
}

/**
 * Build local-space terrain chunk geometry with edge skirts.
 * Samples sampleWorld ONCE per vertex and derives smooth normals directly from the height grid (5x faster!).
 */
function buildChunkGeometry(cx, cz, segs, skipCave = false) {
  const worldOriginX = cx * CHUNK_SIZE;
  const worldOriginZ = cz * CHUNK_SIZE;
  const gridN = segs + 1;
  const step = CHUNK_SIZE / segs;
  const mainVertCount = gridN * gridN;
  const skirtVertCount = gridN * 8;
  const totalVerts = mainVertCount + skirtVertCount;

  const positions = new Float32Array(totalVerts * 3);
  const heights = new Float32Array(mainVertCount);
  const normals = new Float32Array(totalVerts * 3);
  const surfAttr = new Float32Array(totalVerts * 4);
  const hydroAttr = new Float32Array(totalVerts * 4);
  const caveAttr = new Float32Array(totalVerts * 3);
  const checkCave = !skipCave && hasTerrainCaveInBox(
    worldOriginX - CHUNK_SIZE * 0.5 - 24,
    worldOriginX + CHUNK_SIZE * 0.5 + 24,
    worldOriginZ - CHUNK_SIZE * 0.5 - 24,
    worldOriginZ + CHUNK_SIZE * 0.5 + 24
  );

  const tmpSample = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5,
    caveSignedD: 99, caveWaterY: 16, caveOverburden: 0
  };
  const tmpCaveMeta = { nearPortal: 0.0, inApron: false, skirtCeilY: -1e6 };

  for (let iz = 0; iz <= segs; iz++) {
    const lz = (iz / segs - 0.5) * CHUNK_SIZE;
    const wz = worldOriginZ + lz;
    for (let ix = 0; ix <= segs; ix++) {
      const lx = (ix / segs - 0.5) * CHUNK_SIZE;
      const wx = worldOriginX + lx;
      const vi = iz * gridN + ix;

      sampleWorld(wx, wz, tmpSample);

      positions[vi * 3] = lx;
      positions[vi * 3 + 1] = tmpSample.height;
      positions[vi * 3 + 2] = lz;
      heights[vi] = tmpSample.height;

      surfAttr[vi * 4] = tmpSample.glacier || 0;
      surfAttr[vi * 4 + 1] = tmpSample.cliff;
      surfAttr[vi * 4 + 2] = tmpSample.path;
      surfAttr[vi * 4 + 3] = tmpSample.scree;

      hydroAttr[vi * 4] = tmpSample.wetness;
      hydroAttr[vi * 4 + 1] = tmpSample.riverMask;
      hydroAttr[vi * 4 + 2] = tmpSample.hummockAO;
      hydroAttr[vi * 4 + 3] = tmpSample.snow;

      if (!checkCave) {
        caveAttr[vi * 3] = 0.0;
        caveAttr[vi * 3 + 1] = 0.0;
        caveAttr[vi * 3 + 2] = -1e6;
      } else {
        sampleTerrainCaveMeta(wx, wz, tmpCaveMeta);
        caveAttr[vi * 3] = tmpCaveMeta.nearPortal;
        caveAttr[vi * 3 + 1] = 0.0;
        caveAttr[vi * 3 + 2] = tmpCaveMeta.skirtCeilY;
      }
    }
  }

  // Compute smooth analytical grid normals from neighboring heights (matches border vertices across chunks!)
  for (let iz = 0; iz <= segs; iz++) {
    const wz = worldOriginZ + (iz / segs - 0.5) * CHUNK_SIZE;
    for (let ix = 0; ix <= segs; ix++) {
      const wx = worldOriginX + (ix / segs - 0.5) * CHUNK_SIZE;
      const vi = iz * gridN + ix;

      const hL = ix > 0 ? positions[(vi - 1) * 3 + 1] : getTerrainHeight(wx - step, wz);
      const hR = ix < segs ? positions[(vi + 1) * 3 + 1] : getTerrainHeight(wx + step, wz);
      const hD = iz > 0 ? positions[(vi - gridN) * 3 + 1] : getTerrainHeight(wx, wz - step);
      const hU = iz < segs ? positions[(vi + gridN) * 3 + 1] : getTerrainHeight(wx, wz + step);

      const nx = hL - hR;
      const ny = 2.0 * step;
      const nz = hD - hU;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      normals[vi * 3] = nx * invLen;
      normals[vi * 3 + 1] = ny * invLen;
      normals[vi * 3 + 2] = nz * invLen;
    }
  }

  let sv = mainVertCount;
  const addSkirtVerts = (edgeIndices) => {
    // Duplicate top-edge + bottom-edge vertices so `aCave.y === 1.0` strictly on skirt quads without bleeding onto surface!
    for (let i = 0; i < edgeIndices.length; i++) {
      const src = edgeIndices[i];
      positions[sv * 3] = positions[src * 3];
      positions[sv * 3 + 1] = positions[src * 3 + 1];
      positions[sv * 3 + 2] = positions[src * 3 + 2];
      normals[sv * 3] = normals[src * 3];
      normals[sv * 3 + 1] = normals[src * 3 + 1];
      normals[sv * 3 + 2] = normals[src * 3 + 2];
      for (let k = 0; k < 4; k++) {
        surfAttr[sv * 4 + k] = surfAttr[src * 4 + k];
        hydroAttr[sv * 4 + k] = hydroAttr[src * 4 + k];
      }
      caveAttr[sv * 3] = caveAttr[src * 3];
      caveAttr[sv * 3 + 1] = 1.0;
      caveAttr[sv * 3 + 2] = caveAttr[src * 3 + 2];
      sv++;
    }
    for (let i = 0; i < edgeIndices.length; i++) {
      const src = edgeIndices[i];
      positions[sv * 3] = positions[src * 3];
      positions[sv * 3 + 1] = positions[src * 3 + 1] - SKIRT_DROP;
      positions[sv * 3 + 2] = positions[src * 3 + 2];
      normals[sv * 3] = normals[src * 3];
      normals[sv * 3 + 1] = normals[src * 3 + 1];
      normals[sv * 3 + 2] = normals[src * 3 + 2];
      for (let k = 0; k < 4; k++) {
        surfAttr[sv * 4 + k] = surfAttr[src * 4 + k];
        hydroAttr[sv * 4 + k] = hydroAttr[src * 4 + k];
      }
      caveAttr[sv * 3] = caveAttr[src * 3];
      caveAttr[sv * 3 + 1] = 1.0;
      caveAttr[sv * 3 + 2] = caveAttr[src * 3 + 2];
      sv++;
    }
  };

  const topEdge = [];
  const botEdge = [];
  const leftEdge = [];
  const rightEdge = [];
  for (let i = 0; i <= segs; i++) {
    topEdge.push(i);
    botEdge.push(segs * gridN + i);
    leftEdge.push(i * gridN);
    rightEdge.push(i * gridN + segs);
  }
  // Outward-facing skirt winding (closes 100% of LOD chunk-border sky cracks on steep cliffs!)
  addSkirtVerts(topEdge);
  addSkirtVerts(botEdge);
  addSkirtVerts(leftEdge);
  addSkirtVerts(rightEdge);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('aSurf', new THREE.BufferAttribute(surfAttr, 4));
  geo.setAttribute('aHydro', new THREE.BufferAttribute(hydroAttr, 4));
  geo.setAttribute('aCave', new THREE.BufferAttribute(caveAttr, 3));
  geo.setIndex(new THREE.BufferAttribute(getChunkIndices(segs), 1));
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return { geo, heights, normals, segs };
}

/**
 * Weld duplicate unshared vertices (Three.js IcosahedronGeometry is non-indexed -> flat per-triangle normals!)
 * into a clean indexed BufferGeometry and compute genuine smooth area-weighted vertex normals.
 */
function weldAndSmoothGeo(rawGeo) {
  const posAttr = rawGeo.attributes.position;
  const uvAttr = rawGeo.attributes.uv;
  const vertMap = new Map();
  const outPos = [];
  const outUv = uvAttr ? [] : null;
  const outIdx = [];

  const getIndex = (vi) => {
    const x = posAttr.getX(vi);
    const y = posAttr.getY(vi);
    const z = posAttr.getZ(vi);
    const key = `${Math.round(x * 2000)},${Math.round(y * 2000)},${Math.round(z * 2000)}`;
    let idx = vertMap.get(key);
    if (idx === undefined) {
      idx = outPos.length / 3;
      vertMap.set(key, idx);
      outPos.push(x, y, z);
      if (outUv) outUv.push(uvAttr.getX(vi), uvAttr.getY(vi));
    }
    return idx;
  };

  if (rawGeo.index) {
    const srcIdx = rawGeo.index.array;
    for (let i = 0; i < srcIdx.length; i++) outIdx.push(getIndex(srcIdx[i]));
  } else {
    for (let i = 0; i < posAttr.count; i++) outIdx.push(getIndex(i));
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
  if (outUv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(outUv, 2));
  geo.setIndex(outIdx);
  geo.computeVertexNormals();
  rawGeo.dispose();
  return geo;
}

/** Build organically sculpted smooth-normal Icelandic basalt boulder with a gently flared earth-hugging base skirt. */
function createNaturalBasaltRockGeo(seed = 101, detail = 3, verticalBias = 0.78) {
  const raw = new THREE.IcosahedronGeometry(1.0, detail);
  const pos = raw.attributes.position;
  const origYs = detail >= 1 ? new Float32Array(pos.count) : null;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (origYs) origYs[i] = v.y;
    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    const macro = fbm2(nx * 1.35 + seed * 0.23, nz * 1.35 - ny * 0.85, 3, seed + 17);
    const ridgeA = ridged2(nx * 2.05 - ny * 0.7 + seed * 0.13, nz * 2.05 + ny * 0.65, 3, seed + 41);
    const r = 0.66 + macro * 0.26 + Math.pow(ridgeA, 1.35) * 0.28;
    // Gently flare the lower skirt outward so the rock emerges organically out of the hillside instead of pinching!
    const baseFlare = 1.0 + smoothstep(0.18, -0.55, ny) * 0.34;
    const flatBottom = ny < -0.18 ? mix(1.0, 0.38, smoothstep(-0.18, -0.75, ny)) : 1.0;

    v.set(nx * r * baseFlare, ny * r * verticalBias * flatBottom, nz * r * baseFlare);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  if (!origYs) return weldAndSmoothGeo(raw);
  const keptPos = [];
  for (let t = 0; t < pos.count; t += 3) {
    if (origYs[t] < -0.45 && origYs[t + 1] < -0.45 && origYs[t + 2] < -0.45) continue;
    for (let k = 0; k < 3; k++) keptPos.push(pos.getX(t + k), pos.getY(t + k), pos.getZ(t + k));
  }
  raw.dispose();
  const keptGeo = new THREE.BufferGeometry();
  keptGeo.setAttribute('position', new THREE.Float32BufferAttribute(keptPos, 3));
  return weldAndSmoothGeo(keptGeo);
}

/**
 * Build multi-tiered organic Icelandic basalt crag formation.
 * Welds vertices per lobe for 100% smooth interpolated vertex normals (ZERO low-poly triangle facets!).
 */
function createJaggedLavaCragGeo(seed = 37) {
  const lobes = [
    { ox: 0.0,  oy: 0.08,  oz: 0.0,  sx: 1.24, sy: 0.92, sz: 1.06, ry: 0.3, s: seed },
    { ox: 0.70, oy: -0.06, oz: 0.32, sx: 0.90, sy: 0.62, sz: 0.86, ry: 1.9, s: seed + 23 }
  ];

  const pos = [];
  const norm = [];
  const idx = [];
  let vBase = 0;
  const v = new THREE.Vector3();

  for (const lb of lobes) {
    const raw = new THREE.IcosahedronGeometry(1.0, 1);
    const p = raw.attributes.position;
    const origYs = new Float32Array(p.count);
    const cs = Math.cos(lb.ry);
    const sn = Math.sin(lb.ry);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      origYs[i] = v.y;
      const macro = fbm2(v.x * 1.35 + lb.s * 0.19, v.z * 1.35 - v.y * 0.85, 3, lb.s + 5);
      const ridge = ridged2(v.x * 1.95 + lb.s * 0.17, v.z * 1.95 - v.y * 1.05, 3, lb.s + 11);
      const strata = Math.sin(v.y * 5.2 + lb.s) * 0.055;
      const r = 0.66 + macro * 0.24 + Math.pow(ridge, 1.30) * 0.30 + strata;
      const peakTaper = v.y > 0.18 ? (1.0 - v.y * 0.18) : 1.0;
      const baseFlare = 1.0 + smoothstep(0.15, -0.55, v.y) * 0.32;
      const flatBot = v.y < -0.20 ? mix(1.0, 0.36, smoothstep(-0.20, -0.78, v.y)) : 1.0;
      const lx = v.x * r * lb.sx * peakTaper * baseFlare;
      const ly = v.y * r * lb.sy * flatBot + lb.oy;
      const lz = v.z * r * lb.sz * peakTaper * baseFlare;
      p.setXYZ(i, lb.ox + lx * cs - lz * sn, ly, lb.oz + lx * sn + lz * cs);
    }
    const keptPos = [];
    for (let t = 0; t < p.count; t += 3) {
      if (origYs[t] < -0.45 && origYs[t + 1] < -0.45 && origYs[t + 2] < -0.45) continue;
      for (let k = 0; k < 3; k++) keptPos.push(p.getX(t + k), p.getY(t + k), p.getZ(t + k));
    }
    raw.dispose();
    const keptGeo = new THREE.BufferGeometry();
    keptGeo.setAttribute('position', new THREE.Float32BufferAttribute(keptPos, 3));
    const g = weldAndSmoothGeo(keptGeo);
    const gp = g.attributes.position;
    const gn = g.attributes.normal;
    for (let i = 0; i < gp.count; i++) {
      pos.push(gp.getX(i), gp.getY(i), gp.getZ(i));
      norm.push(gn.getX(i), gn.getY(i), gn.getZ(i));
    }
    const gi = g.index.array;
    for (let i = 0; i < gi.length; i++) idx.push(gi[i] + vBase);
    vBase += gp.count;
    g.dispose();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setIndex(idx);
  return geo;
}

/**
 * Build iconic towering basalt volcanic pinnacle / crag spire with 100% smooth welded normals.
 */
function createVolcanicSpireGeo(seed = 83) {
  const parts = [
    { ox: 0.0,  oy: 1.05, oz: 0.0,  sx: 0.94, sy: 1.85, sz: 0.86, leanX: 0.18,  ry: 0.5, s: seed },
    { ox: 0.60, oy: 0.34, oz: 0.26, sx: 0.72, sy: 0.92, sz: 0.68, leanX: -0.06, ry: 2.1, s: seed + 23 }
  ];

  const pos = [];
  const norm = [];
  const idx = [];
  let vBase = 0;
  const v = new THREE.Vector3();

  for (const pt of parts) {
    const raw = new THREE.IcosahedronGeometry(1.0, 2);
    const p = raw.attributes.position;
    const cs = Math.cos(pt.ry);
    const sn = Math.sin(pt.ry);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const ridge = ridged2(v.x * 2.1 + pt.s * 0.13, v.z * 2.1 - v.y * 1.0, 3, pt.s + 7);
      const r = 0.68 + ridge * 0.34;
      const hNorm = clamp((v.y + 1.0) * 0.5, 0.0, 1.0);
      const taper = mix(1.36, 0.26, Math.pow(hNorm, 1.15));
      const lx = v.x * r * pt.sx * taper + hNorm * pt.leanX;
      const ly = (v.y * 0.5 + 0.42) * r * pt.sy + pt.oy * 0.42;
      const lz = v.z * r * pt.sz * taper;
      p.setXYZ(i, pt.ox + lx * cs - lz * sn, ly, pt.oz + lx * sn + lz * cs);
    }
    const g = weldAndSmoothGeo(raw);
    const gp = g.attributes.position;
    const gn = g.attributes.normal;
    for (let i = 0; i < gp.count; i++) {
      pos.push(gp.getX(i), gp.getY(i), gp.getZ(i));
      norm.push(gn.getX(i), gn.getY(i), gn.getZ(i));
    }
    const gi = g.index.array;
    for (let i = 0; i < gi.length; i++) idx.push(gi[i] + vBase);
    vBase += gp.count;
    g.dispose();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setIndex(idx);
  return geo;
}

/** Build smooth weathered volcanic basalt cobble geometry (welded detail=0 -> 20 smooth-shaded tris, light tri budget!). */
function createFacetedCobbleGeo(seed = 67) {
  const raw = new THREE.IcosahedronGeometry(1.0, 0);
  const pos = raw.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = fbm2(v.x * 1.45 + seed * 0.19, v.z * 1.45 - v.y * 1.0, 2, seed + 13);
    const r = 0.76 + n * 0.32;
    const baseFlare = 1.0 + smoothstep(0.15, -0.55, v.y) * 0.24;
    const flatBot = v.y < -0.20 ? mix(1.0, 0.42, smoothstep(-0.20, -0.75, v.y)) : 1.0;
    pos.setXYZ(i, v.x * r * baseFlare, v.y * r * 0.58 * flatBot, v.z * r * baseFlare);
  }
  return weldAndSmoothGeo(raw);
}

/**
 * Build a smooth 4-stone weathered volcanic pebble cluster (welded detail=0 -> 80 tris/cluster, -75% tri cost!).
 */
function createSmallStoneClusterGeo() {
  const stones = [
    { ox: 0.0,   oz: 0.0,   sx: 0.17, sy: 0.085, sz: 0.14, ry: 0.4, seed: 11 },
    { ox: 0.42,  oz: 0.26,  sx: 0.13, sy: 0.068, sz: 0.11, ry: 1.7, seed: 23 },
    { ox: -0.38, oz: 0.32,  sx: 0.15, sy: 0.075, sz: 0.12, ry: 2.8, seed: 37 },
    { ox: 0.26,  oz: -0.38, sx: 0.11, sy: 0.058, sz: 0.10, ry: 4.1, seed: 53 }
  ];

  const pos = [];
  const norm = [];
  const idx = [];
  let vBase = 0;
  const v = new THREE.Vector3();

  for (const st of stones) {
    const raw = new THREE.IcosahedronGeometry(1.0, 0);
    const p = raw.attributes.position;
    const cs = Math.cos(st.ry);
    const sn = Math.sin(st.ry);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = fbm2(v.x * 1.4 + st.seed * 0.17, v.z * 1.4 - v.y * 1.1, 2, st.seed);
      const jitter = 0.78 + n * 0.38;
      const lx = v.x * st.sx * jitter;
      const ly = (v.y * 0.5 + 0.28) * st.sy * jitter;
      const lz = v.z * st.sz * jitter;
      p.setXYZ(i, st.ox + lx * cs - lz * sn, ly, st.oz + lx * sn + lz * cs);
    }
    const g = weldAndSmoothGeo(raw);
    const gp = g.attributes.position;
    const gn = g.attributes.normal;
    for (let i = 0; i < gp.count; i++) {
      pos.push(gp.getX(i), gp.getY(i), gp.getZ(i));
      norm.push(gn.getX(i), gn.getY(i), gn.getZ(i));
    }
    const gi = g.index.array;
    for (let i = 0; i < gi.length; i++) idx.push(gi[i] + vBase);
    vBase += gp.count;
    g.dispose();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setIndex(idx);
  return geo;
}

/**
 * Build silky-smooth organic Eldhraun mossy pillow-mound cluster (3 merged soft-skirted lobes, welded smooth normals).
 * Strips hidden bottom-hemisphere triangles (y < -0.22) buried underground to save ~45% triangles!
 */
function createMossCushionGeo() {
  const lobes = [
    { ox: 0.0,   oy: -0.02, oz: 0.0,  sx: 1.05, sy: 0.42, sz: 0.96, s: 17 },
    { ox: 0.68,  oy: -0.05, oz: 0.36, sx: 0.76, sy: 0.32, sz: 0.72, s: 41 },
    { ox: -0.62, oy: -0.06, oz: 0.30, sx: 0.72, sy: 0.28, sz: 0.68, s: 73 }
  ];
  const pos = [];
  const norm = [];
  const idx = [];
  let vBase = 0;
  const v = new THREE.Vector3();

  for (let li = 0; li < lobes.length; li++) {
    const lb = lobes[li];
    const raw = new THREE.IcosahedronGeometry(1.0, li === 0 ? 1 : 0);
    const p = raw.attributes.position;
    const origYs = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      origYs[i] = v.y;
      const lump = 0.80 + fbm2(v.x * 1.85 + lb.s * 0.21, v.z * 1.85 - v.y * 0.9, 2, lb.s) * 0.34;
      const crag = ridged2(v.x * 2.1 - lb.s * 0.13, v.z * 2.1 + v.y * 0.8, 2, lb.s + 19);
      const r = lump + (crag - 0.45) * 0.18;
      const skirtFlare = 1.0 + smoothstep(0.28, -0.35, v.y) * 0.42;
      const hY = v.y >= 0 ? Math.pow(v.y, 0.82) * r * lb.sy : v.y * 0.24 * lb.sy;
      p.setXYZ(
        i,
        lb.ox + v.x * r * lb.sx * skirtFlare,
        lb.oy + Math.max(-0.18, hY),
        lb.oz + v.z * r * lb.sz * skirtFlare
      );
    }
    const keptPos = [];
    for (let t = 0; t < p.count; t += 3) {
      if (origYs[t] < -0.10 && origYs[t + 1] < -0.10 && origYs[t + 2] < -0.10) continue;
      for (let k = 0; k < 3; k++) {
        keptPos.push(p.getX(t + k), p.getY(t + k), p.getZ(t + k));
      }
    }
    raw.dispose();
    const keptGeo = new THREE.BufferGeometry();
    keptGeo.setAttribute('position', new THREE.Float32BufferAttribute(keptPos, 3));
    const g = weldAndSmoothGeo(keptGeo);
    const gp = g.attributes.position;
    const gn = g.attributes.normal;
    for (let i = 0; i < gp.count; i++) {
      pos.push(gp.getX(i), gp.getY(i), gp.getZ(i));
      norm.push(gn.getX(i), gn.getY(i), gn.getZ(i));
    }
    const gi = g.index.array;
    for (let i = 0; i < gi.length; i++) idx.push(gi[i] + vBase);
    vBase += gp.count;
    g.dispose();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setIndex(idx);
  return geo;
}

/**
 * Build lush natural Icelandic meadow sedge grass carpet patch using 8 wider crossed curved alpha-tested cards.
 */
function createTussockGrassGeo() {
  const cards = 8;
  const pos = [];
  const norm = [];
  const uvs = [];
  const colors = [];
  const idx = [];
  let vBase = 0;

  for (let i = 0; i < cards; i++) {
    const ang = (i / cards) * Math.PI * 2 + hash2i(i, 11, 801) * 0.65;
    const rad = i < 2 ? (0.08 + i * 0.11) : (0.22 + Math.sqrt(hash2i(i, 13, 801)) * 0.72);
    const yaw = ang + (hash2i(i, 15, 801) - 0.5) * 1.4;
    const h = 0.24 + hash2i(i, 17, 801) * 0.16;
    const w = (0.28 + hash2i(i, 23, 801) * 0.16) * 1.18;
    const lean = 0.05 + hash2i(i, 19, 801) * 0.09;

    const cx = Math.cos(ang) * rad;
    const cz = Math.sin(ang) * rad;
    const tx = Math.cos(yaw);
    const tz = Math.sin(yaw);
    const lx = -tz;
    const lz = tx;

    const kind = hash2i(i, 29, 801);
    const baseCol = [0.28, 0.34, 0.22];
    const midCol = kind > 0.74 ? [0.64, 0.62, 0.34] : kind > 0.30 ? [0.46, 0.58, 0.26] : [0.38, 0.52, 0.25];
    const tipCol = kind > 0.74 ? [0.88, 0.84, 0.48] : kind > 0.30 ? [0.68, 0.78, 0.38] : [0.56, 0.70, 0.35];

    const p0x = cx, p0z = cz;
    const p1x = cx + lx * lean * 0.45, p1z = cz + lz * lean * 0.45;
    const p2x = cx + lx * lean * 1.10, p2z = cz + lz * lean * 1.10;

    // 2-segment curved card (6 verts, 4 tris)
    pos.push(
      p0x - tx * w, 0.0,      p0z - tz * w,
      p0x + tx * w, 0.0,      p0z + tz * w,
      p1x - tx * w, h * 0.52, p1z - tz * w,
      p1x + tx * w, h * 0.52, p1z + tz * w,
      p2x - tx * w, h,        p2z - tz * w,
      p2x + tx * w, h,        p2z + tz * w
    );
    uvs.push(
      0.02, 0.0,  0.98, 0.0,
      0.02, 0.52, 0.98, 0.52,
      0.02, 1.0,  0.98, 1.0
    );
    const rowCols = [baseCol, baseCol, midCol, midCol, tipCol, tipCol];
    for (let k = 0; k < 6; k++) {
      norm.push(lx * 0.18, 0.98, lz * 0.18);
      colors.push(rowCols[k][0], rowCols[k][1], rowCols[k][2]);
    }
    idx.push(
      vBase, vBase + 1, vBase + 2, vBase + 1, vBase + 3, vBase + 2,
      vBase + 2, vBase + 3, vBase + 4, vBase + 3, vBase + 5, vBase + 4
    );
    vBase += 6;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  return geo;
}

/**
 * Build lush full multi-spire Icelandic Nootka Lupin cluster using crossed UV-mapped botanical cards
 * with `aPetalMask` vertex attribute:
 * - aPetalMask = 0.0 on palmate 7-leaflet basal foliage cards (right half of lupinMap)
 * - aPetalMask = 1.0 on crossed floral raceme spike cards (left half of lupinMap)
 */
function createLupinClusterGeo() {
  const pos = [];
  const norm = [];
  const uvs = [];
  const colors = [];
  const petalMask = [];
  const idx = [];
  let vBase = 0;

  const pushQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, u0, v0, u1, v1, colBot, colTop, nx, ny, nz, isPetal) => {
    pos.push(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz);
    uvs.push(u0, v0, u1, v0, u0, v1, u1, v1);
    for (let k = 0; k < 2; k++) {
      norm.push(nx, ny, nz);
      colors.push(colBot[0], colBot[1], colBot[2]);
      petalMask.push(isPetal);
    }
    for (let k = 0; k < 2; k++) {
      norm.push(nx, ny, nz);
      colors.push(colTop[0], colTop[1], colTop[2]);
      petalMask.push(isPetal);
    }
    idx.push(vBase, vBase + 1, vBase + 2, vBase + 1, vBase + 3, vBase + 2);
    vBase += 4;
  };

  // 10 lush radiating palmate 7-leaflet lupin basal leaf cards (right half of lupinMap: u 0.52..0.98)
  const leaves = 10;
  for (let i = 0; i < leaves; i++) {
    const a = (i / leaves) * Math.PI * 2 + hash2i(i, 3, 851) * 0.48;
    const r0 = 0.03 + hash2i(i, 5, 851) * 0.14;
    const len = 0.28 + hash2i(i, 7, 851) * 0.16;
    const h0 = 0.12 + hash2i(i, 9, 851) * 0.14;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz * 0.16;
    const pz = dx * 0.16;
    const bx = dx * r0;
    const bz = dz * r0;
    const tx = bx + dx * len;
    const tz = bz + dz * len;
    const shade = 0.72 + hash2i(i, 11, 851) * 0.34;
    pushQuad(
      bx - px, 0.02, bz - pz,
      bx + px, 0.02, bz + pz,
      tx - px, h0,   tz - pz,
      tx + px, h0,   tz + pz,
      0.52, 0.02, 0.98, 0.98,
      [0.24 * shade, 0.36 * shade, 0.22 * shade],
      [0.34 * shade, 0.48 * shade, 0.30 * shade],
      dx * 0.22, 0.95, dz * 0.22,
      0.0
    );
  }

  // 4 lush crossed floral raceme spikes per cluster (left half of lupinMap: u 0.02..0.48)
  const stems = [
    { ox: 0.0,   oz: 0.0,   h: 1.00, leanX: 0.04,  leanZ: 0.02 },
    { ox: 0.19,  oz: -0.12, h: 0.86, leanX: 0.09,  leanZ: -0.05 },
    { ox: -0.18, oz: 0.11,  h: 0.78, leanX: -0.08, leanZ: 0.07 },
    { ox: 0.08,  oz: 0.18,  h: 0.70, leanX: 0.05,  leanZ: 0.08 }
  ];

  for (let s = 0; s < stems.length; s++) {
    const st = stems[s];
    const baseY = st.h * 0.12;
    const topY = st.h;
    const w = 0.16 + (s === 0 ? 0.025 : 0.0);
    const tx = st.ox + st.leanX;
    const tz = st.oz + st.leanZ;
    const yaw = hash2i(s, 17, 863) * Math.PI;
    for (let p = 0; p < 2; p++) {
      const ang = yaw + p * (Math.PI * 0.5);
      const px = Math.cos(ang) * w;
      const pz = Math.sin(ang) * w;
      const nx = -Math.sin(ang);
      const nz = Math.cos(ang);
      pushQuad(
        st.ox - px, baseY, st.oz - pz,
        st.ox + px, baseY, st.oz + pz,
        tx - px,    topY,  tz - pz,
        tx + px,    topY,  tz + pz,
        0.02, 0.02, 0.48, 0.98,
        [0.72, 0.72, 0.78],
        [1.15, 1.15, 1.18],
        nx * 0.65, 0.76, nz * 0.65,
        1.0
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('aPetalMask', new THREE.Float32BufferAttribute(petalMask, 1));
  geo.setIndex(idx);
  return geo;
}

/**
 * Build authentic Icelandic Silvery-Sage Woolly Willow (Salix lanata) & Deep Crowberry Shrub
 * using crossed leafy twig cards mapped to `bushMap` (500+ individual leaves per shrub!).
 */
function createIcelandicBushGeo() {
  const pos = [];
  const norm = [];
  const uvs = [];
  const colors = [];
  const idx = [];
  let vBase = 0;

  const cards = 14;
  for (let b = 0; b < cards; b++) {
    const a = (b / cards) * Math.PI * 2 + hash2i(b, 1, 901) * 0.48;
    const rad = b < 4 ? 0.04 : (0.12 + hash2i(b, 2, 901) * 0.24);
    const w = 0.22 + hash2i(b, 3, 901) * 0.14;
    const h = 0.26 + hash2i(b, 4, 901) * 0.18;
    const lean = 0.10 + hash2i(b, 5, 901) * 0.16;

    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz * w;
    const pz = dx * w;
    const bx = dx * rad;
    const bz = dz * rad;
    const tx = bx + dx * lean;
    const tz = bz + dz * lean;

    const tint = hash2i(b * 19, 5, 919);
    const botCol = [0.22, 0.26, 0.20];
    let topCol;
    if (tint < 0.46) topCol = [0.46, 0.56, 0.44];
    else if (tint < 0.85) topCol = [0.28, 0.44, 0.26];
    else topCol = [0.48, 0.34, 0.20];

    pos.push(
      bx - px, 0.0, bz - pz,
      bx + px, 0.0, bz + pz,
      tx - px, h,   tz - pz,
      tx + px, h,   tz + pz
    );
    uvs.push(0.02, 0.02, 0.98, 0.02, 0.02, 0.98, 0.98, 0.98);
    for (let k = 0; k < 2; k++) {
      norm.push(dx * 0.35, 0.92, dz * 0.35);
      colors.push(botCol[0], botCol[1], botCol[2]);
    }
    for (let k = 0; k < 2; k++) {
      norm.push(dx * 0.35, 0.92, dz * 0.35);
      colors.push(topCol[0], topCol[1], topCol[2]);
    }
    idx.push(vBase, vBase + 1, vBase + 2, vBase + 1, vBase + 3, vBase + 2);
    vBase += 4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  return geo;
}

/** Build crisp fluffy Arctic Cotton Grass (Eriophorum) tuft with crossed `cottonMap` fibrous white plumes! */
function createCottonGrassGeo() {
  const pos = [];
  const norm = [];
  const uvs = [];
  const colors = [];
  const idx = [];
  let vBase = 0;

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + hash2i(i, 1, 951) * 0.55;
    const r = 0.04 + hash2i(i, 2, 951) * 0.24;
    const h = 0.26 + hash2i(i, 3, 951) * 0.22;
    const lean = 0.06 + hash2i(i, 4, 951) * 0.10;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const px = -dz * 0.010;
    const pz = dx * 0.010;
    const bx = dx * r;
    const bz = dz * r;
    const tx = bx + dx * lean;
    const tz = bz + dz * lean;

    // Slender stem (sampled from solid white center of cottonMap so it stays opaque)
    pos.push(bx - px, 0, bz - pz, bx + px, 0, bz + pz, tx, h, tz);
    uvs.push(0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
    for (let k = 0; k < 3; k++) {
      norm.push(dx * 0.2, 0.96, dz * 0.2);
      colors.push(0.14, 0.22, 0.08);
    }
    idx.push(vBase, vBase + 1, vBase + 2);
    vBase += 3;

    if (i < 6) {
      const pr = 0.048 + hash2i(i, 6, 951) * 0.018;
      for (let p = 0; p < 2; p++) {
        const ang = a + p * (Math.PI * 0.5);
        const cx = Math.cos(ang) * pr;
        const cz = Math.sin(ang) * pr;
        pos.push(
          tx - cx, h - pr * 0.85, tz - cz,
          tx + cx, h - pr * 0.85, tz + cz,
          tx - cx, h + pr * 0.95, tz - cz,
          tx + cx, h + pr * 0.95, tz + cz
        );
        uvs.push(0.02, 0.02, 0.98, 0.02, 0.02, 0.98, 0.98, 0.98);
        for (let k = 0; k < 4; k++) {
          norm.push(0, 0.92, 0.38);
          colors.push(0.98, 0.99, 0.97);
        }
        idx.push(vBase, vBase + 1, vBase + 2, vBase + 1, vBase + 3, vBase + 2);
        vBase += 4;
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  return geo;
}

/** Build high-detail radial Far Horizon Ring geometry covering 1200m -> 12800m seamlessly (1 draw call, razor-smooth far peaks!). */
const FAR_RAD_SEGS = 144;
const FAR_RING_SEGS = 48;
function createFarHorizonRingGeo() {
  const radSegs = FAR_RAD_SEGS;
  const ringSegs = FAR_RING_SEGS;
  const innerR = 1200;
  const outerR = 12800;
  const vertCount = (radSegs + 1) * (ringSegs + 1);
  const pos = new Float32Array(vertCount * 3);
  const norm = new Float32Array(vertCount * 3);
  const surf = new Float32Array(vertCount * 4);
  const hydro = new Float32Array(vertCount * 4);
  const cave = new Float32Array(vertCount * 3);
  const idx = [];

  for (let r = 0; r <= ringSegs; r++) {
    const t = r / ringSegs;
    const radius = mix(innerR, outerR, Math.pow(t, 1.75));
    for (let a = 0; a <= radSegs; a++) {
      const ang = (a / radSegs) * Math.PI * 2;
      const vi = r * (radSegs + 1) + a;
      pos[vi * 3] = Math.cos(ang) * radius;
      pos[vi * 3 + 1] = 0;
      pos[vi * 3 + 2] = Math.sin(ang) * radius;
      norm[vi * 3 + 1] = 1;
      surf[vi * 4] = 0.0;
      surf[vi * 4 + 1] = 0.45;
      cave[vi * 3] = 0.0;
      cave[vi * 3 + 1] = 0.0;
      cave[vi * 3 + 2] = -1e6;
    }
  }

  for (let r = 0; r < ringSegs; r++) {
    for (let a = 0; a < radSegs; a++) {
      const v0 = r * (radSegs + 1) + a;
      const v1 = v0 + 1;
      const v2 = v0 + (radSegs + 1);
      const v3 = v2 + 1;
      idx.push(v0, v1, v2, v1, v3, v2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.setAttribute('aSurf', new THREE.BufferAttribute(surf, 4));
  geo.setAttribute('aHydro', new THREE.BufferAttribute(hydro, 4));
  geo.setAttribute('aCave', new THREE.BufferAttribute(cave, 3));
  geo.setIndex(idx);
  return geo;
}

export function createTerrainSystem(texLib, scene) {
  const root = new THREE.Group();
  scene.add(root);

  let terrainShaderFast = false;
  let detailTier = 'high'; // 'high' | 'med' | 'low'

  const MAX_CAVE_PORTALS = 24;
  const uCavePortalA = Array.from({ length: MAX_CAVE_PORTALS }, () => new THREE.Vector4(0, 0, 0, 0));
  const uCavePortalB = Array.from({ length: MAX_CAVE_PORTALS }, () => new THREE.Vector4(0, 1, 0, 0));
  const uCavePortalCount = { value: 0 };

  function syncCavePortalUniforms(px, pz) {
    const list = getActiveCavePortalsNear(px, pz, 2400.0, MAX_CAVE_PORTALS);
    uCavePortalCount.value = list.length;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      uCavePortalA[i].set(p.x, p.y, p.z, 1.0 / Math.max(p.rx, 0.5));
      uCavePortalB[i].set(p.inX, p.inZ, 1.0 / Math.max(p.ry, 0.5), p.isRiver ? 1.0 : 0.0);
    }
  }

  // Unified Terrain PBR Material (Live Chunks + Seamless Far-Horizon Ring)
  function createTerrainMaterial() {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.02
    });
    mat.fog = false;
    mat.customProgramCacheKey = () => (terrainShaderFast ? 'ls_iceland_terrain_v18_fast' : 'ls_iceland_terrain_v18_high');

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, ATMO_UNIFORMS);
      shader.uniforms.uNoiseLUT = { value: texLib.noiseLUT };
      shader.uniforms.uMossMap = { value: texLib.moss.map };
      shader.uniforms.uMossNorm = { value: texLib.moss.normalMap };
      shader.uniforms.uCliffMap = { value: texLib.basaltCliff.map };
      shader.uniforms.uCliffNorm = { value: texLib.basaltCliff.normalMap };
      shader.uniforms.uScreeMap = { value: texLib.scree.map };
      shader.uniforms.uScreeNorm = { value: texLib.scree.normalMap };
      shader.uniforms.uPathMap = { value: texLib.dirtPath.map };
      shader.uniforms.uPathNorm = { value: texLib.dirtPath.normalMap };
      shader.uniforms.uCavePortalA = { value: uCavePortalA };
      shader.uniforms.uCavePortalB = { value: uCavePortalB };
      shader.uniforms.uCavePortalCount = uCavePortalCount;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */`
          #include <common>
          attribute vec4 aSurf;
          attribute vec4 aHydro;
          attribute vec3 aCave;
          varying vec3 vWPos;
          varying vec3 vWNorm;
          varying vec4 vSurf;
          varying vec4 vHydro;
          varying vec3 vCave;
          ${SNOW_FUNCS_GLSL}
          `
        )
        .replace(
          '#include <begin_vertex>',
          /* glsl */`
          #include <begin_vertex>
          // Snow as real geometry: raise up-facing terrain by snow depth
          if (uSnowCover > 0.01) {
            vec4 snWp = vec4(transformed, 1.0);
            #ifdef USE_BATCHING
              snWp = batchingMatrix * snWp;
            #endif
            snWp = modelMatrix * snWp;
            float vSnowUp = normalize(objectNormal).y;
            float snM = snowMask(snWp.xz, vSnowUp, uSnowCover) * snowOpen(snWp.xyz);
            transformed.y += snM * snowDepth(uSnowCover) * (1.0 - 0.9 * snowTrack(snWp.xz));
          }
          `
        )
        .replace(
          '#include <project_vertex>',
          /* glsl */`
          #include <project_vertex>
          {
            vec4 wp = vec4(transformed, 1.0);
            vec3 wn = objectNormal;
            #ifdef USE_BATCHING
              wp = batchingMatrix * wp;
              wn = mat3(batchingMatrix) * wn;
            #endif
            wp = modelMatrix * wp;
            vWPos = wp.xyz;
            vWNorm = normalize(mat3(modelMatrix) * wn);
            vSurf = aSurf;
            vHydro = aHydro;
            vCave = aCave;
          }
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */`
          #include <common>
          uniform sampler2D uNoiseLUT;
          uniform sampler2D uMossMap;
          uniform sampler2D uMossNorm;
          uniform sampler2D uCliffMap;
          uniform sampler2D uCliffNorm;
          uniform sampler2D uScreeMap;
          uniform sampler2D uScreeNorm;
          uniform sampler2D uPathMap;
          uniform sampler2D uPathNorm;
          uniform vec4 uCavePortalA[24];
          uniform vec4 uCavePortalB[24];
          uniform int uCavePortalCount;
          varying vec3 vCave;

          varying vec3 vWPos;
          varying vec3 vWNorm;
          varying vec4 vSurf;
          varying vec4 vHydro;
          ${ATMO_GLSL_PARS}

          // 2-tap height-modulated stochastic sampler driven by Noise LUT (eliminates tiling at 2-4 fetches instead of 6!)
          void sampleStochastic2Tap(
            sampler2D albedoTex,
            sampler2D normTex,
            vec2 uv,
            vec2 dx,
            vec2 dy,
            float noiseK,
            out vec4 outAlbedo,
            out vec3 outNorm
          ) {
            float k = noiseK * 8.0;
            float ia = floor(k);
            float ib = ia + 1.0;
            float f = smoothstep(0.16, 0.84, fract(k));

            if (f < 0.002) {
              float h0 = atmoHash(vec2(ia, 3.7));
              float a0 = h0 * 6.2831853;
              float c0 = cos(a0), sn0 = sin(a0);
              mat2 r0 = mat2(c0, -sn0, sn0, c0);
              vec2 uv0 = r0 * uv + vec2(h0, fract(h0 * 17.31));
              vec2 dx0 = r0 * dx, dy0 = r0 * dy;
              outAlbedo = textureGrad(albedoTex, uv0, dx0, dy0);
              vec2 n0 = textureGrad(normTex, uv0, dx0, dy0).xy * 2.0 - 1.0;
              outNorm = normalize(vec3(mat2(c0, sn0, -sn0, c0) * n0, 1.0));
              return;
            }
            if (f > 0.998) {
              float h1 = atmoHash(vec2(ib, 3.7));
              float a1 = h1 * 6.2831853;
              float c1 = cos(a1), sn1 = sin(a1);
              mat2 r1 = mat2(c1, -sn1, sn1, c1);
              vec2 uv1 = r1 * uv + vec2(h1, fract(h1 * 17.31));
              vec2 dx1 = r1 * dx, dy1 = r1 * dy;
              outAlbedo = textureGrad(albedoTex, uv1, dx1, dy1);
              vec2 n1 = textureGrad(normTex, uv1, dx1, dy1).xy * 2.0 - 1.0;
              outNorm = normalize(vec3(mat2(c1, sn1, -sn1, c1) * n1, 1.0));
              return;
            }

            float h0 = atmoHash(vec2(ia, 3.7));
            float a0 = h0 * 6.2831853;
            float c0 = cos(a0), sn0 = sin(a0);
            mat2 r0 = mat2(c0, -sn0, sn0, c0);
            vec2 uv0 = r0 * uv + vec2(h0, fract(h0 * 17.31));
            vec2 dx0 = r0 * dx, dy0 = r0 * dy;
            vec4 s0 = textureGrad(albedoTex, uv0, dx0, dy0);
            vec2 n0 = mat2(c0, sn0, -sn0, c0) * (textureGrad(normTex, uv0, dx0, dy0).xy * 2.0 - 1.0);

            float h1 = atmoHash(vec2(ib, 3.7));
            float a1 = h1 * 6.2831853;
            float c1 = cos(a1), sn1 = sin(a1);
            mat2 r1 = mat2(c1, -sn1, sn1, c1);
            vec2 uv1 = r1 * uv + vec2(h1, fract(h1 * 17.31));
            vec2 dx1 = r1 * dx, dy1 = r1 * dy;
            vec4 s1 = textureGrad(albedoTex, uv1, dx1, dy1);
            vec2 n1 = mat2(c1, sn1, -sn1, c1) * (textureGrad(normTex, uv1, dx1, dy1).xy * 2.0 - 1.0);

            float hw0 = (1.0 - f) * (0.30 + s0.a * 1.40);
            float hw1 = f * (0.30 + s1.a * 1.40);
            float invW = 1.0 / max(hw0 + hw1, 0.0001);
            outAlbedo = (s0 * hw0 + s1 * hw1) * invW;
            outNorm = normalize(vec3((n0 * hw0 + n1 * hw1) * invW, 1.0));
          }

          // Stochastic cliff sampler: keeps V upright on vertical X/Z faces to preserve volcanic bedding strata!
          void sampleCliffStochastic2Tap(
            sampler2D albedoTex,
            sampler2D normTex,
            vec2 uv,
            vec2 dx,
            vec2 dy,
            float noiseK,
            bool allowRotate,
            out vec4 outAlbedo,
            out vec3 outNorm
          ) {
            float k = noiseK * 8.0;
            float ia = floor(k);
            float ib = ia + 1.0;
            float f = smoothstep(0.16, 0.84, fract(k));

            if (!allowRotate) {
              float h0 = atmoHash(vec2(ia, 9.1));
              float fl0 = fract(h0 * 11.3) > 0.5 ? -1.0 : 1.0;
              float sc0 = 0.88 + fract(h0 * 7.3) * 0.26;
              vec2 u0 = vec2(uv.x * fl0 * sc0 + h0, uv.y * sc0 + fract(h0 * 19.31));
              vec2 dx0 = vec2(dx.x * fl0 * sc0, dx.y * sc0);
              vec2 dy0 = vec2(dy.x * fl0 * sc0, dy.y * sc0);
              if (f < 0.002) {
                outAlbedo = textureGrad(albedoTex, u0, dx0, dy0);
                vec2 n0 = textureGrad(normTex, u0, dx0, dy0).xy * 2.0 - 1.0;
                n0.x *= fl0;
                outNorm = normalize(vec3(n0, 1.0));
                return;
              }
              float h1 = atmoHash(vec2(ib, 9.1));
              float fl1 = fract(h1 * 11.3) > 0.5 ? -1.0 : 1.0;
              float sc1 = 0.88 + fract(h1 * 7.3) * 0.26;
              vec2 u1 = vec2(uv.x * fl1 * sc1 + h1, uv.y * sc1 + fract(h1 * 19.31));
              vec2 dx1 = vec2(dx.x * fl1 * sc1, dx.y * sc1);
              vec2 dy1 = vec2(dy.x * fl1 * sc1, dy.y * sc1);
              if (f > 0.998) {
                outAlbedo = textureGrad(albedoTex, u1, dx1, dy1);
                vec2 n1 = textureGrad(normTex, u1, dx1, dy1).xy * 2.0 - 1.0;
                n1.x *= fl1;
                outNorm = normalize(vec3(n1, 1.0));
                return;
              }
              vec4 s0 = textureGrad(albedoTex, u0, dx0, dy0);
              vec2 n0 = textureGrad(normTex, u0, dx0, dy0).xy * 2.0 - 1.0;
              n0.x *= fl0;
              vec4 s1 = textureGrad(albedoTex, u1, dx1, dy1);
              vec2 n1 = textureGrad(normTex, u1, dx1, dy1).xy * 2.0 - 1.0;
              n1.x *= fl1;
              float hw0 = (1.0 - f) * (0.30 + s0.a * 1.40);
              float hw1 = f * (0.30 + s1.a * 1.40);
              float invW = 1.0 / max(hw0 + hw1, 0.0001);
              outAlbedo = (s0 * hw0 + s1 * hw1) * invW;
              outNorm = normalize(vec3((n0 * hw0 + n1 * hw1) * invW, 1.0));
              return;
            }

            sampleStochastic2Tap(albedoTex, normTex, uv, dx, dy, noiseK, outAlbedo, outNorm);
          }

          // Active-axis stochastic triplanar cliff sampler (skips negligible axes -> 1-2 active axes + upright strata!)
          void triplanarCliff2Tap(
            sampler2D albedoTex,
            sampler2D normTex,
            vec3 wp,
            vec3 wpDx,
            vec3 wpDy,
            vec3 wn,
            float sc,
            float noiseK,
            out vec4 outAlbedo,
            out vec3 outWorldNormDelta
          ) {
            vec3 bw = pow(abs(wn), vec3(8.0));
            bw /= max(bw.x + bw.y + bw.z, 0.0001);
            vec3 sgn = sign(wn);
            vec4 accCol = vec4(0.0);
            vec3 accNorm = vec3(0.0);
            float accW = 0.0;

            if (bw.x > 0.08) {
              vec4 cX; vec3 nX;
              sampleCliffStochastic2Tap(albedoTex, normTex, vec2(wp.z, wp.y) * sc, vec2(wpDx.z, wpDx.y) * sc, vec2(wpDy.z, wpDy.y) * sc, noiseK, false, cX, nX);
              accCol += cX * bw.x;
              accNorm += vec3(0.0, nX.y, nX.x * sgn.x) * bw.x;
              accW += bw.x;
            }
            if (bw.y > 0.08) {
              vec4 cY; vec3 nY;
              sampleCliffStochastic2Tap(albedoTex, normTex, wp.xz * sc, wpDx.xz * sc, wpDy.xz * sc, noiseK, true, cY, nY);
              accCol += cY * bw.y;
              accNorm += vec3(nY.x, 0.0, nY.y * sgn.y) * bw.y;
              accW += bw.y;
            }
            if (bw.z > 0.08) {
              vec4 cZ; vec3 nZ;
              sampleCliffStochastic2Tap(albedoTex, normTex, vec2(wp.x, wp.y) * sc, vec2(wpDx.x, wpDx.y) * sc, vec2(wpDy.x, wpDy.y) * sc, noiseK, false, cZ, nZ);
              accCol += cZ * bw.z;
              accNorm += vec3(nZ.x * sgn.z, nZ.y, 0.0) * bw.z;
              accW += bw.z;
            }
            float invW = 1.0 / max(accW, 0.0001);
            outAlbedo = accCol * invW;
            outWorldNormDelta = accNorm * invW;
          }

          float heightBlendFactor(float mask, float hA, float hB, float sharpness) {
            float wA = (1.0 - mask) + hA * 0.55;
            float wB = mask + hB * 0.55;
            return clamp((wB - wA) * sharpness + 0.5, 0.0, 1.0);
          }
          `
        )
        .replace(
          '#include <color_fragment>',
          /* glsl */`
          #include <color_fragment>
          vec3 wpDx = dFdx(vWPos);
          vec3 wpDy = dFdy(vWPos);
          // 1) Keep 64m terrain chunk skirts from ever hanging down through subterranean river or land caves!
          if (vCave.y > 0.5 && vCave.z > -1000.0 && vWPos.y < vCave.z + 0.65) {
            discard;
          }
          // 2) Pixel-exact 3D cave portal arch cutout for both River Caves and varied Land Caves (sealed by 3D basalt arch collar!)
          if (vCave.x > 0.001 && uCavePortalCount > 0) {
            for (int pi = 0; pi < 24; pi++) {
              if (pi >= uCavePortalCount) break;
              vec4 pA = uCavePortalA[pi];
              vec2 dXZ = vWPos.xz - pA.xz;
              if (dot(dXZ, dXZ) > 676.0) continue;
              vec4 pB = uCavePortalB[pi];
              float sAx = dXZ.x * pB.x + dXZ.y * pB.y;
              if (sAx >= 0.32 && sAx < 15.8) {
                float lat = dXZ.x * (-pB.y) + dXZ.y * pB.x;
                float dy = vWPos.y - pA.y;
                float u = lat * pA.w;
                float v = max(0.0, dy) * pB.z;
                float edgeRough = (atmoGNoise(vWPos.xz * 0.55 + vec2(vWPos.y * 0.45)) - 0.5) * 0.06;
                float r2 = u * u + v * v + edgeRough;
                if (dy > mix(-0.18, -1.05, pB.w) && r2 < 1.0) discard;
              }
            }
          }
          float lsRough = 0.92;
          float lsSnowUpY = 1.0;
          vec3 lsWorldNorm = normalize(vWNorm);
          if (uInReflection > 0.5) {
            // Ultra-fast planar lake reflection branch: skips normal maps, stochastic loops, triplanar & micro-detail!
            vec3 wp = vWPos;
            vec3 wn = lsWorldNorm;
            float slope = 1.0 - clamp(wn.y, 0.0, 1.0);
            vec4 nMac = texture2D(uNoiseLUT, wp.xz * 0.0042);
            float cliffRaw = clamp(max(vSurf.y * 0.82, smoothstep(0.28, 0.52, slope)), 0.0, 1.0);
            float screeRaw = clamp(vSurf.w * (1.0 - cliffRaw * 0.55), 0.0, 1.0);
            float glacierRaw = clamp(vSurf.x, 0.0, 1.0);
            float snowRaw = clamp(vHydro.w, 0.0, 1.0);

            vec4 mS = texture2D(uMossMap, wp.xz * 0.065);
            vec3 mossTint = mix(vec3(0.62, 0.72, 0.42), vec3(0.92, 0.95, 0.54), nMac.r);
            vec3 col = mS.rgb * mossTint * mix(0.60, 1.15, mS.a);
            if (screeRaw > 0.25) {
              vec4 sS = texture2D(uScreeMap, wp.xz * 0.09);
              col = mix(col, sS.rgb * vec3(0.76, 0.79, 0.83), screeRaw);
            }
            if (cliffRaw > 0.25) {
              vec2 cUv = (abs(wn.x) > abs(wn.z) ? wp.zy : wp.xy) * 0.024;
              vec3 cCol = texture2D(uCliffMap, cUv).rgb * vec3(0.60, 0.64, 0.69);
              col = mix(col, cCol, cliffRaw);
            }
            if (snowRaw > 0.15) {
              vec3 sCol = mix(vec3(0.54, 0.66, 0.80), vec3(0.86, 0.91, 0.96), clamp(0.42 + 0.58 * wn.y, 0.0, 1.0));
              col = mix(col, sCol, smoothstep(0.20, 0.60, snowRaw * smoothstep(0.30, 0.80, wn.y)));
            }
            if (glacierRaw > 0.15) {
              col = mix(col, vec3(0.62, 0.76, 0.84), smoothstep(0.20, 0.60, glacierRaw));
            }
            col *= mix(0.78, 1.04, sampleCloudShadow(wp.xz));
            lsSnowUpY = wn.y;
            diffuseColor.rgb = col;
          } else {
            vec3 wp = vWPos;
            vec3 wn = lsWorldNorm;
            vec2 wpXZ_dx = wpDx.xz;
            vec2 wpXZ_dy = wpDy.xz;

            float camDist = length(cameraPosition - wp);
            float closeFade = 1.0 - smoothstep(50.0, 220.0, camDist);
            float midFarWeight = smoothstep(32.0, 220.0, camDist);
            float farWeight = smoothstep(180.0, 1200.0, camDist);
            float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

            // LUT-driven macro/meso fields (2 L1-cached LUT taps)
            vec4 nMac = texture2D(uNoiseLUT, wp.xz * 0.0042);
            vec2 warpOff = (nMac.rg - 0.5) * 0.18;
            vec4 nMes = texture2D(uNoiseLUT, mat2(0.80, -0.60, 0.60, 0.80) * wp.xz * 0.023 + warpOff);

            float macroN = clamp((nMac.r * 0.68 + nMes.r * 0.32 - 0.5) * 1.35 + 0.5, 0.0, 1.0);
            float midN   = clamp((nMes.g * 0.72 + nMac.g * 0.28 - 0.5) * 1.45 + 0.5, 0.0, 1.0);
            float patchN = clamp((nMes.r * 0.56 + nMac.b * 0.44 - 0.5) * 1.40 + 0.5, 0.0, 1.0);
            float biomeN = clamp((nMac.g * 0.70 + nMac.r * 0.30 - 0.5) * 1.50 + 0.5, 0.0, 1.0);
            float erosionVein = nMes.b;
            #ifndef IS_MOBILE_TERRAIN
              float microGrain = closeFade > 0.01 ? textureGrad(uNoiseLUT, wp.xz * 0.55, wpXZ_dx * 0.55, wpXZ_dy * 0.55).a : 0.5;
            #else
              float microGrain = nMes.a;
            #endif

            float rockRib = smoothstep(0.58, 0.84, patchN) * smoothstep(0.22, 0.42, slope);
            float cliffRaw = clamp(max(max(vSurf.y * 0.82, smoothstep(0.28, 0.52, slope)), rockRib * 0.66), 0.0, 1.0);
            float screeRaw = clamp(vSurf.w * (1.0 - cliffRaw * 0.55), 0.0, 1.0);
            float pathRaw = clamp(vSurf.z * (1.0 - cliffRaw), 0.0, 1.0);
            float glacierRaw = clamp(vSurf.x, 0.0, 1.0);
            float snowRaw = clamp(vHydro.w, 0.0, 1.0);

            // 1) Distance-Banded Stochastic Velvety Icelandic Woolly Moss & Sedge Meadow (skip when fully hidden by steep cliff or deep snow!)
            vec4 mossSample = vec4(0.32, 0.38, 0.20, 0.5);
            vec3 mossN = vec3(0.0, 0.0, 1.0);
            bool needMoss = !((cliffRaw > 0.96 && wn.y < 0.24) || (snowRaw > 0.92 && wn.y > 0.55) || (glacierRaw > 0.92 && wn.y > 0.45));
            if (needMoss) {
              #ifdef IS_MOBILE_TERRAIN
                float mScale = camDist < 85.0 ? 0.36 : (camDist < 240.0 ? 0.085 : 0.026);
                vec2 mUv = wp.xz * mScale + warpOff * (0.18 * mScale * 10.0);
                mossSample = textureGrad(uMossMap, mUv, wpXZ_dx * mScale, wpXZ_dy * mScale);
                mossN = normalize(vec3((textureGrad(uMossNorm, mUv, wpXZ_dx * mScale, wpXZ_dy * mScale).xy * 2.0 - 1.0), 1.0));
              #else
                if (camDist > 280.0) {
                  vec2 mUv = wp.xz * 0.028 + warpOff * 0.25;
                  mossSample = textureGrad(uMossMap, mUv, wpXZ_dx * 0.028, wpXZ_dy * 0.028);
                  mossN = normalize(vec3((textureGrad(uMossNorm, mUv, wpXZ_dx * 0.028, wpXZ_dy * 0.028).xy * 2.0 - 1.0), 1.0));
                } else {
                  float wMid = smoothstep(55.0, 95.0, camDist);
                  if (wMid < 0.01) {
                    sampleStochastic2Tap(uMossMap, uMossNorm, wp.xz * 0.36, wpXZ_dx * 0.36, wpXZ_dy * 0.36, nMes.r, mossSample, mossN);
                  } else if (wMid > 0.99) {
                    sampleStochastic2Tap(uMossMap, uMossNorm, wp.xz * 0.085 + vec2(0.41, 0.17), wpXZ_dx * 0.085, wpXZ_dy * 0.085, nMac.g, mossSample, mossN);
                  } else {
                    vec4 sN, sM; vec3 nN, nM;
                    sampleStochastic2Tap(uMossMap, uMossNorm, wp.xz * 0.36, wpXZ_dx * 0.36, wpXZ_dy * 0.36, nMes.r, sN, nN);
                    sampleStochastic2Tap(uMossMap, uMossNorm, wp.xz * 0.085 + vec2(0.41, 0.17), wpXZ_dx * 0.085, wpXZ_dy * 0.085, nMac.g, sM, nM);
                    mossSample = mix(sN, sM, wMid);
                    mossN = normalize(mix(nN, nM, wMid));
                  }
                }
              #endif
            }
            float mossH = mossSample.a;

            // Fade vertex hummockAO beyond close range to avoid LOD1/LOD2 Worley aliasing
            float nearHummock = mix(0.55, vHydro.z, 1.0 - smoothstep(26.0, 115.0, camDist));
            float macroReliefAO = clamp(0.32 + macroN * 0.40 + midN * 0.28, 0.14, 1.0);
            float cushionAO = smoothstep(0.10, 0.88, mix(macroReliefAO, nearHummock, closeFade * 0.65) * 0.42 + mossH * 0.58);

            // Rich multi-biome Icelandic palette: deep olive-emerald hollows -> sunlit chartreuse -> silvery lichen ridges -> golden-russet sedge swales
            vec3 mossOlive  = vec3(0.62, 0.72, 0.42);
            vec3 mossSunlit = vec3(0.92, 0.95, 0.54);
            vec3 mossLichen = vec3(0.78, 0.82, 0.68);
            vec3 warmSedge  = vec3(0.86, 0.68, 0.40);

            vec3 mossTint = mix(mossOlive, mossSunlit, smoothstep(0.24, 0.76, macroN * 0.55 + midN * 0.45));
            mossTint = mix(mossTint, mossLichen, smoothstep(0.50, 0.84, biomeN) * 0.48);
            mossTint = mix(mossTint, warmSedge, smoothstep(0.54, 0.88, patchN + slope * 0.24) * 0.46);
            float bladeCrisp = mix(1.0, 0.88 + microGrain * 0.24, closeFade * 0.65);
            vec3 mossCol = mossSample.rgb * mossTint * mix(0.54, 1.24, cushionAO) * bladeCrisp;

            // Dark volcanic peat soil pockets eroding on slopes & thin soil patches
            float soilMask = smoothstep(0.14, 0.38, slope) * smoothstep(0.38, 0.76, 1.0 - patchN) * smoothstep(0.50, 0.14, mossH);
            vec3 peatSoil = vec3(0.14, 0.12, 0.10) * mix(0.78, 1.18, midN);
            mossCol = mix(mossCol, peatSoil, soilMask * 0.52);

            vec3 col = mossCol;
            vec3 horizN = mossN;
            float screeMask = 0.0;
            float pathMask = 0.0;
            float cliffMask = 0.0;
            float cliffDustMask = 0.0;
            float cliffMossMask = 0.0;
            vec3 cliffNormDelta = vec3(0.0);

            // 2) Volcanic Black Sandur & Angular Basalt Riverbed Shingle
            vec4 screeSample = vec4(0.24, 0.25, 0.27, 0.5);
            if (screeRaw > 0.01) {
              vec3 screeN = vec3(0.0, 0.0, 1.0);
              #ifdef IS_MOBILE_TERRAIN
                float sScale = camDist < 120.0 ? 0.38 : 0.095;
                vec2 sUv = wp.xz * sScale + warpOff * 0.25;
                screeSample = textureGrad(uScreeMap, sUv, wpXZ_dx * sScale, wpXZ_dy * sScale);
                screeN = normalize(vec3((textureGrad(uScreeNorm, sUv, wpXZ_dx * sScale, wpXZ_dy * sScale).xy * 2.0 - 1.0), 1.0));
              #else
                if (camDist > 260.0) {
                  vec2 sUv = wp.xz * 0.036 + vec2(0.63, 0.19);
                  screeSample = textureGrad(uScreeMap, sUv, wpXZ_dx * 0.036, wpXZ_dy * 0.036);
                  screeN = normalize(vec3((textureGrad(uScreeNorm, sUv, wpXZ_dx * 0.036, wpXZ_dy * 0.036).xy * 2.0 - 1.0), 1.0));
                } else {
                  float sw = smoothstep(55.0, 95.0, camDist);
                  if (sw < 0.01) {
                    sampleStochastic2Tap(uScreeMap, uScreeNorm, wp.xz * 0.42, wpXZ_dx * 0.42, wpXZ_dy * 0.42, nMes.g, screeSample, screeN);
                  } else if (sw > 0.99) {
                    sampleStochastic2Tap(uScreeMap, uScreeNorm, wp.xz * 0.11 + vec2(0.27, 0.61), wpXZ_dx * 0.11, wpXZ_dy * 0.11, nMac.r, screeSample, screeN);
                  } else {
                    vec4 scN, scM; vec3 snN, snM;
                    sampleStochastic2Tap(uScreeMap, uScreeNorm, wp.xz * 0.42, wpXZ_dx * 0.42, wpXZ_dy * 0.42, nMes.g, scN, snN);
                    sampleStochastic2Tap(uScreeMap, uScreeNorm, wp.xz * 0.11 + vec2(0.27, 0.61), wpXZ_dx * 0.11, wpXZ_dy * 0.11, nMac.r, scM, snM);
                    screeSample = mix(scN, scM, sw);
                    screeN = normalize(mix(snN, snM, sw));
                  }
                }
              #endif

              // Damp fine black volcanic sandur on low-slope river/lake beaches vs crisp angular basalt talus gravel on fans
              float sandurFlat = clamp((vHydro.y * 0.8 + smoothstep(0.45, 0.92, vHydro.x) * 0.7) * (1.0 - smoothstep(0.08, 0.26, slope)), 0.0, 1.0);
              vec3 gravelTone = mix(vec3(0.76, 0.79, 0.83), vec3(1.06, 1.08, 1.10), screeSample.a);
              vec3 screeCol = screeSample.rgb * gravelTone * mix(0.76, 1.14, screeSample.a) * mix(1.0, 0.90 + microGrain * 0.20, closeFade * 0.55);
              vec3 blackSandur = vec3(0.065, 0.070, 0.076) * mix(0.76, 1.24, screeSample.a * 0.45 + microGrain * 0.55);
              screeCol = mix(screeCol, blackSandur, sandurFlat * 0.52);

              float dryScreeAtten = mix(0.86, 1.0, clamp(vHydro.y * 1.2 + smoothstep(0.45, 0.85, vHydro.x), 0.0, 1.0));
              screeMask = heightBlendFactor(screeRaw * dryScreeAtten, mossH * 1.05, screeSample.a * 0.88, 4.2);
              // Subtle damp peat/soil collar right at the moss-scree boundary
              float edgePeat = smoothstep(0.08, 0.42, screeMask) * (1.0 - smoothstep(0.45, 0.85, screeMask));
              col = mix(col, screeCol, screeMask);
              col = mix(col, vec3(0.13, 0.11, 0.09), edgePeat * 0.34);
              horizN = mix(horizN, screeN * mix(1.0, 0.55, sandurFlat * 0.5), screeMask);
            }

            // 3) Compacted Volcanic Peat & Fine Grit Footpath / Village Lane
            if (pathRaw > 0.01) {
              vec4 pathSample; vec3 pathN;
              #ifdef IS_MOBILE_TERRAIN
                vec2 pUv = wp.xz * 0.46;
                pathSample = textureGrad(uPathMap, pUv, wpXZ_dx * 0.46, wpXZ_dy * 0.46);
                pathN = normalize(vec3((textureGrad(uPathNorm, pUv, wpXZ_dx * 0.46, wpXZ_dy * 0.46).xy * 2.0 - 1.0), 1.0));
              #else
                sampleStochastic2Tap(uPathMap, uPathNorm, wp.xz * 0.46, wpXZ_dx * 0.46, wpXZ_dy * 0.46, nMes.g, pathSample, pathN);
              #endif
              float centerDark = mix(1.0, 0.82, smoothstep(0.38, 0.88, pathRaw));
              vec3 pathCol = pathSample.rgb * vec3(1.08, 1.02, 0.90) * mix(0.76, 1.16, pathSample.a) * centerDark * mix(1.0, 0.88 + microGrain * 0.24, closeFade * 0.65);
              pathMask = heightBlendFactor(pathRaw, mossH, pathSample.a * 0.90, 4.2);
              col = mix(col, pathCol, pathMask);
              horizN = mix(horizN, pathN, pathMask);
            }

            // 4) Stratified Columnar Volcanic Basalt Cliffs + Concave Vertical Ash Chutes + Crisp Ledge Moss
            if (cliffRaw > 0.02) {
              vec3 wpRock = wp + vec3((nMac.r - 0.5) * 3.5, (nMac.g - 0.5) * 1.2, (nMac.b - 0.5) * 3.5);
              vec4 cliffMix;
              vec3 cliffTexNorm = vec3(0.0);

              #ifdef IS_MOBILE_TERRAIN
                float cScale = camDist < 160.0 ? 0.055 : 0.018;
                vec2 cUv, cDx, cDy;
                if (abs(wn.y) > 0.66) {
                  cUv = wpRock.xz * cScale; cDx = wpXZ_dx * cScale; cDy = wpXZ_dy * cScale;
                } else if (abs(wn.x) > abs(wn.z)) {
                  cUv = vec2(wpRock.z, wpRock.y) * cScale; cDx = vec2(wpDx.z, wpDx.y) * cScale; cDy = vec2(wpDy.z, wpDy.y) * cScale;
                } else {
                  cUv = vec2(wpRock.x, wpRock.y) * cScale; cDx = vec2(wpDx.x, wpDx.y) * cScale; cDy = vec2(wpDy.x, wpDy.y) * cScale;
                }
                cliffMix = textureGrad(uCliffMap, cUv, cDx, cDy);
                vec2 cn = textureGrad(uCliffNorm, cUv, cDx, cDy).xy * 2.0 - 1.0;
                cliffTexNorm = (abs(wn.y) > 0.66) ? vec3(cn.x, 0.0, cn.y) : (abs(wn.x) > abs(wn.z) ? vec3(0.0, cn.y, cn.x * sign(wn.x)) : vec3(cn.x * sign(wn.z), cn.y, 0.0));
              #else
                if (camDist > 280.0) {
                  vec2 cUv, cDx, cDy;
                  if (abs(wn.y) > 0.66) {
                    cUv = wpRock.xz * 0.018; cDx = wpXZ_dx * 0.018; cDy = wpXZ_dy * 0.018;
                  } else if (abs(wn.x) > abs(wn.z)) {
                    cUv = vec2(wpRock.z, wpRock.y) * 0.018; cDx = vec2(wpDx.z, wpDx.y) * 0.018; cDy = vec2(wpDy.z, wpDy.y) * 0.018;
                  } else {
                    cUv = vec2(wpRock.x, wpRock.y) * 0.018; cDx = vec2(wpDx.x, wpDx.y) * 0.018; cDy = vec2(wpDy.x, wpDy.y) * 0.018;
                  }
                  cliffMix = textureGrad(uCliffMap, cUv, cDx, cDy);
                  vec2 cn = textureGrad(uCliffNorm, cUv, cDx, cDy).xy * 2.0 - 1.0;
                  cliffTexNorm = (abs(wn.y) > 0.66) ? vec3(cn.x, 0.0, cn.y) : (abs(wn.x) > abs(wn.z) ? vec3(0.0, cn.y, cn.x * sign(wn.x)) : vec3(cn.x * sign(wn.z), cn.y, 0.0));
                } else {
                  float wCliffMid = smoothstep(85.0, 145.0, camDist);
                  if (wCliffMid < 0.01) {
                    triplanarCliff2Tap(uCliffMap, uCliffNorm, wpRock, wpDx, wpDy, wn, 0.068, nMes.r, cliffMix, cliffTexNorm);
                  } else if (wCliffMid > 0.99) {
                    triplanarCliff2Tap(uCliffMap, uCliffNorm, wpRock + vec3(17.3, 4.1, -11.7), wpDx, wpDy, wn, 0.024, nMac.r, cliffMix, cliffTexNorm);
                  } else {
                    vec4 cNear, cMid; vec3 nNear, nMid;
                    triplanarCliff2Tap(uCliffMap, uCliffNorm, wpRock, wpDx, wpDy, wn, 0.068, nMes.r, cNear, nNear);
                    triplanarCliff2Tap(uCliffMap, uCliffNorm, wpRock + vec3(17.3, 4.1, -11.7), wpDx, wpDy, wn, 0.024, nMac.r, cMid, nMid);
                    cliffMix = mix(cNear, cMid, wCliffMid);
                    cliffTexNorm = mix(nNear, nMid, wCliffMid);
                  }
                }
              #endif
              float cliffH = cliffMix.a;

              // Macro geological lava bedding strata + vertical ash/tephra chute accumulation
              float strataWave = sin(wp.y * 0.085 + nMac.r * 1.4) * 0.5 + 0.5;
              float strataShade = mix(0.86, 1.08, smoothstep(0.22, 0.78, strataWave));
              float strataWarm = smoothstep(0.68, 0.92, strataWave);

              float ashChute = texture2D(uNoiseLUT, vec2((wp.x * 0.72 + wp.z * 0.69) * 0.016, wp.y * 0.0045 + nMac.r * 0.12)).g;
              vec3 mineralTone = mix(vec3(0.76, 0.80, 0.85), vec3(1.04, 1.06, 1.08), smoothstep(0.24, 0.78, patchN));
              mineralTone = mix(mineralTone, vec3(0.96, 0.87, 0.78), strataWarm * 0.24);
              vec3 basaltCol = cliffMix.rgb * mineralTone * mix(0.74, 1.14, cliffH) * strataShade;

              // Subtle crustose rock lichen flecks on weathered lower/mid-altitude basalt ledges
              float altLichenFade = 1.0 - smoothstep(140.0, 230.0, wp.y);
              float rockLichen = smoothstep(0.68, 0.90, nMes.a) * smoothstep(0.35, 0.78, cliffH) * smoothstep(0.15, 0.65, wn.y) * altLichenFade;
              basaltCol = mix(basaltCol, vec3(0.32, 0.34, 0.30), rockLichen * 0.32);

              // Dark matte volcanic ash/tephra collecting in concave gullies & gentler scree slopes (exposing crisp rock ribs!)
              vec3 ashDeep  = vec3(0.038, 0.041, 0.046);
              vec3 ashSlate = vec3(0.082, 0.086, 0.092);
              vec3 ashWarm  = vec3(0.078, 0.068, 0.058);
              vec3 volcDustCol = mix(ashDeep, ashSlate, smoothstep(0.24, 0.78, ashChute * 0.55 + macroN * 0.45));
              volcDustCol = mix(volcDustCol, ashWarm, smoothstep(0.48, 0.84, patchN) * 0.32);
              volcDustCol *= mix(0.76, 1.24, microGrain * 0.50 + cliffH * 0.50);

              float rockProtrude = smoothstep(0.46, 0.84, cliffH * 0.52 + erosionVein * 0.48) * smoothstep(0.28, 0.62, slope);
              cliffDustMask = clamp((1.0 - smoothstep(0.28, 0.72, slope)) * 0.50 + ashChute * 0.34 * (1.0 - cliffH * 0.45) + screeRaw * 0.28 - rockProtrude * 0.44, 0.10, 0.74);
              vec3 slopeRockCol = mix(basaltCol, volcDustCol, cliffDustMask);

              // Crisp height-blended moss clinging ONLY to upper horizontal ledges/shoulders (sheer faces stay clean rock!)
              float altGrassFade = 1.0 - smoothstep(175.0, 255.0, wp.y + (macroN - 0.5) * 64.0 + (patchN - 0.5) * 28.0);
              float ledgeRaw = smoothstep(0.36, 0.68, wn.y + (midN - 0.5) * 0.18) * smoothstep(0.10, 0.48, macroN) * altGrassFade * (1.0 - screeRaw * 0.72);
              cliffMossMask = heightBlendFactor(ledgeRaw, cliffH * 0.86, mossH * 1.06, 4.2) * smoothstep(0.32, 0.48, wn.y);
              vec3 cliffCol = mix(slopeRockCol, mossCol * 0.94, cliffMossMask);

              cliffMask = heightBlendFactor(cliffRaw, mossH * 0.96, cliffH * 0.94, 3.6);
              col = mix(col, cliffCol, cliffMask);

              float dustNormScale = mix(1.08, 0.68, cliffDustMask);
              vec3 softMossN = vec3(mossN.x, 0.0, mossN.y) * 0.65;
              cliffNormDelta = mix(cliffTexNorm * dustNormScale, softMossN, cliffMossMask * 0.78);
            }

            // 5) Towering Icelandic High-Altitude Alpine Snowfields, Wind-Carved Sastrugi & Crevassed Glaciers
            float snowMask = 0.0;
            float glacierMask = 0.0;
            float iceGloss = 0.0;
            vec3 snowSastrugiN = vec3(0.0);

            float alpineBelt = smoothstep(185.0, 285.0, wp.y + (macroN - 0.5) * 80.0 + (patchN - 0.5) * 38.0) * (1.0 - cliffMask * 0.65);
            if (alpineBelt > 0.01) {
              vec3 tundraRock = mix(vec3(0.18, 0.20, 0.21), vec3(0.28, 0.26, 0.20), smoothstep(0.30, 0.78, midN));
              col = mix(col, tundraRock, alpineBelt * 0.62);
            }

            if (snowRaw > 0.005 || glacierRaw > 0.005) {
              float aspectBias = dot(normalize(vec2(wn.x, wn.z) + vec2(0.0001)), normalize(vec2(-0.62, -0.78))) * 0.20;
              vec4 nSnow = texture2D(uNoiseLUT, wp.xz * 0.045 + vec2(wp.y * 0.015) + warpOff * 0.4);
              float couloirGully = 1.0 - nMac.b * 0.60 - nMes.b * 0.40;
              float windPatch = nMac.g * 0.46 + nMes.r * 0.34 + nSnow.a * 0.20;

              float snowHold = smoothstep(0.42, 0.78, wn.y + (windPatch - 0.5) * 0.36 + (couloirGully - 0.48) * 0.34);
              float snowBreakup = (couloirGully - 0.48) * 0.54 + (nMac.r - 0.50) * 0.48 + (nMes.g - 0.50) * 0.26 + aspectBias;
              float transitionZone = smoothstep(0.01, 0.18, snowRaw) * (1.0 - smoothstep(0.68, 0.96, snowRaw) * 0.72);
              float snowSignal = snowRaw * (0.28 + 0.92 * snowHold) + snowBreakup * transitionZone;
              snowMask = clamp(smoothstep(0.26, 0.56, snowSignal), 0.0, 1.0);

              vec3 snowLit = vec3(0.86, 0.91, 0.96);
              vec3 snowShadow = vec3(0.54, 0.66, 0.80);
              vec3 snowCol = mix(snowShadow, snowLit, clamp(0.42 + 0.58 * wn.y + (windPatch - 0.5) * 0.24, 0.0, 1.0));
              col = mix(col, snowCol, snowMask);
              snowSastrugiN = vec3(nSnow.r - 0.5, 0.0, nSnow.g - 0.5) * (0.30 * snowMask);

              if (glacierRaw > 0.01) {
                float crevasse = nMes.b * 0.62 + nSnow.b * 0.38;
                float serac = nMes.a * 0.55 + nSnow.g * 0.45;
                float slopeHold = smoothstep(0.32, 0.72, wn.y + (serac - 0.5) * 0.28 + (couloirGully - 0.45) * 0.22);

                vec3 crevasseBlue = vec3(0.22, 0.45, 0.60);
                vec3 glacialIce   = vec3(0.58, 0.72, 0.80);
                vec3 firnWhite    = vec3(0.84, 0.89, 0.93);
                float deepCrack = 1.0 - smoothstep(0.10, 0.36, crevasse);
                vec3 iceCol = mix(glacialIce, firnWhite, smoothstep(0.25, 0.74, serac * 0.62 + crevasse * 0.48));
                iceCol = mix(iceCol, crevasseBlue, deepCrack * 0.82);

                float edgeBand = smoothstep(0.06, 0.48, glacierRaw) * (1.0 - smoothstep(0.45, 0.85, glacierRaw));
                float ashStreak = edgeBand * smoothstep(0.38, 0.74, nMes.g) * (1.0 - smoothstep(200.0, 310.0, wp.y));
                iceCol = mix(iceCol, vec3(0.20, 0.22, 0.24), ashStreak * 0.74);

                glacierMask = smoothstep(0.18, 0.58, glacierRaw * (0.42 + 0.72 * slopeHold) + (serac - 0.5) * 0.28 + (couloirGully - 0.48) * 0.22);
                col = mix(col, iceCol, glacierMask);
                iceGloss = glacierMask * (1.0 - ashStreak * 0.75) * (0.35 + 0.65 * deepCrack);
                horizN = mix(horizN, vec3((crevasse - 0.5) * 0.90, (serac - 0.5) * 0.90, 1.0), glacierMask * 0.80);
              }
            }

            // Grazing-angle woolly moss velvet sheen & glacier ice rim
            vec3 viewDir = normalize(cameraPosition - wp);
            float fres = pow(1.0 - max(dot(wn, viewDir), 0.0), 3.0);
            float mossCoverage = (1.0 - cliffMask) * (1.0 - screeMask) * (1.0 - pathMask) * (1.0 - snowMask) * (1.0 - glacierMask);
            col += vec3(0.064, 0.076, 0.024) * fres * mossCoverage * (1.0 - uNightFactor * 0.88);
            col += vec3(0.10, 0.22, 0.30) * fres * iceGloss * (1.0 - uNightFactor * 0.85);

            // Gentle overcast cloud shadows
            col *= mix(0.78, 1.04, sampleCloudShadow(wp.xz));

            // Rain & shore wetness darkening
            float wet = clamp(max(vHydro.x, uRainWetness * 0.72), 0.0, 1.0);
            float rockOrSoil = clamp(cliffMask + screeMask + pathMask, 0.0, 1.0);
            float rockWet = wet * mix(0.20, 0.85, rockOrSoil);
            float puddle = smoothstep(0.64, 0.86, midN) * smoothstep(0.94, 0.995, wn.y) * uRainWetness * clamp(pathMask + screeMask * 0.6, 0.0, 1.0);
            col *= mix(1.0, 0.72, rockWet * 0.58 + puddle * 0.35);

            vec2 microGrad = vec2(nMes.a - 0.5, microGrain - 0.5) * closeFade * mix(0.08, 0.16, mossCoverage);

            // Analytical macro/meso relief slopes from L1-cached offset taps of uNoiseLUT
            vec2 lutStep = vec2(0.0078125, 0.0);
            vec2 nMacX = texture2D(uNoiseLUT, wp.xz * 0.0042 + lutStep.xy).rg;
            vec2 nMacZ = texture2D(uNoiseLUT, wp.xz * 0.0042 + lutStep.yx).rg;
            vec2 dMac = vec2(nMacX.r - nMac.r, nMacZ.r - nMac.r) * 3.8;
            vec2 dMes = vec2(nMacX.g - nMac.g, nMacZ.g - nMac.g) * 2.6;
            vec2 macroSlope = dMac * mix(0.06, 0.22, farWeight) + dMes * mix(0.04, 0.16, midFarWeight) * (1.0 - farWeight * 0.55);
            vec3 macroNormDelta = vec3(-macroSlope.x, 0.0, -macroSlope.y) * (1.0 - snowMask * 0.60);

            float horizStrength = mix(0.88, 0.82, screeMask + pathMask * 0.20);
            vec3 flatDelta = vec3(horizN.x, 0.0, horizN.y) * horizStrength + vec3(microGrad.x, 0.0, microGrad.y) + macroNormDelta + snowSastrugiN;
            lsWorldNorm = normalize(wn + mix(flatDelta, cliffNormDelta + macroNormDelta * 0.55 + snowSastrugiN, cliffMask));

            // Specular AA
            vec3 dNdx = dFdx(lsWorldNorm);
            vec3 dNdy = dFdy(lsWorldNorm);
            float normVar = clamp(max(dot(dNdx, dNdx), dot(dNdy, dNdy)) * 4.5, 0.0, 0.82);

            float bareRockWeight = cliffMask * (1.0 - cliffDustMask * 0.72) * (1.0 - cliffMossMask * 0.85);
            lsRough = mix(0.95, 0.80, clamp(bareRockWeight * 0.85 + screeMask * 0.48, 0.0, 1.0));
            lsRough = mix(lsRough, 0.64, snowMask * 0.85);
            lsRough = mix(lsRough, 0.24, iceGloss * 0.90);
            lsRough = mix(lsRough, 0.44, clamp(rockWet * 0.72, 0.0, 0.82));
            float shoreGlaze = smoothstep(0.68, 0.96, vHydro.x) * screeMask * (1.0 - smoothstep(0.14, 0.34, slope));
            lsRough = mix(lsRough, 0.34, shoreGlaze * 0.78);
            lsRough = mix(lsRough, 0.22, puddle * 0.75 * (1.0 - smoothstep(0.16, 0.36, slope)));
            float minRough = mix(0.34, 0.68, smoothstep(0.20, 0.55, slope));
            lsRough = clamp(sqrt(lsRough * lsRough + normVar), minRough, 0.97);

            float thickCover = smoothstep(0.35, 0.85, uSnowCover);
            float microUpY = min(wn.y, lsWorldNorm.y * 0.55 + wn.y * 0.45);
            lsSnowUpY = mix(microUpY, wn.y, thickCover);

            diffuseColor.rgb = col;
          }
          `
        )
        .replace(
          '#include <normal_fragment_maps>',
          /* glsl */`
          #include <normal_fragment_maps>
          normal = normalize((viewMatrix * vec4(lsWorldNorm, 0.0)).xyz);
          `
        )
        .replace(
          '#include <roughnessmap_fragment>',
          /* glsl */`
          #include <roughnessmap_fragment>
          roughnessFactor = lsRough;
          `
        )
        .replace(
          '#include <tonemapping_fragment>',
          /* glsl */`
          gl_FragColor.rgb += sampleOdradekScan(vWPos, lsWorldNorm);
          gl_FragColor.rgb = applySnowCoverN(gl_FragColor.rgb, vWPos, vec3(0.0, clamp(lsSnowUpY, 0.0, 1.0), 0.0));
          gl_FragColor.rgb = applyIcelandAtmo(gl_FragColor.rgb, vWPos);
          #include <tonemapping_fragment>
          `
        );
      shader.fragmentShader = injectAtmoIndoorLighting(shader.fragmentShader, 'vWPos');
    };
    return mat;
  }

  const terrainMat = createTerrainMaterial();

  // Shared GLSL snippet matching terrainMat's exact LUT-driven moss albedo & normal so ground objects blend SEAMLESSLY!
  const TERRAIN_BLEND_GLSL = /* glsl */`
    vec3 evalTerrainMossColor(sampler2D mossMap, sampler2D noiseLUT, vec3 wp, vec3 groundUp, out vec4 outMossS) {
      float camDist = length(cameraPosition - wp);
      float closeFade = 1.0 - smoothstep(50.0, 220.0, camDist);
      float slope = 1.0 - clamp(groundUp.y, 0.0, 1.0);

      vec4 nMac = texture2D(noiseLUT, wp.xz * 0.0042);
      vec2 warpOff = (nMac.rg - 0.5) * 0.18;
      vec4 nMes = texture2D(noiseLUT, mat2(0.80, -0.60, 0.60, 0.80) * wp.xz * 0.023 + warpOff);
      float macroN = clamp((nMac.r * 0.68 + nMes.r * 0.32 - 0.5) * 1.35 + 0.5, 0.0, 1.0);
      float midN   = clamp((nMes.g * 0.72 + nMac.g * 0.28 - 0.5) * 1.45 + 0.5, 0.0, 1.0);
      float patchN = clamp((nMes.r * 0.56 + nMac.b * 0.44 - 0.5) * 1.40 + 0.5, 0.0, 1.0);
      float biomeN = clamp((nMac.g * 0.70 + nMac.r * 0.30 - 0.5) * 1.50 + 0.5, 0.0, 1.0);
      float microGrain = closeFade > 0.01 ? texture2D(noiseLUT, wp.xz * 0.55).a : nMes.a;

      vec4 mossNear = texture2D(mossMap, wp.xz * 0.36);
      vec4 mossMid  = camDist > 55.0 ? texture2D(mossMap, wp.xz * 0.085 + vec2(0.41, 0.17)) : mossNear;
      vec4 mossSample = mix(mossNear, mossMid, smoothstep(55.0, 95.0, camDist));
      outMossS = mossSample;

      float macroReliefAO = clamp(0.32 + macroN * 0.40 + midN * 0.28, 0.14, 1.0);
      float cushionAO = smoothstep(0.10, 0.88, macroReliefAO * 0.42 + mossSample.a * 0.58);
      vec3 mossOlive  = vec3(0.62, 0.72, 0.42);
      vec3 mossSunlit = vec3(0.92, 0.95, 0.54);
      vec3 mossLichen = vec3(0.78, 0.82, 0.68);
      vec3 warmSedge  = vec3(0.86, 0.68, 0.40);

      vec3 mossTint = mix(mossOlive, mossSunlit, smoothstep(0.24, 0.76, macroN * 0.55 + midN * 0.45));
      mossTint = mix(mossTint, mossLichen, smoothstep(0.50, 0.84, biomeN) * 0.48);
      mossTint = mix(mossTint, warmSedge, smoothstep(0.54, 0.88, patchN + slope * 0.24) * 0.46);
      float bladeCrisp = mix(1.0, 0.88 + microGrain * 0.24, closeFade * 0.65);
      vec3 mCol = mossSample.rgb * mossTint * mix(0.54, 1.24, cushionAO) * bladeCrisp;
      vec3 viewDir = normalize(cameraPosition - wp);
      float fres = pow(1.0 - max(dot(groundUp, viewDir), 0.0), 3.0);
      mCol += vec3(0.064, 0.076, 0.024) * fres * (1.0 - uNightFactor * 0.88);
      return mCol;
    }
  `;

  // World-Space Triplanar Fractured Basalt + Terrain-Matched Skirt-Blended Moss Material for Boulders & Crags
  const boulderMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.02
  });
  boulderMat.fog = false;
  boulderMat.customProgramCacheKey = () => 'ls_tri_boulder_v13';
  boulderMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, ATMO_UNIFORMS);
    shader.uniforms.uNoiseLUT = { value: texLib.noiseLUT };
    shader.uniforms.uRockTex = { value: texLib.basaltCliff.map };
    shader.uniforms.uRockNorm = { value: texLib.basaltCliff.normalMap };
    shader.uniforms.uMossTex = { value: texLib.moss.map };
    shader.uniforms.uMossNorm = { value: texLib.moss.normalMap };
    shader.uniforms.uScreeTex = { value: texLib.scree.map };

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRWorldPos;\nvarying vec3 vRWorldNorm;\nvarying vec3 vRGroundUp;\nvarying float vRHeightAboveBase;\nvarying float vRMossAllow;')
      .replace(
        '#include <color_vertex>',
        /* glsl */`
        #include <color_vertex>
        vRMossAllow = 1.0;
        #ifdef USE_INSTANCING_COLOR
          vRMossAllow = instanceColor.r;
          vColor.rgb = vec3(1.0);
        #endif
        #ifdef USE_BATCHING_COLOR
          vRMossAllow = getBatchingColor(getIndirectIndex(gl_DrawID)).r;
          vColor.rgb = vec3(1.0);
        #endif
        `
      )
      .replace(
        '#include <project_vertex>',
        /* glsl */`
        #include <project_vertex>
        {
          vec4 rwp = vec4(transformed, 1.0);
          vec3 rwn = objectNormal;
          vec3 instOrigin = vec3(0.0);
          vec3 instUp = vec3(0.0, 1.0, 0.0);
          #ifdef USE_INSTANCING
            rwp = instanceMatrix * rwp;
            rwn = mat3(instanceMatrix) * rwn;
            instOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            instUp = normalize(mat3(instanceMatrix) * vec3(0.0, 1.0, 0.0));
          #endif
          #ifdef USE_BATCHING
            rwp = batchingMatrix * rwp;
            rwn = mat3(batchingMatrix) * rwn;
            instOrigin = (batchingMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            instUp = normalize(mat3(batchingMatrix) * vec3(0.0, 1.0, 0.0));
          #endif
          vec3 instOriginW = (modelMatrix * vec4(instOrigin, 1.0)).xyz;
          vec3 instUpW = normalize(mat3(modelMatrix) * instUp);
          rwp = modelMatrix * rwp;
          vRWorldPos = rwp.xyz;
          vRWorldNorm = normalize(mat3(modelMatrix) * rwn);
          vRGroundUp = instUpW;
          vRHeightAboveBase = dot(rwp.xyz - instOriginW, instUpW);
        }
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */`
        #include <common>
        uniform sampler2D uNoiseLUT;
        uniform sampler2D uRockTex;
        uniform sampler2D uRockNorm;
        uniform sampler2D uMossTex;
        uniform sampler2D uMossNorm;
        uniform sampler2D uScreeTex;
        varying vec3 vRWorldPos;
        varying vec3 vRWorldNorm;
        varying vec3 vRGroundUp;
        varying float vRHeightAboveBase;
        varying float vRMossAllow;
        ${ATMO_GLSL_PARS}
        ${TERRAIN_BLEND_GLSL}

        void triRockPair(sampler2D tex, sampler2D normTex, vec3 wp, vec3 wn, float sc, out vec4 outCol, out vec3 outNormDelta) {
          vec3 bw = pow(abs(wn), vec3(7.0));
          bw /= max(bw.x + bw.y + bw.z, 0.0001);
          vec3 sgn = sign(wn);
          vec4 accCol = vec4(0.0);
          vec3 accNorm = vec3(0.0);
          float accW = 0.0;
          if (bw.x > 0.08) {
            vec2 uv = vec2(wp.z, wp.y) * sc;
            accCol += texture2D(tex, uv) * bw.x;
            vec2 n = texture2D(normTex, uv).xy * 2.0 - 1.0;
            accNorm += vec3(0.0, n.y, n.x * sgn.x) * bw.x;
            accW += bw.x;
          }
          if (bw.y > 0.08) {
            vec2 uv = wp.xz * sc;
            accCol += texture2D(tex, uv) * bw.y;
            vec2 n = texture2D(normTex, uv).xy * 2.0 - 1.0;
            accNorm += vec3(n.x, 0.0, n.y * sgn.y) * bw.y;
            accW += bw.y;
          }
          if (bw.z > 0.08) {
            vec2 uv = vec2(wp.x, wp.y) * sc;
            accCol += texture2D(tex, uv) * bw.z;
            vec2 n = texture2D(normTex, uv).xy * 2.0 - 1.0;
            accNorm += vec3(n.x * sgn.z, n.y, 0.0) * bw.z;
            accW += bw.z;
          }
          float invW = 1.0 / max(accW, 0.0001);
          outCol = accCol * invW;
          outNormDelta = accNorm * invW;
        }
        `
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */`
        #include <color_fragment>
        float rRough = 0.82;
        vec3 rFinalNorm = normalize(vRWorldNorm);
        {
          vec3 wp = vRWorldPos;
          vec3 wn = normalize(vRWorldNorm);
          vec3 gUp = normalize(vRGroundUp);
          vec4 rock; vec3 rockNDelta;
          triRockPair(uRockTex, uRockNorm, wp, wn, 0.24, rock, rockNDelta);

          vec4 nRock = texture2D(uNoiseLUT, wp.xz * 0.026 + vec2(wp.y * 0.014));
          float rockAO = mix(0.56, 1.24, rock.a);
          float ridgeLit = smoothstep(0.46, 0.84, rock.a) * (0.45 + 0.55 * clamp(wn.y, 0.0, 1.0));
          vec3 stoneTone = mix(vec3(0.76, 0.80, 0.85), vec3(0.92, 0.87, 0.78), smoothstep(0.32, 0.76, nRock.r) * 0.52);
          vec3 darkBasalt = rock.rgb * stoneTone * 1.18 * rockAO + vec3(0.055, 0.062, 0.068) * ridgeLit;

          float greyLichen = smoothstep(0.60, 0.84, nRock.a) * smoothstep(0.28, 0.76, rock.a) * smoothstep(0.15, 0.72, wn.y) * 0.36;
          darkBasalt = mix(darkBasalt, vec3(0.36, 0.38, 0.34), greyLichen);
          float rustLichen = smoothstep(0.66, 0.86, nRock.b) * smoothstep(0.50, 0.82, nRock.a) * smoothstep(0.22, 0.76, wn.y);
          darkBasalt = mix(darkBasalt, vec3(0.56, 0.25, 0.07), rustLichen * 0.65);

          vec4 mossS;
          vec3 terrainMoss = evalTerrainMossColor(uMossTex, uNoiseLUT, wp, gUp, mossS);
          vec4 screeS = texture2D(uScreeTex, wp.xz * 0.48);
          vec3 terrainScree = screeS.rgb * mix(vec3(0.76, 0.79, 0.83), vec3(1.06, 1.08, 1.10), screeS.a) * mix(0.76, 1.14, screeS.a);
          float mossAllow = clamp(vRMossAllow, 0.0, 1.0);
          vec3 groundSurfCol = mix(terrainScree, terrainMoss, mossAllow);
          vec3 mn = texture2D(uMossNorm, wp.xz * 0.36).xyz * 2.0 - 1.0;

          float baseBlend = 1.0 - smoothstep(0.08, 0.84, vRHeightAboveBase + (mossS.a - 0.5) * 0.30);
          float patchGate = mix(0.38, 1.0, smoothstep(0.14, 0.58, nRock.g));
          float mossTop = smoothstep(0.24, 0.66, wn.y + (mossS.a - 0.45) * 0.32) * patchGate * mossAllow;

          vec3 col = mix(darkBasalt, terrainMoss, mossTop * 0.94);
          col = mix(col, groundSurfCol, baseBlend);
          col *= mix(0.78, 1.04, sampleCloudShadow(wp.xz));

          float totalMoss = clamp(max(baseBlend * mossAllow, mossTop * 0.94), 0.0, 1.0);
          float rockWet = uRainWetness * 0.72 * (1.0 - totalMoss * 0.82);
          col *= mix(1.0, 0.74, rockWet * 0.55);
          rRough = mix(0.80, 0.95, totalMoss);
          rRough = mix(rRough, 0.44, rockWet * 0.55);

          vec3 topMossAtten = rockNDelta * mix(1.0, 0.32, mossTop) + vec3(mn.x, 0.0, mn.y) * (0.45 * mossTop * smoothstep(0.15, 0.70, wn.y));
          vec3 rockWorldN = normalize(wn + topMossAtten);
          vec3 terrainWorldN = normalize(gUp + vec3(mn.x, 0.0, mn.y) * 0.90);
          rFinalNorm = normalize(mix(rockWorldN, terrainWorldN, smoothstep(0.04, 0.92, baseBlend)));

          diffuseColor.rgb = col;
        }
        `
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */`
        #include <normal_fragment_maps>
        normal = normalize((viewMatrix * vec4(rFinalNorm, 0.0)).xyz);
        `
      )
      .replace(
        '#include <roughnessmap_fragment>',
        /* glsl */`
        #include <roughnessmap_fragment>
        roughnessFactor = rRough;
        `
      )
      .replace(
        '#include <tonemapping_fragment>',
        /* glsl */`
        gl_FragColor.rgb += sampleOdradekScan(vRWorldPos, rFinalNorm);
        gl_FragColor.rgb = applySnowCoverN(gl_FragColor.rgb, vRWorldPos, normalize(vRWorldNorm));
        gl_FragColor.rgb = applyIcelandAtmo(gl_FragColor.rgb, vRWorldPos);
        #include <tonemapping_fragment>
        `
      );
    shader.fragmentShader = injectAtmoIndoorLighting(shader.fragmentShader, 'vRWorldPos');
  };

  // Terrain-Blended Smooth Weathered Cobble & Small Stone Materials (world-space triplanar basalt + mossy earth base skirt!)
  const makeBlendedStoneMat = (cacheKey, skirtHeight, roughness) => {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness,
      metalness: 0.03
    });
    mat.fog = false;
    mat.customProgramCacheKey = () => cacheKey;
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, ATMO_UNIFORMS);
      shader.uniforms.uNoiseLUT = { value: texLib.noiseLUT };
      shader.uniforms.uRockTex = { value: texLib.basaltCliff.map };
      shader.uniforms.uRockNorm = { value: texLib.basaltCliff.normalMap };
      shader.uniforms.uMossTex = { value: texLib.moss.map };
      shader.uniforms.uMossNorm = { value: texLib.moss.normalMap };

      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSWorldPos;\nvarying vec3 vSWorldNorm;\nvarying vec3 vSGroundUp;\nvarying float vSHeightAboveBase;')
        .replace(
          '#include <project_vertex>',
          /* glsl */`
          #include <project_vertex>
          {
            vec4 swp = vec4(transformed, 1.0);
            vec3 swn = objectNormal;
            vec3 instOrigin = vec3(0.0);
            vec3 instUp = vec3(0.0, 1.0, 0.0);
            #ifdef USE_INSTANCING
              swp = instanceMatrix * swp;
              swn = mat3(instanceMatrix) * swn;
              instOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
              instUp = normalize(mat3(instanceMatrix) * vec3(0.0, 1.0, 0.0));
            #endif
            #ifdef USE_BATCHING
              swp = batchingMatrix * swp;
              swn = mat3(batchingMatrix) * swn;
              instOrigin = (batchingMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
              instUp = normalize(mat3(batchingMatrix) * vec3(0.0, 1.0, 0.0));
            #endif
            vec3 instOriginW = (modelMatrix * vec4(instOrigin, 1.0)).xyz;
            vec3 instUpW = normalize(mat3(modelMatrix) * instUp);
            swp = modelMatrix * swp;
            vSWorldPos = swp.xyz;
            vSWorldNorm = normalize(mat3(modelMatrix) * swn);
            vSGroundUp = instUpW;
            vSHeightAboveBase = dot(swp.xyz - instOriginW, instUpW);
          }
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */`
          #include <common>
          uniform sampler2D uNoiseLUT;
          uniform sampler2D uRockTex;
          uniform sampler2D uRockNorm;
          uniform sampler2D uMossTex;
          uniform sampler2D uMossNorm;
          varying vec3 vSWorldPos;
          varying vec3 vSWorldNorm;
          varying vec3 vSGroundUp;
          varying float vSHeightAboveBase;
          ${ATMO_GLSL_PARS}
          ${TERRAIN_BLEND_GLSL}
          `
        )
        .replace(
          '#include <color_fragment>',
          /* glsl */`
          #include <color_fragment>
          vec3 sFinalNorm = normalize(vSWorldNorm);
          {
            vec3 wp = vSWorldPos;
            vec3 wn = normalize(vSWorldNorm);
            vec3 gUp = normalize(vSGroundUp);
            vec4 rockS = texture2D(uRockTex, wp.xz * 0.65 + vec2(wp.y * 0.55));
            vec3 rockCol = diffuseColor.rgb * rockS.rgb * mix(0.80, 1.42, rockS.a) * 1.28;

            vec4 mossS;
            vec3 terrainMoss = evalTerrainMossColor(uMossTex, uNoiseLUT, wp, gUp, mossS);
            float baseBlend = 1.0 - smoothstep(-0.04, ${skirtHeight.toFixed(2)}, vSHeightAboveBase + (mossS.a - 0.5) * 0.08);
            float topMoss = smoothstep(0.62, 0.90, wn.y + (mossS.a - 0.5) * 0.25) * 0.38;
            float totalMoss = clamp(max(baseBlend, topMoss), 0.0, 1.0);

            vec3 col = mix(rockCol, terrainMoss, totalMoss);
            col *= mix(0.78, 1.04, sampleCloudShadow(wp.xz));
            diffuseColor.rgb = col;

            vec3 rn = texture2D(uRockNorm, wp.xz * 0.65 + vec2(wp.y * 0.55)).xyz * 2.0 - 1.0;
            vec3 mn = texture2D(uMossNorm, wp.xz * 0.36).xyz * 2.0 - 1.0;
            vec3 stoneN = normalize(wn + vec3(rn.x, 0.0, rn.y) * 0.65);
            vec3 gndN = normalize(gUp + vec3(mn.x, 0.0, mn.y) * 0.88);
            sFinalNorm = normalize(mix(stoneN, gndN, baseBlend));
          }
          `
        )
        .replace(
          '#include <normal_fragment_maps>',
          /* glsl */`
          #include <normal_fragment_maps>
          normal = normalize((viewMatrix * vec4(sFinalNorm, 0.0)).xyz);
          `
        )
        .replace(
          '#include <tonemapping_fragment>',
          /* glsl */`
          gl_FragColor.rgb += sampleOdradekScan(vSWorldPos, sFinalNorm);
          gl_FragColor.rgb = applySnowCover(gl_FragColor.rgb, vSWorldPos);
          gl_FragColor.rgb = applyIcelandAtmo(gl_FragColor.rgb, vSWorldPos);
          #include <tonemapping_fragment>
          `
        );
      shader.fragmentShader = injectAtmoIndoorLighting(shader.fragmentShader, 'vSWorldPos');
    };
    return mat;
  };

  const smallStoneMat = makeBlendedStoneMat('ls_small_stones_v7', 0.08, 0.86);
  const cobbleMat = makeBlendedStoneMat('ls_cobbles_v7', 0.16, 0.84);

  // Seamless Terrain-Blended Eldhraun Moss-Pillow Mound Material:
  // Exact terrain moss color + terrain-matched base normals so pillows flow organically out of the ground with ZERO seam!
  const cushionMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.95,
    metalness: 0.0
  });
  cushionMat.fog = false;
  cushionMat.customProgramCacheKey = () => 'ls_eldhraun_cushion_v5';
  cushionMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, ATMO_UNIFORMS);
    shader.uniforms.uNoiseLUT = { value: texLib.noiseLUT };
    shader.uniforms.uMossTex = { value: texLib.moss.map };
    shader.uniforms.uMossNorm = { value: texLib.moss.normalMap };
    shader.uniforms.uRockTex = { value: texLib.basaltCliff.map };

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCWorldPos;\nvarying vec3 vCWorldNorm;\nvarying vec3 vCGroundUp;\nvarying float vCHeightAboveBase;')
      .replace(
        '#include <project_vertex>',
        /* glsl */`
        #include <project_vertex>
        {
          vec4 cwp = vec4(transformed, 1.0);
          vec3 cwn = objectNormal;
          vec3 instOrigin = vec3(0.0);
          vec3 instUp = vec3(0.0, 1.0, 0.0);
          #ifdef USE_INSTANCING
            cwp = instanceMatrix * cwp;
            cwn = mat3(instanceMatrix) * cwn;
            instOrigin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            instUp = normalize(mat3(instanceMatrix) * vec3(0.0, 1.0, 0.0));
          #endif
          #ifdef USE_BATCHING
            cwp = batchingMatrix * cwp;
            cwn = mat3(batchingMatrix) * cwn;
            instOrigin = (batchingMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            instUp = normalize(mat3(batchingMatrix) * vec3(0.0, 1.0, 0.0));
          #endif
          vec3 instOriginW = (modelMatrix * vec4(instOrigin, 1.0)).xyz;
          vec3 instUpW = normalize(mat3(modelMatrix) * instUp);
          cwp = modelMatrix * cwp;
          vCWorldPos = cwp.xyz;
          vCWorldNorm = normalize(mat3(modelMatrix) * cwn);
          vCGroundUp = instUpW;
          vCHeightAboveBase = dot(cwp.xyz - instOriginW, instUpW);
        }
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */`
        #include <common>
        uniform sampler2D uNoiseLUT;
        uniform sampler2D uMossTex;
        uniform sampler2D uMossNorm;
        uniform sampler2D uRockTex;
        varying vec3 vCWorldPos;
        varying vec3 vCWorldNorm;
        varying vec3 vCGroundUp;
        varying float vCHeightAboveBase;
        ${ATMO_GLSL_PARS}
        ${TERRAIN_BLEND_GLSL}
        `
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */`
        #include <color_fragment>
        vec3 cWorldN = normalize(vCWorldNorm);
        {
          vec3 wp = vCWorldPos;
          vec3 wn = normalize(vCWorldNorm);
          vec3 gUp = normalize(vCGroundUp);

          vec4 mossS;
          vec3 mossCol = evalTerrainMossColor(uMossTex, uNoiseLUT, wp, gUp, mossS);

          float baseBlend = 1.0 - smoothstep(-0.06, 0.34, vCHeightAboveBase + (mossS.a - 0.5) * 0.14);

          vec4 rockS = texture2D(uRockTex, wp.xz * 0.50 + vec2(wp.y * 0.45));
          float upperMask = smoothstep(0.18, 0.44, vCHeightAboveBase);
          float lavaPeek = (1.0 - smoothstep(0.32, 0.64, wn.y + (mossS.a - 0.5) * 0.28)) * smoothstep(0.30, 0.74, rockS.a) * upperMask;
          vec3 lavaCol = rockS.rgb * vec3(0.76, 0.80, 0.84) * mix(0.50, 1.18, rockS.a);

          vec3 col = mix(mossCol, lavaCol, lavaPeek * 0.68);
          col *= mix(0.78, 1.04, sampleCloudShadow(wp.xz));

          vec3 mn = texture2D(uMossNorm, wp.xz * 0.36).xyz * 2.0 - 1.0;
          vec3 pillowN = normalize(wn + vec3(mn.x, 0.0, mn.y) * 0.85);
          vec3 groundN = normalize(gUp + vec3(mn.x, 0.0, mn.y) * 0.90);
          cWorldN = normalize(mix(pillowN, groundN, smoothstep(0.05, 0.95, baseBlend)));
          diffuseColor.rgb = col;
        }
        `
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */`
        #include <normal_fragment_maps>
        normal = normalize((viewMatrix * vec4(cWorldN, 0.0)).xyz);
        `
      )
      .replace(
        '#include <tonemapping_fragment>',
        /* glsl */`
        gl_FragColor.rgb += sampleOdradekScan(vCWorldPos, cWorldN);
        gl_FragColor.rgb = applyPlantSnow(gl_FragColor.rgb, vCWorldPos);
        gl_FragColor.rgb = applyIcelandAtmo(gl_FragColor.rgb, vCWorldPos);
        #include <tonemapping_fragment>
        `
      );
    shader.fragmentShader = injectAtmoIndoorLighting(shader.fragmentShader, 'vCWorldPos');
  };

  const grassMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: texLib.grassMap,
    alphaTest: 0.36,
    vertexColors: true,
    roughness: 0.84,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  enhanceMaterialWithAtmo(grassMat, { cacheKey: 'ls_tussock_grass_v2', windSway: 0.36, wetnessBoost: 0.16, snow: 'plant' });

  // Multi-Colored Lupin Material: uses `aPetalMask` so `instanceColor` tints ONLY flower petals while leaves stay green!
  const lupinMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: texLib.lupinMap,
    alphaTest: 0.36,
    vertexColors: true,
    roughness: 0.78,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  lupinMat.fog = false;
  lupinMat.customProgramCacheKey = () => 'ls_iceland_lupin_multi_v4';
  lupinMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, ATMO_UNIFORMS);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */`
        #include <common>
        attribute float aPetalMask;
        varying vec3 vLsWorldPos;
        varying vec3 vLsWorldNorm;
        uniform float uTime;
        uniform vec2 uWindDir;
        uniform float uWindStrength;
        uniform float uWindTime;
        `
      )
      .replace(
        '#include <color_vertex>',
        /* glsl */`
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          // Override default whole-mesh instanceColor multiply: ONLY tint flower petals (aPetalMask > 0.5)!
          vColor.rgb = color.rgb * mix(vec3(1.0), instanceColor.rgb, aPetalMask);
        #endif
        #ifdef USE_BATCHING_COLOR
          vColor.rgb = color.rgb * mix(vec3(1.0), getBatchingColor(getIndirectIndex(gl_DrawID)).rgb, aPetalMask);
        #endif
        `
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */`
        #include <begin_vertex>
        {
          vec2 wOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
          float instSeed = position.x * 0.7 + position.z * 0.5;
          vec2 localWind = uWindDir;
          #ifdef USE_INSTANCING
            vec4 instCol = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            wOrigin = (modelMatrix * instCol).xz;
            instSeed += instCol.x * 0.37 + instCol.z * 0.41;
            vec3 lwI = transpose(mat3(instanceMatrix)) * vec3(uWindDir.x, 0.0, uWindDir.y);
            float lwILen = length(lwI.xz);
            if (lwILen > 0.0001) localWind = lwI.xz / lwILen;
          #endif
          #ifdef USE_BATCHING
            vec4 batchCol = batchingMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            wOrigin = (modelMatrix * batchCol).xz;
            instSeed += batchCol.x * 0.37 + batchCol.z * 0.41;
            vec3 lwB = transpose(mat3(batchingMatrix)) * vec3(uWindDir.x, 0.0, uWindDir.y);
            float lwBLen = length(lwB.xz);
            if (lwBLen > 0.0001) localWind = lwB.xz / lwBLen;
          #endif
          // Sustained directional wind bend + rolling gust waves + wind-strength-scaled flutter
          float windAmp = max(uWindStrength, 0.05);
          float gustFront = 0.50 + 0.50 * sin(uTime * (0.45 + windAmp * 0.35) - dot(wOrigin, uWindDir) * 0.045);
          float longSurge = 0.70 + 0.30 * sin(uTime * 0.22 - dot(wOrigin, uWindDir) * 0.018 + 1.4);
          float sustained = (0.26 + 0.46 * gustFront * longSurge) * windAmp;
          float flutter = sin(uWindTime * (1.8 + windAmp * 0.85) + instSeed) * (0.14 + 0.16 * gustFront) * windAmp;
          float bend = clamp(position.y, 0.0, 1.2) * 0.28 * (sustained + flutter);
          transformed.x += bend * localWind.x;
          transformed.z += bend * localWind.y;
          transformed.y -= min(abs(bend) * 0.16, clamp(position.y, 0.0, 1.2) * 0.45);
        }
        `
      )
      .replace(
        '#include <project_vertex>',
        /* glsl */`
        #include <project_vertex>
        {
          vec4 lsWp = vec4(transformed, 1.0);
          vec3 lsWn = objectNormal;
          #ifdef USE_INSTANCING
            lsWp = instanceMatrix * lsWp;
            lsWn = mat3(instanceMatrix) * lsWn;
          #endif
          #ifdef USE_BATCHING
            lsWp = batchingMatrix * lsWp;
            lsWn = mat3(batchingMatrix) * lsWn;
          #endif
          lsWp = modelMatrix * lsWp;
          vLsWorldPos = lsWp.xyz;
          vLsWorldNorm = normalize(mat3(modelMatrix) * lsWn);
        }
        `
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vLsWorldPos;\nvarying vec3 vLsWorldNorm;\n${ATMO_GLSL_PARS}`)
      .replace(
        '#include <tonemapping_fragment>',
        /* glsl */`
        gl_FragColor.rgb += sampleOdradekScan(vLsWorldPos, normalize(vLsWorldNorm));
        gl_FragColor.rgb = applyPlantSnow(gl_FragColor.rgb, vLsWorldPos);
        gl_FragColor.rgb = applyIcelandAtmo(gl_FragColor.rgb, vLsWorldPos);
        #include <tonemapping_fragment>
        `
      );
    shader.fragmentShader = injectAtmoIndoorLighting(shader.fragmentShader, 'vLsWorldPos');
  };

  const bushMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: texLib.bushMap,
    alphaTest: 0.36,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  enhanceMaterialWithAtmo(bushMat, { cacheKey: 'ls_iceland_bush_v2', windSway: 0.14, wetnessBoost: 0.18, snow: 'plant' });

  const cottonMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: texLib.cottonMap,
    alphaTest: 0.32,
    vertexColors: true,
    roughness: 0.90,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  enhanceMaterialWithAtmo(cottonMat, { cacheKey: 'ls_cotton_grass_v2', windSway: 0.42, wetnessBoost: 0.10, snow: 'plant' });

  // Reusable lightweight sculpted basalt crags, spires & Icelandic botanical geometries (100% smooth welded normals!)
  const boulderGeoA = createNaturalBasaltRockGeo(11, 1, 0.74);
  const boulderGeoALod1 = createNaturalBasaltRockGeo(11, 0, 0.74);
  const boulderGeoB = createJaggedLavaCragGeo(37);
  const boulderGeoBLod1 = createNaturalBasaltRockGeo(37, 0, 0.82);
  const spireGeo = createVolcanicSpireGeo(83);
  const cobbleGeo = createFacetedCobbleGeo(67);
  const stoneClusterGeo = createSmallStoneClusterGeo();
  const cushionGeo = createMossCushionGeo();
  const grassGeo = createTussockGrassGeo();
  const lupinGeo = createLupinClusterGeo();
  const bushGeo = createIcelandicBushGeo();
  const cottonGeo = createCottonGrassGeo();

  // Authentic Icelandic Nootka Lupin Palette (soft highland violet, lavender-lilac, periwinkle, plum & cream-white!)
  const LUPIN_PALETTE = [
    new THREE.Color().setHex(0x8e6ee0), // Soft Royal Icelandic Violet-Lavender (dominant!)
    new THREE.Color().setHex(0x7c86e8), // Highland Periwinkle-Blue
    new THREE.Color().setHex(0xa27ee8), // Vivid Soft Lavender-Violet
    new THREE.Color().setHex(0xb076d4), // Amethyst-Orchid Violet
    new THREE.Color().setHex(0xbaa8f0), // Pale Soft Lilac
    new THREE.Color().setHex(0xf0ece4)  // Natural Creamy White morph
  ];

  // Natural Weathered Grey-Slate & Warm Taupe Icelandic Stone/Cobble Palette (harmonious, never stark black dots!)
  const STONE_PALETTE = [
    new THREE.Color().setHex(0x586066), // Weathered medium slate
    new THREE.Color().setHex(0x6e757b), // Cool grey weathered river stone
    new THREE.Color().setHex(0x848a8c), // Pale lichen-dusted grey cobble
    new THREE.Color().setHex(0x786f62), // Warm weathered volcanic sandstone-taupe
    new THREE.Color().setHex(0x626e56)  // Mossy grey-olive fieldstone
  ];

  // Unified BatchedMesh containers (reduces ~400+ chunk & prop draw calls down to ~10 while keeping per-object frustum culling!)
  function makePropBatch(geos, mat, maxInst, castShadow, receiveShadow, parentGroup = root) {
    const allHaveUv = geos.every((g) => Boolean(g.attributes.uv));
    if (!allHaveUv) {
      for (const g of geos) {
        if (g.attributes.uv) g.deleteAttribute('uv');
      }
    }
    let totalV = 0;
    let totalI = 0;
    for (const g of geos) {
      totalV += g.attributes.position.count;
      totalI += g.index ? g.index.count : g.attributes.position.count;
    }
    const bm = new THREE.BatchedMesh(maxInst, totalV + 64, totalI + 128, mat);
    bm.perObjectFrustumCulled = true;
    bm.sortObjects = false;
    bm.frustumCulled = false;
    bm.castShadow = castShadow;
    bm.receiveShadow = receiveShadow;
    const geoIds = geos.map((g) => bm.addGeometry(g));
    parentGroup.add(bm);
    return { bm, geoIds, maxInst, active: 0 };
  }

  const WHITE_COLOR = new THREE.Color(1, 1, 1);
  const heroRockGroup = new THREE.Group();
  root.add(heroRockGroup);
  const clutterGroup = new THREE.Group();
  root.add(clutterGroup);

  clutterGroup.matrixAutoUpdate = false;
  clutterGroup.updateMatrix();
  const terrainBatch = new THREE.BatchedMesh(360, 480000, 2000000, terrainMat);
  terrainBatch.perObjectFrustumCulled = true;
  terrainBatch.sortObjects = false;
  terrainBatch.frustumCulled = false;
  terrainBatch.castShadow = false;
  terrainBatch.receiveShadow = true;
  terrainBatch.matrixAutoUpdate = false;
  terrainBatch.updateMatrix();
  root.add(terrainBatch);

  // Far LOD2 outcrops use a single non-shadow-casting BatchedMesh inside clutterGroup;
  // LOD0/LOD1 boulders & micro-props use per-chunk InstancedMesh with tight chunk-sphere culling.
  const rockNoCastBatch = makePropBatch([boulderGeoALod1, boulderGeoBLod1, spireGeo], boulderMat, 2400, false, true, clutterGroup);
  rockNoCastBatch.bm.matrixAutoUpdate = false;
  rockNoCastBatch.bm.updateMatrix();
  const _batchWorldMat = new THREE.Matrix4();

  // Double-buffered Far Horizon continuous ring mesh (zero-hitch time-sliced background updates!)
  let farGeo = createFarHorizonRingGeo();
  let farStagingGeo = createFarHorizonRingGeo();
  const farMesh = new THREE.Mesh(farGeo, terrainMat);
  farMesh.frustumCulled = false;
  farMesh.receiveShadow = false;
  root.add(farMesh);

  let lastFarCenterX = 1e9;
  let lastFarCenterZ = 1e9;
  let farJob = null;
  const _farTmpSample = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5,
    caveSignedD: 99, caveWaterY: 16, caveOverburden: 0
  };
  const _farCaveMeta = { nearPortal: 0.0, inApron: false, skirtCeilY: -1e6 };

  function finalizeFarRing(geo, sx, sz) {
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const stride = FAR_RAD_SEGS + 1;

    // Fast analytical central-difference grid normals directly from polar ring heights (5x faster than 4x sampleWorld!)
    for (let r = 0; r <= FAR_RING_SEGS; r++) {
      const rPrev = r > 0 ? r - 1 : 0;
      const rNext = r < FAR_RING_SEGS ? r + 1 : FAR_RING_SEGS;
      for (let a = 0; a <= FAR_RAD_SEGS; a++) {
        const aPrev = a > 0 ? a - 1 : FAR_RAD_SEGS - 1;
        const aNext = a < FAR_RAD_SEGS ? a + 1 : 1;
        const vi = r * stride + a;
        const iRp = rPrev * stride + a;
        const iRn = rNext * stride + a;
        const iAp = r * stride + aPrev;
        const iAn = r * stride + aNext;

        const rdx = pos.getX(iRn) - pos.getX(iRp);
        const rdy = pos.getY(iRn) - pos.getY(iRp);
        const rdz = pos.getZ(iRn) - pos.getZ(iRp);
        const adx = pos.getX(iAn) - pos.getX(iAp);
        const ady = pos.getY(iAn) - pos.getY(iAp);
        const adz = pos.getZ(iAn) - pos.getZ(iAp);

        // tR x tA yields upward (+Y) normal on clockwise (cos a, sin a) polar ring
        let nx = rdy * adz - rdz * ady;
        let ny = rdz * adx - rdx * adz;
        let nz = rdx * ady - rdy * adx;
        if (ny < 0.0) { nx = -nx; ny = -ny; nz = -nz; }
        const invL = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
        norm.setXYZ(vi, nx * invL, ny * invL, nz * invL);
      }
    }
    pos.needsUpdate = true;
    norm.needsUpdate = true;
    geo.attributes.aSurf.needsUpdate = true;
    geo.attributes.aHydro.needsUpdate = true;
    farMesh.position.set(sx, 0, sz);
    farMesh.geometry = geo;
    farStagingGeo = farGeo;
    farGeo = geo;
  }

  function updateFarRing(px, pz, syncAll = false, throttled = false) {
    const farSnap = CHUNK_SIZE;
    if (
      !farJob &&
      lastFarCenterX < 1e8 &&
      Math.abs(px - lastFarCenterX) <= farSnap * 0.62 &&
      Math.abs(pz - lastFarCenterZ) <= farSnap * 0.62
    ) {
      return;
    }

    if (!farJob || syncAll) {
      const sx = Math.round(px / farSnap) * farSnap;
      const sz = Math.round(pz / farSnap) * farSnap;
      if (sx !== lastFarCenterX || sz !== lastFarCenterZ || syncAll) {
        lastFarCenterX = sx;
        lastFarCenterZ = sz;
        farJob = { sx, sz, r: 0 };
      }
    }
    if (!farJob) return;

    const geo = farStagingGeo;
    const pos = geo.attributes.position;
    const surf = geo.attributes.aSurf;
    const hydro = geo.attributes.aHydro;
    const stride = FAR_RAD_SEGS + 1;
    const rowsBudget = syncAll ? (FAR_RING_SEGS + 1) : (throttled ? 2 : (detailTier === 'high' ? 4 : 3));
    const endR = Math.min(FAR_RING_SEGS, farJob.r + rowsBudget - 1);
    const tFarStart = syncAll ? 0 : performance.now();

    let lastDoneR = farJob.r - 1;
    for (let r = farJob.r; r <= endR; r++) {
      const rowRadius = mix(1200, 12800, Math.pow(r / FAR_RING_SEGS, 1.75));
      const overlapSink = (1.0 - smoothstep(1200, 1540, rowRadius)) * 2.2;
      const rowBase = r * stride;
      for (let a = 0; a <= FAR_RAD_SEGS; a++) {
        const i = rowBase + a;
        const wx = farJob.sx + pos.getX(i);
        const wz = farJob.sz + pos.getZ(i);
        sampleFarWorld(wx, wz, _farTmpSample);

        pos.setY(i, _farTmpSample.height - overlapSink);
        surf.setXYZW(i, _farTmpSample.glacier || 0, _farTmpSample.cliff, _farTmpSample.path, _farTmpSample.scree);
        hydro.setXYZW(i, _farTmpSample.wetness, _farTmpSample.riverMask, _farTmpSample.hummockAO, _farTmpSample.snow);
      }
      lastDoneR = r;
      if (!syncAll && (performance.now() - tFarStart) >= 1.4) break;
    }

    farJob.r = lastDoneR + 1;
    if (farJob.r > FAR_RING_SEGS) {
      finalizeFarRing(geo, farJob.sx, farJob.sz);
      farJob = null;
    }
  }

  const chunks = new Map();
  const dummy = new THREE.Object3D();
  const upVec = new THREE.Vector3(0, 1, 0);
  const slopeQ = new THREE.Quaternion();
  const yawQ = new THREE.Quaternion();
  const blendN = new THREE.Vector3();

  /** Bilinearly interpolate chunk-local vertex normals from precomputed height-grid normals (O(1), skips 4x sampleWorld). */
  const sampleNormFromGrid = (normGrid, lx, lz, outN) => {
    const { normals, segs } = normGrid;
    const gridN = segs + 1;
    const gx = Math.max(0, Math.min(segs - 1e-4, (lx / CHUNK_SIZE + 0.5) * segs));
    const gz = Math.max(0, Math.min(segs - 1e-4, (lz / CHUNK_SIZE + 0.5) * segs));
    const ix = Math.floor(gx);
    const iz = Math.floor(gz);
    const fx = gx - ix;
    const fz = gz - iz;
    const i00 = (iz * gridN + ix) * 3;
    const i10 = i00 + 3;
    const i01 = i00 + gridN * 3;
    const i11 = i01 + 3;
    const w00 = (1.0 - fx) * (1.0 - fz);
    const w10 = fx * (1.0 - fz);
    const w01 = (1.0 - fx) * fz;
    const w11 = fx * fz;
    outN.set(
      normals[i00] * w00 + normals[i10] * w10 + normals[i01] * w01 + normals[i11] * w11,
      normals[i00 + 1] * w00 + normals[i10 + 1] * w10 + normals[i01 + 1] * w01 + normals[i11 + 1] * w11,
      normals[i00 + 2] * w00 + normals[i10 + 2] * w10 + normals[i01 + 2] * w01 + normals[i11 + 2] * w11
    ).normalize();
    return outN;
  };

  /** Bilinearly interpolate chunk-local height from precomputed height-grid (O(1), skips full sampleWorld). */
  const sampleHeightFromGrid = (normGrid, lx, lz) => {
    const { heights, segs } = normGrid;
    const gridN = segs + 1;
    const gx = Math.max(0, Math.min(segs - 1e-4, (lx / CHUNK_SIZE + 0.5) * segs));
    const gz = Math.max(0, Math.min(segs - 1e-4, (lz / CHUNK_SIZE + 0.5) * segs));
    const ix = Math.floor(gx);
    const iz = Math.floor(gz);
    const fx = gx - ix;
    const fz = gz - iz;
    const i00 = iz * gridN + ix;
    const i10 = i00 + 1;
    const i01 = i00 + gridN;
    const i11 = i01 + 1;
    const w00 = (1.0 - fx) * (1.0 - fz);
    const w10 = fx * (1.0 - fz);
    const w01 = (1.0 - fx) * fz;
    const w11 = fx * fz;
    return heights[i00] * w00 + heights[i10] * w10 + heights[i01] * w01 + heights[i11] * w11;
  };

  /** Align dummy transform smoothly to hillside surface normal so flared rock/moss bases hug slopes seamlessly! */
  const alignToSlope = (wx, wz, yaw, slopeFollow = 0.85, normGrid = null, lx = 0, lz = 0) => {
    if (normGrid) {
      sampleNormFromGrid(normGrid, lx, lz, blendN);
    } else {
      getTerrainNormal(wx, wz, blendN, 1.1);
    }
    blendN.lerp(upVec, 1.0 - slopeFollow).normalize();
    slopeQ.setFromUnitVectors(upVec, blendN);
    yawQ.setFromAxisAngle(upVec, yaw);
    dummy.quaternion.copy(slopeQ).multiply(yawQ);
  };

  /** Build per-chunk boulders, cobbles, small volcanic stone clusters & lush Icelandic flora (now extending hero rock outcrops out to LOD2 / 720m!). */
  function populateChunkDetails(cx, cz, lod, chunkNormGrid = null) {
    const colliders = [];
    if (lod > 2 || (detailTier === 'med' && lod > 1) || (detailTier === 'low' && lod > 0)) {
      return { colliders, batchedRefs: [], propMeshes: [], heroShadowMeshes: [] };
    }
    const getDetailNormal = (wx, wz, lx, lz, outN, step) => (
      chunkNormGrid ? sampleNormFromGrid(chunkNormGrid, lx, lz, outN) : getTerrainNormal(wx, wz, outN, step)
    );
    const getFastHeight = (wx, wz, lx, lz) => (
      chunkNormGrid && chunkNormGrid.heights ? sampleHeightFromGrid(chunkNormGrid, lx, lz) : getTerrainHeight(wx, wz)
    );

    const ox = cx * CHUNK_SIZE;
    const oz = cz * CHUNK_SIZE;
    const tmpSample = {
      height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
      riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
      flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5
    };
    const norm = new THREE.Vector3();
    const tmpColor = new THREE.Color();

    const boulderMatsA = [];
    const boulderColorsA = [];
    const boulderMatsB = [];
    const boulderColorsB = [];
    const spireMats = [];
    const cobbleMats = [];
    const cobbleColors = [];
    const stoneMats = [];
    const stoneColors = [];
    const cushionMats = [];
    const grassMats = [];
    const lupinMats = [];
    const lupinColors = [];
    const bushMats = [];
    const cottonMats = [];

    const pickStoneColor = (seedA, seedB) => {
      const idx = Math.floor(hash2i(seedA, seedB, 937) * STONE_PALETTE.length) % STONE_PALETTE.length;
      const base = STONE_PALETTE[idx];
      const shade = 0.82 + hash2i(seedB, seedA, 947) * 0.34;
      return tmpColor.setRGB(base.r * shade, base.g * shade, base.b * shade).clone();
    };

    const cellX = Math.round(ox / CELL_SIZE);
    const cellZ = Math.round(oz / CELL_SIZE);
    const nearbyFeatures = [];
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        nearbyFeatures.push(getCellFeatures(cellX + dx, cellZ + dz));
      }
    }

    const _propCaveMeta = { nearPortal: 0.0, inApron: false, skirtCeilY: -1e6 };
    const chunkHasCave = hasTerrainCaveInBox(
      ox - CHUNK_SIZE * 0.55,
      ox + CHUNK_SIZE * 0.55,
      oz - CHUNK_SIZE * 0.55,
      oz + CHUNK_SIZE * 0.55
    );
    const settleZones = [];
    const bldZones = [];
    const chunkRad = CHUNK_SIZE * 0.72;
    for (let k = 0; k < nearbyFeatures.length; k++) {
      const f = nearbyFeatures[k];
      if (f.village && Math.hypot(ox - f.village.x, oz - f.village.z) < f.village.radius + 6 + chunkRad) {
        settleZones.push({ x: f.village.x, z: f.village.z, rSq: (f.village.radius + 6) * (f.village.radius + 6) });
        for (let bi = 0; bi < f.village.buildings.length; bi++) {
          const b = f.village.buildings[bi];
          const br = b.radius + 1.8;
          bldZones.push({ x: b.x, z: b.z, rSq: br * br });
        }
      }
      for (let oi = 0; oi < f.outposts.length; oi++) {
        const op = f.outposts[oi];
        if (Math.hypot(ox - op.x, oz - op.z) < 26 + chunkRad) {
          settleZones.push({ x: op.x, z: op.z, rSq: 26 * 26 });
          bldZones.push({ x: op.x, z: op.z, rSq: 22 * 22 });
        }
      }
      if (f.castles) {
        for (let ci = 0; ci < f.castles.length; ci++) {
          const cs = f.castles[ci];
          if (Math.hypot(ox - cs.x, oz - cs.z) < 40 + chunkRad) {
            settleZones.push({ x: cs.x, z: cs.z, rSq: 40 * 40 });
            bldZones.push({ x: cs.x, z: cs.z, rSq: 35 * 35 });
          }
        }
      }
      for (let hi = 0; hi < f.hotSprings.length; hi++) {
        const hs = f.hotSprings[hi];
        if (Math.hypot(ox - hs.x, oz - hs.z) < hs.radius + 4 + chunkRad) {
          const sr = hs.radius + 4;
          const br = hs.radius + 1.5;
          settleZones.push({ x: hs.x, z: hs.z, rSq: sr * sr });
          bldZones.push({ x: hs.x, z: hs.z, rSq: br * br });
        }
      }
    }

    const isInsideSettlementOrSpring = (wx, wz) => {
      if (chunkHasCave && sampleTerrainCaveMeta(wx, wz, _propCaveMeta).inApron) return true;
      for (let i = 0; i < settleZones.length; i++) {
        const z = settleZones[i];
        const dx = wx - z.x;
        const dz = wz - z.z;
        if (dx * dx + dz * dz < z.rSq) return true;
      }
      return false;
    };

    const isInsideBuildingFootprint = (wx, wz) => {
      if (chunkHasCave && sampleTerrainCaveMeta(wx, wz, _propCaveMeta).inApron) return true;
      for (let i = 0; i < bldZones.length; i++) {
        const z = bldZones[i];
        const dx = wx - z.x;
        const dz = wz - z.z;
        if (dx * dx + dz * dz < z.rSq) return true;
      }
      return false;
    };

    // 1. Waterfall plunge-pool dark basalt boulder tumble
    for (let k = 0; k < nearbyFeatures.length; k++) {
      const wf = nearbyFeatures[k].waterfall;
      if (!wf) continue;
      if (Math.abs(wf.plungeX - ox) > CHUNK_SIZE * 0.65 || Math.abs(wf.plungeZ - oz) > CHUNK_SIZE * 0.65) continue;
      const baseH = getTerrainHeight(wf.plungeX, wf.plungeZ);
      for (let i = 0; i < 40; i++) {
        const ang = hash2i(i, 910, 77) * Math.PI * 2;
        const rad = 5.0 + hash2i(i, 911, 77) * 26.0;
        const wx = wf.plungeX + Math.cos(ang) * rad;
        const wz = wf.plungeZ + Math.sin(ang) * rad;
        const lx = wx - ox;
        const lz = wz - oz;
        if (Math.abs(lx) > CHUNK_SIZE * 0.5 || Math.abs(lz) > CHUNK_SIZE * 0.5) continue;
        const by = getTerrainHeight(wx, wz);
        getDetailNormal(wx, wz, lx, lz, norm, 1.2);
        if (norm.y < 0.62 || by > baseH + 11.0) continue;
        const s = 1.4 + hash2i(i, 912, 77) * 2.8;
        dummy.position.set(lx, by - s * 0.24, lz);
        alignToSlope(wx, wz, hash2i(i, 2, 9) * 6.28, 0.72, chunkNormGrid, lx, lz);
        dummy.scale.set(s * 1.25, s * 0.76, s * 1.05);
        dummy.updateMatrix();
        // Plunge-pool boulders sit on wet dark scree -> mossAllow = 0.08 so they blend into grey scree, not green grass!
        const wetRockTag = new THREE.Color(0.08, 1.0, 1.0);
        if (i % 2 === 0) {
          boulderMatsA.push(dummy.matrix.clone());
          boulderColorsA.push(wetRockTag);
        } else {
          boulderMatsB.push(dummy.matrix.clone());
          boulderColorsB.push(wetRockTag);
        }
      }
    }

    // 2. Geologically Clustered Eldhraun Moss-Lava Fields, Basalt Rock Outcrops & Riverbank Shoals!
    // Cohesive sweeping lava-moss beds juxtapose densely piled mossy lava mounds & dark crags against open lupin/sedge meadows!
    const halfChunkRock = CHUNK_SIZE * 0.49;
    const outcropScale = detailTier === 'high' ? 1.0 : (detailTier === 'med' ? 0.56 : 0.28);
    const outcropBase = lod === 0 ? 78 : lod === 1 ? 34 : (detailTier === 'low' ? 0 : 16);
    const outcropCenters = Math.round(outcropBase * outcropScale);
    for (let i = 0; i < outcropCenters; i++) {
      const cx0 = (hash2i(cx * 97 + i, cz * 53, 301) - 0.5) * CHUNK_SIZE;
      const cz0 = (hash2i(cx * 41, cz * 89 + i, 307) - 0.5) * CHUNK_SIZE;
      const wx0 = ox + cx0;
      const wz0 = oz + cz0;
      if (isInsideSettlementOrSpring(wx0, wz0)) continue;
      sampleWorld(wx0, wz0, tmpSample);
      if (tmpSample.path > 0.22 || tmpSample.lakeDepth > 0.85) continue;
      getDetailNormal(wx0, wz0, cx0, cz0, norm, 1.0);

      const onLakeShore = tmpSample.lakeShoreDist > -9.0 && tmpSample.lakeDepth <= 0.85;
      const slopeLimit = (tmpSample.riverMask > 0.12 || onLakeShore) ? 0.62 : 0.74;
      if (norm.y < slopeLimit) continue;

      const rockField = fbm2(wx0 * 0.022 + 2.1, wz0 * 0.022 - 4.7, 2, 419);
      const hRand = hash2i(i, cx * 19 + cz * 31, 419);

      const inRiver = (tmpSample.riverMask > 0.12 || onLakeShore) && hRand > 0.26;
      const inOutcrop = (tmpSample.scree > 0.26 && hRand > 0.30) || (rockField > 0.44 && hRand > 0.30);
      if (!inRiver && !inOutcrop) continue;

      // Rare dramatic volcanic crag pinnacle rising from lava plains / rocky ridges
      if (!inRiver && rockField > 0.62 && tmpSample.scree > 0.28 && tmpSample.cliff < 0.35 && hRand > 0.94 && spireMats.length < 2) {
        const spSc = 3.2 + hash2i(i, 59, 509) * 4.4;
        dummy.position.set(cx0, tmpSample.height - 0.65, cz0);
        dummy.rotation.set((hash2i(i, 61, 509) - 0.5) * 0.12, hash2i(i, 63, 509) * 6.28, (hash2i(i, 65, 509) - 0.5) * 0.12);
        dummy.scale.set(spSc * 1.08, spSc * 1.15, spSc * 0.96);
        dummy.updateMatrix();
        spireMats.push(dummy.matrix.clone());
        colliders.push({ x: wx0, z: wz0, r: spSc * 0.92, h: spSc * 1.9, baseY: tmpSample.height, kind: 'spire' });
      }

      // Elongated geological outcrop orientation (lava flows & fractures along natural strike lines!)
      const strikeYaw = hash2i(i, cx * 13 + cz * 29, 501) * Math.PI * 2;
      const sCos = Math.cos(strikeYaw);
      const sSin = Math.sin(strikeYaw);
      const stretch = 1.25 + hash2i(i, 5, 503) * 0.85;

      // Cluster 3..7 craggy mossy lava boulders tightly per outcrop
      const bCount = lod === 0
        ? (inRiver ? (3 + Math.floor(hash2i(i, 7, 505) * 3)) : (3 + Math.floor(hash2i(i, 7, 505) * 5)))
        : (lod === 1 ? 2 : 1);

      for (let b = 0; b < bCount; b++) {
        const ang = hash2i(i * 11 + b, cx * 7 + cz * 13, 511) * Math.PI * 2;
        const rFrac = b === 0 ? 0.0 : (0.24 + Math.pow(hash2i(b * 17 + i, cz * 9 + cx, 513), 0.82) * 0.76);
        const rad = rFrac * (inRiver ? 5.2 : 7.8);
        const ux = Math.cos(ang) * rad * stretch;
        const uz = Math.sin(ang) * rad;
        const lx = cx0 + ux * sCos - uz * sSin;
        const lz = cz0 + ux * sSin + uz * sCos;
        if (Math.abs(lx) > halfChunkRock || Math.abs(lz) > halfChunkRock) continue;

        const wx = ox + lx;
        const wz = oz + lz;
        let bHeight = tmpSample.height;
        const bScree = tmpSample.scree;
        if (b > 0) {
          if (isInsideSettlementOrSpring(wx, wz)) continue;
          if (tmpSample.path > 0.08 || tmpSample.lakeShoreDist > -9.0) {
            sampleWorld(wx, wz, tmpSample);
            if (tmpSample.path > 0.24 || tmpSample.lakeDepth > 0.90) continue;
            bHeight = tmpSample.height;
          } else {
            bHeight = getFastHeight(wx, wz, lx, lz);
          }
        }

        const isCrag = !inRiver && hash2i(i + b * 3, 29, 503) > 0.30;
        const coreScale = b === 0 ? 1.12 : mix(0.88, 0.42, rFrac);
        const baseSc = inRiver
          ? (0.58 + hash2i(i + b * 5, 31, 503) * 1.25)
          : (isCrag ? (0.72 + hash2i(i + b * 5, 31, 503) * 1.65) : (0.58 + hash2i(i + b * 5, 31, 503) * 1.25));
        const sc = baseSc * coreScale;

        dummy.position.set(lx, bHeight + (inRiver ? sc * 0.02 : -sc * 0.24), lz);
        alignToSlope(wx, wz, hash2i(i + b, 33, 503) * 6.28, 0.78, chunkNormGrid, lx, lz);
        dummy.scale.set(sc * 1.24, sc * (isCrag ? 0.80 : 0.62), sc * 1.08);
        dummy.updateMatrix();
        const mossAllow = inRiver ? 0.05 : clamp(1.0 - smoothstep(0.32, 0.76, bScree), 0.08, 1.0);
        const rockTag = new THREE.Color(mossAllow, 1.0, 1.0);
        if (isCrag) {
          boulderMatsB.push(dummy.matrix.clone());
          boulderColorsB.push(rockTag);
        } else {
          boulderMatsA.push(dummy.matrix.clone());
          boulderColorsA.push(rockTag);
        }
        if (sc > 0.72) {
          colliders.push({
            x: wx,
            z: wz,
            r: sc * 0.88,
            h: sc * (isCrag ? 0.54 : 0.38),
            baseY: tmpSample.height,
            kind: 'rock',
            rideOnly: sc <= 1.25
          });
        }
      }

      // Surround every Eldhraun lava outcrop with smooth, slope-hugging mossy pillow mounds!
      if (!inRiver && lod <= 1) {
        const maxCushions = lod === 0 ? (detailTier === 'high' ? 280 : detailTier === 'med' ? 180 : 90) : 48;
        const cushCount = lod === 0 ? (4 + Math.floor(hash2i(i, cx * 31 + cz, 541) * 5)) : 2;
        for (let k = 0; k < cushCount && cushionMats.length < maxCushions; k++) {
          const cAng = hash2i(i * 19 + k, cz * 13 + cx, 543) * Math.PI * 2;
          const cDist = 1.0 + Math.pow(hash2i(k * 11, i * 5, 547), 0.74) * 10.6;
          const ux = Math.cos(cAng) * cDist * stretch;
          const uz = Math.sin(cAng) * cDist;
          const clx = cx0 + ux * sCos - uz * sSin;
          const clz = cz0 + ux * sSin + uz * sCos;
          if (Math.abs(clx) > halfChunkRock || Math.abs(clz) > halfChunkRock) continue;
          const cwx = ox + clx;
          const cwz = oz + clz;
          if (isInsideSettlementOrSpring(cwx, cwz)) continue;
          sampleWorld(cwx, cwz, tmpSample);
          if (tmpSample.path > 0.24 || tmpSample.riverMask > 0.14 || tmpSample.lakeDepth > 0.02 || tmpSample.lakeShoreDist > -2.0 || tmpSample.cliff > 0.42 || tmpSample.snow > 0.18) continue;
          const csc = (0.80 + hash2i(i + k, 73, 557) * 0.92) * mix(1.16, 0.72, cDist / 11.6);
          dummy.position.set(clx, tmpSample.height - csc * 0.10, clz);
          alignToSlope(cwx, cwz, hash2i(i, k, 563) * 6.28, 0.96, chunkNormGrid, clx, clz);
          dummy.scale.set(csc * 1.28, csc * (0.72 + hash2i(i + k, 79, 557) * 0.42), csc * 1.14);
          dummy.updateMatrix();
          cushionMats.push(dummy.matrix.clone());
        }
      }

      // Natural frost-heaved talus apron of smooth terrain-blended cobbles & pebbles spilling around every LOD0 outcrop!
      if (lod === 0) {
        const satMaxCob = detailTier === 'high' ? 220 : (detailTier === 'med' ? 96 : 36);
        const satCobbles = detailTier === 'low' ? 2 : (4 + Math.floor(hash2i(i, cx + cz * 7, 561) * 4));
        for (let k = 0; k < satCobbles && cobbleMats.length < satMaxCob; k++) {
          const ang = hash2i(i * 13 + k, cx * 7 + cz, 563) * Math.PI * 2;
          const dist = 1.4 + Math.pow(hash2i(k * 7, i * 3, 569), 0.78) * 7.2;
          const ux = Math.cos(ang) * dist * stretch;
          const uz = Math.sin(ang) * dist;
          const slx = cx0 + ux * sCos - uz * sSin;
          const slz = cz0 + ux * sSin + uz * sCos;
          if (Math.abs(slx) > halfChunkRock || Math.abs(slz) > halfChunkRock) continue;
          const swx = ox + slx;
          const swz = oz + slz;
          if (isInsideBuildingFootprint(swx, swz)) continue;
          const sh = getFastHeight(swx, swz, slx, slz);
          const csc = (0.22 + hash2i(i + k, 71, 577) * 0.38) * mix(1.12, 0.72, dist / 8.6);
          dummy.position.set(slx, sh - csc * 0.22, slz);
          alignToSlope(swx, swz, hash2i(i, k, 593) * 6.28, 0.90, chunkNormGrid, slx, slz);
          dummy.scale.set(csc * 1.32, csc * 0.64, csc * 1.06);
          dummy.updateMatrix();
          cobbleMats.push(dummy.matrix.clone());
          cobbleColors.push(pickStoneColor(i * 11 + k, cx * 17 + cz));
        }

        const satMaxSto = detailTier === 'high' ? 220 : (detailTier === 'med' ? 96 : 36);
        const satStones = detailTier === 'low' ? 2 : (3 + Math.floor(hash2i(i, cz + cx * 11, 603) * 3));
        for (let k = 0; k < satStones && stoneMats.length < satMaxSto; k++) {
          const pang = hash2i(i * 7 + k, cx + 19, 601) * Math.PI * 2;
          const pdist = 1.6 + Math.pow(hash2i(k * 5, i * 11, 605), 0.75) * 7.8;
          const plx = cx0 + Math.cos(pang) * pdist;
          const plz = cz0 + Math.sin(pang) * pdist;
          if (Math.abs(plx) > halfChunkRock || Math.abs(plz) > halfChunkRock) continue;
          const pwx = ox + plx;
          const pwz = oz + plz;
          if (isInsideBuildingFootprint(pwx, pwz)) continue;
          const ph = getFastHeight(pwx, pwz, plx, plz);
          const ps = 0.84 + hash2i(i + k, 83, 607) * 0.88;
          dummy.position.set(plx, ph - 0.02, plz);
          alignToSlope(pwx, pwz, hash2i(i + k, 87, 607) * 6.28, 0.96, chunkNormGrid, plx, plz);
          dummy.scale.set(ps, ps * 0.86, ps);
          dummy.updateMatrix();
          stoneMats.push(dummy.matrix.clone());
          stoneColors.push(pickStoneColor(i * 13 + k, cz * 29 + cx));
        }
      }
    }

    // 3. Clustered Stony Gravel Pockets, Eroded Scree Patches & Mossy Cushion Groups (LOD0 — cohesive patches, not uniform scatter!)
    if (lod === 0) {
      const stonePockets = detailTier === 'high' ? 46 : (detailTier === 'med' ? 20 : 8);
      const maxPocketCobbles = detailTier === 'high' ? 340 : (detailTier === 'med' ? 140 : 52);
      const maxPocketStones = detailTier === 'high' ? 360 : (detailTier === 'med' ? 150 : 56);
      for (let i = 0; i < stonePockets; i++) {
        const cx0 = (hash2i(cx * 151 + i, cz * 67, 457) - 0.5) * CHUNK_SIZE;
        const cz0 = (hash2i(cx * 73, cz * 139 + i, 463) - 0.5) * CHUNK_SIZE;
        const wx0 = ox + cx0;
        const wz0 = oz + cz0;
        if (isInsideBuildingFootprint(wx0, wz0)) continue;
        sampleWorld(wx0, wz0, tmpSample);
        if (tmpSample.cliff > 0.56 || tmpSample.lakeDepth > 0.45) continue;

        const rC = hash2i(i, cx * 37 + cz * 13, 479);
        const nearFeature = tmpSample.scree > 0.16 || tmpSample.riverMask > 0.06 || tmpSample.path > 0.08;
        if (!nearFeature && rC > 0.42) continue;

        const pRad = nearFeature ? (2.2 + hash2i(i, 11, 481) * 3.4) : (1.5 + hash2i(i, 11, 481) * 2.2);
        const cCount = 3 + Math.floor(hash2i(i, 13, 483) * 5);
        for (let k = 0; k < cCount && cobbleMats.length < maxPocketCobbles; k++) {
          const ang = hash2i(i * 17 + k, cx * 19 + cz, 485) * Math.PI * 2;
          const rFrac = k === 0 ? 0.0 : Math.pow(hash2i(k * 9 + i, cz * 13 + cx, 487), 0.72);
          const lx = cx0 + Math.cos(ang) * rFrac * pRad;
          const lz = cz0 + Math.sin(ang) * rFrac * pRad;
          if (Math.abs(lx) > halfChunkRock || Math.abs(lz) > halfChunkRock) continue;
          const wx = ox + lx;
          const wz = oz + lz;
          if (isInsideBuildingFootprint(wx, wz)) continue;
          const hy = k === 0 ? tmpSample.height : getFastHeight(wx, wz, lx, lz);
          const sc = (0.20 + hash2i(i + k, 19, 487) * 0.34) * mix(1.12, 0.72, rFrac);
          dummy.position.set(lx, hy - sc * 0.22, lz);
          alignToSlope(wx, wz, hash2i(i + k, 22, 487) * 6.28, 0.90, chunkNormGrid, lx, lz);
          dummy.scale.set(sc * 1.34, sc * 0.62, sc * 1.06);
          dummy.updateMatrix();
          cobbleMats.push(dummy.matrix.clone());
          cobbleColors.push(pickStoneColor(i + k + cx * 31, cz * 43 + i));
        }

        const sCount = 4 + Math.floor(hash2i(i, 27, 521) * 5);
        for (let k = 0; k < sCount && stoneMats.length < maxPocketStones; k++) {
          const ang = hash2i(i * 19 + k, cx * 23 + cz, 523) * Math.PI * 2;
          const rFrac = Math.pow(hash2i(k * 11 + i, cz * 17 + cx, 527), 0.75);
          const lx = cx0 + Math.cos(ang) * rFrac * (pRad * 1.25);
          const lz = cz0 + Math.sin(ang) * rFrac * (pRad * 1.25);
          if (Math.abs(lx) > halfChunkRock || Math.abs(lz) > halfChunkRock) continue;
          const wx = ox + lx;
          const wz = oz + lz;
          if (isInsideBuildingFootprint(wx, wz)) continue;
          const hy = getFastHeight(wx, wz, lx, lz);
          const s = (nearFeature ? 0.88 : 0.74) + hash2i(i + k, 41, 547) * 0.90;
          dummy.position.set(lx, hy - 0.02, lz);
          alignToSlope(wx, wz, hash2i(i + k, 42, 547) * 6.28, 0.96, chunkNormGrid, lx, lz);
          dummy.scale.set(s, s * 0.86, s);
          dummy.updateMatrix();
          stoneMats.push(dummy.matrix.clone());
          stoneColors.push(pickStoneColor((i + k) * 3 + cx * 19, cz * 37 + i));
        }
      }
    }

    // 4. Ecologically Clustered Icelandic Flora: Lupin Flower Colonies, Heather Thickets, Meadow Grass Swales & Cotton Grass Clumps
    const halfChunk = CHUNK_SIZE * 0.49;

    // 4a) Lush Sweeping Icelandic Nootka Lupin Flower Colonies (dense drifts of 6..12 rich violet-blue spires!)
    const lupinCenters = lod === 0
      ? (detailTier === 'high' ? 108 : detailTier === 'med' ? 52 : 26)
      : (lod === 1 ? (detailTier === 'high' ? 20 : 12) : 0);
    const maxLupins = lod === 0
      ? (detailTier === 'high' ? 450 : detailTier === 'med' ? 170 : 75)
      : (detailTier === 'high' ? 60 : 30);
    for (let i = 0; i < lupinCenters && lupinMats.length < maxLupins; i++) {
      const cx0 = (hash2i(cx * 131 + i, cz * 79, 613) - 0.5) * CHUNK_SIZE;
      const cz0 = (hash2i(cx * 61, cz * 113 + i, 619) - 0.5) * CHUNK_SIZE;
      const wx0 = ox + cx0;
      const wz0 = oz + cz0;
      if (isInsideBuildingFootprint(wx0, wz0)) continue;

      sampleWorld(wx0, wz0, tmpSample);
      if (tmpSample.moss < 0.20 || tmpSample.height > 78 || tmpSample.path > 0.28 || tmpSample.riverMask > 0.20 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.5 || tmpSample.cliff > 0.40 || tmpSample.snow > 0.18 || tmpSample.glacier > 0.10) continue;
      getDetailNormal(wx0, wz0, cx0, cz0, norm, 0.9);
      if (norm.y < 0.70) continue;

      const lupinField = fbm2(wx0 * 0.020 + 3.4, wz0 * 0.020 - 7.1, 2, 647);
      if (lupinField < 0.36) continue;

      // Dominant colony hue + organic elliptical drift orientation so beds sweep dramatically across foreground meadows!
      const hueField = fbm2(wx0 * 0.036 - 11.3, wz0 * 0.036 + 6.8, 2, 709);
      const driftYaw = hash2i(i, cx * 17 + cz * 29, 681) * Math.PI * 2;
      const driftCos = Math.cos(driftYaw);
      const driftSin = Math.sin(driftYaw);
      const stretch = 1.25 + hash2i(i, 7, 683) * 0.75;
      const clusterRadius = 2.0 + smoothstep(0.36, 0.74, lupinField) * 3.0;
      const count = lod === 0
        ? (7 + Math.floor(hash2i(i, cx + cz * 13, 687) * 6) + (lupinField > 0.54 ? 3 : 0))
        : (3 + Math.floor(hash2i(i, cx + cz * 13, 687) * 3));

      const lupinNearEdge = tmpSample.path > 0.06 || tmpSample.riverMask > 0.04 || tmpSample.lakeShoreDist > -7.0 || tmpSample.cliff > 0.28;
      for (let c = 0; c < count && lupinMats.length < maxLupins; c++) {
        const ang = hash2i(i * 19 + c, cz * 11 + cx, 689) * Math.PI * 2;
        const rFrac = Math.pow(hash2i(c * 23 + i, cx * 7 + cz, 691), 0.72);
        const r = c === 0 ? 0.0 : rFrac * clusterRadius;
        const ux = Math.cos(ang) * r * stretch;
        const uz = Math.sin(ang) * r;
        const lxC = cx0 + ux * driftCos - uz * driftSin;
        const lzC = cz0 + ux * driftSin + uz * driftCos;
        if (Math.abs(lxC) > halfChunk || Math.abs(lzC) > halfChunk) continue;

        const wxC = ox + lxC;
        const wzC = oz + lzC;
        let lyC = tmpSample.height;
        if (c > 0) {
          if (isInsideBuildingFootprint(wxC, wzC)) continue;
          if (lupinNearEdge) {
            sampleWorld(wxC, wzC, tmpSample);
            if (tmpSample.path > 0.30 || tmpSample.riverMask > 0.22 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.0 || tmpSample.cliff > 0.44 || tmpSample.snow > 0.20) continue;
            lyC = tmpSample.height;
          } else {
            lyC = getFastHeight(wxC, wzC, lxC, lzC);
          }
        }

        // Tall, lush full blooms in colony core -> smaller buds around feathered rim
        const coreBoost = mix(1.24, 0.76, rFrac);
        const s = (0.86 + hash2i(i + c * 13, 61, 683) * 0.56) * coreBoost;
        dummy.position.set(lxC, lyC - 0.06, lzC);
        dummy.rotation.set(
          (hash2i(i + c, 62, 683) - 0.5) * 0.14,
          hash2i(i + c, 63, 683) * 6.28,
          (hash2i(i + c, 64, 683) - 0.5) * 0.14
        );
        dummy.scale.set(s * 1.08, s * (0.94 + hash2i(i + c, 65, 683) * 0.34), s * 1.08);
        dummy.updateMatrix();
        lupinMats.push(dummy.matrix.clone());

        // Authentic Icelandic lupin palette: predominantly rich violet-purple, indigo-blue & lavender + rare cream-white
        const rCol = hash2i(i + c * 7, cx * 13 + cz * 17, 719);
        const jitteredHue = clamp(hueField + (rCol - 0.5) * 0.20, 0.0, 1.0);
        let palIdx;
        if (rCol > 0.93) palIdx = 5;
        else if (jitteredHue < 0.42) palIdx = 0;
        else if (jitteredHue < 0.62) palIdx = 1;
        else if (jitteredHue < 0.78) palIdx = 2;
        else if (jitteredHue < 0.90) palIdx = 3;
        else palIdx = 4;

        const baseC = LUPIN_PALETTE[palIdx];
        const shade = 0.84 + hash2i(i + c, 99, 727) * 0.32;
        tmpColor.setRGB(baseC.r * shade, baseC.g * shade, baseC.b * shade);
        lupinColors.push(tmpColor.clone());
      }
    }

    // 4b) Clustered Silvery-Sage Icelandic Dwarf Willow & Crowberry Thickets (natural companion shrubs beside lupins & rocks!)
    const bushCenters = lod === 0
      ? (detailTier === 'high' ? 96 : detailTier === 'med' ? 46 : 24)
      : (lod === 1 ? (detailTier === 'high' ? 18 : 10) : 0);
    const maxBushes = lod === 0
      ? (detailTier === 'high' ? 290 : detailTier === 'med' ? 115 : 55)
      : (detailTier === 'high' ? 42 : 24);
    for (let i = 0; i < bushCenters && bushMats.length < maxBushes; i++) {
      const cx0 = (hash2i(cx * 149 + i, cz * 83, 653) - 0.5) * CHUNK_SIZE;
      const cz0 = (hash2i(cx * 71, cz * 127 + i, 659) - 0.5) * CHUNK_SIZE;
      const wx0 = ox + cx0;
      const wz0 = oz + cz0;
      if (isInsideBuildingFootprint(wx0, wz0)) continue;

      sampleWorld(wx0, wz0, tmpSample);
      if (tmpSample.moss < 0.20 || tmpSample.path > 0.30 || tmpSample.riverMask > 0.22 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.5 || tmpSample.cliff > 0.44 || tmpSample.snow > 0.20 || tmpSample.glacier > 0.12) continue;
      getDetailNormal(wx0, wz0, cx0, cz0, norm, 0.9);
      if (norm.y < 0.68) continue;

      const bushField = fbm2(wx0 * 0.030 - 5.2, wz0 * 0.030 + 2.9, 2, 659);
      if (bushField < 0.38) continue;

      const thicketRad = 1.45 + smoothstep(0.38, 0.76, bushField) * 2.15;
      const count = lod === 0 ? (3 + Math.floor(hash2i(i, cx * 19 + cz * 7, 661) * 5)) : 2;

      const bushNearEdge = tmpSample.path > 0.06 || tmpSample.riverMask > 0.04 || tmpSample.lakeShoreDist > -7.0 || tmpSample.cliff > 0.28;
      for (let c = 0; c < count && bushMats.length < maxBushes; c++) {
        const ang = hash2i(i * 13 + c, cx * 23 + cz, 663) * Math.PI * 2;
        const rFrac = c === 0 ? 0.0 : Math.pow(hash2i(c * 17 + i, cz * 19 + cx, 667), 0.72);
        const r = rFrac * thicketRad;
        const lxC = cx0 + Math.cos(ang) * r;
        const lzC = cz0 + Math.sin(ang) * r;
        if (Math.abs(lxC) > halfChunk || Math.abs(lzC) > halfChunk) continue;

        const wxC = ox + lxC;
        const wzC = oz + lzC;
        let byC = tmpSample.height;
        if (c > 0) {
          if (isInsideBuildingFootprint(wxC, wzC)) continue;
          if (bushNearEdge) {
            sampleWorld(wxC, wzC, tmpSample);
            if (tmpSample.path > 0.32 || tmpSample.riverMask > 0.22 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.0 || tmpSample.cliff > 0.45 || tmpSample.snow > 0.20) continue;
            byC = tmpSample.height;
          } else {
            byC = getFastHeight(wxC, wzC, lxC, lzC);
          }
        }

        const coreScale = c === 0 ? 1.22 : mix(1.04, 0.70, rFrac);
        const s = (0.82 + hash2i(i + c * 11, 51, 661) * 0.64) * coreScale;
        dummy.position.set(lxC, byC - 0.05, lzC);
        dummy.rotation.set(0, hash2i(i + c, 52, 661) * 6.28, 0);
        dummy.scale.set(s * 1.32, s * 0.92, s * 1.32);
        dummy.updateMatrix();
        bushMats.push(dummy.matrix.clone());

        if (lod === 0 && c === 1 && grassMats.length < 780) {
          const gAng = ang + 1.1;
          const glx = lxC + Math.cos(gAng) * 0.95;
          const glz = lzC + Math.sin(gAng) * 0.95;
          if (Math.abs(glx) <= halfChunk && Math.abs(glz) <= halfChunk) {
            const gwx = ox + glx;
            const gwz = oz + glz;
            const gh = getFastHeight(gwx, gwz, glx, glz);
            const gs = 0.92 + hash2i(i, 47, 677) * 0.48;
            dummy.position.set(glx, gh - 0.06, glz);
            alignToSlope(gwx, gwz, hash2i(i, 48, 677) * 6.28, 0.92, chunkNormGrid, glx, glz);
            dummy.scale.set(gs * 1.18, gs, gs * 1.18);
            dummy.updateMatrix();
            grassMats.push(dummy.matrix.clone());
          }
        }
      }
    }

    if (lod === 0) {
      // 4c) Dense Sparkling White Arctic Cotton Grass Carpets (Eriophorum grouped in damp marsh hollows & meadow swales!)
      const cottonCenters = detailTier === 'high' ? 78 : detailTier === 'med' ? 32 : 16;
      const maxCotton = detailTier === 'high' ? 310 : detailTier === 'med' ? 110 : 50;
      for (let i = 0; i < cottonCenters && cottonMats.length < maxCotton; i++) {
        const cx0 = (hash2i(cx * 167 + i, cz * 97, 701) - 0.5) * CHUNK_SIZE;
        const cz0 = (hash2i(cx * 89, cz * 151 + i, 703) - 0.5) * CHUNK_SIZE;
        const wx0 = ox + cx0;
        const wz0 = oz + cz0;
        if (isInsideBuildingFootprint(wx0, wz0)) continue;
        sampleWorld(wx0, wz0, tmpSample);
        if (tmpSample.path > 0.28 || tmpSample.riverMask > 0.24 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -1.5 || tmpSample.cliff > 0.42 || tmpSample.snow > 0.18 || tmpSample.height > 54) continue;
        getDetailNormal(wx0, wz0, cx0, cz0, norm, 0.9);
        if (norm.y < 0.82) continue;
        const wetSpot = tmpSample.wetness > 0.12 || tmpSample.riverMask > 0.02 || fbm2(wx0 * 0.036, wz0 * 0.036, 2, 707) > 0.46;
        if (!wetSpot) continue;

        const cCount = 5 + Math.floor(hash2i(i, cx * 7 + cz, 709) * 6);
        for (let c = 0; c < cCount && cottonMats.length < maxCotton; c++) {
          const ang = hash2i(i * 9 + c, cx + cz * 17, 711) * Math.PI * 2;
          const r = c === 0 ? 0.0 : (0.35 + Math.pow(hash2i(c, i * 11, 713), 0.72) * 3.2);
          const lxC = cx0 + Math.cos(ang) * r;
          const lzC = cz0 + Math.sin(ang) * r;
          if (Math.abs(lxC) > halfChunk || Math.abs(lzC) > halfChunk) continue;
          const hy = c === 0 ? tmpSample.height : getFastHeight(ox + lxC, oz + lzC, lxC, lzC);
          const s = 0.88 + hash2i(i + c, 71, 709) * 0.54;
          dummy.position.set(lxC, hy - 0.03, lzC);
          dummy.rotation.set(0, hash2i(i + c, 72, 709) * 6.28, 0);
          dummy.scale.set(s, s, s);
          dummy.updateMatrix();
          cottonMats.push(dummy.matrix.clone());
        }
      }

      // 4d) Clustered Sunlit Wild Meadow Grass Swards & Swales (dense close-range grass carpet + mossy pillow clearings!)
      const grassClusters = detailTier === 'high' ? 340 : detailTier === 'med' ? 120 : 60;
      const maxGrass = detailTier === 'high' ? 1280 : detailTier === 'med' ? 380 : 160;
      for (let i = 0; i < grassClusters && grassMats.length < maxGrass; i++) {
        const cx0 = (hash2i(cx * 173 + i, cz * 103, 671) - 0.5) * CHUNK_SIZE;
        const cz0 = (hash2i(cx * 97, cz * 157 + i, 673) - 0.5) * CHUNK_SIZE;
        const wx0 = ox + cx0;
        const wz0 = oz + cz0;
        if (isInsideBuildingFootprint(wx0, wz0)) continue;

        sampleWorld(wx0, wz0, tmpSample);
        if (tmpSample.moss < 0.16 || tmpSample.path > 0.32 || tmpSample.riverMask > 0.22 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.0 || tmpSample.cliff > 0.44 || tmpSample.snow > 0.20 || tmpSample.glacier > 0.12) continue;
        getDetailNormal(wx0, wz0, cx0, cz0, norm, 0.8);
        if (norm.y < 0.68) continue;

        const grassField = fbm2(wx0 * 0.038 + 8.1, wz0 * 0.038 + 1.4, 2, 673);
        const rG = hash2i(i, cx * 29 + cz * 37, 675);
        // Distinct lush grass drifts in fertile swales (grassField > 0.38) + occasional light scattered tuft in mossy clearings!
        const isLushDrift = grassField > 0.38;
        if (!isLushDrift && rG > 0.20) continue;

        const driftYaw = hash2i(i, cz * 13 + cx, 677) * Math.PI * 2;
        const dCos = Math.cos(driftYaw);
        const dSin = Math.sin(driftYaw);
        const dStretch = 1.15 + hash2i(i, 17, 679) * 0.60;
        const driftRad = isLushDrift ? (1.45 + smoothstep(0.38, 0.74, grassField) * 2.15) : 0.9;
        const count = isLushDrift ? (4 + Math.floor(hash2i(i, cx * 11 + cz * 19, 681) * 4)) : 1;

        const grassNearEdge = tmpSample.path > 0.06 || tmpSample.riverMask > 0.04 || tmpSample.lakeShoreDist > -7.0 || tmpSample.cliff > 0.28;
        for (let c = 0; c < count && grassMats.length < maxGrass; c++) {
          const ang = hash2i(i * 17 + c, cx * 31 + cz, 683) * Math.PI * 2;
          const rFrac = c === 0 ? 0.0 : Math.pow(hash2i(c * 13 + i, cz * 23 + cx, 685), 0.74);
          const r = rFrac * driftRad;
          const ux = Math.cos(ang) * r * dStretch;
          const uz = Math.sin(ang) * r;
          const lxC = cx0 + ux * dCos - uz * dSin;
          const lzC = cz0 + ux * dSin + uz * dCos;
          if (Math.abs(lxC) > halfChunk || Math.abs(lzC) > halfChunk) continue;

          const wxC = ox + lxC;
          const wzC = oz + lzC;
          let gyC = tmpSample.height;
          if (c > 0) {
            if (isInsideBuildingFootprint(wxC, wzC)) continue;
            if (grassNearEdge) {
              sampleWorld(wxC, wzC, tmpSample);
              if (tmpSample.path > 0.34 || tmpSample.riverMask > 0.24 || tmpSample.lakeDepth > 0.01 || tmpSample.lakeShoreDist > -2.0 || tmpSample.cliff > 0.45 || tmpSample.snow > 0.22) continue;
              gyC = tmpSample.height;
            } else {
              gyC = getFastHeight(wxC, wzC, lxC, lzC);
            }
          }

          // Fuller, taller grass in drift core -> softer shorter tufts at cluster edge
          const coreBoost = mix(1.14, 0.76, rFrac);
          const s = (0.86 + hash2i(i + c * 9, 45, 677) * 0.58) * coreBoost;
          dummy.position.set(lxC, gyC - 0.06, lzC);
          alignToSlope(wxC, wzC, hash2i(i + c, 46, 677) * 6.28, 0.92, chunkNormGrid, lxC, lzC);
          dummy.scale.set(s * 1.24, s, s * 1.24);
          dummy.updateMatrix();
          grassMats.push(dummy.matrix.clone());
        }
      }
    }

    const batchedRefs = [];
    const propMeshes = [];
    const chunkOffX = cx * CHUNK_SIZE;
    const chunkOffZ = cz * CHUNK_SIZE;

    const addBatched = (batchWrap, geoSlot, mats, colorsArr = null, defaultColor = null) => {
      if (mats.length === 0) return;
      const { bm, geoIds, maxInst } = batchWrap;
      const geoId = geoIds[geoSlot];
      for (let i = 0; i < mats.length; i++) {
        if (batchWrap.active >= maxInst) break;
        const instId = bm.addInstance(geoId);
        _batchWorldMat.copy(mats[i]);
        _batchWorldMat.elements[12] += chunkOffX;
        _batchWorldMat.elements[14] += chunkOffZ;
        bm.setMatrixAt(instId, _batchWorldMat);
        if (colorsArr) {
          bm.setColorAt(instId, colorsArr[i]);
        } else if (defaultColor) {
          bm.setColorAt(instId, defaultColor);
        }
        batchWrap.active++;
        batchedRefs.push({ batchWrap, instId });
      }
    };

    const createInstancedProp = (
      geo,
      mat,
      mats,
      colorsArr,
      defaultColor,
      targetGroup,
      castShadow,
      receiveShadow,
      boundingRPad
    ) => {
      const count = mats.length;
      if (count === 0) return null;
      const inst = new THREE.InstancedMesh(geo, mat, count);
      let minX = 1e9;
      let maxX = -1e9;
      let minY = 1e9;
      let maxY = -1e9;
      let minZ = 1e9;
      let maxZ = -1e9;
      for (let i = 0; i < count; i++) {
        const m = mats[i];
        inst.setMatrixAt(i, m);
        const x = m.elements[12];
        const y = m.elements[13];
        const z = m.elements[14];
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
        if (colorsArr) {
          inst.setColorAt(i, colorsArr[i]);
        } else if (defaultColor) {
          inst.setColorAt(i, defaultColor);
        }
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.position.set(chunkOffX, 0, chunkOffZ);
      inst.updateMatrix();
      inst.updateMatrixWorld(true);
      inst.matrixAutoUpdate = false;
      inst.boundingSphere = new THREE.Sphere(
        new THREE.Vector3(0.5 * (minX + maxX), 0.5 * (minY + maxY), 0.5 * (minZ + maxZ)),
        Math.hypot(0.5 * (maxX - minX), 0.5 * (maxY - minY), 0.5 * (maxZ - minZ)) + boundingRPad
      );
      inst.frustumCulled = true;
      inst.castShadow = castShadow;
      inst.receiveShadow = receiveShadow;
      targetGroup.add(inst);
      propMeshes.push(inst);
      return inst;
    };

    // LOD0 hero boulders & spires stay inside heroRockGroup (shadow-casting controlled by proximity + lake reflection visible);
    // LOD1/LOD2 rocks share 1 non-shadow-casting BatchedMesh inside clutterGroup;
    // small flora/cobbles/cushions use tightly culled per-chunk InstancedMesh inside clutterGroup.
    const heroShadowMeshes = [];
    if (lod === 0) {
      const geoA = detailTier === 'high' ? boulderGeoA : boulderGeoALod1;
      const geoB = detailTier === 'high' ? boulderGeoB : boulderGeoBLod1;
      const mA = createInstancedProp(geoA, boulderMat, boulderMatsA, boulderColorsA, WHITE_COLOR, heroRockGroup, true, true, 10);
      const mB = createInstancedProp(geoB, boulderMat, boulderMatsB, boulderColorsB, WHITE_COLOR, heroRockGroup, true, true, 10);
      const mS = createInstancedProp(spireGeo, boulderMat, spireMats, null, WHITE_COLOR, heroRockGroup, true, true, 14);
      if (mA) heroShadowMeshes.push(mA);
      if (mB) heroShadowMeshes.push(mB);
      if (mS) heroShadowMeshes.push(mS);
    } else {
      addBatched(rockNoCastBatch, 0, boulderMatsA, boulderColorsA, WHITE_COLOR);
      addBatched(rockNoCastBatch, 1, boulderMatsB, boulderColorsB, WHITE_COLOR);
      addBatched(rockNoCastBatch, 2, spireMats, null, WHITE_COLOR);
    }
    createInstancedProp(cobbleGeo, cobbleMat, cobbleMats, cobbleColors, null, clutterGroup, false, true, 3);
    createInstancedProp(stoneClusterGeo, smallStoneMat, stoneMats, stoneColors, null, clutterGroup, false, true, 3);
    createInstancedProp(cushionGeo, cushionMat, cushionMats, null, null, clutterGroup, false, true, 4);
    createInstancedProp(grassGeo, grassMat, grassMats, null, null, clutterGroup, false, true, 3);
    createInstancedProp(lupinGeo, lupinMat, lupinMats, lupinColors, WHITE_COLOR, clutterGroup, false, true, 3);
    createInstancedProp(bushGeo, bushMat, bushMats, null, null, clutterGroup, false, true, 4);
    createInstancedProp(cottonGeo, cottonMat, cottonMats, null, null, clutterGroup, false, true, 3);

    return { colliders, batchedRefs, propMeshes, heroShadowMeshes };
  }

  const _chunkMat = new THREE.Matrix4();
  function buildChunkTerrainMesh(cx, cz, geoLod) {
    const segs = (terrainShaderFast || detailTier !== 'high') ? LOD_SEGS_FAST[geoLod] : LOD_SEGS[geoLod];
    const { geo, heights, normals } = buildChunkGeometry(cx, cz, segs, geoLod >= 3);
    let terrainGeoId;
    try {
      terrainGeoId = terrainBatch.addGeometry(geo);
    } catch {
      terrainBatch.optimize();
      terrainGeoId = terrainBatch.addGeometry(geo);
    }
    const terrainInstId = terrainBatch.addInstance(terrainGeoId);
    _chunkMat.makeTranslation(cx * CHUNK_SIZE, 0, cz * CHUNK_SIZE);
    terrainBatch.setMatrixAt(terrainInstId, _chunkMat);
    geo.dispose();
    return {
      geoLod,
      terrainGeoId,
      terrainInstId,
      normGrid: geoLod <= 1 ? { heights, normals, segs } : null
    };
  }

  function disposeChunkTerrainMesh(chunk) {
    terrainBatch.deleteInstance(chunk.terrainInstId);
    terrainBatch.deleteGeometry(chunk.terrainGeoId);
  }

  function disposeChunkDetails(chunk) {
    for (let i = 0; i < chunk.batchedRefs.length; i++) {
      const ref = chunk.batchedRefs[i];
      ref.batchWrap.bm.deleteInstance(ref.instId);
      ref.batchWrap.active--;
    }
    for (let i = 0; i < chunk.propMeshes.length; i++) {
      const m = chunk.propMeshes[i];
      if (m.parent) m.parent.remove(m);
      m.dispose();
    }
    chunk.batchedRefs.length = 0;
    chunk.propMeshes.length = 0;
    chunk.heroShadowMeshes.length = 0;
  }

  function syncHeroRockShadows(pcx, pcz) {
    const allowRockShadows = detailTier === 'high';
    for (const c of chunks.values()) {
      if (c.heroShadowMeshes.length === 0) continue;
      const cast = allowRockShadows && (Math.abs(c.cx - pcx) + Math.abs(c.cz - pcz)) <= 1;
      for (let i = 0; i < c.heroShadowMeshes.length; i++) {
        c.heroShadowMeshes[i].castShadow = cast;
      }
    }
  }

  function disposeChunk(chunk) {
    disposeChunkTerrainMesh(chunk);
    disposeChunkDetails(chunk);
  }

  let lastUpdatePcx = 1e9;
  let lastUpdatePcz = 1e9;
  let lastPortalSyncX = 1e9;
  let lastPortalSyncZ = 1e9;
  let hasPendingChunks = true;

  function rebuildAll(centerX, centerZ) {
    for (const c of chunks.values()) disposeChunk(c);
    chunks.clear();
    terrainBatch.optimize();
    lastFarCenterX = 1e9;
    lastFarCenterZ = 1e9;
    farJob = null;
    lastUpdatePcx = 1e9;
    lastUpdatePcz = 1e9;
    lastPortalSyncX = 1e9;
    lastPortalSyncZ = 1e9;
    hasPendingChunks = true;
    update(centerX, centerZ, true, true);
  }

  function update(centerX, centerZ, syncAll = false, syncFar = syncAll) {
    if (syncAll || Math.hypot(centerX - lastPortalSyncX, centerZ - lastPortalSyncZ) > 28.0) {
      lastPortalSyncX = centerX;
      lastPortalSyncZ = centerZ;
      syncCavePortalUniforms(centerX, centerZ);
    }
    // Hysteresis deadzone (0.62 * CHUNK_SIZE = ~99m) prevents chunk/LOD jitter when walking near boundaries!
    const needGridUpdate =
      syncAll ||
      lastUpdatePcx > 1e8 ||
      Math.abs(centerX - lastUpdatePcx * CHUNK_SIZE) > CHUNK_SIZE * 0.62 ||
      Math.abs(centerZ - lastUpdatePcz * CHUNK_SIZE) > CHUNK_SIZE * 0.62;

    const pcx = needGridUpdate ? Math.round(centerX / CHUNK_SIZE) : lastUpdatePcx;
    const pcz = needGridUpdate ? Math.round(centerZ / CHUNK_SIZE) : lastUpdatePcz;

    if (!syncAll && !hasPendingChunks && !needGridUpdate) {
      updateFarRing(centerX, centerZ, false);
      return;
    }
    lastUpdatePcx = pcx;
    lastUpdatePcz = pcz;

    const needed = new Map();
    const activeGridR = detailTier === 'high' ? GRID_RADIUS : 8;
    const activeRadSq = detailTier === 'high' ? 106 : 70;
    for (let dz = -activeGridR; dz <= activeGridR; dz++) {
      for (let dx = -activeGridR; dx <= activeGridR; dx++) {
        // Circular chunk coverage guarantees >= 1280..1400m overlap with farMesh while skipping outer corner LOD3 chunks.
        if (dx * dx + dz * dz > activeRadSq) continue;
        const cx = pcx + dx;
        const cz = pcz + dz;
        const ring = Math.max(Math.abs(dx), Math.abs(dz));
        let dLod = getDetailLodForRing(ring);
        if (detailTier !== 'high' && dLod === 2 && ring > 3) dLod = 3;
        needed.set(`${cx},${cz}`, {
          cx,
          cz,
          geoLod: getLodForRing(ring),
          detailLod: dLod,
          ring
        });
      }
    }

    const buildStart = syncAll ? 0 : performance.now();
    for (const [key, chunk] of chunks.entries()) {
      if (!needed.has(key)) {
        disposeChunk(chunk);
        chunks.delete(key);
      }
    }

    const queue = [];
    for (const [key, spec] of needed.entries()) {
      const existing = chunks.get(key);
      if (!existing || existing.geoLod !== spec.geoLod || existing.detailLod !== spec.detailLod) {
        queue.push({ key, spec, existing });
      }
    }
    queue.sort((a, b) => a.spec.ring - b.spec.ring);

    const budget = syncAll ? queue.length : MAX_BUILDS_PER_FRAME;
    const maxHeavy = syncAll ? queue.length : 1;
    let builtCount = 0;
    let heavyCount = 0;
    let deferredWork = false;
    for (let i = 0; i < queue.length; i++) {
      if (!syncAll && (builtCount >= budget || (builtCount > 0 && (performance.now() - buildStart) > 3.5))) {
        deferredWork = true;
        break;
      }
      const { key, spec, existing } = queue[i];
      const needGeo = !existing || existing.geoLod !== spec.geoLod;
      const needDetail = !existing || existing.detailLod !== spec.detailLod;
      const isHeavy = (needGeo && spec.geoLod <= 1) || (needDetail && spec.detailLod <= 1);
      if (!syncAll && isHeavy && heavyCount >= maxHeavy) {
        deferredWork = true;
        continue;
      }

      if (!existing) {
        const tMesh = buildChunkTerrainMesh(spec.cx, spec.cz, spec.geoLod);
        const splitDetail = !syncAll && spec.geoLod <= 1 && spec.detailLod <= 1 && (performance.now() - buildStart) > 2.2;
        if (splitDetail) {
          deferredWork = true;
          chunks.set(key, {
            key,
            cx: spec.cx,
            cz: spec.cz,
            geoLod: spec.geoLod,
            detailLod: -1,
            terrainGeoId: tMesh.terrainGeoId,
            terrainInstId: tMesh.terrainInstId,
            normGrid: tMesh.normGrid,
            batchedRefs: [],
            propMeshes: [],
            heroShadowMeshes: [],
            colliders: []
          });
        } else {
          const details = populateChunkDetails(spec.cx, spec.cz, spec.detailLod, tMesh.normGrid);
          chunks.set(key, {
            key,
            cx: spec.cx,
            cz: spec.cz,
            geoLod: spec.geoLod,
            detailLod: spec.detailLod,
            terrainGeoId: tMesh.terrainGeoId,
            terrainInstId: tMesh.terrainInstId,
            normGrid: tMesh.normGrid,
            batchedRefs: details.batchedRefs,
            propMeshes: details.propMeshes,
            heroShadowMeshes: details.heroShadowMeshes,
            colliders: details.colliders
          });
        }
      } else {
        if (needGeo) {
          disposeChunkTerrainMesh(existing);
          const tMesh = buildChunkTerrainMesh(spec.cx, spec.cz, spec.geoLod);
          existing.geoLod = tMesh.geoLod;
          existing.terrainGeoId = tMesh.terrainGeoId;
          existing.terrainInstId = tMesh.terrainInstId;
          existing.normGrid = tMesh.normGrid;
        }
        const splitDetail = !syncAll && needGeo && needDetail && spec.detailLod <= 1 && (performance.now() - buildStart) > 2.2;
        if (splitDetail) {
          if (existing.detailLod !== -1) {
            disposeChunkDetails(existing);
            existing.detailLod = -1;
          }
          deferredWork = true;
        } else if (needDetail) {
          disposeChunkDetails(existing);
          const details = populateChunkDetails(spec.cx, spec.cz, spec.detailLod, existing.normGrid);
          existing.detailLod = spec.detailLod;
          existing.batchedRefs = details.batchedRefs;
          existing.propMeshes = details.propMeshes;
          existing.heroShadowMeshes = details.heroShadowMeshes;
          existing.colliders = details.colliders;
        }
      }

      builtCount++;
      if (isHeavy) heavyCount++;
    }
    if (needGridUpdate || builtCount > 0 || syncAll) {
      syncHeroRockShadows(pcx, pcz);
    }
    hasPendingChunks = deferredWork;
    if (syncAll || syncFar || builtCount === 0) {
      updateFarRing(centerX, centerZ, syncFar, heavyCount > 0);
    }
  }

  const _colOutTmp = [];
  function getCollidersNear(x, z, radius = 6) {
    const pcx = Math.round(x / CHUNK_SIZE);
    const pcz = Math.round(z / CHUNK_SIZE);
    _colOutTmp.length = 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const c = chunks.get(`${pcx + dx},${pcz + dz}`);
        if (!c) continue;
        const cols = c.colliders;
        for (let i = 0; i < cols.length; i++) {
          const col = cols[i];
          const rSum = radius + col.r;
          const cx = col.x - x;
          const cz = col.z - z;
          if (cx * cx + cz * cz < rSum * rSum) {
            _colOutTmp.push(col);
          }
        }
      }
    }
    return _colOutTmp;
  }

  function setReflectionMode(enabled) {
    ATMO_UNIFORMS.uInReflection.value = enabled ? 1.0 : 0.0;
    clutterGroup.visible = !enabled;
  }

  function setTerrainShaderFast(fast) {
    const next = Boolean(fast);
    if (terrainShaderFast === next) return;
    terrainShaderFast = next;
    terrainMat.defines = next ? { IS_MOBILE_TERRAIN: 1 } : undefined;
    terrainMat.needsUpdate = true;
    if (chunks.size > 0 && detailTier === 'high') {
      for (const c of chunks.values()) c.geoLod = -1;
      hasPendingChunks = true;
    }
  }

  function setDetailTier(tier, centerX, centerZ) {
    const next = tier === 'low' || tier === 'med' ? tier : 'high';
    if (detailTier === next) return;
    const prevWasHigh = detailTier === 'high';
    detailTier = next;
    const nowIsHigh = next === 'high';
    if (chunks.size > 0) {
      for (const c of chunks.values()) {
        c.detailLod = -1;
        if (prevWasHigh !== nowIsHigh) c.geoLod = -1;
      }
      hasPendingChunks = true;
      if (typeof centerX === 'number' && typeof centerZ === 'number') {
        update(centerX, centerZ, false, false);
      }
    } else if (typeof centerX === 'number' && typeof centerZ === 'number') {
      rebuildAll(centerX, centerZ);
    }
  }

  return {
    update,
    rebuildAll,
    getCollidersNear,
    setReflectionMode,
    setTerrainShaderFast,
    setDetailTier
  };
}
