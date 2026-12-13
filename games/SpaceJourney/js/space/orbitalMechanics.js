import { samplePlanetTerrain } from "./prng.js";
import { getBodyStateAtTime } from "./solarSystem.js";
const DEFAULT_SHIP_CONFIG = {
  name: "SIROCCO-IX",
  hull: "interceptor",
  engine: "methalox",
  wings: "bent_foils",
  gear: "quad_struts",
  utility: "weapons_array",
  finish: "gunmetal_interceptor"
};
const HULL_STATS = {
  interceptor: { dryMass: 24, fuelCap: 72, drag: 0.72, heat: 90, rcs: 1.42 },
  vanguard: { dryMass: 24, fuelCap: 72, drag: 0.75, heat: 86, rcs: 1.25 },
  meridian: { dryMass: 32, fuelCap: 105, drag: 1, heat: 78, rcs: 1 },
  atlas: { dryMass: 46, fuelCap: 145, drag: 1.28, heat: 94, rcs: 0.85 }
};
const ENGINE_STATS = {
  methalox: { mass: 7.5, thrustKN: 12500, isp: 720, core: "#dff8ff", outer: "#26b8ff" },
  nerva: { mass: 11, thrustKN: 8800, isp: 1620, core: "#fff3d6", outer: "#ff9640" },
  vasimr: { mass: 9, thrustKN: 6400, isp: 3600, core: "#d9ffff", outer: "#22c8ff" }
};
const WING_STATS = {
  bent_foils: { mass: 4.5, dragMult: 0.84, heatBonus: 10, rcsBonus: 0.28 },
  delta: { mass: 4.5, dragMult: 0.86, heatBonus: 10, rcsBonus: 0.15 },
  shroud: { mass: 2.2, dragMult: 0.68, heatBonus: 4, rcsBonus: 0.05 },
  swept: { mass: 5.4, dragMult: 0.94, heatBonus: 6, rcsBonus: 0.28 }
};
const GEAR_STATS = {
  quad_struts: { mass: 2.4, rcsPenalty: 0 },
  hydraulic_skids: { mass: 3.6, rcsPenalty: 0.04 },
  crater_legs: { mass: 4.4, rcsPenalty: 0.08 }
};
const UTILITY_STATS = {
  weapons_array: { mass: 1.8, fuelBonus: 0, heatBonus: 4, ispBonus: 40 },
  solar_wings: { mass: 1.8, fuelBonus: 0, heatBonus: 0, ispBonus: 40 },
  deep_dish: { mass: 2, fuelBonus: 0, heatBonus: 2, ispBonus: 20 },
  radiators: { mass: 2.6, fuelBonus: 0, heatBonus: 16, ispBonus: 55 },
  aux_tanks: { mass: 3.4, fuelBonus: 48, heatBonus: 0, ispBonus: 0 }
};
const FINISH_PALETTES = {
  gunmetal_interceptor: {
    label: "Gunmetal Armor",
    primaryHex: "#747e8c",
    secondaryHex: "#313844",
    accentHex: "#ff6818",
    metalness: 0.62,
    roughness: 0.35,
    clearcoat: 0.28
  },
  ceramic_white: {
    label: "Ceramic Thermal",
    primaryHex: "#dde2e8",
    secondaryHex: "#252a32",
    accentHex: "#d97724",
    metalness: 0.18,
    roughness: 0.44,
    clearcoat: 0.35
  },
  brushed_titanium: {
    label: "Brushed Titanium",
    primaryHex: "#9da7b3",
    secondaryHex: "#3c434d",
    accentHex: "#5ca9e6",
    metalness: 0.86,
    roughness: 0.28,
    clearcoat: 0.15
  },
  gold_foil: {
    label: "Kapton Gold MLI",
    primaryHex: "#cfa144",
    secondaryHex: "#26282e",
    accentHex: "#e6e8ec",
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.4
  },
  obsidian_stealth: {
    label: "Obsidian Carbon",
    primaryHex: "#282d36",
    secondaryHex: "#15181e",
    accentHex: "#e05a33",
    metalness: 0.42,
    roughness: 0.52,
    clearcoat: 0.25
  },
  orbital_orange: {
    label: "Flight Test Orange",
    primaryHex: "#c85a27",
    secondaryHex: "#d8dce2",
    accentHex: "#1e242c",
    metalness: 0.24,
    roughness: 0.38,
    clearcoat: 0.45
  }
};
function computeShipSpecs(config) {
  const hull = HULL_STATS[config.hull] ?? HULL_STATS.interceptor;
  const engine = ENGINE_STATS[config.engine] ?? ENGINE_STATS.methalox;
  const wings = WING_STATS[config.wings] ?? WING_STATS.bent_foils;
  const gear = GEAR_STATS[config.gear] ?? GEAR_STATS.quad_struts;
  const utility = UTILITY_STATS[config.utility] ?? UTILITY_STATS.weapons_array;
  const dryMassTons = hull.dryMass + engine.mass + wings.mass + gear.mass + utility.mass;
  const fuelCapacityTons = hull.fuelCap + utility.fuelBonus;
  const wetMassTons = dryMassTons + fuelCapacityTons;
  const ispSeconds = engine.isp + utility.ispBonus;
  const g0 = 9.80665;
  const totalDeltaVMs = ispSeconds * g0 * Math.log(wetMassTons / dryMassTons);
  const surfaceTWR = engine.thrustKN / (wetMassTons * g0);
  return {
    dryMassTons: Number(dryMassTons.toFixed(1)),
    fuelCapacityTons: Number(fuelCapacityTons.toFixed(1)),
    maxThrustKN: engine.thrustKN,
    ispSeconds,
    totalDeltaVMs: Math.round(totalDeltaVMs),
    surfaceTWR: Number(surfaceTWR.toFixed(2)),
    dragCoefficient: Number((hull.drag * wings.dragMult).toFixed(2)),
    heatTolerance: Math.min(100, hull.heat + wings.heatBonus + utility.heatBonus),
    rcsTorque: Number(Math.max(0.5, hull.rcs + wings.rcsBonus - gear.rcsPenalty).toFixed(2)),
    plumeColorCore: engine.core,
    plumeColorOuter: engine.outer
  };
}
function vecLen(v) {
  return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}
function vecSub(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function vecAdd(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function vecScale(v, s) {
  return [v[0] * s, v[1] * s, v[2] * s];
}
function vecDot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function vecCross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}
function vecNorm(v) {
  const len = vecLen(v);
  if (len < 1e-12) return [0, 1, 0];
  return [v[0] / len, v[1] / len, v[2] / len];
}
function findDominantBody(shipPos, system, simTimeS) {
  let bestMoon = null;
  let bestPlanet = null;
  let nearestAny = null;
  for (const planet of system.planets) {
    const state = getBodyStateAtTime(planet, system.planets, simTimeS);
    const d = vecLen(vecSub(shipPos, state.position));
    const entry = { body: planet, bodyPos: state.position, bodyVel: state.velocity, distanceKm: d };
    if (!nearestAny || d < nearestAny.distanceKm) {
      nearestAny = entry;
    }
    if (d <= planet.soiRadius) {
      if (planet.parentId) {
        if (!bestMoon || d < bestMoon.distanceKm) bestMoon = entry;
      } else {
        if (!bestPlanet || d < bestPlanet.distanceKm) bestPlanet = entry;
      }
    }
  }
  return bestMoon || bestPlanet || nearestAny;
}
function computeOrbitalElements(relPosKm, relVelKmS, muKm3S2, bodyRadiusKm) {
  const r = Math.max(1e-6, vecLen(relPosKm));
  const v = vecLen(relVelKmS);
  const v2 = v * v;
  const energy = 0.5 * v2 - muKm3S2 / r;
  const h = vecCross(relPosKm, relVelKmS);
  const hMag = vecLen(h);
  const vCrossH = vecCross(relVelKmS, h);
  const eVec = [
    vCrossH[0] / muKm3S2 - relPosKm[0] / r,
    vCrossH[1] / muKm3S2 - relPosKm[1] / r,
    vCrossH[2] / muKm3S2 - relPosKm[2] / r
  ];
  const e = vecLen(eVec);
  const isEscaping = energy >= 0 || e >= 0.999;
  const semiMajorAxisKm = Math.abs(energy) > 1e-9 ? -muKm3S2 / (2 * energy) : 1e9;
  const p = hMag * hMag / muKm3S2;
  const periapsisRadius = p / (1 + e);
  const apoapsisRadius = isEscaping ? Infinity : p / Math.max(1e-5, 1 - e);
  const periapsisKm = periapsisRadius - bodyRadiusKm;
  const apoapsisKm = isEscaping ? Infinity : apoapsisRadius - bodyRadiusKm;
  const orbitalPeriodS = !isEscaping && semiMajorAxisKm > 0 ? 2 * Math.PI * Math.sqrt(semiMajorAxisKm * semiMajorAxisKm * semiMajorAxisKm / muKm3S2) : Infinity;
  const escapeSpeedMs = Math.sqrt(2 * muKm3S2 / r) * 1e3;
  const circularSpeedMs = Math.sqrt(muKm3S2 / r) * 1e3;
  return {
    semiMajorAxisKm,
    eccentricity: e,
    apoapsisKm,
    periapsisKm,
    orbitalPeriodS,
    speedMs: v * 1e3,
    escapeSpeedMs,
    circularSpeedMs,
    isEscaping
  };
}
function sampleOrbitTrajectory(relPosKm, relVelKmS, muKm3S2, segments = 96) {
  const r = vecLen(relPosKm);
  if (r < 1e-4) return [];
  const h = vecCross(relPosKm, relVelKmS);
  const hMag = vecLen(h);
  if (hMag < 1e-6) return [];
  const vCrossH = vecCross(relVelKmS, h);
  const eVec = [
    vCrossH[0] / muKm3S2 - relPosKm[0] / r,
    vCrossH[1] / muKm3S2 - relPosKm[1] / r,
    vCrossH[2] / muKm3S2 - relPosKm[2] / r
  ];
  const e = vecLen(eVec);
  const p = hMag * hMag / muKm3S2;
  const P = e > 1e-4 ? vecNorm(eVec) : vecNorm(relPosKm);
  const W = vecNorm(h);
  const Q = vecNorm(vecCross(W, P));
  const points = [];
  if (e < 0.98) {
    for (let i = 0; i <= segments; i++) {
      const nu = i / segments * Math.PI * 2;
      const rad = p / (1 + e * Math.cos(nu));
      const c = Math.cos(nu) * rad;
      const s = Math.sin(nu) * rad;
      points.push([
        P[0] * c + Q[0] * s,
        P[1] * c + Q[1] * s,
        P[2] * c + Q[2] * s
      ]);
    }
  } else {
    const cosNu0 = Math.max(-1, Math.min(1, vecDot(vecNorm(relPosKm), P)));
    const sinNu0 = vecDot(vecNorm(relPosKm), Q);
    const nu0 = Math.atan2(sinNu0, cosNu0);
    const maxAsymp = Math.acos(-1 / Math.max(1.001, e)) - 0.14;
    const minNu = Math.max(-maxAsymp, nu0 - 1.3);
    const maxNu = Math.min(maxAsymp, nu0 + 1.3);
    for (let i = 0; i <= segments; i++) {
      const nu = minNu + i / segments * (maxNu - minNu);
      const denom = 1 + e * Math.cos(nu);
      if (denom <= 0.05) continue;
      const rad = Math.min(p / denom, r * 6);
      const c = Math.cos(nu) * rad;
      const s = Math.sin(nu) * rad;
      points.push([
        P[0] * c + Q[0] * s,
        P[1] * c + Q[1] * s,
        P[2] * c + Q[2] * s
      ]);
    }
  }
  return points;
}
function computeAtmosphericPressure(planet, altitudeKm) {
  if (!planet.atmosphere.enabled || altitudeKm >= planet.atmosphere.height) return 0;
  const h = Math.max(0, altitudeKm);
  const raw = planet.atmosphere.surfacePressureAtm * Math.exp(-h / Math.max(0.5, planet.atmosphere.scaleHeight));
  const topFade = Math.max(0, Math.min(1, (planet.atmosphere.height - h) / (planet.atmosphere.height * 0.18)));
  return raw * topFade;
}
function getSurfaceRadiusKm(planet, localDir, detailOctaves = 6) {
  const sample = samplePlanetTerrain(localDir, planet.terrain, detailOctaves);
  return planet.radius + sample.elevationKm;
}
function computeSurfaceNormalAndSlope(planet, localDir) {
  const up = vecNorm(localDir);
  const ref = Math.abs(up[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const t1 = vecNorm(vecCross(ref, up));
  const t2 = vecCross(up, t1);
  const eps = Math.min(0.00018, 0.008 / planet.radius);
  const r0 = getSurfaceRadiusKm(planet, up, 7);
  const dir1 = vecNorm(vecAdd(up, vecScale(t1, eps)));
  const dir2 = vecNorm(vecAdd(up, vecScale(t2, eps)));
  const r1 = getSurfaceRadiusKm(planet, dir1, 7);
  const r2 = getSurfaceRadiusKm(planet, dir2, 7);
  const p0 = vecScale(up, r0);
  const p1 = vecScale(dir1, r1);
  const p2 = vecScale(dir2, r2);
  const e1 = vecSub(p1, p0);
  const e2 = vecSub(p2, p0);
  let normal = vecNorm(vecCross(e1, e2));
  if (vecDot(normal, up) < 0) {
    normal = vecScale(normal, -1);
  }
  const cosSlope = Math.max(-1, Math.min(1, vecDot(normal, up)));
  const slopeDeg = Math.acos(cosSlope) * 180 / Math.PI;
  return { normal, slopeDeg, surfaceRadiusKm: r0 };
}
function computeGravityAccelKmS2(shipPos, dominantBody, dominantBodyPos, starMu) {
  const toBody = vecSub(dominantBodyPos, shipPos);
  const r = Math.max(dominantBody.radius * 0.5, vecLen(toBody));
  const aMag = dominantBody.mu / (r * r * r);
  let ax = toBody[0] * aMag;
  let ay = toBody[1] * aMag;
  let az = toBody[2] * aMag;
  const distToBody = vecLen(toBody);
  if (distToBody > dominantBody.soiRadius) {
    const rStar = Math.max(5e3, vecLen(shipPos));
    const sMag = starMu / (rStar * rStar * rStar);
    ax -= shipPos[0] * sMag;
    ay -= shipPos[1] * sMag;
    az -= shipPos[2] * sMag;
  }
  return [ax, ay, az];
}
function computeAntiGravityAccelKmS2(relPosKm, relVelKmS, dominantBody, terrainAltKm, throttle, autopilotActive) {
  const r = Math.max(dominantBody.radius * 0.5, vecLen(relPosKm));
  const localUp = vecNorm(relPosKm);
  const gPlanetKmS2 = dominantBody.mu / (r * r);
  const vRadial = vecDot(relVelKmS, localUp);
  const horizVel = vecSub(relVelKmS, vecScale(localUp, vRadial));
  const vHoriz = vecLen(horizVel);
  const centrifugalKmS2 = vHoriz * vHoriz / r;
  const netWeightKmS2 = Math.max(0, gPlanetKmS2 - centrifugalKmS2);
  const altFade = Math.max(0, Math.min(1, 1 - (terrainAltKm - 140) / 80));
  const liftMag = netWeightKmS2 * altFade;
  let vertDamp = 0;
  let horizDamp = [0, 0, 0];
  if (!autopilotActive && terrainAltKm < 45 && throttle < 0.04) {
    vertDamp = Math.max(-0.14, Math.min(0.14, -vRadial * 2.6));
    if (vHoriz > 5e-4 && vHoriz < 0.16) {
      horizDamp = vecScale(horizVel, -0.95);
    }
  }
  return vecAdd(vecScale(localUp, liftMag + vertDamp), horizDamp);
}
function classifyFlightPhase(isLanded, terrainAltKm, planet, orbital, distToBodyKm, hyperSpeedActive = false) {
  if (hyperSpeedActive) return "hyperdrive";
  if (isLanded) return "landed";
  if (distToBodyKm > planet.soiRadius) return "deep_space";
  if (terrainAltKm < 12) return "descent";
  if (planet.atmosphere.enabled && terrainAltKm < planet.atmosphere.height) return "atmosphere";
  if (!orbital.isEscaping && orbital.periapsisKm > 0) return "orbit";
  return "orbit";
}
function canEngageHyperdrive(isLanded, terrainAltKm) {
  return !isLanded && terrainAltKm >= 4;
}
function computeHyperSpeedKmS(hyperFactor, nearestSurfaceDistKm) {
  const f = Math.max(0, Math.min(1, hyperFactor));
  if (f <= 1e-3) return 0;
  const maxDeepSpaceKmS = 10e3;
  const baseSpeed = Math.pow(f, 2.4) * maxDeepSpaceKmS;
  const wellScale = Math.max(0.06, Math.min(1, nearestSurfaceDistKm / 14e3));
  return baseSpeed * wellScale;
}
function computeHyperdriveVisualParams(hyperFactor, jumpBurst) {
  const f = Math.max(0, Math.min(1, hyperFactor));
  const b = Math.max(0, Math.min(1.2, jumpBurst));
  const bClamped = Math.min(1, b);
  const shockwaveProgress = 1 - bClamped;
  const shockwaveOpacity = bClamped > 0.02 ? Math.sin(bClamped * Math.PI) * 0.92 + bClamped * 0.25 : 0;
  return {
    targetFovDeg: 56 + Math.pow(f, 1.15) * 16 + bClamped * 5,
    spearLengthScale: Math.pow(f, 1.45) * 0.6 + bClamped * 0.4,
    tunnelOpacity: Math.min(1, Math.pow(f, 1.1) * 0.55 + bClamped * 0.25),
    bowShockOpacity: Math.min(1, Math.pow(f, 0.9) * 0.5 + bClamped * 0.3),
    shockwaveProgress,
    shockwaveOpacity: Math.min(0.95, shockwaveOpacity * 0.75)
  };
}
function computeCircularOrbitSpawn(planet, allPlanets, simTimeS, altitudeFraction = 0.36) {
  const bodyState = getBodyStateAtTime(planet, allPlanets, simTimeS);
  const orbitR = planet.radius * (1 + altitudeFraction);
  const toStar = vecNorm(vecScale(bodyState.position, -1));
  const worldUp = [0, 1, 0];
  const side = vecNorm(vecCross(worldUp, toStar));
  const radialDir = vecNorm([
    toStar[0] * 0.62 + side[0] * 0.72 + 0,
    0.26,
    toStar[2] * 0.62 + side[2] * 0.72
  ]);
  const progradeDir = vecNorm(vecCross([0, 1, 0], radialDir));
  const vCirc = Math.sqrt(planet.mu / orbitR);
  const position = vecAdd(bodyState.position, vecScale(radialDir, orbitR));
  const velocity = vecAdd(bodyState.velocity, vecScale(progradeDir, vCirc));
  return {
    position,
    velocity,
    forward: progradeDir,
    up: radialDir
  };
}
// Overlook spawn: circles the planet on the day/night border (low star-phase angle) at 4 radii,
// aimed slightly toward the nearest neighbouring planet so distant worlds stay in frame.
function computeOverlookSpawn(planet, allPlanets, simTimeS) {
  const bodyState = getBodyStateAtTime(planet, allPlanets, simTimeS);
  const toStar = vecNorm(vecScale(bodyState.position, -1));
  const side = vecNorm(vecCross([0, 1, 0], toStar));
  const viewDir = vecNorm([
    toStar[0] * 0.15 + side[0] * 0.99,
    toStar[1] * 0.15 + side[1] * 0.99,
    toStar[2] * 0.15 + side[2] * 0.99
  ]);
  const orbitR = planet.radius * 4;
  const position = vecAdd(bodyState.position, vecScale(viewDir, orbitR));
  let other = null;
  let bestD = Infinity;
  for (const p of allPlanets) {
    if (p.id === planet.id || p.category !== "planet") continue;
    const d = vecLen(vecSub(getBodyStateAtTime(p, allPlanets, simTimeS).position, bodyState.position));
    if (d < bestD) {
      bestD = d;
      other = p;
    }
  }
  const dirHero = vecNorm(vecSub(bodyState.position, position));
  let forward = dirHero;
  if (other) {
    const otherPos = getBodyStateAtTime(other, allPlanets, simTimeS).position;
    const dirOther = vecNorm(vecSub(otherPos, position));
    forward = vecNorm(vecAdd(vecScale(dirHero, 0.72), vecScale(dirOther, 0.28)));
  }
  const prograde = vecNorm(vecCross([0, 1, 0], viewDir));
  const vCirc = Math.sqrt(planet.mu / orbitR);
  const velocity = vecAdd(bodyState.velocity, vecScale(prograde, vCirc));
  const worldUp = [0, 1, 0];
  const up = vecNorm(vecSub(worldUp, vecScale(forward, vecDot(worldUp, forward))));
  return { position, velocity, forward, up, secondaryId: other ? other.id : null };
}
function computeStarOrbitSpawn(star) {
  const orbitR = star.safeOrbitRadius;
  const elevRad = star.isBlackHole ? 0.31 : star.isPulsar ? 0.28 : 0.2;
  const cosE = Math.cos(elevRad);
  const sinE = Math.sin(elevRad);
  const radialDir = vecNorm([cosE * 0.85, sinE, cosE * 0.52]);
  const progradeDir = vecNorm(vecCross([0, 1, 0], radialDir));
  const vCirc = Math.sqrt(star.mu / orbitR);
  const inwardDir = vecNorm(vecScale(radialDir, -1));
  const up = vecNorm(vecCross(inwardDir, vecCross([0, 1, 0], inwardDir)));
  const forward = vecNorm([
    inwardDir[0] + up[0] * 0.08,
    inwardDir[1] + up[1] * 0.08,
    inwardDir[2] + up[2] * 0.08
  ]);
  const orthoUp = vecNorm(vecCross(forward, vecCross([0, 1, 0], forward)));
  return {
    position: vecScale(radialDir, orbitR),
    velocity: vecScale(progradeDir, vCirc),
    forward,
    up: orthoUp
  };
}
export {
  computeOverlookSpawn,
  DEFAULT_SHIP_CONFIG,
  FINISH_PALETTES,
  canEngageHyperdrive,
  classifyFlightPhase,
  computeAntiGravityAccelKmS2,
  computeAtmosphericPressure,
  computeCircularOrbitSpawn,
  computeGravityAccelKmS2,
  computeHyperSpeedKmS,
  computeHyperdriveVisualParams,
  computeOrbitalElements,
  computeShipSpecs,
  computeStarOrbitSpawn,
  computeSurfaceNormalAndSlope,
  findDominantBody,
  getSurfaceRadiusKm,
  sampleOrbitTrajectory,
  vecAdd,
  vecCross,
  vecDot,
  vecLen,
  vecNorm,
  vecScale,
  vecSub
};
