import * as THREE from "three";

export const WATER_LEVEL = -2.55;
export const CHUNK_SIZE = 32;
export const JEAN_POSITION = { x: -0.66, z: -1.46 };

// Fast deterministic 2D hash & smooth value noise (zero allocations)
export function hash2(ix, iz) {
  let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function seededRand(seed) {
  let s = ((Math.floor(seed) % 2147483647) + 2147483647) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function valueNoise2(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2(x, z, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2(x * freq, z * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Winding Seine-inspired River & Tributary Network (carved into low valleys)
// ---------------------------------------------------------------------------
const RIVER_PERIOD = 210;
const RIVER_ORIGIN_OFFSET = 28;

export function mainRiverCenterX(z, cellX = 0) {
  const baseX = RIVER_ORIGIN_OFFSET + cellX * RIVER_PERIOD;
  const phase = cellX * 2.17;
  return (
    baseX +
    Math.sin(z * 0.022 + phase) * 16.5 +
    Math.sin(z * 0.009 + phase * 0.6 + 0.52) * 18.5 +
    Math.cos(z * 0.049 - phase) * 3.6
  );
}

export function mainRiverTangentDxDz(z, cellX = 0) {
  const phase = cellX * 2.17;
  return (
    Math.cos(z * 0.022 + phase) * 16.5 * 0.022 +
    Math.cos(z * 0.009 + phase * 0.6 + 0.52) * 18.5 * 0.009 -
    Math.sin(z * 0.049 - phase) * 3.6 * 0.049
  );
}

export function mainRiverHalfWidth(z, cellX = 0) {
  return 9.2 + 2.8 * Math.sin(z * 0.029 + cellX * 1.7) + 1.1 * Math.cos(z * 0.067);
}

// Secondary meandering brooks curving east-west across the countryside
const BROOK_PERIOD = 220;
const BROOK_ORIGIN_OFFSET = -78;

export function brookCenterZ(x, cellZ = 0) {
  const baseZ = BROOK_ORIGIN_OFFSET + cellZ * BROOK_PERIOD;
  const phase = cellZ * 1.93;
  return (
    baseZ +
    Math.sin(x * 0.026 + phase) * 14 +
    Math.cos(x * 0.011 - phase) * 16 +
    Math.sin(x * 0.058 + phase) * 2.5
  );
}

export function brookHalfWidth(x, cellZ = 0) {
  return 5.0 + 1.1 * Math.sin(x * 0.041 + cellZ * 2.1);
}

export function brookTangentDzDx(x, cellZ = 0) {
  const phase = cellZ * 1.93;
  return (
    Math.cos(x * 0.026 + phase) * 14 * 0.026 -
    Math.sin(x * 0.011 - phase) * 16 * 0.011 +
    Math.cos(x * 0.058 + phase) * 2.5 * 0.058
  );
}

export function sampleRiverInfo(x, z, out = {}) {
  const distOrigin = Math.hypot(x, z);
  const originSafe = smoothstep(18, 30, distOrigin);

  const cellX = Math.round((x - RIVER_ORIGIN_OFFSET) / RIVER_PERIOD);
  const rcX = mainRiverCenterX(z, cellX);
  const rHalfW = mainRiverHalfWidth(z, cellX);
  const dxMain = Math.abs(x - rcX);
  const mainNorm = dxMain / rHalfW;

  const cellZ = Math.round((z - BROOK_ORIGIN_OFFSET) / BROOK_PERIOD);
  const bcZ = brookCenterZ(x, cellZ);
  const bHalfW = brookHalfWidth(x, cellZ);
  const dzBrook = Math.abs(z - bcZ);
  const brookNorm = dzBrook / bHalfW;

  const mainChannel = (1 - smoothstep(0.68, 1.38, mainNorm)) * originSafe;
  const brookChannel = (1 - smoothstep(0.62, 1.35, brookNorm)) * originSafe;

  // Smooth union prevents sharp C0 creases or pinched islands where brooks join the main river
  const channel = Math.min(1, mainChannel + brookChannel - mainChannel * brookChannel * 0.62);
  const bankMain = (1 - smoothstep(0.85, 2.35, mainNorm)) * originSafe;
  const bankBrook = (1 - smoothstep(0.85, 2.3, brookNorm)) * originSafe;
  const bank = Math.min(1, bankMain + bankBrook - bankMain * bankBrook * 0.65);

  // Broad valley corridor factor in meters so tall hills taper gently down into river & brook valleys
  const wideMain = (1 - smoothstep(14, 52, dxMain)) * originSafe;
  const wideBrook = (1 - smoothstep(14, 50, dzBrook)) * originSafe;
  const valleyCorridor = Math.min(1, wideMain + wideBrook - wideMain * wideBrook * 0.5);

  const depth = Math.min(
    2.25,
    Math.max(mainChannel * 2.15, brookChannel * 1.08) + Math.min(mainChannel, brookChannel) * 0.35
  );

  // Smoothly blend river & brook tangent flow vectors across confluences
  const mSlope = mainRiverTangentDxDz(z, cellX);
  const mLen = Math.hypot(mSlope, 1) || 1;
  const mFlowX = mSlope / mLen;
  const mFlowZ = 1 / mLen;

  const bSlope = brookTangentDzDx(x, cellZ);
  const bLen = Math.hypot(1, bSlope) || 1;
  const bFlowX = 1 / bLen;
  const bFlowZ = bSlope / bLen;

  const wMain = mainChannel * mainChannel + 1e-4;
  const wBrook = brookChannel * brookChannel;
  const rawFx = mFlowX * wMain + bFlowX * wBrook;
  const rawFz = mFlowZ * wMain + bFlowZ * wBrook;
  const fLen = Math.hypot(rawFx, rawFz) || 1;
  const flowX = rawFx / fLen;
  const flowZ = rawFz / fLen;

  out.channel = channel;
  out.bank = bank;
  out.valleyCorridor = valleyCorridor;
  out.depth = depth;
  out.mainNorm = mainNorm;
  out.brookNorm = brookNorm;
  out.cellX = cellX;
  out.riverCenterX = rcX;
  out.riverHalfWidth = rHalfW;
  out.flowX = flowX;
  out.flowZ = flowZ;
  return out;
}

// ---------------------------------------------------------------------------
// Deterministic Bridges over Rivers
// ---------------------------------------------------------------------------
const BRIDGE_Z_SPACING = 56;
const BRIDGE_Z_OFFSET = -8;
const _bridgeCache = new Map();

export function getBridgeSpec(cellX, indexZ) {
  const key = `${cellX},${indexZ}`;
  let spec = _bridgeCache.get(key);
  if (spec) return spec;

  const jitter = (hash2(cellX * 19 + 7, indexZ * 31 + 11) - 0.5) * 14;
  const z = BRIDGE_Z_OFFSET + indexZ * BRIDGE_Z_SPACING + jitter;
  const x = mainRiverCenterX(z, cellX);
  const dxDz = mainRiverTangentDxDz(z, cellX);
  const perpAngle = Math.atan2(-dxDz, 1);
  const halfWidth = mainRiverHalfWidth(z, cellX);
  const halfSpan = halfWidth + 4.8;
  const deckHalfWidth = 2.05;
  const style = Math.abs(cellX + indexZ) % 3 === 1 ? "stone" : "giverny";

  const cosA = Math.cos(perpAngle);
  const sinA = Math.sin(perpAngle);
  const endY1 = baseTerrainHeightAt(x - cosA * halfSpan, z - sinA * halfSpan);
  const endY2 = baseTerrainHeightAt(x + cosA * halfSpan, z + sinA * halfSpan);
  const baseDeckY = Math.max(WATER_LEVEL + 0.55, Math.min(endY1, endY2) + 0.06);
  const archRise = style === "giverny" ? 1.55 : 1.35;

  spec = {
    key,
    cellX,
    indexZ,
    x,
    z,
    angle: perpAngle,
    cosA,
    sinA,
    halfSpan,
    deckHalfWidth,
    baseDeckY,
    archRise,
    style,
  };
  _bridgeCache.set(key, spec);
  return spec;
}

export function getBridgesNear(x, z, radius = 48) {
  const results = [];
  const c0 = Math.floor((x - radius - RIVER_ORIGIN_OFFSET - 42) / RIVER_PERIOD);
  const c1 = Math.ceil((x + radius - RIVER_ORIGIN_OFFSET + 42) / RIVER_PERIOD);
  const i0 = Math.floor((z - radius - BRIDGE_Z_OFFSET - 10) / BRIDGE_Z_SPACING);
  const i1 = Math.ceil((z + radius - BRIDGE_Z_OFFSET + 10) / BRIDGE_Z_SPACING);

  for (let cx = c0; cx <= c1; cx++) {
    for (let iz = i0; iz <= i1; iz++) {
      const spec = getBridgeSpec(cx, iz);
      if (Math.abs(spec.x - x) <= radius + spec.halfSpan && Math.abs(spec.z - z) <= radius + spec.halfSpan) {
        results.push(spec);
      }
    }
  }

  // Also include iconic Japanese footbridges spanning Giverny lilypad ponds!
  const ponds = getPondsNear(x, z, radius + 14);
  for (let i = 0; i < ponds.length; i++) {
    const b = ponds[i].bridge;
    if (b && Math.abs(b.x - x) <= radius + b.halfSpan && Math.abs(b.z - z) <= radius + b.halfSpan) {
      results.push(b);
    }
  }
  return results;
}

export function sampleBridgeSurface(x, z) {
  const cellX = Math.round((x - RIVER_ORIGIN_OFFSET) / RIVER_PERIOD);
  const approxIdx = Math.round((z - BRIDGE_Z_OFFSET) / BRIDGE_Z_SPACING);
  for (let d = -1; d <= 1; d++) {
    const b = getBridgeSpec(cellX, approxIdx + d);
    const dx = x - b.x;
    const dz = z - b.z;
    const u = dx * b.cosA + dz * b.sinA;
    const v = -dx * b.sinA + dz * b.cosA;
    if (Math.abs(u) <= b.halfSpan + 0.6 && Math.abs(v) <= b.deckHalfWidth + 0.15) {
      const t = Math.max(-1, Math.min(1, u / b.halfSpan));
      const arch = Math.cos(t * Math.PI * 0.5);
      const y = b.baseDeckY + b.archRise * arch * arch;
      return { y, bridge: b, u, v, onRailEdge: Math.abs(v) > b.deckHalfWidth - 0.35 };
    }
  }

  // Check Giverny lilypad pond Japanese bridges
  const pCx = Math.floor(x / POND_CELL);
  const pCz = Math.floor(z / POND_CELL);
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const pond = getPondForCell(pCx + dx, pCz + dz);
      if (!pond || !pond.bridge) continue;
      const b = pond.bridge;
      const bdx = x - b.x;
      const bdz = z - b.z;
      if (bdx * bdx + bdz * bdz > (b.halfSpan + 2.5) ** 2) continue;
      const u = bdx * b.cosA + bdz * b.sinA;
      const v = -bdx * b.sinA + bdz * b.cosA;
      if (Math.abs(u) <= b.halfSpan + 0.65 && Math.abs(v) <= b.deckHalfWidth + 0.15) {
        const t = Math.max(-1, Math.min(1, u / b.halfSpan));
        const arch = Math.cos(t * Math.PI * 0.5);
        const y = b.baseDeckY + b.archRise * arch * arch;
        return { y, bridge: b, u, v, onRailEdge: Math.abs(v) > b.deckHalfWidth - 0.35 };
      }
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Deterministic Giverny Lilypad Ponds & Japanese Bridges (Nymphéas Water Gardens)
// ---------------------------------------------------------------------------
const POND_CELL = 112;
const _pondCache = new Map();

export function getPondForCell(px, pz) {
  const key = `${px},${pz}`;
  if (_pondCache.has(key)) return _pondCache.get(key);

  let cx, cz, rx, rz, angle, seed;

  if (px === 0 && pz === 0) {
    // Signature Hero Giverny Water Garden Pond — scenic short walk southwest over the hill,
    // 100% clear of the opening Argenteuil hilltop terrain & skyline!
    cx = -38;
    cz = 22;
    rx = 14.5;
    rz = 9.6;
    angle = 0.34;
    seed = 189901;
  } else if (px === 1 && pz === 0) {
    // Second guaranteed scenic pond east-southeast past the river village
    cx = 96;
    cz = 26;
    rx = 13.4;
    rz = 8.8;
    angle = -0.45;
    seed = 189902;
  } else {
    const h = hash2(px * 59 + 23, pz * 89 + 41);
    if (h < 0.36) {
      _pondCache.set(key, null);
      return null;
    }
    const jx = (hash2(px * 17 + 7, pz * 31 + 13) - 0.5) * 52;
    const jz = (hash2(px * 41 + 19, pz * 23 + 29) - 0.5) * 52;
    cx = (px + 0.5) * POND_CELL + jx;
    cz = (pz + 0.5) * POND_CELL + jz;

    // Keep opening hilltop & iconic Monet sky view behind Camille 100% untouched
    if (Math.hypot(cx, cz) < 42) {
      _pondCache.set(key, null);
      return null;
    }
    if (cz < 10 && cz > -68 && Math.abs(cx) < 38) {
      _pondCache.set(key, null);
      return null;
    }

    // Keep clear of main river & brooks
    const riv = sampleRiverInfo(cx, cz);
    if (riv.channel > 0.02 || riv.bank > 0.42) {
      _pondCache.set(key, null);
      return null;
    }

    // Keep Giverny ponds nestled in gentle meadow valleys rather than atop high mountain peaks
    if (fbm2(cx * 0.0062 + 7.3, cz * 0.0062 - 4.1, 2) > 0.54) {
      _pondCache.set(key, null);
      return null;
    }

    // Keep clear of village hubs
    const hubs = getVillageHubsNear(cx, cz, 26);
    for (let i = 0; i < hubs.length; i++) {
      if (Math.hypot(cx - hubs[i].x, cz - hubs[i].z) < hubs[i].radius + 18) {
        _pondCache.set(key, null);
        return null;
      }
    }

    rx = 11.8 + hash2(px * 71 + 3, pz * 43 + 9) * 4.8;
    rz = 7.6 + hash2(px * 37 + 11, pz * 67 + 5) * 3.0;
    angle = (hash2(px * 97, pz * 53) - 0.5) * Math.PI;
    seed = (Math.abs((px * 83492791) ^ (pz * 297121507)) % 1000000) + 1899;
  }

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const bridgeAngle = angle + Math.PI * 0.5;
  const bCos = Math.cos(bridgeAngle);
  const bSin = Math.sin(bridgeAngle);
  const waistHalf = rz * 0.84;
  const halfSpan = waistHalf + 3.45;
  const baseDeckY = WATER_LEVEL + 0.44;
  const archRise = 1.72;

  const bridge = {
    key: `pond_${key}`,
    pondKey: key,
    x: cx,
    z: cz,
    angle: bridgeAngle,
    cosA: bCos,
    sinA: bSin,
    halfSpan,
    deckHalfWidth: 1.85,
    baseDeckY,
    archRise,
    style: "japanese",
    hasWisteria: true,
  };

  const pond = {
    key,
    px,
    pz,
    x: cx,
    z: cz,
    rx,
    rz,
    angle,
    cosA,
    sinA,
    seed,
    bridge,
  };

  _pondCache.set(key, pond);
  return pond;
}

export function getPondsNear(x, z, searchRadius = 48) {
  const ponds = [];
  const minPx = Math.floor((x - searchRadius - 32) / POND_CELL);
  const maxPx = Math.floor((x + searchRadius + 32) / POND_CELL);
  const minPz = Math.floor((z - searchRadius - 32) / POND_CELL);
  const maxPz = Math.floor((z + searchRadius + 32) / POND_CELL);

  for (let px = minPx; px <= maxPx; px++) {
    for (let pz = minPz; pz <= maxPz; pz++) {
      const pond = getPondForCell(px, pz);
      if (pond && Math.hypot(pond.x - x, pond.z - z) <= searchRadius + pond.rx + 18) {
        ponds.push(pond);
      }
    }
  }
  return ponds;
}

export function samplePondInfo(x, z, out = {}) {
  let maxBasin = 0;
  let maxBank = 0;
  let maxWide = 0;
  let maxDepth = 0;
  let nearestPond = null;

  const pCx = Math.floor(x / POND_CELL);
  const pCz = Math.floor(z / POND_CELL);

  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const pond = getPondForCell(pCx + dx, pCz + dz);
      if (!pond) continue;
      const ddx = x - pond.x;
      const ddz = z - pond.z;
      const maxR = pond.rx * 4.1;
      if (ddx * ddx + ddz * ddz > maxR * maxR) continue;

      const u = ddx * pond.cosA + ddz * pond.sinA;
      const v = -ddx * pond.sinA + ddz * pond.cosA;

      // Gentle Giverny pond waist right under the Japanese bridge + organic shoreline lobes
      const waist = 1.0 - 0.16 * Math.exp(-Math.pow(u / (pond.rx * 0.44), 2));
      const theta = Math.atan2(v, u);
      const lobe =
        1.0 +
        0.075 * Math.sin(theta * 3 + pond.seed * 0.01) +
        0.045 * Math.cos(theta * 5 - pond.seed * 0.007);

      const normDist = Math.hypot(u / (pond.rx * lobe), v / (pond.rz * waist * lobe));
      const basin = 1 - smoothstep(0.64, 1.03, normDist);
      const bank = 1 - smoothstep(0.92, 1.78, normDist);
      const wide = 1 - smoothstep(1.0, 3.65, normDist);

      if (basin > maxBasin) maxBasin = basin;
      if (bank > maxBank) {
        maxBank = bank;
        nearestPond = pond;
      }
      if (wide > maxWide) maxWide = wide;
      const depth = basin * 1.22;
      if (depth > maxDepth) maxDepth = depth;
    }
  }

  out.basin = maxBasin;
  out.bank = maxBank;
  out.wide = maxWide;
  out.depth = maxDepth;
  out.pond = nearestPond;
  return out;
}

// ---------------------------------------------------------------------------
// Deterministic Village Hubs (Argenteuil / Vétheuil / Giverny French Hamlets)
// ---------------------------------------------------------------------------
const VILLAGE_CELL = 96;
const _villageCache = new Map();

export function getVillageHubForCell(vx, vz) {
  const key = `${vx},${vz}`;
  if (_villageCache.has(key)) return _villageCache.get(key);

  let cx, cz, radius, hasChurch, seed;

  // Scenic French hamlets nestled on distant rolling hills (clear of Monet's opening hilltop crest!)
  if (vx === 0 && vz === 0) {
    cx = 76;
    cz = -8;
    radius = 30;
    hasChurch = true;
    seed = 187511;
  } else if (vx === -1 && vz === -1) {
    cx = -70;
    cz = -56;
    radius = 28;
    hasChurch = true;
    seed = 187522;
  } else {
    const h = hash2(vx * 43 + 17, vz * 71 + 29);
    if (h < 0.42) {
      _villageCache.set(key, null);
      return null;
    }
    const jx = (hash2(vx * 13 + 3, vz * 29 + 5) - 0.5) * 44;
    const jz = (hash2(vx * 37 + 11, vz * 17 + 19) - 0.5) * 44;
    cx = (vx + 0.5) * VILLAGE_CELL + jx;
    cz = (vz + 0.5) * VILLAGE_CELL + jz;

    // Keep the iconic opening hilltop & distant skyline behind Camille spacious and pure
    if (Math.hypot(cx, cz) < 56) {
      _villageCache.set(key, null);
      return null;
    }
    if (cz < 10 && cz > -84 && Math.abs(cx) < 48) {
      _villageCache.set(key, null);
      return null;
    }
    const riv = sampleRiverInfo(cx, cz);
    if (riv.channel > 0.05 || riv.bank > 0.55) {
      cx += cx >= riv.riverCenterX ? 24 : -24;
    }
    const riv2 = sampleRiverInfo(cx, cz);
    if (riv2.channel > 0.05) {
      _villageCache.set(key, null);
      return null;
    }
    radius = 24 + hash2(vx * 53, vz * 61) * 10;
    hasChurch = hash2(vx * 83, vz * 97) > 0.5;
    seed = (Math.abs((vx * 73856093) ^ (vz * 19349663)) % 1000000) + 100;
  }

  const rand = seededRand(seed);
  const houses = [];
  const laneAngle = (rand() - 0.5) * Math.PI;
  const cosL = Math.cos(laneAngle);
  const sinL = Math.sin(laneAngle);
  const houseCount = 4 + Math.floor(rand() * 4);

  for (let i = 0; i < houseCount; i++) {
    const isChurch = hasChurch && i === 0;
    const along = (i - (houseCount - 1) * 0.5) * 11.4 + (rand() - 0.5) * 2.4;
    const side = i % 2 === 0 ? 1 : -1;
    const across = isChurch ? 9.8 : side * (7.2 + rand() * 3.8);
    const hx = cx + cosL * along - sinL * across;
    const hz = cz + sinL * along + cosL * across;

    const rInfo = sampleRiverInfo(hx, hz);
    if (rInfo.channel > 0.03 || rInfo.bank > 0.58 || Math.hypot(hx, hz) < 32) continue;

    // Generous, true-to-life grand French Normandy / Giverny house scale!
    const scale = isChurch ? 4.85 : 3.45 + rand() * 1.15;
    const houseRadius = scale * 1.08;

    // Ensure no overlapping houses in the hamlet
    let overlaps = false;
    for (let j = 0; j < houses.length; j++) {
      const other = houses[j];
      const minSep = houseRadius + other.radius + 1.6;
      if (Math.hypot(hx - other.x, hz - other.z) < minSep) {
        overlaps = true;
        break;
      }
    }
    if (overlaps) continue;

    const angle = laneAngle + (side > 0 ? Math.PI : 0) + (rand() - 0.5) * 0.22;
    const plasterIdx = Math.floor(rand() * 6);
    const roofIdx = Math.floor(rand() * 5);
    const shutterIdx = Math.floor(rand() * 4);
    const stories = isChurch ? 2 : rand() > 0.25 ? 2 : 1;
    houses.push({
      x: hx,
      z: hz,
      angle,
      scale,
      isChurch,
      plasterIdx,
      roofIdx,
      shutterIdx,
      stories,
      hasTimbering: !isChurch && rand() < 0.48,
      hasDormers: !isChurch && rand() < 0.72,
      hasBalcony: !isChurch && stories === 2 && rand() < 0.65,
      hasRoseTrellis: !isChurch && rand() < 0.75,
      radius: houseRadius,
    });
  }

  const hub = { key, x: cx, z: cz, radius, laneAngle, houses, seed };
  _villageCache.set(key, hub);
  return hub;
}

export function getVillageHubsNear(x, z, searchRadius = 40) {
  const hubs = [];
  const minVx = Math.floor((x - searchRadius - 30) / VILLAGE_CELL);
  const maxVx = Math.floor((x + searchRadius + 30) / VILLAGE_CELL);
  const minVz = Math.floor((z - searchRadius - 30) / VILLAGE_CELL);
  const maxVz = Math.floor((z + searchRadius + 30) / VILLAGE_CELL);

  for (let vx = minVx; vx <= maxVx; vx++) {
    for (let vz = minVz; vz <= maxVz; vz++) {
      const hub = getVillageHubForCell(vx, vz);
      if (hub && Math.hypot(hub.x - x, hub.z - z) <= searchRadius + hub.radius + 16) {
        hubs.push(hub);
      }
    }
  }
  return hubs;
}

// ---------------------------------------------------------------------------
// Unified Terrain Height — Preserves Exact Original Monet Argenteuil Hillside
// & Extends Its Exact Undulating Impressionist Style Across the Endless Valley
// ---------------------------------------------------------------------------
const _rivScratch = {};
const _pondScratch = {};

export function baseTerrainHeightAt(x, z) {
  // 1. EXACT original Monet hillside formula from hillsideTerrain.js!
  const crest = Math.exp(-Math.pow((z - 0.05) * 0.22, 2)) * 1.22;
  const frontSlope = -Math.max(0, z - 0.35) * 0.21;
  const backSlope = -Math.max(0, -z - 0.45) * 0.25;
  const roll =
    Math.sin(x * 0.14 + 0.5) * 0.24 +
    Math.cos(x * 0.08 - z * 0.1) * 0.28 +
    Math.sin(x * 0.36 + z * 0.31) * 0.06;
  const dist = Math.hypot(x, z);
  const near = crest + frontSlope + backSlope + roll * 0.42 - 0.68;
  if (dist < 6) return near;

  // 2. Original Argenteuil countryside rolling ridges & knolls (exact hillsideTerrain.js rhythm!)
  const ridges =
    Math.sin(x * 0.18 + z * 0.12) * 0.91 +
    Math.cos(z * 0.26 - x * 0.09) * 0.64 +
    Math.sin(x * 0.07 - z * 0.09) * 1.12 +
    roll;
  const knolls =
    Math.sin(dist * 0.43 + Math.cos(z * 0.35)) * 0.41 +
    Math.sin(x * 0.45 - z * 0.36) * 0.22;
  // Rolling Normandy hills beyond the immediate hillside crest (faithful to original hilly terrain!)
  const hillRise =
    smoothstep(28, 60, dist) *
    (1.45 +
      1.85 * Math.sin(x * 0.055 + z * 0.045) +
      1.55 * Math.cos(x * 0.038 - z * 0.062) +
      1.15 * Math.sin(x * 0.11 - z * 0.085));
  const baseMeadow = ridges + knolls - 1.42;

  // 3. Large, sweeping high Normandy hills across the countryside (smooth walkable slopes tapering into river valleys)
  const farBlend = smoothstep(20, 66, dist);
  const openingSkyMask =
    1 - (1 - smoothstep(16, 48, Math.abs(x))) * (1 - smoothstep(-6, -70, z)) * smoothstep(-84, -48, z);
  const macroNoise = fbm2(x * 0.0068 + 7.3, z * 0.0068 - 4.1, 2);
  const ridgeNoise = fbm2(x * 0.0125 - 12.4, z * 0.0125 + 8.7, 2);
  const highHill = Math.pow(Math.max(0, (macroNoise - 0.24) / 0.56), 1.18) * 21.0;
  const rollingSwell = (ridgeNoise - 0.36) * 9.5 + Math.sin(x * 0.017 + z * 0.012) * 3.0;
  const macroHills = (highHill + rollingSwell) * farBlend * (0.32 + 0.68 * openingSkyMask);

  sampleRiverInfo(x, z, _rivScratch);
  samplePondInfo(x, z, _pondScratch);
  const valleyFlatten = Math.max(_rivScratch.valleyCorridor || 0, _pondScratch.wide || 0);
  const hillScale = 1 - valleyFlatten * 0.96;

  const extendedCountryside = baseMeadow + (hillRise + macroHills) * hillScale;

  let h = THREE.MathUtils.lerp(near, extendedCountryside, smoothstep(6, 22, dist));

  // Keep dry valleys & meadow troughs smoothly above the water table so rivers and ponds
  // always carve into natural valley basins rather than floating above dry -4m pits.
  const dryFloor = WATER_LEVEL + 0.24 + roll * 0.12;
  const floorDelta = h - dryFloor;
  const floorSoftness = 0.72;
  h = dryFloor + 0.5 * (floorDelta + Math.sqrt(floorDelta * floorDelta + floorSoftness * floorSoftness));

  // 4. Carve winding Seine river & tributary brooks gracefully into the low valley troughs
  if (_rivScratch.bank > 0.001) {
    const valleyFloor = WATER_LEVEL + 0.68 + roll * 0.32;
    h = h + (valleyFloor - h) * smoothstep(0.0, 0.86, _rivScratch.bank);
  }
  if (_rivScratch.channel > 0.001) {
    const bedTarget = WATER_LEVEL - _rivScratch.depth;
    h = h + (bedTarget - h) * smoothstep(0.0, 0.92, _rivScratch.channel);
  }

  // 5. Carve sheltered Giverny Lilypad Pond basins & gentle garden banks
  if (_pondScratch.bank > 0.001) {
    const gardenFloor = WATER_LEVEL + 0.48 + roll * 0.14;
    h = h + (gardenFloor - h) * smoothstep(0.0, 0.82, _pondScratch.bank);
  }
  if (_pondScratch.basin > 0.001) {
    const pondBed = WATER_LEVEL - _pondScratch.depth;
    h = h + (pondBed - h) * smoothstep(0.0, 0.9, _pondScratch.basin);
  }

  return h;
}

export function sampleWaterMask(x, z) {
  sampleRiverInfo(x, z, _rivScratch);
  samplePondInfo(x, z, _pondScratch);
  return Math.max(_rivScratch.channel, _pondScratch.basin);
}

export function groundHeightAt(x, z) {
  return baseTerrainHeightAt(x, z);
}

export function walkableHeightAt(x, z) {
  const terrainY = baseTerrainHeightAt(x, z);
  const wMask = sampleWaterMask(x, z);
  const trueWaterDepth = wMask > 0.08 ? Math.max(0, WATER_LEVEL - terrainY) : 0;
  const bridge = sampleBridgeSurface(x, z);
  if (bridge && bridge.y > terrainY) {
    return {
      y: bridge.y,
      terrainY,
      onBridge: true,
      bridgeStyle: bridge.bridge.style,
      waterDepth: trueWaterDepth,
    };
  }
  return {
    y: terrainY,
    terrainY,
    onBridge: false,
    bridgeStyle: null,
    waterDepth: trueWaterDepth,
  };
}

export function sampleSurfaceNormal(x, z, out = new THREE.Vector3()) {
  const eps = 0.28;
  const hL = walkableHeightAt(x - eps, z).y;
  const hR = walkableHeightAt(x + eps, z).y;
  const hD = walkableHeightAt(x, z - eps).y;
  const hU = walkableHeightAt(x, z + eps).y;
  out.set(hL - hR, 2 * eps, hD - hU).normalize();
  return out;
}

export function sampleBiome(x, z, out = {}) {
  const distOrigin = Math.hypot(x, z);
  const riv = sampleRiverInfo(x, z, {});
  const pond = samplePondInfo(x, z, {});
  const y = baseTerrainHeightAt(x, z);

  const fNoise = fbm2(x * 0.015 + 31.7, z * 0.015 - 19.4, 3);
  const forestWeight =
    smoothstep(0.46, 0.67, fNoise) *
    smoothstep(24, 42, distOrigin) *
    (1 - smoothstep(0.12, 0.55, riv.channel)) *
    (1 - smoothstep(0.05, 0.55, pond.bank));

  let villageWeight = 0;
  const hubs = getVillageHubsNear(x, z, 34);
  for (let i = 0; i < hubs.length; i++) {
    const d = Math.hypot(x - hubs[i].x, z - hubs[i].z);
    const w = 1 - smoothstep(hubs[i].radius * 0.65, hubs[i].radius * 1.45, d);
    if (w > villageWeight) villageWeight = w;
  }

  const meadowWeight = Math.max(0, 1 - forestWeight * 0.85 - riv.channel - pond.basin);

  let label = "Argenteuil Meadow";
  if (distOrigin < 14) {
    label = "Argenteuil Hillside";
  } else if (pond.basin > 0.25) {
    label = "Giverny Lily Pond";
  } else if (pond.bank > 0.35) {
    label = "Giverny Water Garden";
  } else if (riv.channel > 0.35) {
    label = "Seine River";
  } else if (riv.bank > 0.45) {
    label = "Willow Riverbank";
  } else if (villageWeight > 0.35) {
    label = "Vétheuil Hamlet";
  } else if (forestWeight > 0.48) {
    label = "Poplar & Oak Woods";
  } else if (y > 1.2) {
    label = "Sunlit Ridge";
  }

  out.forest = forestWeight * (1 - villageWeight * 0.88);
  out.meadow = meadowWeight;
  out.village = villageWeight;
  out.river = riv.channel;
  out.bank = riv.bank;
  out.pond = pond.basin;
  out.pondBank = pond.bank;
  out.height = y;
  out.label = label;
  return out;
}
