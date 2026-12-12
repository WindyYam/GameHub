import test from "node:test";
import assert from "node:assert/strict";
import { generateSolarSystem, getBodyStateAtTime } from "./solarSystem.js";
import { samplePlanetTerrain } from "./prng.js";
import { computeOverlookSpawn } from "./orbitalMechanics.js";
import {
  DEFAULT_SHIP_CONFIG,
  canEngageHyperdrive,
  classifyFlightPhase,
  computeAntiGravityAccelKmS2,
  computeAtmosphericPressure,
  computeCircularOrbitSpawn,
  computeGravityAccelKmS2,
  computeHyperSpeedKmS,
  computeOrbitalElements,
  computeShipSpecs,
  computeSurfaceNormalAndSlope,
  findDominantBody,
  sampleOrbitTrajectory,
  vecDot,
  vecLen,
  vecSub
} from "./orbitalMechanics.js";
test("procedural solar system generation is deterministic and has diverse gigantic landable worlds", () => {
  const sysA = generateSolarSystem(4219);
  const sysB = generateSolarSystem(4219);
  const sysC = generateSolarSystem(9999);
  assert.equal(sysA.name, sysB.name);
  assert.equal(sysA.planets.length, sysB.planets.length);
  assert.ok(sysA.planets.length >= 10, "System should have rich planets and moons (>= 10 bodies)");
  assert.notEqual(sysA.name, sysC.name);
  const uniqueBiomes = new Set(sysA.planets.map((p) => p.biome));
  assert.ok(uniqueBiomes.size >= 8, `Expected >= 8 distinct planet designs, got ${uniqueBiomes.size}`);
  assert.ok(uniqueBiomes.has("ocean_archipelago"), "Should include Ocean Archipelago world");
  assert.ok(uniqueBiomes.has("emerald_jungle"), "Should include Emerald Jungle world");
  assert.ok(uniqueBiomes.has("ringed_ice_giant"), "Should include Ringed Ice Giant world");
  const terrestrial = sysA.planets.find((p) => p.biome === "terrestrial");
  assert.ok(terrestrial, "Should generate a terrestrial world");
  assert.ok(terrestrial.radius >= 1200, "Terrestrial planet should be gigantic (>= 1200 km radius)");
  assert.ok(terrestrial.orbitRadius >= 1e5, "Terrestrial planet orbit should be far out (>= 100,000 km)");
  assert.equal(terrestrial.landable, true);
  assert.equal(terrestrial.atmosphere.enabled, true);
});
test("Keplerian circular orbit spawn yields near-zero eccentricity and closed orbit", () => {
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  const spawn = computeCircularOrbitSpawn(earth, sys.planets, 0, 0.35);
  const bodyState = getBodyStateAtTime(earth, sys.planets, 0);
  const relPos = vecSub(spawn.position, bodyState.position);
  const relVel = vecSub(spawn.velocity, bodyState.velocity);
  const elements = computeOrbitalElements(relPos, relVel, earth.mu, earth.radius);
  assert.equal(elements.isEscaping, false);
  assert.ok(elements.eccentricity < 0.01, `Expected near-circular orbit, got e=${elements.eccentricity}`);
  assert.ok(elements.periapsisKm > 100, "Periapsis should be well above surface");
  assert.ok(elements.apoapsisKm > 100, "Apoapsis should be well above surface");
  const trajectory = sampleOrbitTrajectory(relPos, relVel, earth.mu, 64);
  assert.equal(trajectory.length, 65);
});
test("multi-scale terrain sampling is deterministic and smooth across scales", () => {
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  const s1 = samplePlanetTerrain([0.5, 0.5, 0.7071], earth.terrain, 7);
  const s2 = samplePlanetTerrain([0.5, 0.5, 0.7071], earth.terrain, 7);
  assert.equal(s1.elevationKm, s2.elevationKm);
  assert.deepEqual(s1.color, s2.color);
  const { normal, slopeDeg, surfaceRadiusKm } = computeSurfaceNormalAndSlope(earth, [0.5, 0.5, 0.7071]);
  assert.ok(Math.abs(vecLen(normal) - 1) < 1e-4, "Surface normal must be unit length");
  assert.ok(slopeDeg >= 0 && slopeDeg <= 90, "Slope must be in valid range");
  assert.ok(surfaceRadiusKm > earth.radius * 0.9, "Surface radius should be near planet mean radius");
});
test("barometric atmosphere decays exponentially with altitude and drops to zero in space", () => {
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  const p0 = computeAtmosphericPressure(earth, 0);
  const pMid = computeAtmosphericPressure(earth, earth.atmosphere.height * 0.4);
  const pSpace = computeAtmosphericPressure(earth, earth.atmosphere.height * 1.2);
  assert.ok(p0 > 0.95 && p0 <= 1.01, "Sea-level pressure should be ~1 atm");
  assert.ok(pMid < p0 && pMid > 0, "Mid-atmosphere pressure should decay");
  assert.equal(pSpace, 0, "Pressure above atmosphere height must be 0");
});
test("ship customization changes real mass, thrust, TWR, and Tsiolkovsky delta-V", () => {
  const baseSpecs = computeShipSpecs(DEFAULT_SHIP_CONFIG);
  const ionExplorerSpecs = computeShipSpecs({
    ...DEFAULT_SHIP_CONFIG,
    hull: "meridian",
    engine: "vasimr",
    utility: "aux_tanks"
  });
  const heavyLanderSpecs = computeShipSpecs({
    ...DEFAULT_SHIP_CONFIG,
    hull: "atlas",
    engine: "methalox",
    gear: "crater_legs"
  });
  assert.ok(ionExplorerSpecs.totalDeltaVMs > baseSpecs.totalDeltaVMs * 2, "Ion + aux tanks should vastly increase delta-V");
  assert.ok(heavyLanderSpecs.dryMassTons > baseSpecs.dryMassTons, "Atlas hull should be heavier than Vanguard");
  assert.ok(baseSpecs.surfaceTWR > 1.5, "Default ship must have TWR > 1.5 to launch off planets");
});
test("dominant body SOI and gravity acceleration point toward planet center", () => {
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  const spawn = computeCircularOrbitSpawn(earth, sys.planets, 120, 0.3);
  const dom = findDominantBody(spawn.position, sys, 120);
  assert.equal(dom.body.id, earth.id);
  const accel = computeGravityAccelKmS2(spawn.position, dom.body, dom.bodyPos, sys.star.mu);
  assert.ok(vecLen(accel) > 0, "Gravity acceleration should be non-zero");
  const phaseLanded = classifyFlightPhase(true, 0, earth, {
    semiMajorAxisKm: earth.radius,
    eccentricity: 0,
    apoapsisKm: 0,
    periapsisKm: 0,
    orbitalPeriodS: 1e3,
    speedMs: 0,
    escapeSpeedMs: 1e3,
    circularSpeedMs: 700,
    isEscaping: false
  }, earth.radius);
  assert.equal(phaseLanded, "landed");
});
test("hyperdrive enforces safe altitude engagement, scales speed with proximity, and classifies flight phase", () => {
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  assert.equal(canEngageHyperdrive(true, 100), false, "Cannot engage hyperdrive while landed");
  assert.equal(canEngageHyperdrive(false, 2.5), false, "Cannot engage hyperdrive below 4 km AGL");
  assert.equal(canEngageHyperdrive(false, 4.5), true, "Can engage hyperdrive from 4 km AGL");
  assert.equal(canEngageHyperdrive(false, 24), true, "Can engage hyperdrive in orbit");
  const nearSpeed = computeHyperSpeedKmS(1, 200);
  const deepSpaceSpeed = computeHyperSpeedKmS(1, 8e4);
  assert.ok(nearSpeed >= 100, `Near-planet hyper speed should be fast (>= 100 km/s), got ${nearSpeed}`);
  assert.ok(deepSpaceSpeed > nearSpeed * 5, "Deep-space hyper speed should be dramatically faster than near-planet speed");
  const phaseHyper = classifyFlightPhase(
    false,
    180,
    earth,
    {
      semiMajorAxisKm: earth.radius + 180,
      eccentricity: 0.01,
      apoapsisKm: 185,
      periapsisKm: 175,
      orbitalPeriodS: 1200,
      speedMs: 18e6,
      escapeSpeedMs: 3e3,
      circularSpeedMs: 2100,
      isEscaping: true
    },
    earth.radius + 180,
    true
  );
  assert.equal(phaseHyper, "hyperdrive");
});
test("boosted engines provide strong planet launch TWR and anti-gravity cancels hover weight without disrupting circular orbits", () => {
  const specs = computeShipSpecs(DEFAULT_SHIP_CONFIG);
  assert.ok(specs.surfaceTWR >= 8, `Expected punchy surface TWR >= 8.0 for easy planet launch, got ${specs.surfaceTWR}`);
  const sys = generateSolarSystem(4219);
  const earth = sys.planets.find((p) => p.biome === "terrestrial");
  const hoverPos = [earth.radius + 0.5, 0, 0];
  const hoverVel = [0, 0, 0];
  const gAccel = computeGravityAccelKmS2(hoverPos, earth, [0, 0, 0], sys.star.mu);
  const agAccel = computeAntiGravityAccelKmS2(hoverPos, hoverVel, earth, 0.5, 0, false);
  const netRadial = vecDot([gAccel[0] + agAccel[0], gAccel[1] + agAccel[1], gAccel[2] + agAccel[2]], [1, 0, 0]);
  assert.ok(Math.abs(netRadial) < 1e-6, `Hovering ship should have near-zero net gravity, got ${netRadial}`);
  const fallingVel = [-0.03, 0, 0];
  const agBrake = computeAntiGravityAccelKmS2(hoverPos, fallingVel, earth, 0.5, 0, false);
  assert.ok(vecDot(agBrake, [1, 0, 0]) > vecLen(gAccel), "Anti-gravity should brake downward fall into a smooth hover");
  const orbR = earth.radius + 130;
  const vCirc = Math.sqrt(earth.mu / orbR);
  const agOrbit = computeAntiGravityAccelKmS2([orbR, 0, 0], [0, 0, vCirc], earth, 130, 0, false);
  assert.ok(vecLen(agOrbit) < 1e-5, `Circular orbit should stay undisturbed by anti-gravity, got ${vecLen(agOrbit)}`);
});

test("every generated body, including gas and ice giants, has a landable surface", () => {
  for (const seed of [4219, 9999, 31337]) {
    const sys = generateSolarSystem(seed);
    const giants = sys.planets.filter((p) => p.biome === "gas_giant" || p.biome === "ringed_ice_giant");
    assert.ok(giants.length >= 1, `seed ${seed} should contain a giant`);
    for (const p of sys.planets) {
      assert.equal(p.landable, true, `${p.name} (${p.biome}) must be landable`);
      if (giants.includes(p)) assert.ok(p.terrain.coreColor, `${p.name} needs a solid core colour`);
    }
  }
});

test("overlook spawn frames the day/night border at 4 radii in a circular orbit", () => {
  const sys = generateSolarSystem(4219);
  const planet = sys.planets[1];
  const ov = computeOverlookSpawn(planet, sys.planets, 0);
  const body = getBodyStateAtTime(planet, sys.planets, 0).position;
  const rel = [0, 1, 2].map((i) => ov.position[i] - body[i]);
  const dist = Math.hypot(...rel);
  assert.ok(Math.abs(dist - planet.radius * 4) < planet.radius * 1e-9, "camera should sit at 4 radii");
  const toStar = [0, 1, 2].map((i) => -body[i] / Math.hypot(...body));
  const phase = (rel[0] * toStar[0] + rel[1] * toStar[1] + rel[2] * toStar[2]) / dist;
  assert.ok(phase > 0.1 && phase < 0.2, "star phase angle should be low so the terminator is visible");
  const radialUnit = rel.map((v) => v / dist);
  const vRel = [0, 1, 2].map((i) => ov.velocity[i] - getBodyStateAtTime(planet, sys.planets, 0).velocity[i]);
  const radialSpeed = vRel.reduce((acc, v, i) => acc + v * radialUnit[i], 0);
  assert.ok(Math.abs(radialSpeed) < 1e-9, "relative velocity must be tangential");
  const vCirc = Math.sqrt(planet.mu / (planet.radius * 4));
  assert.ok(Math.abs(Math.hypot(...vRel) - vCirc) < vCirc * 1e-9, "relative speed should be circular");
});
