import test from "node:test";
import assert from "node:assert/strict";
import {
  computeHyperdriveVisualParams,
  computeOrbitalElements,
  computeStarOrbitSpawn,
  vecLen
} from "./orbitalMechanics.js";
import {
  generateSolarSystem,
  getBodyRotationQuat,
  getBodyStateAtTime,
  rotateBodyLocalToWorld,
  worldToBodyLocal
} from "./solarSystem.js";
import { samplePlanetTerrain } from "./prng.js";
import {
  assignCelestialRenderOrders,
  computeAtmosphereOpticalProfile,
  computeCloudShellConfig,
  computePatchEdgeMorph,
  computeStarVisibility,
  computeTerrainLodMorph,
  computeVolumetricCloudBand
} from "./terrainLod.js";
import { distanceLightYears, generateUniverseSector, getHomeStarNode, SECTOR_SIZE_LY } from "./universe.js";
test("generateUniverseSector is deterministic across infinite 3D sectors and seeds iconic home sector bodies", () => {
  const homeA = generateUniverseSector({ x: 0, y: 0, z: 0 });
  const homeB = generateUniverseSector({ x: 0, y: 0, z: 0 });
  assert.equal(homeA.length, 24);
  assert.deepEqual(homeA, homeB, "identical sector coordinates must produce identical star systems");
  assert.equal(homeA[0].name, "Eridani-122");
  assert.equal(homeA[0].spectralClass, "G");
  assert.ok(homeA.some((n) => n.isBlackHole && n.name === "Gargantua-X1"));
  assert.ok(homeA.some((n) => n.isPulsar && n.name === "Vela Pulsar-7"));
  assert.ok(homeA.some((n) => n.spectralClass === "O"));
  assert.ok(homeA.some((n) => n.spectralClass === "WD"));
  assert.ok(homeA.some((n) => n.spectralClass === "RG"));
  const deepSector = generateUniverseSector({ x: 7, y: -3, z: 12 });
  assert.equal(deepSector.length, 24);
  assert.notEqual(deepSector[0].seed, homeA[0].seed);
  const ly = distanceLightYears(homeA[0].galacticPosLy, deepSector[0].galacticPosLy);
  assert.ok(ly > SECTOR_SIZE_LY * 10, `expected distant sector > 1200 ly away, got ${ly}`);
});
test("generateSolarSystem populates planets, moons, dwarf planets, comets with tails, asteroids, and asteroid belts", () => {
  const homeNode = getHomeStarNode();
  const sys = generateSolarSystem(homeNode);
  const planets = sys.planets.filter((p) => p.category === "planet");
  const moons = sys.planets.filter((p) => p.category === "moon");
  const dwarfs = sys.planets.filter((p) => p.category === "dwarf_planet");
  const comets = sys.planets.filter((p) => p.category === "comet");
  const asteroids = sys.planets.filter((p) => p.category === "asteroid");
  assert.ok(planets.length >= 6, "must generate rich planet lineup");
  assert.ok(moons.length >= 2, "must generate orbiting moons");
  assert.ok(dwarfs.length >= 2, "must generate outer Kuiper dwarf planets");
  assert.ok(comets.length >= 2, "must generate active eccentric comets");
  assert.ok(asteroids.length >= 2, "must generate landable major asteroids");
  assert.ok(sys.asteroidBelts.length >= 2, "must generate Main Belt and Kuiper Belt");
  for (const dwarf of dwarfs) {
    assert.equal(dwarf.landable, true);
    assert.equal(dwarf.biome, "dwarf_ice");
  }
  for (const ast of asteroids) {
    assert.equal(ast.landable, true);
    assert.equal(ast.biome, "metallic_asteroid");
  }
  for (const comet of comets) {
    assert.equal(comet.landable, true);
    assert.equal(comet.biome, "comet_nucleus");
    assert.ok(comet.orbitEccentricity >= 0.48, "comets must have high-eccentricity orbits");
    assert.ok(comet.cometTail?.enabled && comet.cometTail.tailLengthKm > 1e3, "comets must have volumetric tails");
  }
});
test("Relativistic Black Hole system and computeStarOrbitSpawn produce exact stable circular orbit", () => {
  const homeSector = generateUniverseSector({ x: 0, y: 0, z: 0 });
  const bhNode = homeSector.find((n) => n.isBlackHole);
  assert.ok(bhNode, "home sector must contain a relativistic black hole");
  const bhSystem = generateSolarSystem(bhNode);
  assert.equal(bhSystem.star.isBlackHole, true);
  assert.equal(bhSystem.star.spectralClass, "BH");
  assert.equal(bhSystem.star.hasRelativisticJets, true);
  assert.ok(bhSystem.star.safeOrbitRadius > bhSystem.star.radius * 4);
  const spawn = computeStarOrbitSpawn(bhSystem.star);
  const r = vecLen(spawn.position);
  assert.ok(Math.abs(r - bhSystem.star.safeOrbitRadius) < 1e-3);
  const orbital = computeOrbitalElements(
    spawn.position,
    spawn.velocity,
    bhSystem.star.mu,
    bhSystem.star.radius
  );
  assert.equal(orbital.isEscaping, false);
  assert.ok(orbital.eccentricity < 0.01, `expected near-circular orbit around black hole, got e=${orbital.eccentricity}`);
});
test("High-eccentricity comet Keplerian orbit matches exact analytical perihelion and aphelion radii", () => {
  const sys = generateSolarSystem(getHomeStarNode());
  const comet = sys.planets.find((p) => p.category === "comet");
  assert.ok(comet);
  const a = comet.orbitRadius;
  const e = comet.orbitEccentricity;
  const expectedPeri = a * (1 - e);
  const expectedApo = a * (1 + e);
  let minR = Infinity;
  let maxR = 0;
  const samples = 240;
  for (let i = 0; i < samples; i++) {
    const t = i / samples * comet.orbitalPeriod;
    const state = getBodyStateAtTime(comet, sys.planets, t);
    const r = vecLen(state.position);
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
  }
  assert.ok(
    Math.abs(minR - expectedPeri) / expectedPeri < 5e-3,
    `perihelion mismatch: got ${minR}, expected ${expectedPeri}`
  );
  assert.ok(
    Math.abs(maxR - expectedApo) / expectedApo < 5e-3,
    `aphelion mismatch: got ${maxR}, expected ${expectedApo}`
  );
});
test("computeHyperdriveVisualParams scales FOV, starlight spears, bow-shock, and shockwave cleanly", () => {
  const idle = computeHyperdriveVisualParams(0, 0);
  assert.equal(idle.targetFovDeg, 56);
  assert.equal(idle.spearLengthScale, 0);
  assert.equal(idle.tunnelOpacity, 0);
  assert.equal(idle.bowShockOpacity, 0);
  assert.equal(idle.shockwaveOpacity, 0);
  const cruise = computeHyperdriveVisualParams(1, 0);
  assert.equal(cruise.targetFovDeg, 72);
  assert.ok(cruise.spearLengthScale >= 0.5 && cruise.spearLengthScale <= 1);
  assert.equal(cruise.tunnelOpacity, 0.55);
  assert.ok(cruise.bowShockOpacity > 0.45 && cruise.bowShockOpacity <= 0.5);
  assert.equal(cruise.shockwaveOpacity, 0);
  const burst = computeHyperdriveVisualParams(0.5, 0.65);
  assert.ok(burst.targetFovDeg > 62 && burst.targetFovDeg <= 80);
  assert.ok(burst.shockwaveOpacity > 0.5 && burst.shockwaveOpacity <= 0.95);
  assert.ok(burst.shockwaveProgress > 0.3 && burst.shockwaveProgress < 0.4);
});
test("computeTerrainLodMorph and computePatchEdgeMorph produce smooth zero-pop transitions matching surface terrain", () => {
  const R = 600;
  let prevMeso = -1;
  let prevMicro = -1;
  let prevTree = -1;
  let prevFarTree = -1;
  for (let alt = 220; alt >= 0; alt -= 4) {
    const lod = computeTerrainLodMorph(alt, R);
    assert.ok(lod.mesoWeight >= prevMeso - 1e-6, `mesoWeight must grow smoothly on descent at ${alt}km`);
    assert.ok(lod.microWeight >= prevMicro - 1e-6, `microWeight must grow smoothly on descent at ${alt}km`);
    assert.ok(lod.treeFade >= prevTree - 1e-6, `treeFade must grow smoothly on descent at ${alt}km`);
    assert.ok(lod.farTreeFade >= prevFarTree - 1e-6, `farTreeFade must grow smoothly on descent at ${alt}km`);
    prevMeso = lod.mesoWeight;
    prevMicro = lod.microWeight;
    prevTree = lod.treeFade;
    prevFarTree = lod.farTreeFade;
  }
  const midAltLod = computeTerrainLodMorph(10, R);
  assert.ok(midAltLod.farTreeFade > 0.2 && midAltLod.treeFade === 0, "far billboard trees should remain visible above near 3D tree cutoff");
  const surfaceLod = computeTerrainLodMorph(0.05, R);
  assert.equal(surfaceLod.mesoWeight, 1);
  assert.equal(surfaceLod.microWeight, 1);
  assert.equal(surfaceLod.treeFade, 1);
  assert.equal(surfaceLod.grassFade, 1);
  assert.equal(surfaceLod.farTreeFade, 1);
  assert.equal(surfaceLod.farRockFade, 1);
  assert.equal(surfaceLod.farGrassFade, 1);
  assert.equal(computePatchEdgeMorph(0, 0), 1);
  assert.equal(computePatchEdgeMorph(0.25, -0.25), 1);
  assert.equal(computePatchEdgeMorph(0.5, 0), 0);
  assert.equal(computePatchEdgeMorph(-0.5, 0.49), 0);
  const midEdge = computePatchEdgeMorph(0.38, 0.1);
  assert.ok(midEdge > 0.1 && midEdge < 0.9, `transition apron must smoothly interpolate, got ${midEdge}`);
  for (const radius of [20, 64, 100, 1600]) {
    for (let alt = 0; alt < 36; alt += 0.25) {
      const lod = computeTerrainLodMorph(alt, radius);
      if (lod.microActive) assert.equal(lod.mesoWeight, 1, "child must morph from a resolved parent");
    }
  }
});
test("rotating terrain preserves the same regional relief and coast from orbit to touchdown", () => {
  const home = generateSolarSystem(getHomeStarNode()).planets.find((p) => p.biome === "terrestrial");
  let land = 0;
  let sea = 0;
  for (let i = 0; i < 96; i++) {
    const y = (i + 0.5) / 48 - 1;
    const r = Math.sqrt(1 - y * y);
    const dir = [r * Math.cos(i * 2.4), y, r * Math.sin(i * 2.4)];
    const orbit = samplePlanetTerrain(dir, home.terrain, 5);
    const world = rotateBodyLocalToWorld(home, 150, dir);
    const local = worldToBodyLocal(home, 150, world);
    const ground = samplePlanetTerrain(local, home.terrain, 7);
    assert.ok(Math.abs(ground.regionalHeight - orbit.rawNormalized) < 1e-9);
    assert.ok(Math.abs(ground.elevationKm - orbit.elevationKm) < 0.004, "fine displacement must stay under 4 m");
    if (Math.abs(orbit.rawNormalized - home.terrain.oceanLevel) > 0.00013) {
      assert.equal(orbit.isOcean, ground.isOcean);
    }
    if (orbit.isOcean) sea++;
    else land++;
  }
  assert.ok(land > 0 && sea > 0);
});
test("computeAtmosphereOpticalProfile shifts sky gradient tint, horizon height, and star visibility by thickness", () => {
  const thin = computeAtmosphereOpticalProfile(true, 0.22, 28, 420, [0.84, 0.48, 0.3], [1, 0.68, 0.38]);
  const earth = computeAtmosphereOpticalProfile(true, 1, 68, 580, [0.22, 0.54, 1], [1, 0.72, 0.44]);
  const thick = computeAtmosphereOpticalProfile(true, 3.1, 120, 580, [0.2, 0.8, 0.68], [0.98, 0.68, 0.82]);
  assert.equal(thin.thicknessClass, "thin");
  assert.equal(earth.thicknessClass, "earthlike");
  assert.equal(thick.thicknessClass, "superdense");
  assert.ok(thin.opticalDepth < earth.opticalDepth && earth.opticalDepth < thick.opticalDepth);
  assert.ok(thin.horizonPower > earth.horizonPower && earth.horizonPower > thick.horizonPower);
  assert.ok(thin.dayStarVisibilityMax > 0.15, "thin atmosphere should allow faint daytime zenith stars");
  assert.equal(thick.dayStarVisibilityMax, 0, "thick atmosphere must completely occlude daytime stars");
  assert.ok(thick.limbDensity > earth.limbDensity && earth.limbDensity > thin.limbDensity);
  const sys = generateSolarSystem(getHomeStarNode());
  const landableAtmo = sys.planets.filter((p) => p.landable && p.atmosphere.enabled);
  assert.ok(landableAtmo.some((p) => p.atmosphere.surfacePressureAtm < 0.5), "system must include thin-atmosphere worlds");
  assert.ok(landableAtmo.some((p) => p.atmosphere.surfacePressureAtm > 1.7), "system must include thick-atmosphere worlds");
  const waterWorlds = sys.planets.filter((p) => p.landable && p.terrain.hasOcean && p.biome !== "volcanic");
  assert.ok(waterWorlds.length >= 3, `expected >= 3 water-bearing planets, got ${waterWorlds.length}`);
});
test("twilight hides stars longer at altitude but leaves space and night skies clear", () => {
  const visibility = (sun, altitude) => computeStarVisibility(sun, altitude, 1600, 157, 0);
  assert.equal(visibility(-0.04, 11), 0);
  assert.ok(visibility(-0.15, 35) < visibility(-0.15, 0));
  assert.equal(visibility(-0.5, 11), 1);
  assert.equal(visibility(0.5, 157), 1);
  assert.equal(computeStarVisibility(0.5, 0, 420, 0, 1), 1);
  assert.equal(computeStarVisibility(0.5, 0, 420, 28, 0.5), 0.5);
});
test("assignCelestialRenderOrders renders distant comets before local atmosphere and near comets after distant planets", () => {
  const insideAtmoScene = assignCelestialRenderOrders([
    { id: "local-planet", distSq: 405 * 405, insideAtmo: true, baseOrder: 0, localSkyOrder: 0 },
    { id: "far-comet", distSq: 5e4 * 5e4, insideAtmo: false, baseOrder: 0, localSkyOrder: 0 },
    { id: "far-star", distSq: 9e4 * 9e4, insideAtmo: false, baseOrder: 0, localSkyOrder: 0 }
  ]);
  const cometEntry = insideAtmoScene.find((e) => e.id === "far-comet");
  const localEntry = insideAtmoScene.find((e) => e.id === "local-planet");
  const starEntry = insideAtmoScene.find((e) => e.id === "far-star");
  assert.ok(starEntry.baseOrder < cometEntry.baseOrder, "farther star must render before closer comet");
  assert.ok(cometEntry.baseOrder + 4 < localEntry.localSkyOrder, "comet coma/tails must render before local sky dome");

  const nearCometScene = assignCelestialRenderOrders([
    { id: "distant-planet", distSq: 6e4 * 6e4, insideAtmo: false, baseOrder: 0, localSkyOrder: 0 },
    { id: "near-comet", distSq: 400 * 400, insideAtmo: false, baseOrder: 0, localSkyOrder: 0 }
  ]);
  const distPlanet = nearCometScene.find((e) => e.id === "distant-planet");
  const nearComet = nearCometScene.find((e) => e.id === "near-comet");
  assert.ok(distPlanet.baseOrder + 4 < nearComet.baseOrder, "near comet must render after distant planet atmosphere/clouds");
});
test("computeCloudShellConfig places cloud depth in front of terrain above clouds and around camera inside clouds", () => {
  const R = 641;
  const cloudAlt = 20.51;
  const band = computeVolumetricCloudBand(cloudAlt, 20.51, true, -0.02);
  assert.ok(band.baseAlt > 9, "volumetric cloud base must sit safely above elevated terrain/hills");
  assert.ok(band.topAlt > band.baseAlt + 3 && band.topAlt < cloudAlt);

  const below = computeCloudShellConfig(2.0, R, cloudAlt, true, band);
  assert.equal(below.mode, "planet");
  assert.equal(below.frontSide, false);
  assert.equal(below.radiusKm, R + band.topAlt);

  const inside = computeCloudShellConfig(band.baseAlt + 1.5, R, cloudAlt, true, band);
  assert.equal(inside.mode, "camera");
  assert.equal(inside.frontSide, false);
  assert.equal(inside.radiusKm, 0.14);

  const aboveVol = computeCloudShellConfig(band.topAlt + 1.5, R, cloudAlt, true, band);
  assert.equal(aboveVol.mode, "planet");
  assert.equal(aboveVol.frontSide, true);
  assert.equal(aboveVol.radiusKm, R + band.topAlt, "cloud shell above volumetric clouds must align exactly with topAlt");

  const orbital = computeCloudShellConfig(40, R, cloudAlt, true, band);
  assert.equal(orbital.mode, "planet");
  assert.equal(orbital.frontSide, true);
  assert.equal(orbital.radiusKm, R + band.topAlt);

  const sys = generateSolarSystem(getHomeStarNode());
  for (const p of sys.planets) {
    if (p.landable && p.atmosphere.enabled && p.atmosphere.cloudCoverage > 0.05) {
      const b = computeVolumetricCloudBand(p.atmosphere.cloudAltitude, p.terrain.maxElevation, p.terrain.hasOcean, p.terrain.oceanLevel);
      const seaAlt = p.terrain.hasOcean ? Math.max(0, p.terrain.oceanLevel * p.terrain.maxElevation) : 0;
      assert.ok(b.baseAlt >= seaAlt + 3.2, `${p.name} cloud base must clear ocean level`);
      assert.ok(b.topAlt >= b.baseAlt + 3.4, `${p.name} cloud deck must have thickness >= 3.4 km`);
    }
  }
});
test("planetary rotation spins bodies smoothly over rotationPeriod with exact world/local round-trip", () => {
  const sys = generateSolarSystem(getHomeStarNode());
  const planet = sys.planets.find((p) => p.biome === "terrestrial");
  assert.ok(planet && planet.rotationPeriod > 0);
  const localPt = [0.6, 0.2, 0.77459667];
  const world0 = rotateBodyLocalToWorld(planet, 0, localPt);
  const worldQuarter = rotateBodyLocalToWorld(planet, planet.rotationPeriod * 0.25, localPt);
  const worldFull = rotateBodyLocalToWorld(planet, planet.rotationPeriod, localPt);
  const dotQuarter = world0[0] * worldQuarter[0] + world0[1] * worldQuarter[1] + world0[2] * worldQuarter[2];
  assert.ok(dotQuarter < 0.35, `planet should rotate significantly over 1/4 period, got dot=${dotQuarter}`);
  for (let k = 0; k < 3; k++) {
    assert.ok(Math.abs(world0[k] - worldFull[k]) < 1e-5, "full rotation period must return to initial orientation");
  }
  const roundTrip = worldToBodyLocal(planet, planet.rotationPeriod * 0.37, rotateBodyLocalToWorld(planet, planet.rotationPeriod * 0.37, localPt));
  for (let k = 0; k < 3; k++) {
    assert.ok(Math.abs(roundTrip[k] - localPt[k]) < 1e-6);
  }
  const q = getBodyRotationQuat(planet, planet.rotationPeriod * 0.19);
  const qNorm = Math.hypot(q[0], q[1], q[2], q[3]);
  assert.ok(Math.abs(qNorm - 1) < 1e-6);
});
