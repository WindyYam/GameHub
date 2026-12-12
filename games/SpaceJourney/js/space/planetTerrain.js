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
function buildGlobalPlanetGeometry(planet, segmentsW = 128, segmentsH = 96) {
  const geo = new THREE.SphereGeometry(planet.radius, segmentsW, segmentsH);
  const pos = geo.attributes.position;
  const rawElevs = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const len = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1;
    const nx = vx / len;
    const ny = vy / len;
    const nz = vz / len;
    const sample = samplePlanetTerrain([nx, ny, nz], planet.terrain, 5, 0, 0);
    const r = planet.radius + sample.elevationKm;
    pos.setXYZ(i, nx * r, ny * r, nz * r);
    rawElevs[i] = sample.rawNormalized;
  }
  geo.setAttribute("aRawElev", new THREE.BufferAttribute(rawElevs, 1));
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
  const { i0, i1, i2, w0, w1, w2, t } = best;
  out.r = t;
  out.rawElev = rawAttr.getX(i0) * w0 + rawAttr.getX(i1) * w1 + rawAttr.getX(i2) * w2;
  const nx = normAttr.getX(i0) * w0 + normAttr.getX(i1) * w1 + normAttr.getX(i2) * w2;
  const ny = normAttr.getY(i0) * w0 + normAttr.getY(i1) * w1 + normAttr.getY(i2) * w2;
  const nz = normAttr.getZ(i0) * w0 + normAttr.getZ(i1) * w1 + normAttr.getZ(i2) * w2;
  const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
  out.nx = nx / nLen;
  out.ny = ny / nLen;
  out.nz = nz / nLen;
}
function sampleGlobalSurface(globalGeo, segW, segH, dx, dy, dz, out) {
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
  const tiers = [
    { y: 0.2, count: 4, w: 0.62, len: 0.62, tilt: 1.28, droop: 0.12, aoB: 0.56, aoT: 0.88 },
    { y: 0.45, count: 4, w: 0.5, len: 0.5, tilt: 1.14, droop: 0.1, aoB: 0.7, aoT: 0.96 },
    { y: 0.72, count: 4, w: 0.34, len: 0.34, tilt: 0.86, droop: 0.06, aoB: 0.84, aoT: 1.02 }
  ];
  let tierSpin = 0.25;
  for (const tier of tiers) {
    for (let i = 0; i < tier.count; i++) {
      const yaw = tierSpin + i / tier.count * Math.PI * 2;
      const card = createFrondCard(tier.w, tier.len, tier.droop, tier.aoB, tier.aoT);
      card.rotateX(tier.tilt);
      card.rotateY(yaw);
      card.translate(0, tier.y, 0);
      parts.push(card);
    }
    tierSpin += 0.62;
  }
  for (let i = 0; i < 2; i++) {
    const core = createFrondCard(0.58, 0.84, 0.02, 0.68, 1.02);
    core.rotateY(i / 2 * Math.PI + 0.35);
    core.translate(0, 0.2, 0);
    parts.push(core);
  }
  const merged = mergeTexturedGeometries(parts);
  applySphericalCrownNormals(merged, 0.5, 0.48);
  return merged;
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
function attachBillboardLodFade(mat, planetRadiusKm, fadeInStartKm, fadeInEndKm, fadeOutStartKm, fadeOutEndKm) {
  const uniforms = {
    uPropFade: { value: 0 },
    uShipLocalDir: { value: new THREE.Vector3(0, 1, 0) },
    uPlanetRadius: { value: planetRadiusKm },
    uFadeInStartKm: { value: fadeInStartKm },
    uFadeInEndKm: { value: fadeInEndKm },
    uFadeOutStartKm: { value: fadeOutStartKm },
    uFadeOutEndKm: { value: fadeOutEndKm }
  };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPropFade = uniforms.uPropFade;
    shader.uniforms.uShipLocalDir = uniforms.uShipLocalDir;
    shader.uniforms.uPlanetRadius = uniforms.uPlanetRadius;
    shader.uniforms.uFadeInStartKm = uniforms.uFadeInStartKm;
    shader.uniforms.uFadeInEndKm = uniforms.uFadeInEndKm;
    shader.uniforms.uFadeOutStartKm = uniforms.uFadeOutStartKm;
    shader.uniforms.uFadeOutEndKm = uniforms.uFadeOutEndKm;
    shader.vertexShader = `
      attribute vec2 aBillboardScale;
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
        vec3 bbUpDir = length(bbOrigin) > 1e-4 ? normalize(bbOrigin) : vec3(0.0, 1.0, 0.0);
        vec3 bbWorldPos = (modelMatrix * vec4(bbOrigin, 1.0)).xyz;
        vec3 bbToCam = normalize(cameraPosition - bbWorldPos);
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
          transformed = bbRight * (position.x * aBillboardScale.x) + bbUp * (position.y * aBillboardScale.y);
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
          if (vPropFade < lodDither) discard;
        }
        `
    );
  };
  return uniforms;
}
function attachPropDistanceFade(mat, planetRadiusKm, fadeInnerKm, fadeOuterKm) {
  const uniforms = {
    uPropFade: { value: 0 },
    uShipLocalDir: { value: new THREE.Vector3(0, 1, 0) },
    uPlanetRadius: { value: planetRadiusKm },
    uFadeInnerKm: { value: fadeInnerKm },
    uFadeOuterKm: { value: fadeOuterKm }
  };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPropFade = uniforms.uPropFade;
    shader.uniforms.uShipLocalDir = uniforms.uShipLocalDir;
    shader.uniforms.uPlanetRadius = uniforms.uPlanetRadius;
    shader.uniforms.uFadeInnerKm = uniforms.uFadeInnerKm;
    shader.uniforms.uFadeOuterKm = uniforms.uFadeOuterKm;
    shader.vertexShader = `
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
          vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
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
function enhanceFoliageMaterial(mat, swayAmp, translucencyColorHex, planetRadiusKm, fadeInnerKm, fadeOuterKm) {
  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uPropFade: { value: 0 },
    uShipLocalDir: { value: new THREE.Vector3(0, 1, 0) },
    uPlanetRadius: { value: planetRadiusKm },
    uFadeInnerKm: { value: fadeInnerKm },
    uFadeOuterKm: { value: fadeOuterKm }
  };
  const swayUniform = { value: swayAmp };
  const transUniform = { value: new THREE.Color(translucencyColorHex) };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uSunDir = uniforms.uSunDir;
    shader.uniforms.uSwayAmp = swayUniform;
    shader.uniforms.uTransCol = transUniform;
    shader.uniforms.uPropFade = uniforms.uPropFade;
    shader.uniforms.uShipLocalDir = uniforms.uShipLocalDir;
    shader.uniforms.uPlanetRadius = uniforms.uPlanetRadius;
    shader.uniforms.uFadeInnerKm = uniforms.uFadeInnerKm;
    shader.uniforms.uFadeOuterKm = uniforms.uFadeOuterKm;
    shader.vertexShader = `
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
          vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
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
class PlanetVisual {
  planet;
  group;
  surfaceGroup;
  surfaceMat;
  atmosphereMesh = null;
  atmosphereMat = null;
  cloudMesh = null;
  cloudMat = null;
  ringMesh = null;
  ringMat = null;
  cometTailVisual = null;
  globalMesh;
  mesoMat;
  microMat;
  mesoPatch;
  microPatch;
  mesoGridSize = 80;
  microGridSize = 72;
  globalSegW = 288;
  globalSegH = 192;
  lastMesoKey = "";
  lastMicroKey = "";
  lastMesoWeight = -1;
  lastMicroWeight = -1;
  lastMesoCenter = new THREE.Vector3(0, 1, 0);
  lastMicroCenter = new THREE.Vector3(0, 1, 0);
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
  _morphParentNorm = new Float32Array(0);
  _parentSampleTmp = { r: 0, rawElev: 0, nx: 0, ny: 1, nz: 0 };
  _shipLocalPosTmp = new THREE.Vector3();
  _shipLocalDirTmp = new THREE.Vector3();
  _camLocalTmp = new THREE.Vector3();
  _bodyQuat = new THREE.Quaternion();
  _invBodyQuat = new THREE.Quaternion();
  _bodyMat4 = new THREE.Matrix4();
  cloudBaseRadiusKm = 1;
  volCloudBand = { baseAlt: 5.2, topAlt: 8.6 };
  // World-locked AAA Surface Flora & Geology with Near 3D + Far Billboard LODs
  rockInstanced;
  rockFarInstanced;
  treeTrunkInstanced = null;
  treeCanopyInstanced = null;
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
  grassCount = 360;
  grassFarCount = 1550;
  constructor(planet, textures) {
    this.planet = planet;
    this.group = new THREE.Group();
    this.surfaceGroup = new THREE.Group();
    this.group.add(this.surfaceGroup);
    this.surfaceMat = createPlanetSurfaceMaterial(planet, textures);
    const segW = planet.category === "planet" && planet.landable ? 288 : planet.category === "planet" ? 128 : 96;
    const segH = planet.category === "planet" && planet.landable ? 192 : planet.category === "planet" ? 88 : 64;
    this.globalSegW = segW;
    this.globalSegH = segH;
    const globalGeo = buildGlobalPlanetGeometry(planet, segW, segH);
    this.globalMesh = new THREE.Mesh(globalGeo, this.surfaceMat);
    this.surfaceGroup.add(this.globalMesh);
    this.mesoMat = this.surfaceMat.clone();
    this.mesoMat.polygonOffset = true;
    this.mesoMat.polygonOffsetFactor = -1;
    this.mesoMat.polygonOffsetUnits = -1;
    this.mesoMat.uniforms = {
      ...this.surfaceMat.uniforms,
      uDiscardNormal: { value: new THREE.Vector3(0, 1, 0) },
      uDiscardUAxis: { value: new THREE.Vector3(1, 0, 0) },
      uDiscardVAxis: { value: new THREE.Vector3(0, 0, 1) },
      uDiscardCenterUV: { value: new THREE.Vector2(0, 0) },
      uDiscardHalfSpan: { value: -1 }
    };
    this.microMat = this.surfaceMat.clone();
    this.microMat.polygonOffset = true;
    this.microMat.polygonOffsetFactor = -3;
    this.microMat.polygonOffsetUnits = -3;
    this.microMat.uniforms = {
      ...this.surfaceMat.uniforms,
      uDiscardNormal: { value: new THREE.Vector3(0, 1, 0) },
      uDiscardUAxis: { value: new THREE.Vector3(1, 0, 0) },
      uDiscardVAxis: { value: new THREE.Vector3(0, 0, 1) },
      uDiscardCenterUV: { value: new THREE.Vector2(0, 0) },
      uDiscardHalfSpan: { value: -1 }
    };
    this.mesoPatch = new THREE.Mesh(this.createPatchGeometry(this.mesoGridSize), this.mesoMat);
    this.mesoPatch.visible = false;
    this.mesoPatch.frustumCulled = false;
    this.surfaceGroup.add(this.mesoPatch);
    this.microPatch = new THREE.Mesh(this.createPatchGeometry(this.microGridSize), this.microMat);
    this.microPatch.visible = false;
    this.microPatch.frustumCulled = false;
    this.surfaceGroup.add(this.microPatch);
    const rockGeo = createSculptedRockGeometry(planet.terrain.seed);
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
    this.rockFadeUniforms = attachPropDistanceFade(rockMat, planet.radius, 1, 1.25);
    const initWhite = new THREE.Color(1, 1, 1);
    this.rockInstanced = new THREE.InstancedMesh(rockGeo, rockMat, this.rockCount);
    this.rockInstanced.setColorAt(0, initWhite);
    this.rockInstanced.visible = false;
    this.rockInstanced.frustumCulled = false;
    this.rockInstanced.castShadow = false;
    this.rockInstanced.receiveShadow = true;
    this.surfaceGroup.add(this.rockInstanced);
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
    this.rockFarFadeUniforms = attachBillboardLodFade(rockFarMat, planet.radius, 1, 1.25, 3, 3.5);
    this.rockFarInstanced = new THREE.InstancedMesh(rockFarGeo, rockFarMat, this.rockFarCount);
    this.rockFarInstanced.setColorAt(0, initWhite);
    this.rockFarInstanced.visible = false;
    this.rockFarInstanced.frustumCulled = false;
    this.surfaceGroup.add(this.rockFarInstanced);
    const hasVegetation = planet.biome === "terrestrial" || planet.biome === "ocean_archipelago" || planet.biome === "emerald_jungle";
    const hasGeologySpires = planet.biome === "cryogenic" || planet.biome === "volcanic" || planet.biome === "arid_canyon";
    if (planet.landable && (hasVegetation || hasGeologySpires)) {
      if (hasVegetation) {
        const trunkGeo = new THREE.CylinderGeometry(0.036, 0.088, 0.68, 6);
        trunkGeo.translate(0, 0.32, 0);
        const trunkMat = new THREE.MeshStandardMaterial({
          color: 16777215,
          map: textures.barkMap,
          normalMap: textures.barkNormal,
          normalScale: new THREE.Vector2(1.1, 1.1),
          roughness: 0.95,
          metalness: 0,
          envMapIntensity: 0.2
        });
        this.treeFadeUniforms.push(attachPropDistanceFade(trunkMat, planet.radius, 1.2, 1.45));
        this.treeTrunkInstanced = new THREE.InstancedMesh(trunkGeo, trunkMat, this.treeCount);
        this.treeTrunkInstanced.visible = false;
        this.treeTrunkInstanced.frustumCulled = false;
        this.treeTrunkInstanced.castShadow = true;
        this.treeTrunkInstanced.receiveShadow = true;
        this.surfaceGroup.add(this.treeTrunkInstanced);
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
        this.shadowFadeUniforms = attachPropDistanceFade(shadowMat, planet.radius, 1.1, 1.4);
        this.treeShadowInstanced = new THREE.InstancedMesh(shadowGeo, shadowMat, this.treeCount);
        this.treeShadowInstanced.visible = false;
        this.treeShadowInstanced.frustumCulled = false;
        this.treeShadowInstanced.renderOrder = 2;
        this.surfaceGroup.add(this.treeShadowInstanced);
      }
      const canopyGeo = createBiomeTreeCanopyGeometry(planet.biome);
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
          0.025,
          planet.biome === "emerald_jungle" ? "#48c882" : "#6e9a46",
          planet.radius,
          1.2,
          1.45
        );
        this.foliageUniforms.push(fu);
        this.treeFadeUniforms.push(fu);
      } else {
        this.treeFadeUniforms.push(attachPropDistanceFade(canopyMat, planet.radius, 1.2, 1.45));
      }
      this.treeCanopyInstanced = new THREE.InstancedMesh(canopyGeo, canopyMat, this.treeCount);
      this.treeCanopyInstanced.setColorAt(0, initWhite);
      this.treeCanopyInstanced.visible = false;
      this.treeCanopyInstanced.frustumCulled = false;
      this.treeCanopyInstanced.castShadow = true;
      this.treeCanopyInstanced.receiveShadow = true;
      this.surfaceGroup.add(this.treeCanopyInstanced);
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
      this.treeFarFadeUniforms = attachBillboardLodFade(treeFarMat, planet.radius, 1.2, 1.45, 3.9, 4.45);
      this.treeFarInstanced = new THREE.InstancedMesh(treeFarGeo, treeFarMat, this.treeFarCount);
      this.treeFarInstanced.setColorAt(0, initWhite);
      this.treeFarInstanced.visible = false;
      this.treeFarInstanced.frustumCulled = false;
      this.surfaceGroup.add(this.treeFarInstanced);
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
        const gu = enhanceFoliageMaterial(grassMat, 0.085, "#b8df68", planet.radius, 0.58, 0.78);
        this.foliageUniforms.push(gu);
        this.grassFadeUniforms = gu;
        this.grassInstanced = new THREE.InstancedMesh(grassGeo, grassMat, this.grassCount);
        this.grassInstanced.setColorAt(0, initWhite);
        this.grassInstanced.visible = false;
        this.grassInstanced.frustumCulled = false;
        this.grassInstanced.receiveShadow = true;
        this.surfaceGroup.add(this.grassInstanced);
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
        this.grassFarFadeUniforms = attachBillboardLodFade(grassFarMat, planet.radius, 0.58, 0.78, 1.55, 1.95);
        this.grassFarInstanced = new THREE.InstancedMesh(grassFarGeo, grassFarMat, this.grassFarCount);
        this.grassFarInstanced.setColorAt(0, initWhite);
        this.grassFarInstanced.visible = false;
        this.grassFarInstanced.frustumCulled = false;
        this.surfaceGroup.add(this.grassFarInstanced);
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
      this.cloudMat = createCloudLayerMaterial(planet);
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
      this.group.add(this.ringMesh);
    }
    if (planet.cometTail?.enabled) {
      this.cometTailVisual = new CometTailVisual(planet.radius, planet.cometTail);
      this.group.add(this.cometTailVisual.group);
    }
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
    geo.setAttribute("aRawElev", new THREE.BufferAttribute(rawElevs, 1));
    geo.setIndex(indices);
    return geo;
  }
  rebuildWorldLockedPatch(mesh, gridSize, basis, centerU, centerV, spanUv, detailOctaves, baseMesoWeight, baseMicroWeight, morphLayer, outCenterDir, outSpec, skirtDropKm = 0) {
    const geo = mesh.geometry;
    const pos = geo.attributes.position;
    const rawElevAttr = geo.attributes.aRawElev;
    const R = this.planet.radius;
    const dirVec = new THREE.Vector3();
    const crossCheck = new THREE.Vector3().crossVectors(basis.uAxis, basis.vAxis);
    const flipV = crossCheck.dot(basis.normal) < 0 ? -1 : 1;
    outCenterDir.copy(basis.normal).addScaledVector(basis.uAxis, centerU).addScaledVector(basis.vAxis, centerV).normalize();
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
      this._morphParentNorm = new Float32Array(vertCount * 3);
    }
    const conformT = this._morphConformT;
    const parentNorm = this._morphParentNorm;
    const parentHit = this._parentSampleTmp;
    const globalGeo = this.globalMesh.geometry;
    const mesoGeo = this.mesoPatch.geometry;

    let idx = 0;
    for (let iz = 0; iz <= gridSize; iz++) {
      const fzRaw = iz / gridSize - 0.5;
      const fz = fzRaw * flipV;
      const v = centerV + fz * spanUv;
      for (let ix = 0; ix <= gridSize; ix++) {
        const fx = ix / gridSize - 0.5;
        const u = centerU + fx * spanUv;
        const edgeDist = Math.max(Math.abs(fx), Math.abs(fzRaw));
        const edgeM = computePatchEdgeMorph(fx, fzRaw);
        // No altitude or edge fade in the geometry detail: patch heights match the coarse mesh everywhere
        const vertMesoW = baseMesoWeight;
        const vertMicroW = morphLayer === "micro" ? baseMicroWeight : 0;
        dirVec.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const sample = samplePlanetTerrain(
          [dirVec.x, dirVec.y, dirVec.z],
          this.planet.terrain,
          detailOctaves,
          vertMesoW,
          vertMicroW
        );
        let r = R + sample.elevationKm;
        let rawElev = sample.rawNormalized;

        const cT = smoothstep(0.22, 0.472, edgeDist);
        conformT[idx] = 0;
        if (cT > 0) {
          const hitOk = morphLayer === "meso"
            ? sampleGlobalSurface(globalGeo, this.globalSegW, this.globalSegH, dirVec.x, dirVec.y, dirVec.z, parentHit)
            : samplePatchSurface(mesoGeo, this.lastMesoSpec, dirVec.x, dirVec.y, dirVec.z, parentHit);
          if (hitOk) {
            conformT[idx] = cT;
            r = r * (1 - cT) + parentHit.r * cT;
            rawElev = rawElev * (1 - cT) + parentHit.rawElev * cT;
            const nIdx = idx * 3;
            parentNorm[nIdx] = parentHit.nx;
            parentNorm[nIdx + 1] = parentHit.ny;
            parentNorm[nIdx + 2] = parentHit.nz;
          }
        }

        pos.setXYZ(idx, dirVec.x * r, dirVec.y * r, dirVec.z * r);
        rawElevAttr.setX(idx, rawElev);
        idx++;
      }
    }
    pos.needsUpdate = true;
    rawElevAttr.needsUpdate = true;
    geo.computeVertexNormals();
    const normAttr = geo.attributes.normal;
    for (let i = 0; i < idx; i++) {
      const cT = conformT[i];
      if (cT > 0) {
        const nIdx = i * 3;
        const nx = normAttr.getX(i) * (1 - cT) + parentNorm[nIdx] * cT;
        const ny = normAttr.getY(i) * (1 - cT) + parentNorm[nIdx + 1] * cT;
        const nz = normAttr.getZ(i) * (1 - cT) + parentNorm[nIdx + 2] * cT;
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
  }
  /**
   * Deterministically populates world-locked sculpted boulders, realistic multi-frond pine/jungle
   * groves with grounded contact shadows, and wispy meadow grass tufts!
   */
  rebuildSurfaceProps(basis, cellU, cellV) {
    if (!this.planet.landable) {
      this.rockInstanced.visible = false;
      if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
      if (this.treeCanopyInstanced) this.treeCanopyInstanced.visible = false;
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
    const rockStepKm = 0.16;
    const rockStepUv = rockStepKm / R;
    const rockCenterI = Math.round(cellU * R / rockStepKm);
    const rockCenterJ = Math.round(cellV * R / rockStepKm);
    let rIdx = 0;
    for (let dj = -10; dj <= 10 && rIdx < this.rockCount; dj++) {
      for (let di = -10; di <= 10 && rIdx < this.rockCount; di++) {
        if ((di * di + dj * dj) * rockStepKm * rockStepKm > 2.45) continue;
        const gi = rockCenterI + di;
        const gj = rockCenterJ + dj;
        const h0 = hashCell(gi, gj, basis.face, seed + 101);
        if (h0 > 0.7) continue;
        const ju = (hashCell(gi, gj, basis.face, seed + 103) - 0.5) * 0.85;
        const jv = (hashCell(gi, gj, basis.face, seed + 107) - 0.5) * 0.85;
        const u = (gi + ju) * rockStepUv;
        const v = (gj + jv) * rockStepUv;
        dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 7);
        if (sample.isOcean) continue;
        const sizeRand = hashCell(gi, gj, basis.face, seed + 109);
        const rockRadiusKm = 5e-3 + Math.pow(sizeRand, 2) * 0.022;
        const rPos = R + sample.elevationKm - rockRadiusKm * 0.14;
        dummy.position.copy(dir).multiplyScalar(rPos);
        dummy.quaternion.setFromUnitVectors(upVec, dir);
        dummy.rotateY(hashCell(gi, gj, basis.face, seed + 113) * Math.PI * 2);
        const sx = rockRadiusKm * (0.9 + hashCell(gi, gj, basis.face, seed + 127) * 0.7);
        const sy = rockRadiusKm * (0.48 + hashCell(gi, gj, basis.face, seed + 131) * 0.52);
        const sz = rockRadiusKm * (0.9 + hashCell(gi, gj, basis.face, seed + 137) * 0.7);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        this.rockInstanced.setMatrixAt(rIdx, dummy.matrix);
        const shade = 0.58 + hashCell(gi, gj, basis.face, seed + 139) * 0.34;
        tint.setRGB(
          Math.min(1, (0.58 + sample.color[0] * 0.28) * shade),
          Math.min(1, (0.56 + sample.color[1] * 0.26) * shade),
          Math.min(1, (0.52 + sample.color[2] * 0.24) * shade)
        );
        this.rockInstanced.setColorAt(rIdx, tint);
        rIdx++;
      }
    }
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    for (let i = rIdx; i < this.rockCount; i++) {
      this.rockInstanced.setMatrixAt(i, dummy.matrix);
    }
    this.rockInstanced.instanceMatrix.needsUpdate = true;
    if (this.rockInstanced.instanceColor) this.rockInstanced.instanceColor.needsUpdate = true;
    this.rockInstanced.visible = rIdx > 0;
    if (this.treeCanopyInstanced) {
      const treeStepKm = 0.155;
      const treeStepUv = treeStepKm / R;
      const tCenterI = Math.round(cellU * R / treeStepKm);
      const tCenterJ = Math.round(cellV * R / treeStepKm);
      let tIdx = 0;
      for (let dj = -12; dj <= 12 && tIdx < this.treeCount; dj++) {
        for (let di = -12; di <= 12 && tIdx < this.treeCount; di++) {
          if ((di * di + dj * dj) * treeStepKm * treeStepKm > 3.45) continue;
          const gi = tCenterI + di;
          const gj = tCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 211);
          const groveWave = Math.sin(gi * 0.34 + seed) * Math.cos(gj * 0.32 - seed * 0.5) + 0.45 * Math.sin((gi + gj) * 0.22);
          const threshold = biome === "emerald_jungle" ? 0.8 : biome === "terrestrial" ? 0.72 : 0.54;
          if (prob > threshold + groveWave * 0.3) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 223) - 0.5) * 0.9;
          const jv = (hashCell(gi, gj, basis.face, seed + 227) - 0.5) * 0.9;
          const u = (gi + ju) * treeStepUv;
          const v = (gj + jv) * treeStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 7);
          if (sample.isOcean) continue;
          if (biome === "terrestrial" && (sample.normalized > 0.62 || Math.abs(dir.y) > 0.8)) continue;
          const hRand = hashCell(gi, gj, basis.face, seed + 229);
          const treeHeightKm = 0.028 + hRand * 0.034;
          const treeWidthKm = treeHeightKm * (0.78 + hashCell(gi, gj, basis.face, seed + 233) * 0.3);
          const rPos = R + sample.elevationKm - 45e-4;
          dummy.position.copy(dir).multiplyScalar(rPos);
          dummy.quaternion.setFromUnitVectors(upVec, dir);
          dummy.rotateY(hashCell(gi, gj, basis.face, seed + 239) * Math.PI * 2);
          dummy.rotateX((hashCell(gi, gj, basis.face, seed + 251) - 0.5) * 0.07);
          dummy.rotateZ((hashCell(gi, gj, basis.face, seed + 257) - 0.5) * 0.07);
          dummy.scale.set(treeWidthKm, treeHeightKm, treeWidthKm);
          dummy.updateMatrix();
          if (this.treeTrunkInstanced) {
            this.treeTrunkInstanced.setMatrixAt(tIdx, dummy.matrix);
          }
          this.treeCanopyInstanced.setMatrixAt(tIdx, dummy.matrix);
          if (this.treeShadowInstanced) {
            shadowDummy.position.copy(dir).multiplyScalar(R + sample.elevationKm + 16e-4);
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
          } else if (biome === "cryogenic") {
            tint.setRGB(0.66 + vHue * 0.22, 0.86 + vHue * 0.14, 0.98);
          } else if (biome === "volcanic") {
            tint.setRGB(0.24 + vHue * 0.12, 0.22 + vHue * 0.1, 0.22 + vHue * 0.1);
          } else {
            tint.setRGB(0.74 + vHue * 0.18, 0.46 + vHue * 0.14, 0.28 + vHue * 0.1);
          }
          this.treeCanopyInstanced.setColorAt(tIdx, tint);
          tIdx++;
        }
      }
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      for (let i = tIdx; i < this.treeCount; i++) {
        if (this.treeTrunkInstanced) this.treeTrunkInstanced.setMatrixAt(i, dummy.matrix);
        if (this.treeShadowInstanced) this.treeShadowInstanced.setMatrixAt(i, dummy.matrix);
        this.treeCanopyInstanced.setMatrixAt(i, dummy.matrix);
      }
      if (this.treeTrunkInstanced) {
        this.treeTrunkInstanced.instanceMatrix.needsUpdate = true;
        this.treeTrunkInstanced.visible = tIdx > 0;
      }
      if (this.treeShadowInstanced) {
        this.treeShadowInstanced.instanceMatrix.needsUpdate = true;
        this.treeShadowInstanced.visible = tIdx > 0;
      }
      this.treeCanopyInstanced.instanceMatrix.needsUpdate = true;
      if (this.treeCanopyInstanced.instanceColor) this.treeCanopyInstanced.instanceColor.needsUpdate = true;
      this.treeCanopyInstanced.visible = tIdx > 0;
    }
    if (this.grassInstanced) {
      const grassStepKm = 0.1;
      const grassStepUv = grassStepKm / R;
      const gCenterI = Math.round(cellU * R / grassStepKm);
      const gCenterJ = Math.round(cellV * R / grassStepKm);
      let gIdx = 0;
      for (let dj = -11; dj <= 11 && gIdx < this.grassCount; dj++) {
        for (let di = -11; di <= 11 && gIdx < this.grassCount; di++) {
          if ((di * di + dj * dj) * grassStepKm * grassStepKm > 1.15) continue;
          const gi = gCenterI + di;
          const gj = gCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 307);
          if (prob > 0.84) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 311) - 0.5) * 0.92;
          const jv = (hashCell(gi, gj, basis.face, seed + 313) - 0.5) * 0.92;
          const u = (gi + ju) * grassStepUv;
          const v = (gj + jv) * grassStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 7);
          if (sample.isOcean || sample.normalized > 0.58) continue;
          const sRand = hashCell(gi, gj, basis.face, seed + 317);
          const grassWKm = 0.014 + sRand * 0.015;
          const grassHKm = 65e-4 + sRand * 75e-4;
          const rPos = R + sample.elevationKm - 6e-4;
          dummy.position.copy(dir).multiplyScalar(rPos);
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
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      for (let i = gIdx; i < this.grassCount; i++) {
        this.grassInstanced.setMatrixAt(i, dummy.matrix);
      }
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

    const rockStepKm = 0.16;
    const rockStepUv = rockStepKm / R;
    const rCenterI = Math.round(cellU * R / rockStepKm);
    const rCenterJ = Math.round(cellV * R / rockStepKm);
    const rockScales = this.rockFarInstanced.geometry.attributes.aBillboardScale;
    let rfIdx = 0;
    for (let dj = -24; dj <= 24 && rfIdx < this.rockFarCount; dj++) {
      for (let di = -24; di <= 24 && rfIdx < this.rockFarCount; di++) {
        const dKmSq = (di * di + dj * dj) * rockStepKm * rockStepKm;
        if (dKmSq < 0.3 || dKmSq > 15.2) continue;
        const gi = rCenterI + di;
        const gj = rCenterJ + dj;
        const h0 = hashCell(gi, gj, basis.face, seed + 101);
        if (h0 > 0.7) continue;
        const ju = (hashCell(gi, gj, basis.face, seed + 103) - 0.5) * 0.85;
        const jv = (hashCell(gi, gj, basis.face, seed + 107) - 0.5) * 0.85;
        const u = (gi + ju) * rockStepUv;
        const v = (gj + jv) * rockStepUv;
        dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
        const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 6);
        if (sample.isOcean) continue;
        const sizeRand = hashCell(gi, gj, basis.face, seed + 109);
        const rockRadiusKm = 5e-3 + Math.pow(sizeRand, 2) * 0.022;
        const rPos = R + sample.elevationKm - rockRadiusKm * 0.14;
        dummy.position.copy(dir).multiplyScalar(rPos);
        dummy.updateMatrix();
        this.rockFarInstanced.setMatrixAt(rfIdx, dummy.matrix);
        const wKm = rockRadiusKm * (1.25 + hashCell(gi, gj, basis.face, seed + 127) * 0.75);
        const hKm = rockRadiusKm * (0.5 + hashCell(gi, gj, basis.face, seed + 131) * 0.48);
        rockScales.setXY(rfIdx, wKm, hKm);
        const shade = 0.52 + hashCell(gi, gj, basis.face, seed + 139) * 0.3;
        tint.setRGB(
          Math.min(1, (0.52 + sample.color[0] * 0.28) * shade),
          Math.min(1, (0.5 + sample.color[1] * 0.26) * shade),
          Math.min(1, (0.46 + sample.color[2] * 0.24) * shade)
        );
        this.rockFarInstanced.setColorAt(rfIdx, tint);
        rfIdx++;
      }
    }
    for (let i = rfIdx; i < this.rockFarCount; i++) {
      rockScales.setXY(i, 0, 0);
    }
    this.rockFarInstanced.instanceMatrix.needsUpdate = true;
    rockScales.needsUpdate = true;
    if (this.rockFarInstanced.instanceColor) this.rockFarInstanced.instanceColor.needsUpdate = true;
    this.rockFarInstanced.visible = rfIdx > 0;

    if (this.treeFarInstanced) {
      const treeStepKm = 0.155;
      const treeStepUv = treeStepKm / R;
      const tCenterI = Math.round(cellU * R / treeStepKm);
      const tCenterJ = Math.round(cellV * R / treeStepKm);
      const treeScales = this.treeFarInstanced.geometry.attributes.aBillboardScale;
      let tfIdx = 0;
      for (let dj = -32; dj <= 32 && tfIdx < this.treeFarCount; dj++) {
        for (let di = -32; di <= 32 && tfIdx < this.treeFarCount; di++) {
          const dKmSq = (di * di + dj * dj) * treeStepKm * treeStepKm;
          if (dKmSq < 0.56 || dKmSq > 24) continue;
          const gi = tCenterI + di;
          const gj = tCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 211);
          const groveWave = Math.sin(gi * 0.34 + seed) * Math.cos(gj * 0.32 - seed * 0.5) + 0.45 * Math.sin((gi + gj) * 0.22);
          const threshold = biome === "emerald_jungle" ? 0.8 : biome === "terrestrial" ? 0.72 : 0.54;
          if (prob > threshold + groveWave * 0.3) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 223) - 0.5) * 0.9;
          const jv = (hashCell(gi, gj, basis.face, seed + 227) - 0.5) * 0.9;
          const u = (gi + ju) * treeStepUv;
          const v = (gj + jv) * treeStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 6);
          if (sample.isOcean) continue;
          if (biome === "terrestrial" && (sample.normalized > 0.62 || Math.abs(dir.y) > 0.8)) continue;
          const hRand = hashCell(gi, gj, basis.face, seed + 229);
          const treeHeightKm = 0.028 + hRand * 0.034;
          const treeWidthKm = treeHeightKm * (0.9 + hashCell(gi, gj, basis.face, seed + 233) * 0.32);
          const rPos = R + sample.elevationKm - 45e-4;
          dummy.position.copy(dir).multiplyScalar(rPos);
          dummy.updateMatrix();
          this.treeFarInstanced.setMatrixAt(tfIdx, dummy.matrix);
          treeScales.setXY(tfIdx, treeWidthKm, treeHeightKm);
          const vHue = hashCell(gi, gj, basis.face, seed + 241);
          if (biome === "terrestrial") {
            tint.setRGB(0.44 + vHue * 0.18, 0.52 + vHue * 0.15, 0.38 + vHue * 0.12);
          } else if (biome === "ocean_archipelago") {
            tint.setRGB(0.54 + vHue * 0.18, 0.64 + vHue * 0.16, 0.44 + vHue * 0.14);
          } else if (biome === "emerald_jungle") {
            tint.setRGB(0.46 + vHue * 0.2, 0.7 + vHue * 0.16, 0.56 + vHue * 0.16);
          } else if (biome === "cryogenic") {
            tint.setRGB(0.66 + vHue * 0.22, 0.86 + vHue * 0.14, 0.98);
          } else if (biome === "volcanic") {
            tint.setRGB(0.24 + vHue * 0.12, 0.22 + vHue * 0.1, 0.22 + vHue * 0.1);
          } else {
            tint.setRGB(0.74 + vHue * 0.18, 0.46 + vHue * 0.14, 0.28 + vHue * 0.1);
          }
          this.treeFarInstanced.setColorAt(tfIdx, tint);
          tfIdx++;
        }
      }
      for (let i = tfIdx; i < this.treeFarCount; i++) {
        treeScales.setXY(i, 0, 0);
      }
      this.treeFarInstanced.instanceMatrix.needsUpdate = true;
      treeScales.needsUpdate = true;
      if (this.treeFarInstanced.instanceColor) this.treeFarInstanced.instanceColor.needsUpdate = true;
      this.treeFarInstanced.visible = tfIdx > 0;
    }

    if (this.grassFarInstanced) {
      const grassStepKm = 0.1;
      const grassStepUv = grassStepKm / R;
      const gCenterI = Math.round(cellU * R / grassStepKm);
      const gCenterJ = Math.round(cellV * R / grassStepKm);
      const grassScales = this.grassFarInstanced.geometry.attributes.aBillboardScale;
      let gfIdx = 0;
      for (let dj = -24; dj <= 24 && gfIdx < this.grassFarCount; dj++) {
        for (let di = -24; di <= 24 && gfIdx < this.grassFarCount; di++) {
          const dKmSq = (di * di + dj * dj) * grassStepKm * grassStepKm;
          if (dKmSq < 0.04 || dKmSq > 5.52) continue;
          const gi = gCenterI + di;
          const gj = gCenterJ + dj;
          const prob = hashCell(gi, gj, basis.face, seed + 307);
          if (prob > 0.84) continue;
          const ju = (hashCell(gi, gj, basis.face, seed + 311) - 0.5) * 0.92;
          const jv = (hashCell(gi, gj, basis.face, seed + 313) - 0.5) * 0.92;
          const u = (gi + ju) * grassStepUv;
          const v = (gj + jv) * grassStepUv;
          dir.copy(basis.normal).addScaledVector(basis.uAxis, u).addScaledVector(basis.vAxis, v).normalize();
          const sample = samplePlanetTerrain([dir.x, dir.y, dir.z], this.planet.terrain, 6);
          if (sample.isOcean || sample.normalized > 0.58) continue;
          const sRand = hashCell(gi, gj, basis.face, seed + 317);
          const grassWKm = 0.02 + sRand * 0.02;
          const grassHKm = 8e-3 + sRand * 9e-3;
          const rPos = R + sample.elevationKm - 8e-4;
          dummy.position.copy(dir).multiplyScalar(rPos);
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
      for (let i = gfIdx; i < this.grassFarCount; i++) {
        grassScales.setXY(i, 0, 0);
      }
      this.grassFarInstanced.instanceMatrix.needsUpdate = true;
      grassScales.needsUpdate = true;
      if (this.grassFarInstanced.instanceColor) this.grassFarInstanced.instanceColor.needsUpdate = true;
      this.grassFarInstanced.visible = gfIdx > 0;
    }
  }
  setRenderOrder(baseOrder, isCameraInsideAtmo = false, localSkyOrder = 500) {
    if (this.ringMesh) {
      this.ringMesh.renderOrder = baseOrder + 3;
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
      this.cloudMat.uniforms.uCamAltitudeKm.value = isDominant ? camRadialAltKm : 9999;
      this.cloudMat.uniforms.uOpacityMult.value = 1;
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
    if (this.ringMat) {
      this.ringMat.uniforms.uSunDir.value.copy(sunDirWorld);
      this.ringMat.uniforms.uPlanetCenter.value.copy(planetRelToCam);
    }
    if (this.cometTailVisual) {
      this.cometTailVisual.update(sunDirWorld, simTimeS);
    }
    const R = this.planet.radius;
    const lod = computeTerrainLodMorph(shipAltitudeKm, R);
    if (isDominant && this.planet.landable && lod.mesoActive) {
      const basis = projectToCubeFace(shipLocalDir);
      const mesoSpanKm = Math.min(115, R * 0.62);
      const mesoStepKm = Math.min(3.5, mesoSpanKm * 0.05);
      const mesoStepUv = mesoStepKm / R;
      const mesoCellU = Math.round(basis.u / mesoStepUv) * mesoStepUv;
      const mesoCellV = Math.round(basis.v / mesoStepUv) * mesoStepUv;
      const mesoKey = `${basis.face}:${Math.round(basis.u / mesoStepUv)}:${Math.round(basis.v / mesoStepUv)}`;
      // Full geometric detail at every altitude: LOD only changes which mesh is shown, so all layers agree on height (no pop/shift)
      const qMesoW = 1;
      this.mesoPatch.visible = true;
      let mesoRebuilt = false;
      if (mesoKey !== this.lastMesoKey || Math.abs(qMesoW - this.lastMesoWeight) >= 0.02) {
        this.lastMesoKey = mesoKey;
        this.lastMesoWeight = qMesoW;
        mesoRebuilt = true;
        this.rebuildWorldLockedPatch(
          this.mesoPatch,
          this.mesoGridSize,
          basis,
          mesoCellU,
          mesoCellV,
          mesoSpanKm / R,
          6,
          qMesoW,
          0,
          "meso",
          this.lastMesoCenter,
          this.lastMesoSpec,
          0.08
        );
      }
      this.surfaceMat.uniforms.uDiscardNormal.value.copy(this.lastMesoSpec.normal);
      this.surfaceMat.uniforms.uDiscardUAxis.value.copy(this.lastMesoSpec.uAxis);
      this.surfaceMat.uniforms.uDiscardVAxis.value.copy(this.lastMesoSpec.vAxis);
      this.surfaceMat.uniforms.uDiscardCenterUV.value.set(this.lastMesoSpec.centerU, this.lastMesoSpec.centerV);
      this.surfaceMat.uniforms.uDiscardHalfSpan.value = (0.5 - 0.98 / this.mesoGridSize) * this.lastMesoSpec.spanUv;
      if (lod.microActive) {
        const microSpanKm = Math.min(8.4, R * 0.12);
        const microStepKm = Math.min(0.35, microSpanKm * 0.06);
        const microStepUv = microStepKm / R;
        const microCellU = Math.round(basis.u / microStepUv) * microStepUv;
        const microCellV = Math.round(basis.v / microStepUv) * microStepUv;
        const microKey = `${basis.face}:${Math.round(basis.u / microStepUv)}:${Math.round(basis.v / microStepUv)}`;
        const qMicroW = 1;
        this.microPatch.visible = true;
        if (mesoRebuilt || microKey !== this.lastMicroKey || Math.abs(qMicroW - this.lastMicroWeight) >= 0.02) {
          this.lastMicroKey = microKey;
          this.lastMicroWeight = qMicroW;
          this.rebuildWorldLockedPatch(
            this.microPatch,
            this.microGridSize,
            basis,
            microCellU,
            microCellV,
            microSpanKm / R,
            7,
            qMesoW,
            qMicroW,
            "micro",
            this.lastMicroCenter,
            this.lastMicroSpec,
            0.015
          );
        }
        this.mesoMat.uniforms.uDiscardNormal.value.copy(this.lastMicroSpec.normal);
        this.mesoMat.uniforms.uDiscardUAxis.value.copy(this.lastMicroSpec.uAxis);
        this.mesoMat.uniforms.uDiscardVAxis.value.copy(this.lastMicroSpec.vAxis);
        this.mesoMat.uniforms.uDiscardCenterUV.value.set(this.lastMicroSpec.centerU, this.lastMicroSpec.centerV);
        this.mesoMat.uniforms.uDiscardHalfSpan.value = (0.5 - 0.98 / this.microGridSize) * this.lastMicroSpec.spanUv;
      } else {
        this.microPatch.visible = false;
        this.mesoMat.uniforms.uDiscardHalfSpan.value = -1;
      }
      const anyPropsActive = lod.treeFade > 5e-3 || lod.rockFade > 5e-3 || lod.grassFade > 5e-3;
      const anyFarPropsActive = lod.farTreeFade > 5e-3 || lod.farRockFade > 5e-3 || lod.farGrassFade > 5e-3;
      this._shipLocalPosTmp.copy(shipLocalDir).normalize();
      if (anyPropsActive) {
        const propStepUv = 0.4 / R;
        const propCellU = Math.round(basis.u / propStepUv) * propStepUv;
        const propCellV = Math.round(basis.v / propStepUv) * propStepUv;
        const propKey = `${basis.face}:${Math.round(basis.u / propStepUv)}:${Math.round(basis.v / propStepUv)}`;
        if (propKey !== this.lastPropKey) {
          this.lastPropKey = propKey;
          this.rebuildSurfaceProps(basis, propCellU, propCellV);
        }
        this.rockFadeUniforms.uPropFade.value = lod.rockFade;
        this.rockFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        for (const tf of this.treeFadeUniforms) {
          tf.uPropFade.value = lod.treeFade;
          tf.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        }
        if (this.shadowFadeUniforms) {
          this.shadowFadeUniforms.uPropFade.value = lod.shadowFade;
          this.shadowFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        }
        if (this.grassFadeUniforms) {
          this.grassFadeUniforms.uPropFade.value = lod.grassFade;
          this.grassFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        }
        this.rockInstanced.visible = lod.rockFade > 5e-3;
        if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = lod.treeFade > 5e-3;
        if (this.treeCanopyInstanced) this.treeCanopyInstanced.visible = lod.treeFade > 5e-3;
        if (this.treeShadowInstanced) this.treeShadowInstanced.visible = lod.shadowFade > 5e-3;
        if (this.grassInstanced) this.grassInstanced.visible = lod.grassFade > 5e-3;
      } else {
        this.rockInstanced.visible = false;
        if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
        if (this.treeCanopyInstanced) this.treeCanopyInstanced.visible = false;
        if (this.treeShadowInstanced) this.treeShadowInstanced.visible = false;
        if (this.grassInstanced) this.grassInstanced.visible = false;
      }
      if (anyFarPropsActive) {
        const farStepUv = 0.75 / R;
        const farCellU = Math.round(basis.u / farStepUv) * farStepUv;
        const farCellV = Math.round(basis.v / farStepUv) * farStepUv;
        const farKey = `${basis.face}:${Math.round(basis.u / farStepUv)}:${Math.round(basis.v / farStepUv)}`;
        if (farKey !== this.lastFarPropKey) {
          this.lastFarPropKey = farKey;
          this.rebuildFarSurfaceProps(basis, farCellU, farCellV);
        }
        this.rockFarFadeUniforms.uPropFade.value = lod.farRockFade;
        this.rockFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        if (this.treeFarFadeUniforms) {
          this.treeFarFadeUniforms.uPropFade.value = lod.farTreeFade;
          this.treeFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
        }
        if (this.grassFarFadeUniforms) {
          this.grassFarFadeUniforms.uPropFade.value = lod.farGrassFade;
          this.grassFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);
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
      this.rockInstanced.visible = false;
      this.rockFarInstanced.visible = false;
      if (this.treeTrunkInstanced) this.treeTrunkInstanced.visible = false;
      if (this.treeCanopyInstanced) this.treeCanopyInstanced.visible = false;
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
