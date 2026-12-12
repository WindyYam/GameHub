function createPRNG(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hashStringToSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function hash3(ix, iy, iz, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647) + Math.imul(seed, 1597334677);
  n = (n ^ n >>> 13) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function noise3D(x, y, z, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fade(fx);
  const uy = fade(fy);
  const uz = fade(fz);
  const n000 = hash3(ix, iy, iz, seed);
  const n100 = hash3(ix + 1, iy, iz, seed);
  const n010 = hash3(ix, iy + 1, iz, seed);
  const n110 = hash3(ix + 1, iy + 1, iz, seed);
  const n001 = hash3(ix, iy, iz + 1, seed);
  const n101 = hash3(ix + 1, iy, iz + 1, seed);
  const n011 = hash3(ix, iy + 1, iz + 1, seed);
  const n111 = hash3(ix + 1, iy + 1, iz + 1, seed);
  const x00 = lerp(n000, n100, ux);
  const x10 = lerp(n010, n110, ux);
  const x01 = lerp(n001, n101, ux);
  const x11 = lerp(n011, n111, ux);
  const y0 = lerp(x00, x10, uy);
  const y1 = lerp(x01, x11, uy);
  return lerp(y0, y1, uz) * 2 - 1;
}
function fbm3D(x, y, z, seed, octaves, lacunarity = 2.08, gain = 0.5) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3D(x * freq, y * freq, z * freq, seed + i * 31);
    norm += amp;
    freq *= lacunarity;
    amp *= gain;
  }
  return sum / norm;
}
function ridgedFbm3D(x, y, z, seed, octaves) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let weight = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const nv = noise3D(x * freq, y * freq, z * freq, seed + i * 53);
    let signal = Math.max(0, 1 - Math.sqrt(nv * nv + 0.012));
    signal *= signal * weight;
    weight = Math.min(1, Math.max(0, signal * 1.8));
    sum += signal * amp;
    norm += amp;
    freq *= 2.12;
    amp *= 0.48;
  }
  return sum / norm * 2 - 1;
}
function craterField3D(nx, ny, nz, seed, density) {
  if (density <= 0.01) return 0;
  let total = 0;
  for (let layer = 0; layer < 2; layer++) {
    const scale = layer === 0 ? 5.5 : 18;
    const amp = layer === 0 ? 0.32 : 0.12;
    const sx = nx * scale;
    const sy = ny * scale;
    const sz = nz * scale;
    const cx = Math.floor(sx);
    const cy = Math.floor(sy);
    const cz = Math.floor(sz);
    const h = hash3(cx, cy, cz, seed + 911 + layer * 137);
    if (h < density * 0.65) {
      const px = cx + 0.36 + 0.28 * hash3(cx + 3, cy, cz, seed + 17);
      const py = cy + 0.36 + 0.28 * hash3(cx, cy + 5, cz, seed + 29);
      const pz = cz + 0.36 + 0.28 * hash3(cx, cy, cz + 7, seed + 43);
      const dx = sx - px;
      const dy = sy - py;
      const dz = sz - pz;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const r = 0.15 + 0.09 * hash3(cx, cy, cz, seed + 71);
      if (d < r * 1.45) {
        const t = d / r;
        if (t < 1) {
          const cavity = (t * t - 1) * 0.9;
          total += cavity * amp;
        } else {
          const rimT = (t - 1) / 0.45;
          const rim = Math.sin((1 - rimT) * Math.PI * 0.5);
          total += rim * rim * 0.22 * amp;
        }
      }
    }
  }
  return total;
}
// Mountain belts: domain-warped ridged noise gives long ranges; the power curve sharpens the crests
function mountainBelt3D(nx, ny, nz, seed, sharpness) {
  const w1 = fbm3D(nx * 1.3, ny * 1.3, nz * 1.3, seed + 611, 2);
  const w2 = fbm3D(nx * 1.3 + 3.7, ny * 1.3 - 1.9, nz * 1.3 + 0.8, seed + 613, 2);
  const belt = ridgedFbm3D(nx * 2.6 + w1 * 0.9, ny * 2.6 + w2 * 0.9, nz * 2.6 - w1 * 0.6, seed + 601, 3);
  const crest = Math.max(0, (belt - 0.05) / 0.95);
  return Math.pow(crest, 2.0 + 1.6 * sharpness);
}
// Volcanoes: cones placed on the sphere (angular distance), one candidate per 3D cell, neighbours checked so cones join cleanly
function volcanoField3D(nx, ny, nz, seed, density) {
  if (density <= 0.01) return 0;
  const scale = 6.5;
  const sx = nx * scale;
  const sy = ny * scale;
  const sz = nz * scale;
  const cx = Math.floor(sx);
  const cy = Math.floor(sy);
  const cz = Math.floor(sz);
  let total = 0;
  for (let dz = -1; dz <= 1; dz++) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const qx = cx + dx;
        const qy = cy + dy;
        const qz = cz + dz;
        if (hash3(qx, qy, qz, seed + 1301) >= density) continue;
        const ux = qx + 0.25 + 0.5 * hash3(qx + 3, qy, qz, seed + 1307);
        const uy = qy + 0.25 + 0.5 * hash3(qx, qy + 5, qz, seed + 1311);
        const uz = qz + 0.25 + 0.5 * hash3(qx, qy, qz + 7, seed + 1313);
        const ul = Math.sqrt(ux * ux + uy * uy + uz * uz);
        const cosA = Math.max(-1, Math.min(1, (nx * ux + ny * uy + nz * uz) / ul));
        const ang = Math.acos(cosA);
        const radAng = 0.035 + 0.02 * hash3(qx, qy, qz, seed + 1319);
        const t = ang / radAng;
        if (t >= 1) continue;
        const height = 0.35 + 0.25 * hash3(qx, qy, qz, seed + 1327);
        let cone = Math.pow(1 - t, 2.2) * height;
        if (t < 0.22) cone -= height * 0.3 * (1 - t / 0.22);
        total += cone;
      }
    }
  }
  return total;
}
// These bands are actual height, not an orbital normal-map illusion. Frequencies
// are in planet radii; the same coefficients feed the WebGL height evaluator.
const reliefBands = [
  [48, 0.091], [103, 0.047], [219, 0.024], [467, 0.012],
  [983, 0.0056], [2099, 0.0026], [4481, 0.0011], [9511, 0.00046]
];
function sampleRelief(nx, ny, nz, seed) {
  const warp = fbm3D(nx * 37, ny * 37, nz * 37, seed + 433, 3) * 0.018;
  const x = ny * 0.8 - nz * 0.6 + warp;
  const y = nx * 0.8 + ny * 0.36 + nz * 0.48 - warp * 0.7;
  const z = nx * 0.6 - ny * 0.48 - nz * 0.64 + warp * 0.4;
  let height = 0;
  for (let i = 0; i < reliefBands.length; i++) {
    const band = reliefBands[i];
    const f = band[0];
    const n = noise3D(x * f, y * f, z * f, seed + 577 + i * 31);
    height += (0.32 - Math.sqrt(n * n + 0.001)) * band[1];
  }
  return height;
}
function samplePlanetTerrain(dir, terrain, detailOctaves = 6, mesoWeight, microWeight) {
  const [nx, ny, nz] = dir;
  const s = terrain.seed;
  const continents = fbm3D(nx * 1.9, ny * 1.9, nz * 1.9, s + 11, 4);
  const ridges = ridgedFbm3D(nx * 4.8, ny * 4.8, nz * 4.8, s + 101, 5);
  const regionalRidges = ridgedFbm3D(nx * 26, ny * 26, nz * 26, s + 307, 2) * 0.11;
  const wMeso = mesoWeight ?? 1;
  const wMicro = microWeight ?? (detailOctaves > 5 ? 1 : 0);
  const craters = craterField3D(nx, ny, nz, s, terrain.craterDensity);
  const mountainMask = Math.max(0, Math.min(1, (continents + 0.18) * 1.3));
  const sharp = terrain.ridgeSharpness ?? 0.5;
  const rangeMask = Math.max(0, Math.min(1, (continents + 0.05) * 2.2));
  const ranges = mountainBelt3D(nx, ny, nz, s, sharp) * rangeMask * (0.34 + 0.30 * sharp);
  const volcanoes = volcanoField3D(nx, ny, nz, s, terrain.volcanoDensity ?? 0.15 * sharp);
  const baseH = continents * 0.58 + ridges * (0.34 + 0.28 * sharp) * mountainMask + craters + regionalRidges * (0.45 + 0.55 * mountainMask) + ranges + volcanoes;
  const highland = Math.min(1, Math.max(0, (baseH - (terrain.hasOcean ? terrain.oceanLevel : -0.25)) * 5));
  const relief = wMeso > 0 ? sampleRelief(nx, ny, nz, s) * wMeso : 0;
  const mesoRidges = relief * (0.6 + 0.4 * highland);
  const regionalHeight = baseH + mesoRidges;
  const micro = wMicro > 0 ? fbm3D(nx * 21500, ny * 21500, nz * 21500, s + 709, 3) * 0.00013 * wMicro : 0;
  let h = regionalHeight + micro;
  const rawNormalized = h;
  let isOcean = false;
  if (terrain.hasOcean && h < terrain.oceanLevel) {
    isOcean = true;
    h = terrain.oceanLevel;
  }
  const absLat = Math.abs(ny);
  const polarFactor = Math.max(0, Math.min(1, (absLat - 0.72 + continents * 0.08) * 5));
  let r;
  let g;
  let b;
  if (isOcean) {
    const rawDepth = Math.max(0, terrain.oceanLevel - (continents * 0.58 + ridges * 0.34 * mountainMask));
    const shallow = Math.exp(-rawDepth * 8);
    r = terrain.oceanColor[0] + shallow * 0.06;
    g = terrain.oceanColor[1] + shallow * 0.19;
    b = terrain.oceanColor[2] + shallow * 0.18;
  } else {
    const landH = terrain.hasOcean ? (h - terrain.oceanLevel) / Math.max(0.15, 0.88 - terrain.oceanLevel) : (h + 0.62) / 1.4;
    const t = Math.max(0, Math.min(1, landH));
    if (t < 0.32) {
      const k = t / 0.32;
      r = lerp(terrain.lowColor[0], terrain.midColor[0], k);
      g = lerp(terrain.lowColor[1], terrain.midColor[1], k);
      b = lerp(terrain.lowColor[2], terrain.midColor[2], k);
    } else if (t < 0.7) {
      const k = (t - 0.32) / 0.38;
      r = lerp(terrain.midColor[0], terrain.highColor[0], k);
      g = lerp(terrain.midColor[1], terrain.highColor[1], k);
      b = lerp(terrain.midColor[2], terrain.highColor[2], k);
    } else {
      const k = (t - 0.7) / 0.3;
      r = lerp(terrain.highColor[0], terrain.peakColor[0], k);
      g = lerp(terrain.highColor[1], terrain.peakColor[1], k);
      b = lerp(terrain.highColor[2], terrain.peakColor[2], k);
    }
    const rockCrevice = Math.max(0, Math.min(1, 0.5 + mesoRidges * 3.8));
    const strata = 0.78 + 0.36 * rockCrevice + 0.14 * noise3D(nx * 110, ny * 165, nz * 110, s + 521);
    r *= strata;
    g *= strata;
    b *= strata;
  }
  if (polarFactor > 0.01 && terrain.hasOcean) {
    r = lerp(r, 0.86, polarFactor * 0.85);
    g = lerp(g, 0.91, polarFactor * 0.85);
    b = lerp(b, 0.96, polarFactor * 0.85);
  }
  return {
    features: craters + volcanoes,
    relief,
    regionalHeight,
    elevationKm: h * terrain.maxElevation,
    normalized: h,
    rawNormalized,
    color: [
      Math.max(0, Math.min(1, r)),
      Math.max(0, Math.min(1, g)),
      Math.max(0, Math.min(1, b))
    ],
    isOcean
  };
}

// Integer math here matches hash3 (including its unsigned wrap), unlike the
// floating-point hash used for clouds. Craters and cones come from the mesh.
const terrainHeightGLSL = /* glsl */ `
  vec4 terrainHash(uvec4 n) {
    n = (n ^ (n >> 13u)) * 1274126177u;
    return vec4(n ^ (n >> 16u)) * (1.0 / 4294967296.0);
  }
  float terrainNoise(vec3 p, uint seed) {
    uvec3 i = uvec3(ivec3(floor(p)));
    uint h = i.x * 374761393u + i.y * 668265263u + i.z * 2147483647u + seed * 1597334677u;
    uvec4 xy = h + uvec4(0u, 374761393u, 668265263u, 1043026656u);
    vec3 f = fract(p);
    vec3 t = f*f*f * (f * (f * 6.0 - 15.0) + 10.0);
    vec4 z = mix(terrainHash(xy), terrainHash(xy + 2147483647u), t.z);
    vec2 y = mix(z.xy, z.zw, t.y);
    return mix(y.x, y.y, t.x) * 2.0 - 1.0;
  }
  float terrainFbm(vec3 p, uint seed, int count) {
    float sum = 0.0, weight = 1.0, norm = 0.0;
    for (int i = 0; i < count; ++i) {
      sum += weight * terrainNoise(p, seed + uint(i) * 31u);
      norm += weight;
      weight *= 0.5;
      p *= 2.08;
    }
    return sum / norm;
  }
  float terrainRidges(vec3 p, uint seed, int count) {
    float sum = 0.0, amp = 1.0, weight = 1.0, norm = 0.0;
    for (int i = 0; i < count; ++i) {
      float n = terrainNoise(p, seed + uint(i) * 53u);
      float r = max(0.0, 1.0 - sqrt(n * n + 0.012));
      r *= r * weight;
      weight = min(1.0, r * 1.8);
      sum += r * amp;
      norm += amp;
      p *= 2.12;
      amp *= 0.48;
    }
    return sum / norm * 2.0 - 1.0;
  }
  float regionalTerrain(vec3 d, uint s, float sharp, float sea, float features, out float relief) {
    float continents = terrainFbm(d * 1.9, s + 11u, 4);
    float mountain = clamp((continents + 0.18) * 1.3, 0.0, 1.0);
    float ranges = clamp((continents + 0.05) * 2.2, 0.0, 1.0);
    float w1 = terrainFbm(d * 1.3, s + 611u, 2);
    float w2 = terrainFbm(d * 1.3 + vec3(3.7,-1.9,0.8), s + 613u, 2);
    float belt = terrainRidges(d * 2.6 + vec3(w1*0.9,w2*0.9,-w1*0.6), s + 601u, 3);
    float crest = pow(max(0.0, (belt - 0.05) / 0.95), 2.0 + sharp * 1.6);
    float base = continents * 0.58 + features + crest * ranges * (0.34 + 0.3 * sharp)
      + terrainRidges(d * 4.8, s + 101u, 5) * (0.34 + sharp * 0.28) * mountain
      + terrainRidges(d * 26.0, s + 307u, 2) * 0.11 * (0.45 + 0.55 * mountain);
    vec3 p = vec3(0.8*d.y - 0.6*d.z, 0.8*d.x + 0.36*d.y + 0.48*d.z, 0.6*d.x - 0.48*d.y - 0.64*d.z)
      + vec3(1.0,-0.7,0.4) * (terrainFbm(d * 37.0, s + 433u, 3) * 0.018);
    relief = 0.0;
    ${reliefBands.map(([freq, amp], i) => `{
      float n = terrainNoise(p * ${freq}.0, s + ${577 + i * 31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${amp};
    }`).join("\n")}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;
export {
  terrainHeightGLSL,
  createPRNG,
  fbm3D,
  hashStringToSeed,
  noise3D,
  ridgedFbm3D,
  samplePlanetTerrain
};
