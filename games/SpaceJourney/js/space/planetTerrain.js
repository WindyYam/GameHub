import * as THREE from "three";
import { createPRNG, samplePlanetTerrain } from "./prng.js";
import { getBodyRotationQuat } from "./solarSystem.js";
import { computeCloudShellConfig, computePatchEdgeMorph, computeTerrainLodMorph, computeVolumetricCloudBand, smoothstep } from "./terrainLod.js";
import {
  createAtmosphereMaterial,
  createCloudLayerMaterial,
  createPlanetSurfaceMaterial,
  createRingMaterial
} from "./shaders.js";
import { CometTailVisual } from "./universeVisuals.js";
function hashCell(ix, iz, face, salt) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(face + 1, 2147483647) + Math.imul(salt, 1597334677);
  n = (n ^ n >>> 13) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function projectToCubeFace(dir) {
  const ax = Math.abs(dir.x);
  const ay = Math.abs(dir.y);
  const az = Math.abs(dir.z);
  if (ax >= ay && ax >= az) {
    const s2 = dir.x >= 0 ? 1 : -1;
    return {
      face: s2 > 0 ? 0 : 1,
      normal: new THREE.Vector3(s2, 0, 0),
      uAxis: new THREE.Vector3(0, 0, -s2),
      vAxis: new THREE.Vector3(0, 1, 0),
      u: -s2 * dir.z / ax,
      v: dir.y / ax
    };
  }
  if (ay >= ax && ay >= az) {
    const s2 = dir.y >= 0 ? 1 : -1;
    return {
      face: s2 > 0 ? 2 : 3,
      normal: new THREE.Vector3(0, s2, 0),
      uAxis: new THREE.Vector3(1, 0, 0),
      vAxis: new THREE.Vector3(0, 0, -s2),
      u: dir.x / ay,
      v: -s2 * dir.z / ay
    };
  }
  const s = dir.z >= 0 ? 1 : -1;
  return {
    face: s > 0 ? 4 : 5,
    normal: new THREE.Vector3(0, 0, s),
    uAxis: new THREE.Vector3(s, 0, 0),
    vAxis: new THREE.Vector3(0, 1, 0),
    u: s * dir.x / az,
    v: dir.y / az
  };
}
function* buildGlobalPlanetGeometry(planet, lowRes) {
  // Landable asteroids are only ~70-125 km across, so they can afford a much denser globe
  // than planets; at the generic 96x64 their craters and ridges show as flat facets.
  const isAsteroid = planet.category === "asteroid";
  const detailed = !lowRes && planet.category === "planet";
  const segmentsW = detailed ? (planet.landable ? 288 : 128) : isAsteroid && !lowRes ? 320 : 96;
  const segmentsH = detailed ? (planet.landable ? 192 : 88) : isAsteroid && !lowRes ? 160 : 64;
  const geo = new THREE.SphereGeometry(planet.radius, segmentsW, segmentsH);
  yield;
  const pos = geo.attributes.position;
  const rawElevs = new Float32Array(pos.count);
  const features = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const len = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1;
    const nx = vx / len;
    const ny = vy / len;
    const nz = vz / len;
    const sample = samplePlanetTerrain([nx, ny, nz], planet.terrain, 5);
    const r = planet.radius + sample.elevationKm;
    pos.setXYZ(i, nx * r, ny * r, nz * r);
    rawElevs[i] = sample.rawNormalized;
    features[i] = sample.features;
    if ((i & 255) === 255) yield;
  }
  geo.setAttribute("aRawElev", new THREE.BufferAttribute(rawElevs, 1));
  geo.setAttribute("aFeatures", new THREE.BufferAttribute(features, 1));
  yield;
  geo.computeVertexNormals();
  const norm = geo.attributes.normal;
  const stride = segmentsW + 1;
  for (let iy = 0; iy <= segmentsH; iy++) {
    const i0 = iy * stride;
    const i1 = i0 + segmentsW;
    const nx = norm.getX(i0) + norm.getX(i1);
    const ny = norm.getY(i0) + norm.getY(i1);
    const nz = norm.getZ(i0) + norm.getZ(i1);
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    norm.setXYZ(i0, nx / len, ny / len, nz / len);
    norm.setXYZ(i1, nx / len, ny / len, nz / len);
  }
  norm.needsUpdate = true;
  return geo;
}
function advanceGeometryBuild(build, deadline = Infinity) {
  do {
    const step = build.next();
    if (step.done) return step.value;
  } while (performance.now() < deadline);
  return null;
}
const rockSpacing = 0.042;
const treeSpacing = 0.054;
const grassSpacing = 0.0048;
function cutPatch(parent, spec) {
  const uniforms = parent.material.uniforms;
  uniforms.uDiscardNormal.value.copy(spec.normal);
  uniforms.uDiscardUAxis.value.copy(spec.uAxis);
  uniforms.uDiscardVAxis.value.copy(spec.vAxis);
  uniforms.uDiscardCenterUV.value.set(spec.centerU, spec.centerV);
  uniforms.uDiscardHalfSpan.value = (0.5 - 1.5 / spec.gridSize) * spec.spanUv;
}
function testOriginRayTriangle(dx, dy, dz, posAttr, i0, i1, i2, best) {
  const v0x = posAttr.getX(i0);
  const v0y = posAttr.getY(i0);
  const v0z = posAttr.getZ(i0);
  const e1x = posAttr.getX(i1) - v0x;
  const e1y = posAttr.getY(i1) - v0y;
  const e1z = posAttr.getZ(i1) - v0z;
  const e2x = posAttr.getX(i2) - v0x;
  const e2y = posAttr.getY(i2) - v0y;
  const e2z = posAttr.getZ(i2) - v0z;
  const px = dy * e2z - dz * e2y;
  const py = dz * e2x - dx * e2z;
  const pz = dx * e2y - dy * e2x;
  const det = e1x * px + e1y * py + e1z * pz;
  if (Math.abs(det) < 1e-12) return false;
  const invDet = 1 / det;
  const tx = -v0x;
  const ty = -v0y;
  const tz = -v0z;
  const u = (tx * px + ty * py + tz * pz) * invDet;
  const qx = ty * e1z - tz * e1y;
  const qy = tz * e1x - tx * e1z;
  const qz = tx * e1y - ty * e1x;
  const v = (dx * qx + dy * qy + dz * qz) * invDet;
  const w = 1 - u - v;
  const t = (e2x * qx + e2y * qy + e2z * qz) * invDet;
  if (t <= 0) return false;
  const minB = Math.min(w, u, v);
  if (minB > best.minB) {
    best.minB = minB;
    best.t = t;
    best.i0 = i0;
    best.i1 = i1;
    best.i2 = i2;
    best.w0 = w;
    best.w1 = u;
    best.w2 = v;
  }
  return minB >= -1e-4;
}
function finalizeHitSample(geo, best, out) {
  const rawAttr = geo.attributes.aRawElev;
  const normAttr = geo.attributes.normal;
  const features = geo.attributes.aFeatures;
  const { i0, i1, i2, w0, w1, w2, t } = best;
  out.r = t;
  const parent = geo.attributes.aParent;
  if (parent) out.parentOffset = parent.getW(i0) * w0 + parent.getW(i1) * w1 + parent.getW(i2) * w2;
  out.rawElev = rawAttr.getX(i0) * w0 + rawAttr.getX(i1) * w1 + rawAttr.getX(i2) * w2;
  out.features = features.getX(i0) * w0 + features.getX(i1) * w1 + features.getX(i2) * w2;
  const nx = normAttr.getX(i0) * w0 + normAttr.getX(i1) * w1 + normAttr.getX(i2) * w2;
  const ny = normAttr.getY(i0) * w0 + normAttr.getY(i1) * w1 + normAttr.getY(i2) * w2;
  const nz = normAttr.getZ(i0) * w0 + normAttr.getZ(i1) * w1 + normAttr.getZ(i2) * w2;
  const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
  out.nx = nx / nLen;
  out.ny = ny / nLen;
  out.nz = nz / nLen;
}
function sampleGlobalSurface(globalGeo, dx, dy, dz, out) {
  const { widthSegments: segW, heightSegments: segH } = globalGeo.parameters;
  const posAttr = globalGeo.attributes.position;
  const theta = Math.acos(Math.max(-1, Math.min(1, dy)));
  let phi = Math.atan2(dz, -dx);
  if (phi < 0) phi += Math.PI * 2;
  const baseIx = (Math.floor(phi / (Math.PI * 2) * segW) % segW + segW) % segW;
  const baseIy = Math.max(0, Math.min(segH - 1, Math.floor(theta / Math.PI * segH)));
  const stride = segW + 1;
  const best = { minB: -Infinity, t: 0, i0: 0, i1: 0, i2: 0, w0: 1, w1: 0, w2: 0 };
  let hit = false;
  if (baseIy <= 1 || baseIy >= segH - 2) {
    const iyMin = Math.max(0, baseIy - 1);
    const iyMax = Math.min(segH - 1, baseIy + 1);
    for (let iy = iyMin; iy <= iyMax && !hit; iy++) {
      for (let ix = 0; ix < segW; ix++) {
        const i00 = iy * stride + ix;
        const i10 = i00 + 1;
        const i01 = i00 + stride;
        const i11 = i01 + 1;
        if (testOriginRayTriangle(dx, dy, dz, posAttr, i10, i00, i11, best) || testOriginRayTriangle(dx, dy, dz, posAttr, i00, i01, i11, best)) {
          hit = true;
          break;
        }
      }
    }
  } else {
    const dOrder = [0, -1, 1];
    for (let dyi = 0; dyi < 3 && !hit; dyi++) {
      const iy = baseIy + dOrder[dyi];
      if (iy < 0 || iy >= segH) continue;
      for (let dxi = 0; dxi < 3; dxi++) {
        const ix = (baseIx + dOrder[dxi] + segW) % segW;
        const i00 = iy * stride + ix;
        const i10 = i00 + 1;
        const i01 = i00 + stride;
        const i11 = i01 + 1;
        if (testOriginRayTriangle(dx, dy, dz, posAttr, i10, i00, i11, best) || testOriginRayTriangle(dx, dy, dz, posAttr, i00, i01, i11, best)) {
          hit = true;
          break;
        }
      }
    }
  }
  if (!isFinite(best.minB)) return false;
  finalizeHitSample(globalGeo, best, out);
  return true;
}
function samplePatchSurface(patchGeo, spec, dx, dy, dz, out) {
  const denom = dx * spec.normal.x + dy * spec.normal.y + dz * spec.normal.z;
  if (denom <= 0.05) return false;
  const pu = (dx * spec.uAxis.x + dy * spec.uAxis.y + dz * spec.uAxis.z) / denom;
  const pv = (dx * spec.vAxis.x + dy * spec.vAxis.y + dz * spec.vAxis.z) / denom;
  const fxCell = ((pu - spec.centerU) / spec.spanUv + 0.5) * spec.gridSize;
  const fzCell = ((pv - spec.centerV) / spec.spanUv * spec.flipV + 0.5) * spec.gridSize;
  const g = spec.gridSize;
  const baseIx = Math.max(0, Math.min(g - 1, Math.floor(fxCell)));
  const baseIz = Math.max(0, Math.min(g - 1, Math.floor(fzCell)));
  const posAttr = patchGeo.attributes.position;
  const stride = g + 1;
  const best = { minB: -Infinity, t: 0, i0: 0, i1: 0, i2: 0, w0: 1, w1: 0, w2: 0 };
  let hit = false;
  const dOrder = [0, -1, 1];
  for (let dzi = 0; dzi < 3 && !hit; dzi++) {
    const iz = baseIz + dOrder[dzi];
    if (iz < 0 || iz >= g) continue;
    for (let dxi = 0; dxi < 3; dxi++) {
      const ix = baseIx + dOrder[dxi];
      if (ix < 0 || ix >= g) continue;
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      const even = ((ix + iz) & 1) === 0;
      const hitTris = even
        ? testOriginRayTriangle(dx, dy, dz, posAttr, a, b, c, best) || testOriginRayTriangle(dx, dy, dz, posAttr, b, d, c, best)
        : testOriginRayTriangle(dx, dy, dz, posAttr, a, b, d, best) || testOriginRayTriangle(dx, dy, dz, posAttr, a, d, c, best);
      if (hitTris) {
        hit = true;
        break;
      }
    }
  }
  if (!isFinite(best.minB)) return false;
  finalizeHitSample(patchGeo, best, out);
  return true;
}
function mergeTexturedGeometries(geoms) {
  const nonIndexed = geoms.map((g) => g.index ? g.toNonIndexed() : g);
  let totalVerts = 0;
  for (const g of nonIndexed) totalVerts += g.attributes.position.count;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of nonIndexed) {
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const uv = g.attributes.uv;
    const c = g.attributes.color;
    for (let i = 0; i < p.count; i++) {
      const idx3 = (offset + i) * 3;
      const idx2 = (offset + i) * 2;
      positions[idx3] = p.getX(i);
      positions[idx3 + 1] = p.getY(i);
      positions[idx3 + 2] = p.getZ(i);
      normals[idx3] = n.getX(i);
      normals[idx3 + 1] = n.getY(i);
      normals[idx3 + 2] = n.getZ(i);
      if (uv) {
        uvs[idx2] = uv.getX(i);
        uvs[idx2 + 1] = uv.getY(i);
      } else {
        uvs[idx2] = 0.5;
        uvs[idx2 + 1] = 0.5;
      }
      if (c) {
        colors[idx3] = c.getX(i);
        colors[idx3 + 1] = c.getY(i);
        colors[idx3 + 2] = c.getZ(i);
      } else {
        colors[idx3] = 1;
        colors[idx3 + 1] = 1;
        colors[idx3 + 2] = 1;
      }
    }
    offset += p.count;
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  merged.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  merged.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return merged;
}
function createFrondCard(width, length, droop, aoBase, aoTip) {
  const g = new THREE.PlaneGeometry(width, length, 1, 2);
  g.translate(0, length * 0.5, 0);
  const pos = g.attributes.position;
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = y / Math.max(1e-3, length);
    const bendZ = -droop * t * t;
    const cupZ = Math.abs(pos.getX(i)) * 0.14;
    pos.setZ(i, bendZ + cupZ);
    const ao = aoBase + (aoTip - aoBase) * t;
    cols[i * 3] = ao;
    cols[i * 3 + 1] = ao;
    cols[i * 3 + 2] = ao;
  }
  g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  return g;
}
function applySphericalCrownNormals(geo, centerY, upBias = 0.38) {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.set(pos.getX(i), pos.getY(i) - centerY, pos.getZ(i));
    if (v.lengthSq() < 1e-6) v.set(0, 1, 0);
    else v.normalize();
    v.y += upBias;
    v.normalize();
    norm.setXYZ(i, v.x, v.y, v.z);
  }
  norm.needsUpdate = true;
}
function createBiomeTreeCanopyGeometry(biome) {
  if (biome === "cryogenic" || biome === "volcanic" || biome === "arid_canyon") {
    const s1 = new THREE.ConeGeometry(0.3, 1.05, 6);
    s1.translate(0, 0.52, 0);
    const s2 = new THREE.ConeGeometry(0.2, 0.68, 5);
    s2.rotateZ(0.26);
    s2.translate(0.16, 0.32, 0.08);
    const s3 = new THREE.ConeGeometry(0.16, 0.5, 5);
    s3.rotateZ(-0.22);
    s3.rotateX(0.18);
    s3.translate(-0.14, 0.24, -0.06);
    return mergeTexturedGeometries([s1, s2, s3]);
  }
  const parts = [];
  if (biome === "emerald_jungle") {
    const tiers2 = [
      { y: 0.56, count: 6, w: 0.56, len: 0.64, tilt: 1.18, droop: 0.14, aoB: 0.52, aoT: 0.88 },
      { y: 0.74, count: 6, w: 0.54, len: 0.6, tilt: 0.96, droop: 0.12, aoB: 0.68, aoT: 0.98 },
      { y: 0.88, count: 4, w: 0.44, len: 0.46, tilt: 0.62, droop: 0.08, aoB: 0.82, aoT: 1.04 }
    ];
    let angleOff = 0;
    for (const tier of tiers2) {
      for (let i = 0; i < tier.count; i++) {
        const yaw = angleOff + i / tier.count * Math.PI * 2;
        const card = createFrondCard(tier.w, tier.len, tier.droop, tier.aoB, tier.aoT);
        card.rotateX(tier.tilt);
        card.rotateY(yaw);
        card.translate(0, tier.y, 0);
        parts.push(card);
      }
      angleOff += 0.52;
    }
    const merged2 = mergeTexturedGeometries(parts);
    applySphericalCrownNormals(merged2, 0.66, 0.45);
    return merged2;
  }
  const rand = createPRNG(378);
  for (let i = 0; i < 36; i++) {
    const t = i / 36;
    const spread = (1 - t * 0.82) * (0.52 + rand() * 0.18);
    const branch = createFrondCard(spread * 0.88, spread, 0.018, 0.68 + t * 0.28, 1.1);
    branch.rotateY((rand() - 0.5) * 1.2);
    branch.rotateX(1.8 - t * 0.78 + rand() * 0.2);
    branch.rotateY(i * 2.39996);
    branch.translate(0, 0.29 + t * 0.63, 0);
    parts.push(branch);
  }
  const merged = mergeTexturedGeometries(parts);
  applySphericalCrownNormals(merged, 0.24, 0.85);
  return merged;
}
// Non-vegetation spires (arid, volcanic, cryogenic). Each variant is a small cluster of
// cones with its own side count, lean, stretch and heading, so neighbouring spikes don't
// share one silhouette. Vertices are not jittered: that would split the cone seams.
const SPIRE_VARIANT_COUNT = 4;
function createSpireVariantGeometry(seed, variant) {
  const rng = createPRNG(seed + 4000 + variant * 97);
  const parts = [];
  const spireCount = 1 + Math.floor(rng() * 3);
  let maxHeight = 0;
  for (let s = 0; s < spireCount; s++) {
    const height = 0.5 + rng() * 0.95;
    const radius = 0.11 + rng() * 0.2;
    const segs = 4 + Math.floor(rng() * 4);
    const g = new THREE.ConeGeometry(radius, height, segs, 1 + Math.floor(rng() * 2));
    g.translate(0, height * 0.5, 0);
    g.scale(0.7 + rng() * 0.6, 1, 0.7 + rng() * 0.6);
    g.rotateZ((rng() - 0.5) * 0.5);
    g.rotateX((rng() - 0.5) * 0.5);
    g.rotateY(rng() * Math.PI * 2);
    g.translate((rng() - 0.5) * 0.5, 0, (rng() - 0.5) * 0.5);
    maxHeight = Math.max(maxHeight, height);
    parts.push(g);
  }
  const merged = mergeTexturedGeometries(parts);
  const pos = merged.attributes.position;
  const cols = merged.attributes.color;
  for (let i = 0; i < pos.count; i++) {
    const ao = Math.max(0.45, Math.min(1, 0.55 + 0.45 * pos.getY(i) / Math.max(1e-3, maxHeight)));
    cols.setXYZ(i, ao, ao, ao);
  }
  cols.needsUpdate = true;
  return merged;
}
function spireDensityThreshold(biome) {
  if (biome === "emerald_jungle") return 0.75;
  if (biome === "terrestrial") return 0.46;
  if (biome === "ocean_archipelago") return 0.36;
  return 0.14;
}
// Spire colour follows the ground so it reads as the same rock, only slightly darker.
function spireTint(tint, terrainMid, shadeA, shadeB, shadeC) {
  tint.setRGB(
    terrainMid[0] * (0.82 + shadeA * 0.26),
    terrainMid[1] * (0.82 + shadeB * 0.26),
    terrainMid[2] * (0.82 + shadeC * 0.26)
  );
}
function createGrassTuftGeometry() {
  const blades = [];
  for (let i = 0; i < 2; i++) {
    const angle = i / 2 * Math.PI + 0.35;
    const g = new THREE.PlaneGeometry(1.22, 1, 1, 2);
    g.translate(0, 0.48, 0);
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    const cols = new Float32Array(pos.count * 3);
    for (let k = 0; k < pos.count; k++) {
      const y = pos.getY(k);
      const t = Math.max(0, Math.min(1, y));
      pos.setZ(k, t * t * 0.16);
      norm.setXYZ(k, 0, 1, 0);
      const ao = 0.46 + 0.58 * t;
      cols[k * 3] = ao;
      cols[k * 3 + 1] = ao;
      cols[k * 3 + 2] = ao * 0.94;
    }
    g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    g.rotateY(angle);
    blades.push(g);
  }
  return mergeTexturedGeometries(blades);
}
function createBillboardQuadGeometry(maxInstances) {
  const geo = new THREE.PlaneGeometry(1, 1);
  geo.translate(0, 0.5, 0);
  const scales = new Float32Array(maxInstances * 2);
  geo.setAttribute("aBillboardScale", new THREE.InstancedBufferAttribute(scales, 2));
  return geo;
}
function attachBillboardLodFade(mat, propUniforms, fadeInStartKm, fadeInEndKm, fadeOutStartKm, fadeOutEndKm) {
  const uniforms = {
    ...propUniforms,
    uPropFade: { value: 0 },
    uFadeInStartKm: { value: fadeInStartKm },
    uFadeInEndKm: { value: fadeInEndKm },
    uFadeOutStartKm: { value: fadeOutStartKm },
    uFadeOutEndKm: { value: fadeOutEndKm }
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `
      attribute vec2 aBillboardScale;
      uniform vec3 uPropOrigin;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInStartKm;
      uniform float uFadeInEndKm;
      uniform float uFadeOutStartKm;
      uniform float uFadeOutEndKm;
      varying float vPropFade;
      ` + shader.vertexShader.replace(
      "#include <beginnormal_vertex>",
      `
        #include <beginnormal_vertex>
        vec3 bbOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          bbOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #endif
        vec3 bbRadial = uPropOrigin + bbOrigin;
        vec3 bbUpDir = length(bbRadial) > 1e-4 ? normalize(bbRadial) : vec3(0.0, 1.0, 0.0);
        vec3 bbWorldPos = (modelMatrix * vec4(bbOrigin, 1.0)).xyz;
        vec3 bbToCam = normalize((cameraPosition - bbWorldPos) * mat3(modelMatrix));
        objectNormal = normalize(bbUpDir * 0.82 + bbToCam * 0.18);
        `
    ).replace(
      "#include <begin_vertex>",
      `
        #include <begin_vertex>
        float dSurfaceKm = length(bbUpDir - uShipLocalDir) * uPlanetRadius;
        float fadeIn = smoothstep(uFadeInStartKm, uFadeInEndKm, dSurfaceKm);
        float fadeOut = 1.0 - smoothstep(uFadeOutStartKm, uFadeOutEndKm, dSurfaceKm);
        vPropFade = clamp(uPropFade * fadeIn * fadeOut, 0.0, 1.0);
        if (vPropFade <= 0.005 || aBillboardScale.x <= 0.0) {
          transformed = vec3(0.0);
        } else {
          vec3 bbSideRaw = cross(bbUpDir, bbToCam);
          vec3 bbRight = length(bbSideRaw) > 1e-4 ? normalize(bbSideRaw) : vec3(1.0, 0.0, 0.0);
          vec3 bbCamUp = normalize(cross(bbToCam, bbRight));
          float tiltToCam = clamp(dot(bbToCam, bbUpDir), 0.0, 1.0) * 0.28;
          vec3 bbUp = normalize(mix(bbUpDir, bbCamUp, tiltToCam));
          transformed = (bbRight * (position.x * aBillboardScale.x) + bbUp * (position.y * aBillboardScale.y)) * fadeOut;
          vPropFade = uPropFade * fadeIn;
        }
        `
    );
    shader.fragmentShader = `
      varying float vPropFade;
      ` + shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      `
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < 1.0 - lodDither) discard;
        }
        `
    );
  };
  return uniforms;
}
function attachPropDistanceFade(mat, propUniforms, fadeInnerKm, fadeOuterKm) {
  const uniforms = {
    ...propUniforms,
    uPropFade: { value: 0 },
    uFadeInnerKm: { value: fadeInnerKm },
    uFadeOuterKm: { value: fadeOuterKm }
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `
      uniform vec3 uPropOrigin;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInnerKm;
      uniform float uFadeOuterKm;
      varying float vPropFade;
      ` + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
        #include <begin_vertex>
        float propScaleFade = uPropFade;
        #ifdef USE_INSTANCING
          vec3 instOrigin = uPropOrigin + instanceMatrix[3].xyz;
          float dSurfaceKm = length(normalize(instOrigin) - uShipLocalDir) * uPlanetRadius;
          propScaleFade *= (1.0 - smoothstep(uFadeInnerKm, uFadeOuterKm, dSurfaceKm));
        #endif
        vPropFade = clamp(propScaleFade, 0.0, 1.0);
        if (vPropFade <= 0.005) transformed = vec3(0.0);
        `
    );
    shader.fragmentShader = `
      varying float vPropFade;
      ` + shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      `
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `
    );
  };
  return uniforms;
}
function enhanceFoliageMaterial(mat, swayAmp, translucencyColorHex, propUniforms, fadeInnerKm, fadeOuterKm) {
  const uniforms = {
    ...propUniforms,
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uPropFade: { value: 0 },
    uFadeInnerKm: { value: fadeInnerKm },
    uFadeOuterKm: { value: fadeOuterKm }
  };
  const swayUniform = { value: swayAmp };
  const transUniform = { value: new THREE.Color(translucencyColorHex) };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.uniforms.uSwayAmp = swayUniform;
    shader.uniforms.uTransCol = transUniform;
    shader.vertexShader = `
      uniform vec3 uPropOrigin;
      uniform float uTime;
      uniform float uSwayAmp;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInnerKm;
      uniform float uFadeOuterKm;
      varying float vLeafHeight;
      varying float vPropFade;
      varying vec3 vFoliageWorldPos;
      ` + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
        #include <begin_vertex>
        vLeafHeight = clamp(position.y, 0.0, 1.0);
        float phase = uTime * 1.85;
        float propScaleFade = uPropFade;
        #ifdef USE_INSTANCING
          vec3 instOrigin = uPropOrigin + instanceMatrix[3].xyz;
          phase += instOrigin.x * 18.0 + instOrigin.z * 14.0;
          float dSurfaceKm = length(normalize(instOrigin) - uShipLocalDir) * uPlanetRadius;
          propScaleFade *= (1.0 - smoothstep(uFadeInnerKm, uFadeOuterKm, dSurfaceKm));
        #endif
        vPropFade = clamp(propScaleFade, 0.0, 1.0);
        if (vPropFade <= 0.005) {
          transformed = vec3(0.0);
        } else {
          float bend = vLeafHeight * vLeafHeight * uSwayAmp;
          transformed.x += sin(phase) * bend;
          transformed.z += cos(phase * 0.83) * bend * 0.7;
        }
        `
    ).replace(
      "#include <worldpos_vertex>",
      `
        #include <worldpos_vertex>
        vec4 fwp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          fwp = instanceMatrix * fwp;
        #endif
        fwp = modelMatrix * fwp;
        vFoliageWorldPos = fwp.xyz;
        `
    );
    shader.fragmentShader = `
      uniform vec3 uSunDir;
      uniform vec3 uTransCol;
      varying float vLeafHeight;
      varying float vPropFade;
      varying vec3 vFoliageWorldPos;
      ` + shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      `
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `
    ).replace(
      "#include <normal_fragment_begin>",
      `
          // AAA SpeedTree foliage normal rule: keep smooth outward spherical crown normal on BOTH card faces!
          float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
          vec3 normal = normalize(vNormal);
          vec3 nonPerturbedNormal = normal;
          `
    ).replace(
      "#include <dithering_fragment>",
      `
          // Subsurface leaf translucency & soft ambient canopy bounce so pine shadows stay rich deep green!
          vec3 vToCam = normalize(cameraPosition - vFoliageWorldPos);
          float backLight = pow(clamp(dot(-vToCam, normalize(uSunDir)), 0.0, 1.0), 2.4);
          gl_FragColor.rgb += diffuseColor.rgb * uTransCol * (backLight * 0.62 + 0.08) * (0.35 + 0.65 * vLeafHeight);
          #include <dithering_fragment>
          `
    );
  };
  return uniforms;
}
function createSculptedRockGeometry(seed) {
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const pos = geo.attributes.position;
  const rng = createPRNG(seed + 88);
  const planes = [];
  for (let p = 0; p < 7; p++) {
    const a = rng() * Math.PI * 2;
    const b = (rng() - 0.5) * Math.PI;
    planes.push({
      nx: Math.cos(a) * Math.cos(b),
      ny: Math.sin(b),
      nz: Math.sin(a) * Math.cos(b),
      cut: 0.62 + rng() * 0.24
    });
  }
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    let vx = pos.getX(i);
    let vy = pos.getY(i);
    let vz = pos.getZ(i);
    for (const pl of planes) {
      const proj = vx * pl.nx + vy * pl.ny + vz * pl.nz;
      if (proj > pl.cut) {
        const excess = (proj - pl.cut) * 0.62;
        vx -= pl.nx * excess;
        vy -= pl.ny * excess;
        vz -= pl.nz * excess;
      }
    }
    const strata = 1 + 0.08 * Math.sin(vy * 9 + vx * 3);
    vy *= 0.68;
    pos.setXYZ(i, vx * strata, vy, vz * strata);
    const ao = Math.max(0.45, Math.min(1, 0.72 + vy * 0.42));
    cols[i * 3] = ao;
    cols[i * 3 + 1] = ao;
    cols[i * 3 + 2] = ao;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  return geo;
}
// Rounded, lumpy boulders for non-vegetation worlds. Displacement is a function of the
// vertex position, so duplicated vertices move together and no seams open up.
const BOULDER_VARIANT_COUNT = 4;
function createBoulderVariantGeometry(seed, variant) {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const pos = geo.attributes.position;
  const rng = createPRNG(seed + 700 + variant * 53);
  const ph0 = rng() * Math.PI * 2;
  const ph1 = rng() * Math.PI * 2;
  const ph2 = rng() * Math.PI * 2;
  const f0 = 1.4 + rng() * 1.2;
  const f1 = 1.8 + rng() * 1.4;
  const f2 = 2.6 + rng() * 1.6;
  const squashY = 0.5 + rng() * 0.25;
  const stretchX = 0.85 + rng() * 0.3;
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const ux = x / len;
    const uy = y / len;
    const uz = z / len;
    const n = 0.55 * Math.sin(f0 * ux + ph0) * Math.cos(f1 * uz + ph1) + 0.35 * Math.sin(f2 * uy + ph2 + ux * 2.1);
    const r = 1 + 0.14 * Math.max(-1, Math.min(1, n));
    pos.setXYZ(i, ux * r * stretchX, uy * r * squashY, uz * r);
    const ao = Math.max(0.5, Math.min(1, 0.7 + uy * 0.3));
    cols[i * 3] = ao;
    cols[i * 3 + 1] = ao;
    cols[i * 3 + 2] = ao;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  return geo;
}
class PlanetVisual {
  planet;
  group;
  surfaceGroup;
  propGroup = new THREE.Group();
  surfaceMat;
  atmosphereMesh = null;
  atmosphereMat = null;
  cloudMesh = null;
  cloudMat = null;
  ringMesh = null;
  ringMat = null;
  ringBackMesh = null;
  ringBackMat = null;
  cometTailVisual = null;
  globalMesh;
  mesoMat;
  microMat;
  mesoPatch;
  microPatch;
  nearPatch;
  mesoGridSize = 80;
  microGridSize = 72;
  nearGridSize = 64;
  detailBuild = null;
  lastMesoKey = "";
  lastMicroKey = "";
  lastNearKey = "";
  lastNearSpec = { normal: new THREE.Vector3(), uAxis: new THREE.Vector3(), vAxis: new THREE.Vector3() };
  lastMesoSpec = {
    normal: new THREE.Vector3(0, 1, 0),
    uAxis: new THREE.Vector3(1, 0, 0),
    vAxis: new THREE.Vector3(0, 0, 1),
    centerU: 0,
    centerV: 0,
    spanUv: 0.1,
    gridSize: 80,
    flipV: 1
  };
  lastMicroSpec = {
    normal: new THREE.Vector3(0, 1, 0),
    uAxis: new THREE.Vector3(1, 0, 0),
    vAxis: new THREE.Vector3(0, 0, 1),
    centerU: 0,
    centerV: 0,
    spanUv: 0.02,
    gridSize: 72,
    flipV: 1
  };
  _morphConformT = new Float32Array(0);
  _parentSampleTmp = { r: 0, rawElev: 0, nx: 0, ny: 1, nz: 0 };
  _shipLocalDirTmp = new THREE.Vector3();
  _camLocalTmp = new THREE.Vector3();
  _bodyQuat = new THREE.Quaternion();
  _invBodyQuat = new THREE.Quaternion();
  _bodyMat4 = new THREE.Matrix4();
  cloudBaseRadiusKm = 1;
  volCloudBand = { baseAlt: 5.2, topAlt: 8.6 };
  // World-locked AAA Surface Flora & Geology with Near 3D + Far Billboard LODs
  rockInstanced;
  rockMeshes = [];
  rockFarInstanced;
  treeTrunkInstanced = null;
  treeCanopyInstanced = null;
  canopyMeshes = [];
  treeShadowInstanced = null;
  treeFarInstanced = null;
  grassInstanced = null;
  grassFarInstanced = null;
  foliageUniforms = [];
  rockFadeUniforms;
  rockFarFadeUniforms;
  treeFadeUniforms = [];
  treeFarFadeUniforms = null;
  shadowFadeUniforms = null;
  grassFadeUniforms = null;
  grassFarFadeUniforms = null;
  lastPropKey = "";
  lastFarPropKey = "";
  rockCount = 320;
  rockFarCount = 1450;
  treeCount = 450;
  treeFarCount = 2800;
  grassCount = 1250;
  grassFarCount = 1550;
  constructor(planet, textures, lowRes = false) {
    this.planet = planet;
    this.lowRes = lowRes && planet.category === "planet";
    this.group = new THREE.Group();
    this.surfaceGroup = new THREE.Group();
    this.group.add(this.surfaceGroup);
    this.surfaceMat = createPlanetSurfaceMaterial(planet, textures);
    const globalGeo = advanceGeometryBuild(buildGlobalPlanetGeometry(planet, this.lowRes));
    this.globalMesh = new THREE.Mesh(globalGeo, this.surfaceMat);
    this.surfaceGroup.add(this.globalMesh);
    const patchMaterial = (offset) => {
      const mat = this.surfaceMat.clone();
      mat.defines.TERRAIN_PATCH = 1;
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = mat.polygonOffsetUnits = offset;
      mat.uniforms = {
        ...this.surfaceMat.uniforms,
        uPatchWeight: { value: 1 },
        uDiscardNormal: { value: new THREE.Vector3(0, 1, 0) },
        uDiscardUAxis: { value: new THREE.Vector3(1, 0, 0) },
        uDiscardVAxis: { value: new THREE.Vector3(0, 0, 1) },
        uDiscardCenterUV: { value: new THREE.Vector2(0, 0) },
        uDiscardHalfSpan: { value: -1 }
      };
      return mat;
    };
    this.mesoMat = patchMaterial(-1);
    this.microMat = patchMaterial(-3);
    this.nearMaterial = () => {
      const mat = patchMaterial(-5);
      mat.defines.NEAR_TERRAIN = 1;
      mat.lights = true;
      Object.assign(mat.uniforms, THREE.UniformsUtils.clone(THREE.UniformsLib.lights));
      return mat;
    };
    this.mesoPatch = new THREE.Mesh(this.createPatchGeometry(this.mesoGridSize), this.mesoMat);
    this.mesoPatch.visible = false;
    this.mesoPatch.frustumCulled = false;
    this.surfaceGroup.add(this.mesoPatch);
    this.microPatch = new THREE.Mesh(this.createPatchGeometry(this.microGridSize), this.microMat);
    this.microPatch.visible = false;
    this.microPatch.frustumCulled = false;
    this.surfaceGroup.add(this.microPatch);
    this.surfaceGroup.add(this.propGroup);
    const propUniforms = {
      uPropOrigin: { value: this.propGroup.position },
      uShipLocalDir: { value: this._shipLocalDirTmp },
      uPlanetRadius: this.surfaceMat.uniforms.uPlanetRadius
    };
    const alienSurface = !(planet.biome === "terrestrial" || planet.biome === "ocean_archipelago" || planet.biome === "emerald_jungle");
    const rockGeos = alienSurface
      ? Array.from({ length: BOULDER_VARIANT_COUNT }, (_, v) => createBoulderVariantGeometry(planet.terrain.seed, v))
      : [createSculptedRockGeometry(planet.terrain.seed)];
    const rockMat = new THREE.MeshStandardMaterial({
      color: 16777215,
      vertexColors: true,
      map: textures.rockAlbedo,
      normalMap: textures.rockNormal,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: textures.terrainDetailRoughness,
      roughness: 0.9,
      metalness: 0.04,
      envMapIntensity: 0.35
    });
    this.rockFadeUniforms = attachPropDistanceFade(rockMat, propUniforms, 0.18, 0.25);
    const initWhite = new THREE.Color(1, 1, 1);
    this.rockMeshes = rockGeos.map((rockGeo) => {
      const mesh = new THREE.InstancedMesh(rockGeo, rockMat, this.rockCount);
      mesh.setColorAt(0, initWhite);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      this.propGroup.add(mesh);
      return mesh;
    });
    this.rockInstanced = this.rockMeshes[0];
    const rockFarGeo = createBillboardQuadGeometry(this.rockFarCount);
    const rockFarMat = new THREE.MeshStandardMaterial({
      color: 16777215,
      map: textures.rockBillboardMap,
      alphaTest: 0.28,
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.14,
      side: THREE.DoubleSide
    });
    this.rockFarFadeUniforms = attachBillboardLodFade(rockFarMat, propUniforms, 0.18, 0.25, 0.57, 0.74);
    this.rockFarInstanced = new THREE.InstancedMesh(rockFarGeo, rockFarMat, this.rockFarCount);
    this.rockFarInstanced.setColorAt(0, initWhite);
    this.rockFarInstanced.visible = false;
    this.rockFarInstanced.frustumCulled = false;
    this.propGroup.add(this.rockFarInstanced);
    const hasVegetation = planet.biome === "terrestrial" || planet.biome === "ocean_archipelago" || planet.biome === "emerald_jungle";
    const hasGeologySpires = planet.biome === "cryogenic" || planet.biome === "volcanic" || planet.biome === "arid_canyon";
    if (planet.landable && (hasVegetation || hasGeologySpires)) {
      if (hasVegetation) {
        const trunkGeo = new THREE.CylinderGeometry(0.009, 0.036, 0.91, 6);
        trunkGeo.translate(0, 0.435, 0);
        const trunkMat = new THREE.MeshStandardMaterial({
          color: 16777215,
          map: textures.barkMap,
          normalMap: textures.barkNormal,
          normalScale: new THREE.Vector2(1.1, 1.1),
          roughness: 0.95,
          metalness: 0,
          envMapIntensity: 0.2
        });
        this.treeFadeUniforms.push(attachPropDistanceFade(trunkMat, propUniforms, 0.3, 0.42));
        this.treeTrunkInstanced = new THREE.InstancedMesh(trunkGeo, trunkMat, this.treeCount);
        this.treeTrunkInstanced.visible = false;
        this.treeTrunkInstanced.frustumCulled = false;
        this.treeTrunkInstanced.castShadow = true;
        this.treeTrunkInstanced.receiveShadow = true;
        this.propGroup.add(this.treeTrunkInstanced);
        const shadowGeo = new THREE.CircleGeometry(0.42, 10);
        shadowGeo.rotateX(-Math.PI * 0.5);
        const shadowMat = new THREE.MeshBasicMaterial({
          map: textures.softShadowDisc,
          transparent: true,
          depthWrite: false,
          opacity: 0.44,
          polygonOffset: true,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4
        });
        this.shadowFadeUniforms = attachPropDistanceFade(shadowMat, propUniforms, 0.3, 0.42);
        this.treeShadowInstanced = new THREE.InstancedMesh(shadowGeo, shadowMat, this.treeCount);
        this.treeShadowInstanced.visible = false;
        this.treeShadowInstanced.frustumCulled = false;
        this.treeShadowInstanced.renderOrder = 2;
        this.propGroup.add(this.treeShadowInstanced);
      }
      const canopyGeos = hasVegetation
        ? [createBiomeTreeCanopyGeometry(planet.biome)]
        : Array.from({ length: SPIRE_VARIANT_COUNT }, (_, v) => createSpireVariantGeometry(planet.terrain.seed, v));
      const canopyMat = hasVegetation ? new THREE.MeshStandardMaterial({
        color: 16777215,
        vertexColors: true,
        map: planet.biome === "emerald_jungle" ? textures.jungleLeafMap : textures.pineBoughMap,
        alphaTest: 0.35,
        roughness: 0.9,
        metalness: 0,
        envMapIntensity: 0.18,
        side: THREE.DoubleSide
      }) : new THREE.MeshStandardMaterial({
        color: 16777215,
        vertexColors: true,
        map: textures.rockAlbedo,
        normalMap: textures.rockNormal,
        roughness: planet.biome === "cryogenic" ? 0.22 : 0.86,
        metalness: planet.biome === "cryogenic" ? 0.12 : 0.04,
        envMapIntensity: planet.biome === "cryogenic" ? 0.85 : 0.3
      });
      if (hasVegetation) {
        const fu = enhanceFoliageMaterial(
          canopyMat,
          0.012,
          planet.biome === "emerald_jungle" ? "#48c882" : "#6e9a46",
          propUniforms,
          0.3,
          0.42
        );
        this.foliageUniforms.push(fu);
        this.treeFadeUniforms.push(fu);
      } else {
        this.treeFadeUniforms.push(attachPropDistanceFade(canopyMat, propUniforms, 0.3, 0.42));
      }
      this.canopyMeshes = canopyGeos.map((canopyGeo) => {
        const mesh = new THREE.InstancedMesh(canopyGeo, canopyMat, this.treeCount);
        mesh.setColorAt(0, initWhite);
        mesh.visible = false;
        mesh.frustumCulled = false;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.propGroup.add(mesh);
        return mesh;
      });
      // Kept for code that only needs "does this planet have canopy props" (e.g. shader warm-up).
      this.treeCanopyInstanced = this.canopyMeshes[0];
      const treeFarGeo = createBillboardQuadGeometry(this.treeFarCount);
      const treeFarMat = new THREE.MeshStandardMaterial({
        color: 16777215,
        map: !hasVegetation ? textures.spireBillboardMap : planet.biome === "emerald_jungle" ? textures.jungleBillboardMap : textures.pineBillboardMap,
        alphaTest: 0.26,
        roughness: hasVegetation ? 0.92 : planet.biome === "cryogenic" ? 0.28 : 0.88,
        metalness: planet.biome === "cryogenic" ? 0.1 : 0,
        envMapIntensity: hasVegetation ? 0.16 : 0.35,
        side: THREE.DoubleSide
      });
      this.treeFarFadeUniforms = attachBillboardLodFade(treeFarMat, propUniforms, 0.3, 0.42, 0.92, 1.25);
      this.treeFarInstanced = new THREE.InstancedMesh(treeFarGeo, treeFarMat, this.treeFarCount);
      this.treeFarInstanced.setColorAt(0, initWhite);
      this.treeFarInstanced.visible = false;
      this.treeFarInstanced.frustumCulled = false;
      this.propGroup.add(this.treeFarInstanced);
      if (hasVegetation) {
        const grassGeo = createGrassTuftGeometry();
        const grassMat = new THREE.MeshStandardMaterial({
          color: 16777215,
          vertexColors: true,
          map: textures.grassBladeMap,
          alphaTest: 0.32,
          roughness: 0.88,
          metalness: 0,
          envMapIntensity: 0.2,
          side: THREE.DoubleSide
        });
        const gu = enhanceFoliageMaterial(grassMat, 0.085, "#b8df68", propUniforms, 0.032, 0.05);
        this.foliageUniforms.push(gu);
        this.grassFadeUniforms = gu;
        this.grassInstanced = new THREE.InstancedMesh(grassGeo, grassMat, this.grassCount);
        this.grassInstanced.setColorAt(0, initWhite);
        this.grassInstanced.visible = false;
        this.grassInstanced.frustumCulled = false;
        this.grassInstanced.receiveShadow = true;
        this.propGroup.add(this.grassInstanced);
        const grassFarGeo = createBillboardQuadGeometry(this.grassFarCount);
        const grassFarMat = new THREE.MeshStandardMaterial({
          color: 16777215,
          map: textures.grassBladeMap,
          alphaTest: 0.24,
          roughness: 0.9,
          metalness: 0,
          envMapIntensity: 0.16,
          side: THREE.DoubleSide
        });
        this.grassFarFadeUniforms = attachBillboardLodFade(grassFarMat, propUniforms, 0.032, 0.05, 0.078, 0.098);
        this.grassFarInstanced = new THREE.InstancedMesh(grassFarGeo, grassFarMat, this.grassFarCount);
        this.grassFarInstanced.setColorAt(0, initWhite);
        this.grassFarInstanced.visible = false;
        this.grassFarInstanced.frustumCulled = false;
        this.propGroup.add(this.grassFarInstanced);
      }
    }
    if (planet.atmosphere.enabled && planet.atmosphere.cloudCoverage > 0.05) {
      this.volCloudBand = computeVolumetricCloudBand(
        planet.atmosphere.cloudAltitude,
        planet.terrain.maxElevation,
        planet.terrain.hasOcean,
        planet.terrain.oceanLevel
      );
      const cloudR = planet.radius + this.volCloudBand.topAlt;
      this.cloudBaseRadiusKm = cloudR;
      const cloudGeo = new THREE.SphereGeometry(cloudR, 112, 72);
      this.cloudMat = createCloudLayerMaterial(planet, textures);
      this.cloudMesh = new THREE.Mesh(cloudGeo, this.cloudMat);
      this.cloudMesh.frustumCulled = false;
      this.cloudMesh.renderOrder = 6;
      this.surfaceGroup.add(this.cloudMesh);
    }
    if (planet.atmosphere.enabled) {
      const atmoR = planet.radius + planet.atmosphere.height;
      const atmoGeo = new THREE.SphereGeometry(atmoR, 112, 72);
      this.atmosphereMat = createAtmosphereMaterial(planet);
      this.atmosphereMesh = new THREE.Mesh(atmoGeo, this.atmosphereMat);
      this.atmosphereMesh.renderOrder = 4;
      this.group.add(this.atmosphereMesh);
    }
    if (planet.rings.enabled) {
      const innerR = planet.radius * planet.rings.innerRadius;
      const outerR = planet.radius * planet.rings.outerRadius;
      const ringGeo = new THREE.RingGeometry(innerR, outerR, 144, 4);
      this.ringMat = createRingMaterial(planet);
      this.ringMesh = new THREE.Mesh(ringGeo, this.ringMat);
      this.ringMesh.rotation.order = "ZXY";
      this.ringMesh.rotation.x = Math.PI * 0.5 + planet.rings.tiltRad;
      this.ringMesh.rotation.z = planet.axialTilt || 0;
      this.ringMesh.renderOrder = 5;
      this.ringMesh.frustumCulled = false;
      this.group.add(this.ringMesh);
      this.ringMat.uniforms.uPass.value = 1;
      this.ringBackMat = createRingMaterial(planet);
      this.ringBackMat.uniforms.uPass.value = 0;
      this.ringBackMesh = new THREE.Mesh(ringGeo, this.ringBackMat);
      this.ringBackMesh.rotation.copy(this.ringMesh.rotation);
      this.ringBackMesh.renderOrder = 1;
      this.ringBackMesh.frustumCulled = false;
      this.group.add(this.ringBackMesh);
    }
    if (planet.cometTail?.enabled) {
      this.cometTailVisual = new CometTailVisual(planet.radius, planet.cometTail);
      this.group.add(this.cometTailVisual.group);
    }
  }
  advanceDetailUpgrade() {
    this.detailBuild ??= buildGlobalPlanetGeometry(this.planet, false);
    const geometry = advanceGeometryBuild(this.detailBuild, performance.now() + 2);
    if (!geometry) return;
    const coarse = this.globalMesh.geometry;
    this.globalMesh.geometry = geometry;
    coarse.dispose();
    this.detailBuild = null;
    this.lowRes = false;
    // Refit the patch apron to the new parent before cutting the globe.
    this.lastMesoKey = "";
  }
  ensureNearPatch() {
    if (!this.nearPatch) {
      const geometry = this.createPatchGeometry(this.nearGridSize);
      geometry.setAttribute("aRegional", new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 2), 2));
      this.nearPatch = new THREE.Mesh(geometry, this.nearMaterial());
      this.nearPatch.receiveShadow = true;
      this.nearPatch.visible = false;
      this.surfaceGroup.add(this.nearPatch);
    }
    return this.nearPatch;
  }
  createPatchGeometry(gridSize) {
    const vertsPerSide = gridSize + 1;
    const vertCount = vertsPerSide * vertsPerSide;
    const positions = new Float32Array(vertCount * 3);
    const rawElevs = new Float32Array(vertCount);
    const indices = [];
    for (let z = 0; z < gridSize; z++) {
      for (let x = 0; x < gridSize; x++) {
        const a = z * vertsPerSide + x;
        const b = a + 1;
        const c = a + vertsPerSide;
        const d = c + 1;
        if (((x + z) & 1) === 0) {
          indices.push(a, b, c, b, d, c);
        } else {
          indices.push(a, b, d, a, d, c);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    // Three includes the presence of normals in the program key, even before the first rebuild.
    geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute("aRawElev", new THREE.BufferAttribute(rawElevs, 1));
    geo.setAttribute("aFeatures", new THREE.BufferAttribute(new Float32Array(vertCount), 1));
    geo.setAttribute("aParent", new THREE.BufferAttribute(new Float32Array(vertCount * 4), 4));
    geo.setAttribute("aParentElev", new THREE.BufferAttribute(new Float32Array(vertCount * 2), 2));
    geo.setIndex(indices);
    return geo;
  }
  rebuildWorldLockedPatch(mesh, gridSize, basis, centerU, centerV, spanUv, parent, parentSpec, outSpec, skirtDropKm) {
    const geo = mesh.geometry;
    const pos = geo.attributes.position;
    const rawElevAttr = geo.attributes.aRawElev;
    const R = this.planet.radius;
    const dirVec = new THREE.Vector3();
    const crossCheck = new THREE.Vector3().crossVectors(basis.uAxis, basis.vAxis);
    const flipV = crossCheck.dot(basis.normal) < 0 ? -1 : 1;
    // Reuse unblended samples on the overlapping grid, never the old apron.
    const previous = outSpec.normal.equals(basis.normal) ? outSpec.samples : null;
    const shiftX = Math.round((centerU - outSpec.centerU) * gridSize / spanUv);
    const shiftZ = Math.round((centerV - outSpec.centerV) * gridSize * flipV / spanUv);
    const samples = new Array(pos.count);
    outSpec.samples = samples;
    outSpec.normal.copy(basis.normal);
    outSpec.uAxis.copy(basis.uAxis);
    outSpec.vAxis.copy(basis.vAxis);
    outSpec.centerU = centerU;
    outSpec.centerV = centerV;
    outSpec.spanUv = spanUv;
    outSpec.gridSize = gridSize;
    outSpec.flipV = flipV;

    const vertCount = pos.count;
    if (this._morphConformT.length < vertCount) {
      this._morphConformT = new Float32Array(vertCount);
    }
    const conformT = this._morphConformT;
    const parentHit = this._parentSampleTmp;
    const { aParent, aParentElev, aFeatures, aRegional } = geo.attributes;

    let idx = 0;
    for (let iz = 0; iz <= gridSize; iz++) {
      const fzRaw = iz / gridSize - 0.5;
      const fz = fzRaw * flipV;
      const v = centerV + fz * spanUv;
      for (let ix = 0; ix <= gridSize; ix++) {
        const fx = ix / gridSize - 0.5;
        const u = centerU + fx * spanUv;
        dirVec.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const px = ix + shiftX;
        const pz = iz + shiftZ;
        const sample = previous && px >= 0 && px <= gridSize && pz >= 0 && pz <= gridSize
          ? previous[pz * (gridSize + 1) + px]
          : samplePlanetTerrain([dirVec.x, dirVec.y, dirVec.z], this.planet.terrain, parentSpec ? 7 : 5);
        samples[idx] = sample;
        if (aRegional) aRegional.setXY(idx, sample.regionalHeight, sample.relief);
        let r = R + sample.elevationKm;
        let rawElev = sample.rawNormalized;
        const hit = parentSpec
          ? samplePatchSurface(parent.geometry, parentSpec, dirVec.x, dirVec.y, dirVec.z, parentHit)
          : sampleGlobalSurface(parent.geometry, dirVec.x, dirVec.y, dirVec.z, parentHit);
        if (!hit) throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);
        const cT = 1 - computePatchEdgeMorph(fx, fzRaw);
        conformT[idx] = cT;
        r += (parentHit.r - r) * cT;
        rawElev += (parentHit.rawElev - rawElev) * cT;
        aParent.setXYZW(idx, parentHit.nx, parentHit.ny, parentHit.nz, parentHit.r - r);
        aParentElev.setXY(idx, parentHit.rawElev, parentHit.features);
        aFeatures.setX(idx, sample.features + (parentHit.features - sample.features) * cT);

        pos.setXYZ(idx, dirVec.x * r, dirVec.y * r, dirVec.z * r);
        rawElevAttr.setX(idx, rawElev);
        idx++;
      }
    }
    pos.needsUpdate = true;
    rawElevAttr.needsUpdate = true;
    aParent.needsUpdate = aParentElev.needsUpdate = aFeatures.needsUpdate = true;
    if (aRegional) aRegional.needsUpdate = true;
    geo.computeVertexNormals();
    const normAttr = geo.attributes.normal;
    for (let i = 0; i < idx; i++) {
      const cT = conformT[i];
      if (cT > 0) {
        const nx = normAttr.getX(i) * (1 - cT) + aParent.getX(i) * cT;
        const ny = normAttr.getY(i) * (1 - cT) + aParent.getY(i) * cT;
        const nz = normAttr.getZ(i) * (1 - cT) + aParent.getZ(i) * cT;
        const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        normAttr.setXYZ(i, nx / len, ny / len, nz / len);
      }
    }
    normAttr.needsUpdate = true;
    if (skirtDropKm > 0) {
      let bIdx = 0;
      for (let iz = 0; iz <= gridSize; iz++) {
        const isBorderZ = iz === 0 || iz === gridSize;
        for (let ix = 0; ix <= gridSize; ix++) {
          if (isBorderZ || ix === 0 || ix === gridSize) {
            const x = pos.getX(bIdx);
            const y = pos.getY(bIdx);
            const z = pos.getZ(bIdx);
            const len = Math.sqrt(x * x + y * y + z * z) || 1;
            const scale = (len - skirtDropKm) / len;
            pos.setXYZ(bIdx, x * scale, y * scale, z * scale);
          }
          bIdx++;
        }
      }
      pos.needsUpdate = true;
    }
    geo.computeBoundingSphere();
  }
  // Walking and the chase camera need the rendered ground, including patch morphs.
  surfaceRadiusAt(dir, normal) {
    const spec = this.lastMicroSpec;
    if (!this.microPatch?.visible) return null;
    const denom = dir.dot(spec.normal);
    if (denom <= 0.05) return null;
    const u = dir.dot(spec.uAxis) / denom;
    const v = dir.dot(spec.vAxis) / denom;
    if (Math.max(Math.abs(u - spec.centerU), Math.abs(v - spec.centerV)) >= 0.49 * spec.spanUv) return null;
    const hit = this.propSurface(dir, u, v);
    if (normal) normal.set(hit.nx, hit.ny, hit.nz);
    return hit.r;
  }
  // Scatter must rest on the actual triangle, not an unresolved peak or hollow.
  propSurface(dir, u, v) {
    const spec = this.lastNearSpec;
    const near = this.nearPatch?.visible &&
      Math.max(Math.abs(u - spec.centerU), Math.abs(v - spec.centerV)) < 0.48 * spec.spanUv;
    const hit = this._parentSampleTmp;
    const found = samplePatchSurface(near ? this.nearPatch.geometry : this.microPatch.geometry,
      near ? spec : this.lastMicroSpec, dir.x, dir.y, dir.z, hit);
    if (!found) throw new Error(`Cannot ground surface prop on ${this.planet.name}`);
    const mesh = near ? this.nearPatch : this.microPatch;
    hit.r += hit.parentOffset * (1 - mesh.material.uniforms.uPatchWeight.value);
    return hit;
  }
  rebuildSurfaceProps(basis, cellU, cellV) {
    if (!this.planet.landable) {
      for (const m of this.rockMeshes) m.visible = false;
      if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
      for (const m of this.canopyMeshes) m.visible = false;
      if (this.treeShadowInstanced) this.treeShadowInstanced.visible = false;
      if (this.grassInstanced) this.grassInstanced.visible = false;
      return;
    }
    const R = this.planet.radius;
    const seed = this.planet.terrain.seed;
    const biome = this.planet.biome;
    const dummy = new THREE.Object3D();
    const shadowDummy = new THREE.Object3D();
    const dir = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);
    const tint = new THREE.Color();
    const rockStepKm = rockSpacing;
    const rockStepUv = rockStepKm / R;
    const rockCenterI = Math.round(cellU * R / rockStepKm);
    const rockCenterJ = Math.round(cellV * R / rockStepKm);
    const rockVariants = this.rockMeshes.length;
    const alienRocks = rockVariants > 1;
    // Alien surfaces get sparser boulders; the vegetated worlds keep their original fill rate.
    const rockFill = alienRocks ? 0.42 : 0.7;
    const rockCounts = this.rockMeshes.map(() => 0);
    let rIdx = 0;
    for (let dj = -10; dj <= 10 && rIdx < this.rockCount; dj++) {
      for (let di = -10; di <= 10 && rIdx < this.rockCount; di++) {
        if (di * di + dj * dj > 100) continue;
        const gi = rockCenterI + di;
        const gj = rockCenterJ + dj;
        const h0 = hashCell(gi, gj, basis.face, seed + 101);
        if (h0 > rockFill) continue;
        const ju = (hashCell(gi, gj, basis.face, seed + 103) - 0.5) * 0.85;
        const jv = (hashCell(gi, gj, basis.face, seed + 107) - 0.5) * 0.85;
        const u = (gi + ju) * rockStepUv;
        const v = (gj + jv) * rockStepUv;
        dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const sample = this.propSurface(dir, u, v);
        if (this.planet.terrain.hasOcean && sample.rawElev < this.planet.terrain.oceanLevel) continue;
        const sizeRand = hashCell(gi, gj, basis.face, seed + 109);
        const rockRadiusKm = 0.00032 + Math.pow(sizeRand, 3) * 0.0035;
        const rPos = sample.r - rockRadiusKm * 0.14;
        dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
        dummy.quaternion.setFromUnitVectors(upVec, dir);
        dummy.rotateY(hashCell(gi, gj, basis.face, seed + 113) * Math.PI * 2);
        const sx = rockRadiusKm * (0.9 + hashCell(gi, gj, basis.face, seed + 127) * 0.7);
        const sy = rockRadiusKm * (0.48 + hashCell(gi, gj, basis.face, seed + 131) * 0.52);
        const sz = rockRadiusKm * (0.9 + hashCell(gi, gj, basis.face, seed + 137) * 0.7);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        const rockVariant = alienRocks ? Math.min(rockVariants - 1, Math.floor(hashCell(gi, gj, basis.face, seed + 149) * rockVariants)) : 0;
        const rockMesh = this.rockMeshes[rockVariant];
        const rIdxVariant = rockCounts[rockVariant]++;
        rockMesh.setMatrixAt(rIdxVariant, dummy.matrix);
        const shade = 0.58 + hashCell(gi, gj, basis.face, seed + 139) * 0.34;
        if (alienRocks) {
          spireTint(tint, this.planet.terrain.midColor, hashCell(gi, gj, basis.face, seed + 139), hashCell(gi, gj, basis.face, seed + 143), hashCell(gi, gj, basis.face, seed + 145));
        } else {
          tint.setRGB(0.72 * shade, 0.69 * shade, 0.63 * shade);
        }
        rockMesh.setColorAt(rIdxVariant, tint);
        rIdx++;
      }
    }
    this.rockMeshes.forEach((m, k) => {
      m.count = rockCounts[k];
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      m.visible = rockCounts[k] > 0;
    });
    if (this.canopyMeshes.length) {
      const treeStepKm = treeSpacing;
      const treeStepUv = treeStepKm / R;
      const tCenterI = Math.round(cellU * R / treeStepKm);
      const tCenterJ = Math.round(cellV * R / treeStepKm);
      const canopyCounts = this.canopyMeshes.map(() => 0);
      const variantCount = this.canopyMeshes.length;
      let tIdx = 0;
      for (let dj = -12; dj <= 12 && tIdx < this.treeCount; dj++) {
        for (let di = -12; di <= 12 && tIdx < this.treeCount; di++) {
          if (di * di + dj * dj > 144) continue;
          const gi = tCenterI + di;
          const gj = tCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 211);
          const groveWave = Math.sin(gi * 0.34 + seed) * Math.cos(gj * 0.32 - seed * 0.5) + 0.45 * Math.sin((gi + gj) * 0.22);
          const threshold = spireDensityThreshold(biome);
          if (prob > threshold + groveWave * 0.68) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 223) - 0.5) * 0.9;
          const jv = (hashCell(gi, gj, basis.face, seed + 227) - 0.5) * 0.9;
          const u = (gi + ju) * treeStepUv;
          const v = (gj + jv) * treeStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = this.propSurface(dir, u, v);
          if (this.planet.terrain.hasOcean && sample.rawElev < this.planet.terrain.oceanLevel + 0.004) continue;
          if (biome === "terrestrial" && (sample.rawElev > 0.62 || Math.abs(dir.y) > 0.8)) continue;
          const hRand = hashCell(gi, gj, basis.face, seed + 229);
          // Alien spires are stubby (wide, low) rather than the tall needles of vegetated biomes.
          const treeHeightKm = (0.007 + hRand * 0.016) * (this.canopyMeshes.length > 1 ? 0.55 : 1);
          const treeWidthKm = treeHeightKm * (this.canopyMeshes.length > 1
            ? 0.9 + hashCell(gi, gj, basis.face, seed + 233) * 0.5
            : 0.32 + hashCell(gi, gj, basis.face, seed + 233) * 0.21);
          const rPos = sample.r - 0.00045;
          dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
          dummy.quaternion.setFromUnitVectors(upVec, dir);
          dummy.rotateY(hashCell(gi, gj, basis.face, seed + 239) * Math.PI * 2);
          dummy.rotateX((hashCell(gi, gj, basis.face, seed + 251) - 0.5) * 0.07);
          dummy.rotateZ((hashCell(gi, gj, basis.face, seed + 257) - 0.5) * 0.07);
          dummy.scale.set(treeWidthKm, treeHeightKm, treeWidthKm);
          dummy.updateMatrix();
          if (this.treeTrunkInstanced) {
            this.treeTrunkInstanced.setMatrixAt(tIdx, dummy.matrix);
          }
          const variant = variantCount > 1 ? Math.min(variantCount - 1, Math.floor(hashCell(gi, gj, basis.face, seed + 263) * variantCount)) : 0;
          const canopy = this.canopyMeshes[variant];
          const cIdx = canopyCounts[variant]++;
          canopy.setMatrixAt(cIdx, dummy.matrix);
          if (this.treeShadowInstanced) {
            shadowDummy.position.copy(dir).multiplyScalar(sample.r + 0.00025).sub(this.propGroup.position);
            dir.set(sample.nx, sample.ny, sample.nz);
            shadowDummy.quaternion.setFromUnitVectors(upVec, dir);
            shadowDummy.scale.set(treeWidthKm * 1.1, treeWidthKm * 1.1, treeWidthKm * 1.1);
            shadowDummy.updateMatrix();
            this.treeShadowInstanced.setMatrixAt(tIdx, shadowDummy.matrix);
          }
          const vHue = hashCell(gi, gj, basis.face, seed + 241);
          if (biome === "terrestrial") {
            tint.setRGB(0.52 + vHue * 0.22, 0.6 + vHue * 0.18, 0.44 + vHue * 0.16);
          } else if (biome === "ocean_archipelago") {
            tint.setRGB(0.62 + vHue * 0.2, 0.72 + vHue * 0.16, 0.5 + vHue * 0.16);
          } else if (biome === "emerald_jungle") {
            tint.setRGB(0.46 + vHue * 0.22, 0.74 + vHue * 0.16, 0.62 + vHue * 0.18);
          } else {
            spireTint(tint, this.planet.terrain.midColor, vHue, hashCell(gi, gj, basis.face, seed + 243), hashCell(gi, gj, basis.face, seed + 245));
          }
          canopy.setColorAt(cIdx, tint);
          tIdx++;
        }
      }
      this.canopyMeshes.forEach((m, k) => {
        m.count = canopyCounts[k];
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
        m.visible = canopyCounts[k] > 0;
      });
      if (this.treeTrunkInstanced) this.treeTrunkInstanced.count = tIdx;
      if (this.treeShadowInstanced) this.treeShadowInstanced.count = tIdx;
      if (this.treeTrunkInstanced) {
        this.treeTrunkInstanced.instanceMatrix.needsUpdate = true;
        this.treeTrunkInstanced.visible = tIdx > 0;
      }
      if (this.treeShadowInstanced) {
        this.treeShadowInstanced.instanceMatrix.needsUpdate = true;
        this.treeShadowInstanced.visible = tIdx > 0;
      }
    }
    if (this.grassInstanced) {
      const grassStepKm = grassSpacing;
      const grassStepUv = grassStepKm / R;
      const gCenterI = Math.round(cellU * R / grassStepKm);
      const gCenterJ = Math.round(cellV * R / grassStepKm);
      let gIdx = 0;
      for (let dj = -19; dj <= 19 && gIdx < this.grassCount; dj++) {
        for (let di = -19; di <= 19 && gIdx < this.grassCount; di++) {
          if (di * di + dj * dj > 361) continue;
          const gi = gCenterI + di;
          const gj = gCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 307);
          if (prob > 0.84) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 311) - 0.5) * 0.92;
          const jv = (hashCell(gi, gj, basis.face, seed + 313) - 0.5) * 0.92;
          const u = (gi + ju) * grassStepUv;
          const v = (gj + jv) * grassStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = this.propSurface(dir, u, v);
          if (sample.rawElev < this.planet.terrain.oceanLevel + 0.01 || sample.rawElev > 0.58) continue;
          const sRand = hashCell(gi, gj, basis.face, seed + 317);
          const grassWKm = 0.00065 + sRand * 0.00145;
          const grassHKm = 0.0003 + sRand * 0.00055;
          const rPos = sample.r - 0.00008;
          dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
          dir.set(sample.nx, sample.ny, sample.nz);
          dummy.quaternion.setFromUnitVectors(upVec, dir);
          dummy.rotateY(hashCell(gi, gj, basis.face, seed + 331) * Math.PI * 2);
          dummy.scale.set(grassWKm, grassHKm, grassWKm);
          dummy.updateMatrix();
          this.grassInstanced.setMatrixAt(gIdx, dummy.matrix);
          const gVar = hashCell(gi, gj, basis.face, seed + 337);
          if (biome === "emerald_jungle") {
            tint.setRGB(0.54 + gVar * 0.24, 0.84 + gVar * 0.18, 0.62 + gVar * 0.2);
          } else {
            tint.setRGB(0.64 + gVar * 0.26, 0.74 + gVar * 0.2, 0.46 + gVar * 0.16);
          }
          this.grassInstanced.setColorAt(gIdx, tint);
          gIdx++;
        }
      }
      this.grassInstanced.count = gIdx;
      this.grassInstanced.instanceMatrix.needsUpdate = true;
      if (this.grassInstanced.instanceColor) this.grassInstanced.instanceColor.needsUpdate = true;
      this.grassInstanced.visible = gIdx > 0;
    }
  }
  /**
   * Populates far-LOD billboard impostors on the EXACT same world-locked grids and hashes
   * as near 3D props so every tree, spire, boulder, and grass patch stays fixed in place.
   */
  rebuildFarSurfaceProps(basis, cellU, cellV) {
    if (!this.planet.landable) {
      this.rockFarInstanced.visible = false;
      if (this.treeFarInstanced) this.treeFarInstanced.visible = false;
      if (this.grassFarInstanced) this.grassFarInstanced.visible = false;
      return;
    }
    const R = this.planet.radius;
    const seed = this.planet.terrain.seed;
    const biome = this.planet.biome;
    const dummy = new THREE.Object3D();
    dummy.quaternion.identity();
    dummy.scale.set(1, 1, 1);
    const dir = new THREE.Vector3();
    const tint = new THREE.Color();

    const rockStepKm = rockSpacing;
    const rockStepUv = rockStepKm / R;
    const rCenterI = Math.round(cellU * R / rockStepKm);
    const rCenterJ = Math.round(cellV * R / rockStepKm);
    const rockScales = this.rockFarInstanced.geometry.attributes.aBillboardScale;
    const alienFarRocks = this.rockMeshes.length > 1;
    const rockFarFill = alienFarRocks ? 0.42 : 0.7;
    let rfIdx = 0;
    for (let dj = -24; dj <= 24 && rfIdx < this.rockFarCount; dj++) {
      for (let di = -24; di <= 24 && rfIdx < this.rockFarCount; di++) {
        if (di * di + dj * dj > 576) continue;
        const gi = rCenterI + di;
        const gj = rCenterJ + dj;
        const h0 = hashCell(gi, gj, basis.face, seed + 101);
        if (h0 > rockFarFill) continue;
        const ju = (hashCell(gi, gj, basis.face, seed + 103) - 0.5) * 0.85;
        const jv = (hashCell(gi, gj, basis.face, seed + 107) - 0.5) * 0.85;
        const u = (gi + ju) * rockStepUv;
        const v = (gj + jv) * rockStepUv;
        dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const sample = this.propSurface(dir, u, v);
        if (this.planet.terrain.hasOcean && sample.rawElev < this.planet.terrain.oceanLevel) continue;
        const sizeRand = hashCell(gi, gj, basis.face, seed + 109);
        const rockRadiusKm = 0.00032 + Math.pow(sizeRand, 3) * 0.0035;
        const rPos = sample.r - rockRadiusKm * 0.14;
        dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
        dummy.updateMatrix();
        this.rockFarInstanced.setMatrixAt(rfIdx, dummy.matrix);
        const wKm = rockRadiusKm * (1.25 + hashCell(gi, gj, basis.face, seed + 127) * 0.75);
        const hKm = rockRadiusKm * (0.5 + hashCell(gi, gj, basis.face, seed + 131) * 0.48);
        rockScales.setXY(rfIdx, wKm, hKm);
        if (alienFarRocks) {
          spireTint(tint, this.planet.terrain.midColor, hashCell(gi, gj, basis.face, seed + 139), hashCell(gi, gj, basis.face, seed + 143), hashCell(gi, gj, basis.face, seed + 145));
        } else {
          const shade = 0.52 + hashCell(gi, gj, basis.face, seed + 139) * 0.3;
          tint.setRGB(0.72 * shade, 0.69 * shade, 0.63 * shade);
        }
        this.rockFarInstanced.setColorAt(rfIdx, tint);
        rfIdx++;
      }
    }
    this.rockFarInstanced.count = rfIdx;
    this.rockFarInstanced.instanceMatrix.needsUpdate = true;
    rockScales.needsUpdate = true;
    if (this.rockFarInstanced.instanceColor) this.rockFarInstanced.instanceColor.needsUpdate = true;
    this.rockFarInstanced.visible = rfIdx > 0;

    if (this.treeFarInstanced) {
      const treeStepKm = treeSpacing;
      const treeStepUv = treeStepKm / R;
      const tCenterI = Math.round(cellU * R / treeStepKm);
      const tCenterJ = Math.round(cellV * R / treeStepKm);
      const treeScales = this.treeFarInstanced.geometry.attributes.aBillboardScale;
      let tfIdx = 0;
      for (let dj = -32; dj <= 32 && tfIdx < this.treeFarCount; dj++) {
        for (let di = -32; di <= 32 && tfIdx < this.treeFarCount; di++) {
          if (di * di + dj * dj > 1024) continue;
          const gi = tCenterI + di;
          const gj = tCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 211);
          const groveWave = Math.sin(gi * 0.34 + seed) * Math.cos(gj * 0.32 - seed * 0.5) + 0.45 * Math.sin((gi + gj) * 0.22);
          const threshold = spireDensityThreshold(biome);
          if (prob > threshold + groveWave * 0.68) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 223) - 0.5) * 0.9;
          const jv = (hashCell(gi, gj, basis.face, seed + 227) - 0.5) * 0.9;
          const u = (gi + ju) * treeStepUv;
          const v = (gj + jv) * treeStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = this.propSurface(dir, u, v);
          if (this.planet.terrain.hasOcean && sample.rawElev < this.planet.terrain.oceanLevel + 0.004) continue;
          if (biome === "terrestrial" && (sample.rawElev > 0.62 || Math.abs(dir.y) > 0.8)) continue;
          const hRand = hashCell(gi, gj, basis.face, seed + 229);
          // Alien spires are stubby (wide, low) rather than the tall needles of vegetated biomes.
          const treeHeightKm = (0.007 + hRand * 0.016) * (this.canopyMeshes.length > 1 ? 0.55 : 1);
          const treeWidthKm = treeHeightKm * (this.canopyMeshes.length > 1
            ? 0.9 + hashCell(gi, gj, basis.face, seed + 233) * 0.5
            : 0.32 + hashCell(gi, gj, basis.face, seed + 233) * 0.21);
          const rPos = sample.r - 0.00045;
          dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
          dummy.updateMatrix();
          this.treeFarInstanced.setMatrixAt(tfIdx, dummy.matrix);
          treeScales.setXY(tfIdx, treeWidthKm * (this.treeTrunkInstanced ? 1.35 : 1), treeHeightKm);
          const vHue = hashCell(gi, gj, basis.face, seed + 241);
          if (biome === "terrestrial") {
            tint.setRGB(0.44 + vHue * 0.18, 0.52 + vHue * 0.15, 0.38 + vHue * 0.12);
          } else if (biome === "ocean_archipelago") {
            tint.setRGB(0.54 + vHue * 0.18, 0.64 + vHue * 0.16, 0.44 + vHue * 0.14);
          } else if (biome === "emerald_jungle") {
            tint.setRGB(0.46 + vHue * 0.2, 0.7 + vHue * 0.16, 0.56 + vHue * 0.16);
          } else {
            spireTint(tint, this.planet.terrain.midColor, vHue, hashCell(gi, gj, basis.face, seed + 243), hashCell(gi, gj, basis.face, seed + 245));
          }
          this.treeFarInstanced.setColorAt(tfIdx, tint);
          tfIdx++;
        }
      }
      this.treeFarInstanced.count = tfIdx;
      this.treeFarInstanced.instanceMatrix.needsUpdate = true;
      treeScales.needsUpdate = true;
      if (this.treeFarInstanced.instanceColor) this.treeFarInstanced.instanceColor.needsUpdate = true;
      this.treeFarInstanced.visible = tfIdx > 0;
    }

    if (this.grassFarInstanced) {
      const grassStepKm = grassSpacing;
      const grassStepUv = grassStepKm / R;
      const gCenterI = Math.round(cellU * R / grassStepKm);
      const gCenterJ = Math.round(cellV * R / grassStepKm);
      const grassScales = this.grassFarInstanced.geometry.attributes.aBillboardScale;
      let gfIdx = 0;
      for (let dj = -24; dj <= 24 && gfIdx < this.grassFarCount; dj++) {
        for (let di = -24; di <= 24 && gfIdx < this.grassFarCount; di++) {
          if (di * di + dj * dj > 576) continue;
          const gi = gCenterI + di;
          const gj = gCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 307);
          if (prob > 0.84) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 311) - 0.5) * 0.92;
          const jv = (hashCell(gi, gj, basis.face, seed + 313) - 0.5) * 0.92;
          const u = (gi + ju) * grassStepUv;
          const v = (gj + jv) * grassStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = this.propSurface(dir, u, v);
          if (sample.rawElev < this.planet.terrain.oceanLevel + 0.01 || sample.rawElev > 0.58) continue;
          const sRand = hashCell(gi, gj, basis.face, seed + 317);
          const grassWKm = 0.00065 + sRand * 0.00145;
          const grassHKm = 0.0003 + sRand * 0.00055;
          const rPos = sample.r - 0.00008;
          dummy.position.copy(dir).multiplyScalar(rPos).sub(this.propGroup.position);
          dummy.updateMatrix();
          this.grassFarInstanced.setMatrixAt(gfIdx, dummy.matrix);
          grassScales.setXY(gfIdx, grassWKm, grassHKm);
          const gVar = hashCell(gi, gj, basis.face, seed + 337);
          if (biome === "emerald_jungle") {
            tint.setRGB(0.54 + gVar * 0.24, 0.84 + gVar * 0.18, 0.62 + gVar * 0.2);
          } else {
            tint.setRGB(0.64 + gVar * 0.26, 0.74 + gVar * 0.2, 0.46 + gVar * 0.16);
          }
          this.grassFarInstanced.setColorAt(gfIdx, tint);
          gfIdx++;
        }
      }
      this.grassFarInstanced.count = gfIdx;
      this.grassFarInstanced.instanceMatrix.needsUpdate = true;
      grassScales.needsUpdate = true;
      if (this.grassFarInstanced.instanceColor) this.grassFarInstanced.instanceColor.needsUpdate = true;
      this.grassFarInstanced.visible = gfIdx > 0;
    }
  }
  setRenderOrder(baseOrder, isCameraInsideAtmo = false, localSkyOrder = 500) {
    if (this.ringMesh) {
      // Near half after clouds so clouds never paint over the closer ring.
      this.ringMesh.renderOrder = baseOrder + 5;
      this.ringBackMesh.renderOrder = baseOrder + 0.5;
    }
    if (isCameraInsideAtmo) {
      if (this.atmosphereMesh) this.atmosphereMesh.renderOrder = localSkyOrder;
      if (this.treeShadowInstanced) this.treeShadowInstanced.renderOrder = localSkyOrder + 1;
      if (this.cloudMesh) this.cloudMesh.renderOrder = localSkyOrder + 2;
    } else {
      if (this.treeShadowInstanced) this.treeShadowInstanced.renderOrder = baseOrder + 1;
      if (this.atmosphereMesh) this.atmosphereMesh.renderOrder = baseOrder + 2;
      if (this.cloudMesh) this.cloudMesh.renderOrder = baseOrder + 4;
    }
    if (this.cometTailVisual) {
      this.cometTailVisual.setRenderOrder(baseOrder);
    }
  }
  update(planetRelToCam, sunDirWorld, sunColorHex, shipWorldDir, shipAltitudeKm, isDominant, simTimeS, cameraPos = null) {
    this.group.position.copy(planetRelToCam);
    const bodyQ = getBodyRotationQuat(this.planet, simTimeS);
    this._bodyQuat.set(bodyQ[0], bodyQ[1], bodyQ[2], bodyQ[3]);
    this._invBodyQuat.copy(this._bodyQuat).invert();
    this.surfaceGroup.quaternion.copy(this._bodyQuat);
    this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat);
    this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4);
    this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose();
    this._shipLocalDirTmp.copy(shipWorldDir).applyQuaternion(this._invBodyQuat).normalize();
    const shipLocalDir = this._shipLocalDirTmp;

    this.surfaceMat.uniforms.uSunDir.value.copy(sunDirWorld);
    this.surfaceMat.uniforms.uSunColor.value.set(sunColorHex);
    this.surfaceMat.uniforms.uPlanetCenter.value.copy(planetRelToCam);
    this.surfaceMat.uniforms.uTime.value = simTimeS;
    this.surfaceMat.uniforms.uCamAltitudeKm.value = Math.max(0, shipAltitudeKm);
    for (const fu of this.foliageUniforms) {
      fu.uTime.value = simTimeS;
      fu.uSunDir.value.copy(sunDirWorld);
    }
    if (this.atmosphereMat) {
      this.atmosphereMat.uniforms.uPlanetCenter.value.copy(planetRelToCam);
      this.atmosphereMat.uniforms.uSunDir.value.copy(sunDirWorld);
    }
    if (this.cloudMat && this.cloudMesh) {
      this.cloudMat.uniforms.uSunDir.value.copy(sunDirWorld);
      this.cloudMat.uniforms.uPlanetCenter.value.copy(planetRelToCam);
      this.cloudMat.uniforms.uTime.value = simTimeS;
      this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value);
      if (cameraPos) {
        this._camLocalTmp.copy(cameraPos).sub(planetRelToCam);
      } else {
        this._camLocalTmp.copy(planetRelToCam).negate();
      }
      const camRadialAltKm = Math.max(0, this._camLocalTmp.length() - this.planet.radius);
      const shell = computeCloudShellConfig(
        camRadialAltKm,
        this.planet.radius,
        this.planet.atmosphere.cloudAltitude,
        isDominant,
        this.volCloudBand
      );
      if (shell.mode === "camera") {
        this._camLocalTmp.applyQuaternion(this._invBodyQuat);
        this.cloudMesh.position.copy(this._camLocalTmp);
      } else {
        this.cloudMesh.position.set(0, 0, 0);
      }
      this.cloudMesh.scale.setScalar(shell.radiusKm / this.cloudBaseRadiusKm);
      this.cloudMat.side = shell.frontSide ? THREE.FrontSide : THREE.BackSide;
    }
    for (const rm of [this.ringMat, this.ringBackMat]) {
      if (!rm) continue;
      rm.uniforms.uSunDir.value.copy(sunDirWorld);
      rm.uniforms.uPlanetCenter.value.copy(planetRelToCam);
    }
    if (this.cometTailVisual) {
      this.cometTailVisual.update(sunDirWorld, simTimeS);
    }
    const R = this.planet.radius;
    const lod = computeTerrainLodMorph(shipAltitudeKm, R);
    if (this.nearPatch) this.nearPatch.visible = false;
    this.microMat.uniforms.uDiscardHalfSpan.value = -1;
    if (isDominant && this.planet.landable && lod.mesoActive) {
      // Cancel the rotating planet's kilometre-scale translation in double
      // precision. Integer km keep the same local origin on CPU and GPU.
      const { uPatchOrigin, uPatchWorldOrigin } = this.surfaceMat.uniforms;
      uPatchOrigin.value.copy(planetRelToCam).negate().applyQuaternion(this._invBodyQuat).round();
      uPatchWorldOrigin.value.copy(uPatchOrigin.value).applyQuaternion(this._bodyQuat).add(planetRelToCam);
      const basis = projectToCubeFace(shipLocalDir);
      const mesoSpanKm = Math.min(115, R * 0.62);
      const mesoStepKm = mesoSpanKm * 4 / this.mesoGridSize;
      const mesoStepUv = mesoStepKm / R;
      const mesoCellU = Math.round(basis.u / mesoStepUv) * mesoStepUv;
      const mesoCellV = Math.round(basis.v / mesoStepUv) * mesoStepUv;
      const mesoKey = `${basis.face}:${Math.round(basis.u / mesoStepUv)}:${Math.round(basis.v / mesoStepUv)}`;
      this.mesoMat.uniforms.uPatchWeight.value = lod.mesoWeight;
      this.mesoPatch.visible = true;
      let mesoRebuilt = false;
      if (mesoKey !== this.lastMesoKey) {
        this.lastMesoKey = mesoKey;
        this.lastMicroKey = "";
        mesoRebuilt = true;
        this.rebuildWorldLockedPatch(
          this.mesoPatch,
          this.mesoGridSize,
          basis,
          mesoCellU,
          mesoCellV,
          mesoSpanKm / R,
          this.globalMesh,
          null,
          this.lastMesoSpec,
          0.08
        );
      }
      cutPatch(this.globalMesh, this.lastMesoSpec);
      if (lod.microActive) {
        const microSpanKm = Math.min(8.4, R * 0.12);
        const microStepKm = microSpanKm * 4 / this.microGridSize;
        const microStepUv = microStepKm / R;
        const microCellU = Math.round(basis.u / microStepUv) * microStepUv;
        const microCellV = Math.round(basis.v / microStepUv) * microStepUv;
        const microKey = `${basis.face}:${Math.round(basis.u / microStepUv)}:${Math.round(basis.v / microStepUv)}`;
        this.microMat.uniforms.uPatchWeight.value = lod.microWeight;
        this.microPatch.visible = true;
        if (mesoRebuilt || microKey !== this.lastMicroKey) {
          this.lastMicroKey = microKey;
          this.lastNearKey = "";
          this.rebuildWorldLockedPatch(
            this.microPatch,
            this.microGridSize,
            basis,
            microCellU,
            microCellV,
            microSpanKm / R,
            this.mesoPatch,
            this.lastMesoSpec,
            this.lastMicroSpec,
            0.015
          );
          // Cancel the planet-sized translation on the CPU, before instance matrices
          // and the camera transform are rounded to floats for rendering and shadows.
          const positions = this.microPatch.geometry.attributes.position;
          this.propGroup.position.fromBufferAttribute(positions, (positions.count - 1) / 2);
          this.lastPropKey = this.lastFarPropKey = "";
        }
        cutPatch(this.mesoPatch, this.lastMicroSpec);
        if (shipAltitudeKm < 1.4) {
          const grid = this.nearGridSize;
          const span = Math.min(0.48, microSpanKm * 0.4) / R;
          const step = span * 8 / grid;
          const i = Math.round(basis.u / step);
          const j = Math.round(basis.v / step);
          const key = `${basis.face}:${i}:${j}`;
          this.ensureNearPatch();
          if (key !== this.lastNearKey) {
            this.rebuildWorldLockedPatch(this.nearPatch, grid, basis, i * step, j * step, span,
              this.microPatch, this.lastMicroSpec, this.lastNearSpec, 0.002);
            this.lastNearKey = key;
          }
          this.nearPatch.visible = true;
          this.nearPatch.material.uniforms.uPatchWeight.value = 1 - smoothstep(0.18, 1.4, shipAltitudeKm);
          cutPatch(this.microPatch, this.lastNearSpec);
        }
      } else {
        this.microPatch.visible = false;
        this.mesoMat.uniforms.uDiscardHalfSpan.value = -1;
      }
      const anyPropsActive = lod.treeFade > 5e-3 || lod.rockFade > 5e-3 || lod.grassFade > 5e-3;
      const anyFarPropsActive = lod.farTreeFade > 5e-3 || lod.farRockFade > 5e-3 || lod.farGrassFade > 5e-3;
      // Re-ground only at small morph increments rather than rebuilding every frame.
      const propSurfaceKey = this.nearPatch?.visible
        ? `near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value * 12)}`
        : `micro:${this.lastMicroKey}:${Math.round(lod.microWeight * 12)}`;
      if (anyPropsActive) {
        const propStepUv = (lod.grassFade > 0 ? 0.028 : 0.12) / R;
        const propCellU = Math.round(basis.u / propStepUv) * propStepUv;
        const propCellV = Math.round(basis.v / propStepUv) * propStepUv;
        const propKey = `${propSurfaceKey}:${propCellU}:${propCellV}`;
        if (propKey !== this.lastPropKey) {
          this.lastPropKey = propKey;
          this.rebuildSurfaceProps(basis, propCellU, propCellV);
        }
        this.rockFadeUniforms.uPropFade.value = lod.rockFade;
        for (const tf of this.treeFadeUniforms) {
          tf.uPropFade.value = lod.treeFade;
        }
        if (this.shadowFadeUniforms) {
          this.shadowFadeUniforms.uPropFade.value = lod.shadowFade;
        }
        if (this.grassFadeUniforms) {
          this.grassFadeUniforms.uPropFade.value = lod.grassFade;
        }
        for (const m of this.rockMeshes) m.visible = lod.rockFade > 5e-3;
        if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = lod.treeFade > 5e-3;
        for (const m of this.canopyMeshes) m.visible = lod.treeFade > 5e-3;
        if (this.treeShadowInstanced) this.treeShadowInstanced.visible = lod.shadowFade > 5e-3;
        if (this.grassInstanced) this.grassInstanced.visible = lod.grassFade > 5e-3;
      } else {
        for (const m of this.rockMeshes) m.visible = false;
        if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
        for (const m of this.canopyMeshes) m.visible = false;
        if (this.treeShadowInstanced) this.treeShadowInstanced.visible = false;
        if (this.grassInstanced) this.grassInstanced.visible = false;
      }
      if (anyFarPropsActive) {
        const farStepUv = (lod.farGrassFade > 0 ? 0.028 : 0.24) / R;
        const farCellU = Math.round(basis.u / farStepUv) * farStepUv;
        const farCellV = Math.round(basis.v / farStepUv) * farStepUv;
        const farKey = `${propSurfaceKey}:${farCellU}:${farCellV}`;
        if (farKey !== this.lastFarPropKey) {
          this.lastFarPropKey = farKey;
          this.rebuildFarSurfaceProps(basis, farCellU, farCellV);
        }
        this.rockFarFadeUniforms.uPropFade.value = lod.farRockFade;
        if (this.treeFarFadeUniforms) {
          this.treeFarFadeUniforms.uPropFade.value = lod.farTreeFade;
        }
        if (this.grassFarFadeUniforms) {
          this.grassFarFadeUniforms.uPropFade.value = lod.farGrassFade;
        }
        this.rockFarInstanced.visible = lod.farRockFade > 5e-3;
        if (this.treeFarInstanced) this.treeFarInstanced.visible = lod.farTreeFade > 5e-3;
        if (this.grassFarInstanced) this.grassFarInstanced.visible = lod.farGrassFade > 5e-3;
      } else {
        this.rockFarInstanced.visible = false;
        if (this.treeFarInstanced) this.treeFarInstanced.visible = false;
        if (this.grassFarInstanced) this.grassFarInstanced.visible = false;
      }
    } else {
      this.mesoPatch.visible = false;
      this.microPatch.visible = false;
      for (const m of this.rockMeshes) m.visible = false;
      this.rockFarInstanced.visible = false;
      if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
      for (const m of this.canopyMeshes) m.visible = false;
      if (this.treeShadowInstanced) this.treeShadowInstanced.visible = false;
      if (this.treeFarInstanced) this.treeFarInstanced.visible = false;
      if (this.grassInstanced) this.grassInstanced.visible = false;
      if (this.grassFarInstanced) this.grassFarInstanced.visible = false;
      this.surfaceMat.uniforms.uDiscardHalfSpan.value = -1;
      this.mesoMat.uniforms.uDiscardHalfSpan.value = -1;
    }
  }
  dispose() {
    this.group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    });
  }
}
export {
  PlanetVisual
};
