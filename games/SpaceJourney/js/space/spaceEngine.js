import * as THREE from "three";
import {
  DEFAULT_SHIP_CONFIG,
  canEngageHyperdrive,
  classifyFlightPhase,
  computeAtmosphericPressure,
  computeCircularOrbitSpawn,
  computeOverlookSpawn,
  computeHyperSpeedKmS,
  computeHyperdriveVisualParams,
  computeOrbitalElements,
  computeShipSpecs,
  computeStarOrbitSpawn,
  computeSurfaceNormalAndSlope,
  findDominantBody,
  getSurfaceRadiusKm,
  vecAdd,
  vecCross,
  vecDot,
  vecLen,
  vecNorm,
  vecScale,
  vecSub
} from "./orbitalMechanics.js";
import { HyperdriveVisual } from "./hyperdriveVisual.js";
import { HyperTrail } from "./hyperTrail.js";
import { StarWarsWeaponsSystem, findSweptTerrainHit } from "./weaponsSystem.js";
import { BloomPass } from "./bloomPass.js";
import { LensFlare } from "./lensFlare.js";
import { PlanetVisual } from "./planetTerrain.js";
import { samplePlanetTerrain } from "./prng.js";
import { assignCelestialRenderOrders, computeAtmosphereOpticalProfile, computeStarVisibility } from "./terrainLod.js";
import {
  createProceduralTextureLibrary,
  createSpaceEnvironmentMap
} from "./proceduralTextures.js";
import { createDeepSpaceBackdrop } from "./deepSpaceBackdrop.js";
import { buildAstronautModel } from "./astronaut.js";
import { BIOME_COLORS, ShipInterior } from "./shipInterior.js";
import { createEva, jumpEva, lookEva, stepEva } from "./evaMotion.js";
// Maximum distance from the ship (km) at which the astronaut can climb back in
const EVA_BOARD_RANGE_KM = 0.03;
import { createSolarCoronaMaterial, createStarSurfaceMaterial, setAfterburnFlameColor } from "./shaders.js";
import { buildCustomShip } from "./shipBuilder.js";
import {
  generateSolarSystem,
  getBodyRotationQuat,
  getBodyStateAtTime,
  rotateBodyLocalToWorld,
  worldToBodyLocal
} from "./solarSystem.js";
import { SpaceAudioEngine } from "./audioEngine.js";
import { generateUniverseSector, getHomeStarNode } from "./universe.js";
import {
  AsteroidBeltVisual,
  BlackHoleVisual,
  GalacticNeighborsVisual,
  PulsarVisual
} from "./universeVisuals.js";
// The Sun is a landable body too: a flat, non-atmospheric surface at the photosphere radius.
const STAR_BODY_ID = "star-prime";
// Planets closer than this many radii get their full-detail terrain mesh
// Keep distant planets on the coarse silhouette; their shader already resolves terrain.
const PLANET_DETAIL_RANGE = 24;
function makeStarSurfaceBody(star) {
  return {
    id: STAR_BODY_ID,
    name: star.name,
    category: "star",
    biome: "star",
    landable: true,
    radius: star.radius,
    mu: star.mu,
    soiRadius: star.safeOrbitRadius * 1.75,
    surfaceGravity: star.mu / (star.radius * star.radius),
    orbitRadius: 0,
    orbitEccentricity: 0,
    orbitInclination: 0,
    orbitPhase0: 0,
    orbitalSpeed: 0,
    orbitalPeriod: 1,
    rotationPeriod: 1e7,
    axialTilt: 0,
    parentId: null,
    atmosphere: { enabled: false, height: 0, surfacePressureAtm: 0, scaleHeight: 1 },
    terrain: {
      seed: 1,
      maxElevation: 0,
      oceanLevel: -1,
      hasOcean: false,
      craterDensity: 0,
      ridgeSharpness: 0.1
    }
  };
}
// Afterburner: held W at or above this throttle lights the afterburner; flame length in ship model units
const AFTERBURN_MIN_THROTTLE = 0.8;
const AFTERBURN_LENGTH_UNITS = 10;
const HYPER_TRAIL_MIN_FACTOR = 0.05;
const _vTrailEmit = new THREE.Vector3();
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _vUp = new THREE.Vector3();
const _vForward = new THREE.Vector3();
const _vRight = new THREE.Vector3();
const _vCamPos = new THREE.Vector3();
const _vCamLook = new THREE.Vector3();
const _vSunDir = new THREE.Vector3();
const _vProj = new THREE.Vector3();
const _vFlareDir = new THREE.Vector3();
const _vFlareFwd = new THREE.Vector3();
const _flareWhite = new THREE.Color(1, 1, 1);
const _flareRaycaster = new THREE.Raycaster();
_flareRaycaster.firstHitOnly = true;
const _flareNdc = new THREE.Vector2();
const _flareSamples = [[0, 0]];
for (let i = 0; i < 8; i++) _flareSamples.push([Math.cos((i / 8) * Math.PI * 2), Math.sin((i / 8) * Math.PI * 2)]);
const _evaRaycaster = new THREE.Raycaster();
_evaRaycaster.firstHitOnly = true;
const _vAxisX = new THREE.Vector3(1, 0, 0);
const _vAxisY = new THREE.Vector3(0, 1, 0);
const _vAxisZ = new THREE.Vector3(0, 0, 1);
const _vAimFwd = new THREE.Vector3();
const _vAimUp = new THREE.Vector3();
const _qAim = new THREE.Quaternion();
const _qA = new THREE.Quaternion();
const _qB = new THREE.Quaternion();
const _qSpinPrev = new THREE.Quaternion();
const _qSpinNext = new THREE.Quaternion();
const _qSpinDelta = new THREE.Quaternion();
const _qSpinIdentity = new THREE.Quaternion();
const _qWeaponCoRot = new THREE.Quaternion();
const _mA = new THREE.Matrix4();
const _qInvShip = new THREE.Quaternion();
function computeBodySpinDeltaQuat(body, fromTimeS, toTimeS, weight = 1) {
  const q0 = getBodyRotationQuat(body, fromTimeS);
  const q1 = getBodyRotationQuat(body, toTimeS);
  _qSpinPrev.set(q0[0], q0[1], q0[2], q0[3]);
  _qSpinNext.set(q1[0], q1[1], q1[2], q1[3]);
  _qSpinDelta.copy(_qSpinNext).multiply(_qSpinPrev.invert());
  if (weight < 1) {
    _qSpinIdentity.identity();
    _qSpinDelta.copy(_qSpinIdentity).slerp(_qSpinDelta, Math.max(0, Math.min(1, weight)));
  }
  return _qSpinDelta;
}
function detectSoftwareGl() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}
class SpaceFlightEngine {
  container;
  callbacks;
  isSoftwareGl;
  renderer;
  scene;
  camera;
  textures;
  audio;
  // Lighting rig
  sunLight;
  hemiLight;
  bounceLight;
  hangarFillLight;
  // Star & Backdrop
  backdrop;
  backdropGroup;
  starGroup;
  starSurfaceMat = null;
  starCoronaMat = null;
  starCoronaMesh = null;
  blackHoleVisual = null;
  pulsarVisual = null;
  asteroidBeltVisuals = [];
  neighborStarsVisual = null;
  // Planets & Trajectory visuals
  planetVisuals = /* @__PURE__ */ new Map();
  orbitLine;
  dustPoints;
  dustPositions;
  dustCount = 220;
  // Volumetric AAA Alcubierre Hyperdrive Corridor, Bow-Shock, Aperture, Shockwave & 3D Starlight Spears
  hyperdriveVisual;
  // World-anchored light traces left behind during hyperdrive, one per nozzle
  hyperTrails = [];
  trailFrameShift = [0, 0, 0];
  // Star Wars combat laser & plasma weapons system
  weapons;
  selectedWeapon = "laser";
  fireLaserHold = false;
  firePlasmaHold = false;
  fireEvaPlasmaHold = false;
  evaAimZoom = false;
  evaAimZoomFactor = 0;
  evaArmedFactor = 1;
  evaPistolRecoil = 0;
  evaAimTargetScene = new THREE.Vector3();
  pointerDragDist = 0;
  weaponFlashKind = null;
  weaponFlashUntilS = 0;
  // 0..1 smoothed afterburner strength
  afterburnAmount = 0;
  // Spacecraft
  shipConfig;
  shipSpecs;
  builtShip;
  gearDeployAnim = 0;
  // 0 retracted, 1 deployed
  // Simulation state (double-precision km & km/s)
  currentStarNode;
  system;
  simTimeS = 0;
  shipPos = [0, 0, 0];
  shipVel = [0, 0, 0];
  relVel = [0, 0, 0];
  shipQuat = new THREE.Quaternion();
  targetQuat = new THREE.Quaternion();
  hyperLockedQuat = new THREE.Quaternion();
  currentTurnRate = 0;
  angularVel = new THREE.Vector3();
  throttle = 0.5;
  moveVisualFactor = 0;
  fuelTons = 72;
  hullTempC = 22;
  gForce = 0;
  isLanded = false;
  landedBodyId = null;
  eva = null;
  evaModel = null;
  // "walk": roaming the cabin on foot, "helm": at the command console flying the ship
  interiorMode = "walk";
  holoClock = 1;
  _holoKey = 0;
  _holoSys = null;
  _intEye = new THREE.Vector3();
  _intQuat = new THREE.Quaternion();
  landedLocalDir = [0, 1, 0];
  gearDeployed = false;
  sasMode = "off";
  timeWarp = 1;
  autopilotMode = "none";
  brakeHolding = false;
  hyperSpeedActive = false;
  hyperStopping = false;
  hyperStopSpeedKmS = 0;
  hyperSpeedFactor = 0;
  antiGravityEnabled = false;
  orbitingStarMode = false;
  targetBodyId = "planet-1";
  // Camera & UI modes
  gameState = "title";
  overlayView = "none";
  cameraMode = "chase";
  orbitYaw = 0.65;
  orbitPitch = 0.24;
  orbitDist = 0.036;
  // 36 meters in km
  titleOrbitAngle = 0;
  cameraTrauma = 0;
  currentCamPos = new THREE.Vector3(0.025, 0.012, 0.035);
  currentCamUp = new THREE.Vector3(0, 1, 0);
  // Input state
  keys = /* @__PURE__ */ new Set();
  isDragging = false;
  activePointerId = null;
  touchPointers = /* @__PURE__ */ new Map();
  lastPinchDist = 0;
  touchMoveFwd = 0;
  touchMoveRight = 0;
  touchEvaRun = false;
  rollInput = 0;
  mousePitchInput = 0;
  mouseYawInput = 0;
  lastPointerX = 0;
  lastPointerY = 0;
  // Loop & throttling
  frameId = 0;
  disposed = false;
  lastFrameMs = 0;
  lastTelemetryMs = 0;
  lastTrajectoryMs = 0;
  elapsedRealS = 0;
  resizeObserver;
  constructor(container, initialSeed, initialShipConfig, callbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.shipConfig = { ...initialShipConfig };
    this.shipSpecs = computeShipSpecs(this.shipConfig);
    this.audio = new SpaceAudioEngine();
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: "high-performance",
      logarithmicDepthBuffer: true,
      stencil: true
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setSize(container.clientWidth || 1280, container.clientHeight || 720);
    this.bloom = this.isSoftwareGl ? null : new BloomPass(this.renderer, { threshold: 0.74, strength: 0.62 });
    this.syncBloomSize();
    this.lensFlare = this.isSoftwareGl ? null : new LensFlare(this.renderer);
    this.flareOccluders = [];
    this.flareShipMeshes = [];
    this.flareVisibility = 0;
    this.flareColor = new THREE.Color(1, 0.95, 0.85);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    container.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.environment = createSpaceEnvironmentMap(this.renderer);
    this.scene.environmentIntensity = 0.48;
    const aspect = (container.clientWidth || 1280) / Math.max(1, container.clientHeight || 720);
    this.camera = new THREE.PerspectiveCamera(56, aspect, 5e-4, 15e6);
    this.sunLight = new THREE.DirectionalLight(16774370, 2.75);
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 1e-3;
    this.sunLight.shadow.camera.far = 0.45;
    const d = 0.065;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00008;
    this.sunLight.shadow.normalBias = 0.00009;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    this.hemiLight = new THREE.HemisphereLight(5605580, 1448468, 0.14);
    this.scene.add(this.hemiLight);
    this.bounceLight = new THREE.DirectionalLight(4947643, 0.22);
    this.scene.add(this.bounceLight);
    this.hangarFillLight = new THREE.DirectionalLight(12113138, 0);
    this.scene.add(this.hangarFillLight);
    this.textures = createProceduralTextureLibrary(this.renderer);
    this.backdrop = createDeepSpaceBackdrop(initialSeed);
    this.backdropGroup = this.backdrop.group;
    this.scene.add(this.backdropGroup);
    this.starGroup = new THREE.Group();
    this.scene.add(this.starGroup);
    const orbitGeo = new THREE.BufferGeometry();
    const orbitMat = new THREE.LineBasicMaterial({
      color: 7125247,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    this.orbitLine = new THREE.Line(orbitGeo, orbitMat);
    this.orbitLine.frustumCulled = false;
    this.scene.add(this.orbitLine);
    this.dustPositions = new Float32Array(this.dustCount * 3);
    for (let i = 0; i < this.dustCount; i++) {
      this.dustPositions[i * 3] = (Math.random() - 0.5) * 0.14;
      this.dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.14;
      this.dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.14;
    }
    const dustCanvas = document.createElement("canvas");
    dustCanvas.width = 32;
    dustCanvas.height = 32;
    const dctx = dustCanvas.getContext("2d");
    const dgrad = dctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    dgrad.addColorStop(0, "rgba(225,240,255,0.9)");
    dgrad.addColorStop(0.5, "rgba(180,210,245,0.35)");
    dgrad.addColorStop(1, "rgba(180,210,245,0)");
    dctx.fillStyle = dgrad;
    dctx.fillRect(0, 0, 32, 32);
    const dustSpriteTex = new THREE.CanvasTexture(dustCanvas);
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(this.dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 13689589,
      map: dustSpriteTex,
      size: 11e-4,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.dustPoints.frustumCulled = false;
    this.dustPoints.renderOrder = 790;
    this.scene.add(this.dustPoints);
    this.hyperdriveVisual = new HyperdriveVisual();
    this.scene.add(this.hyperdriveVisual.group);
    this.weapons = new StarWarsWeaponsSystem(this.scene);
    this.buildShipVisuals();
    this.orbitDist = 0.036 * this.camScale;
    this.interior = new ShipInterior(this.renderer, { shadows: !this.isSoftwareGl });
    this.interior.placeAtStart();
    this.currentStarNode = getHomeStarNode();
    this.system = generateSolarSystem(initialSeed === this.currentStarNode.seed ? this.currentStarNode : initialSeed);
    const homeId = this.system.planets[1]?.id || this.system.planets[0].id;
    this.buildSolarSystemScene(this.system, homeId);
    this.spawnAtPlanet(homeId, 0.24, true);
    this.bindEvents();
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
    this.lastFrameMs = performance.now();
    this.tick();
  }
  buildSolarSystemScene(system, detailedBodyId) {
    for (const trail of this.hyperTrails) trail.clear();
    this.weapons?.clearAll();
    for (const pv of this.planetVisuals.values()) {
      this.scene.remove(pv.group);
      pv.dispose();
    }
    this.planetVisuals.clear();
    for (const belt of this.asteroidBeltVisuals) {
      this.scene.remove(belt.group);
      belt.dispose();
    }
    this.asteroidBeltVisuals = [];
    if (this.neighborStarsVisual) {
      this.scene.remove(this.neighborStarsVisual.points);
      this.neighborStarsVisual.dispose();
      this.neighborStarsVisual = null;
    }
    if (this.blackHoleVisual) {
      this.starGroup.remove(this.blackHoleVisual.group);
      this.blackHoleVisual.dispose();
      this.blackHoleVisual = null;
    }
    if (this.pulsarVisual) {
      this.starGroup.remove(this.pulsarVisual.group);
      this.pulsarVisual.dispose();
      this.pulsarVisual = null;
    }
    while (this.starGroup.children.length > 0) {
      const child = this.starGroup.children[0];
      this.starGroup.remove(child);
      if (child.geometry) child.geometry.dispose();
      const mat = child.material;
      if (mat && !Array.isArray(mat)) mat.dispose();
    }
    this.starSurfaceMat = null;
    this.starCoronaMat = null;
    this.starCoronaMesh = null;
    if (system.star.isBlackHole) {
      this.blackHoleVisual = new BlackHoleVisual(system.star);
      this.starGroup.add(this.blackHoleVisual.group);
    } else if (system.star.isPulsar) {
      this.pulsarVisual = new PulsarVisual(system.star);
      this.starGroup.add(this.pulsarVisual.group);
    } else {
      const starGeo = new THREE.SphereGeometry(
        system.star.radius,
        this.isSoftwareGl ? 72 : 128,
        this.isSoftwareGl ? 48 : 96
      );
      this.starSurfaceMat = createStarSurfaceMaterial(system.star);
      const starMesh = new THREE.Mesh(starGeo, this.starSurfaceMat);
      this.starGroup.add(starMesh);
      const coronaSizeInRadii = 18;
      const coronaSize = system.star.radius * coronaSizeInRadii;
      const coronaGeo = new THREE.PlaneGeometry(coronaSize, coronaSize);
      this.starCoronaMat = createSolarCoronaMaterial(system.star, coronaSizeInRadii / 2);
      this.starCoronaMesh = new THREE.Mesh(coronaGeo, this.starCoronaMat);
      this.starCoronaMesh.renderOrder = 1;
      this.starGroup.add(this.starCoronaMesh);
    }
    this.sunLight.color.set(system.star.colorHex);
    this.sunLight.intensity = 2.9 + system.star.luminosity * 0.45;
    for (const planet of system.planets) {
      const pv = new PlanetVisual(planet, this.textures, planet.id !== detailedBodyId);
      this.planetVisuals.set(planet.id, pv);
      this.scene.add(pv.group);
    }
    for (const beltData of system.asteroidBelts) {
      const beltVisual = new AsteroidBeltVisual(beltData, this.isSoftwareGl, this.textures);
      this.asteroidBeltVisuals.push(beltVisual);
      this.scene.add(beltVisual.group);
    }
    const sectorNodes = generateUniverseSector(system.sector);
    this.neighborStarsVisual = new GalacticNeighborsVisual(this.currentStarNode, sectorNodes);
    this.scene.add(this.neighborStarsVisual.points);
    this.warmTerrainPrograms();
    this.callbacks.onSystemChanged(system);
  }
  warmTerrainPrograms() {
    const planets = [...this.planetVisuals.values()];
    const vegetation = planets.find(pv => pv.treeTrunkInstanced);
    const spires = planets.find(pv => pv.treeCanopyInstanced && !pv.treeTrunkInstanced);
    const surface = vegetation ?? spires ?? planets.find(pv => pv.planet.landable);
    const near = surface?.ensureNearPatch();
    const prevCastShadow = this.sunLight.castShadow;
    const prevShipVisible = this.builtShip.root.visible;
    const prevContactShadowVisible = this.builtShip.contactShadow.visible;
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.builtShip.root.visible = true;
    this.builtShip.contactShadow.visible = true;
    if (!this.isSoftwareGl) this.renderer.compile(this.scene, this.camera);
    if (!surface) {
      this.sunLight.castShadow = prevCastShadow;
      this.builtShip.root.visible = prevShipVisible;
      this.builtShip.contactShadow.visible = prevContactShadowVisible;
      return;
    }

    // compile() skips the shadow pass and texture uploads. Draw one instance of
    // each surface variant to the normal framebuffer before the first flight frame.
    const props = [...surface.propGroup.children];
    if (vegetation && spires) props.push(spires.treeCanopyInstanced, spires.treeFarInstanced);
    const viewport = this.renderer.getViewport(new THREE.Vector4());
    try {
      for (const mesh of props) {
        mesh.visible = true;
        mesh.count = 1;
      }
      surface.mesoPatch.visible = near.visible = true;
      near.frustumCulled = false;
      this.renderer.setViewport(0, 0, 1, 1);
      this.renderer.render(this.scene, this.camera);
    } finally {
      this.renderer.setViewport(viewport);
      near.frustumCulled = true;
      surface.mesoPatch.visible = near.visible = false;
      for (const mesh of props) {
        mesh.visible = false;
        mesh.count = mesh.instanceMatrix.count;
      }
      this.sunLight.castShadow = prevCastShadow;
      this.builtShip.root.visible = prevShipVisible;
      this.builtShip.contactShadow.visible = prevContactShadowVisible;
    }
  }
  regenerateSystem(seed) {
    this.system = generateSolarSystem(seed);
    this.currentStarNode = {
      id: this.system.id,
      seed: this.system.seed,
      name: this.system.name,
      sector: { ...this.system.sector },
      galacticPosLy: [...this.system.galacticPosLy],
      spectralClass: this.system.star.spectralClass,
      classificationLabel: this.system.star.classificationLabel,
      colorHex: this.system.star.colorHex,
      coronaColorHex: this.system.star.coronaColorHex,
      isBlackHole: this.system.star.isBlackHole,
      isPulsar: this.system.star.isPulsar,
      planetCount: this.system.planets.filter((p) => p.category === "planet").length,
      dwarfCount: this.system.planets.filter((p) => p.category === "dwarf_planet").length,
      cometCount: this.system.planets.filter((p) => p.category === "comet").length,
      asteroidBeltCount: this.system.asteroidBelts.length,
      hasHabitableWorld: this.system.planets.some((p) => p.biome === "terrestrial" || p.biome === "ocean_archipelago"),
      solarMasses: this.system.star.solarMasses
    };
    this.simTimeS = 0;
    this.scene.remove(this.backdropGroup);
    this.backdrop.dispose();
    this.backdrop = createDeepSpaceBackdrop(seed);
    this.backdropGroup = this.backdrop.group;
    this.scene.add(this.backdropGroup);
    this.buildSolarSystemScene(this.system);
    if (this.system.star.isBlackHole || this.system.star.isPulsar) {
      this.spawnAtCentralStar();
    } else {
      const hero = this.system.planets.find((p) => p.biome === "terrestrial") || this.system.planets[1] || this.system.planets[0];
      this.spawnAtPlanet(hero.id);
    }
    this.audio.playChime(580);
  }
  /**
   * Executes an interstellar Alcubierre hyperjump to any star system, pulsar, or relativistic black hole
   * anywhere in the infinite procedural universe!
   */
  jumpToStarSystem(node, arriveAtCentral = false) {
    this.audio.unlock();
    this.currentStarNode = { ...node, sector: { ...node.sector }, galacticPosLy: [...node.galacticPosLy] };
    this.system = generateSolarSystem(this.currentStarNode);
    this.simTimeS = 0;
    this.scene.remove(this.backdropGroup);
    this.backdrop.dispose();
    this.backdrop = createDeepSpaceBackdrop(node.seed);
    this.backdropGroup = this.backdrop.group;
    this.scene.add(this.backdropGroup);
    this.buildSolarSystemScene(this.system);
    if (arriveAtCentral || node.isBlackHole || node.isPulsar) {
      this.spawnAtCentralStar();
    } else {
      const hero = this.system.planets.find((p) => p.biome === "terrestrial") || this.system.planets.find((p) => p.biome === "ocean_archipelago") || this.system.planets[1] || this.system.planets[0];
      this.spawnAtPlanet(hero.id);
    }
    this.hyperdriveVisual.triggerJumpBurst(0.92);
    this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.34);
    this.audio.playHyperJump(true, { jump: true });
    this.flushTelemetryNow();
  }
  /**
   * Spawns the spacecraft in a breathtaking scenic circular orbit directly facing the central Star,
   * Millisecond Neutron Pulsar, or Relativistic Black Hole!
   */
  spawnAtCentralStar() {
    const spawn = computeStarOrbitSpawn(this.system.star);
    this.shipPos = [...spawn.position];
    this.shipVel = [0, 0, 0];
    this.relVel = [0, 0, 0];
    this.angularVel.set(0, 0, 0);
    this.currentTurnRate = 0;
    this.throttle = 0.5;
    this.moveVisualFactor = 0;
    this.fuelTons = this.shipSpecs.fuelCapacityTons;
    this.hullTempC = 22;
    this.isLanded = false;
    this.landedBodyId = null;
    this.clearEva();
    this.gearDeployed = false;
    this.timeWarp = 1;
    this.autopilotMode = "none";
    this.sasMode = "off";
    this.hyperSpeedActive = false;
    this.hyperStopping = false;
    this.hyperStopSpeedKmS = 0;
    this.hyperSpeedFactor = 0;
    this.orbitingStarMode = true;
    this.targetBodyId = "star-prime";
    const fwd = new THREE.Vector3(...spawn.forward).normalize();
    const up = new THREE.Vector3(...spawn.up).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, fwd).normalize();
    const rotMat = new THREE.Matrix4().makeBasis(right, orthoUp, fwd.clone().negate());
    this.shipQuat.setFromRotationMatrix(rotMat);
    this.targetQuat.copy(this.shipQuat);
    _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
    _vUp.set(0, 1, 0).applyQuaternion(this.shipQuat);
    this.currentCamPos.copy(_vForward).multiplyScalar(-0.029 * this.camScale).addScaledVector(_vUp, 95e-4 * this.camScale);
    this.currentCamUp.copy(_vUp);
    this.lastTrajectoryMs = 0;
    this.flushTelemetryNow();
  }
  spawnAtPlanet(planetId, altitudeFraction = 0.24, overlook = false) {
    if (planetId === "star-prime") {
      this.spawnAtCentralStar();
      return;
    }
    const planet = this.system.planets.find((p) => p.id === planetId) || this.system.planets[0];
    const bodyState = getBodyStateAtTime(planet, this.system.planets, this.simTimeS);
    let spawnPos;
    let fwd;
    let up;
    let overlookVel = null;
    if (planet.category === "comet") {
      const toStar = vecNorm(vecScale(bodyState.position, -1));
      const antiSun = vecScale(toStar, -1);
      const side = vecNorm(vecCross([0, 1, 0], toStar));
      const flankDir = vecNorm([
        side[0] * 0.88 + toStar[0] * 0.34,
        0.26,
        side[2] * 0.88 + toStar[2] * 0.34
      ]);
      const standoffR = planet.radius * 5.4;
      spawnPos = vecAdd(bodyState.position, vecScale(flankDir, standoffR));
      const aimTarget = vecAdd(bodyState.position, vecScale(antiSun, planet.radius * 1.4));
      const aimDir = vecNorm(vecSub(aimTarget, spawnPos));
      fwd = new THREE.Vector3(...aimDir).normalize();
      up = new THREE.Vector3(0, 1, 0);
    } else if (overlook && planet.category === "planet") {
      const ov = computeOverlookSpawn(planet, this.system.planets, this.simTimeS);
      spawnPos = ov.position;
      fwd = new THREE.Vector3(...ov.forward).normalize();
      up = new THREE.Vector3(...ov.up).normalize();
      overlookVel = ov.velocity;
    } else {
      const effectiveAltFrac = planet.category === "asteroid" ? Math.max(altitudeFraction, 1.55) : planet.category === "dwarf_planet" ? Math.max(altitudeFraction, 0.62) : altitudeFraction;
      const spawn = computeCircularOrbitSpawn(planet, this.system.planets, this.simTimeS, effectiveAltFrac);
      spawnPos = spawn.position;
      fwd = planet.category === "asteroid" ? new THREE.Vector3(...vecNorm(vecSub(bodyState.position, spawn.position))).normalize() : new THREE.Vector3(...spawn.forward).normalize();
      up = new THREE.Vector3(...spawn.up).normalize();
    }
    this.shipPos = [...spawnPos];
    this.relVel = [0, 0, 0];
    this.shipVel = overlookVel ? [...overlookVel] : [...bodyState.velocity];
    this.angularVel.set(0, 0, 0);
    this.currentTurnRate = 0;
    this.throttle = 0.5;
    this.moveVisualFactor = 0;
    this.fuelTons = this.shipSpecs.fuelCapacityTons;
    this.hullTempC = 22;
    this.isLanded = false;
    this.landedBodyId = null;
    this.clearEva();
    this.gearDeployed = false;
    this.timeWarp = 1;
    this.autopilotMode = "none";
    this.sasMode = "off";
    this.hyperSpeedActive = false;
    this.hyperStopping = false;
    this.hyperStopSpeedKmS = 0;
    this.hyperSpeedFactor = 0;
    this.orbitingStarMode = false;
    this.targetBodyId = planet.id;
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, fwd).normalize();
    const rotMat = new THREE.Matrix4().makeBasis(right, orthoUp, fwd.clone().negate());
    this.shipQuat.setFromRotationMatrix(rotMat);
    this.targetQuat.copy(this.shipQuat);
    _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
    _vUp.set(0, 1, 0).applyQuaternion(this.shipQuat);
    this.currentCamPos.copy(_vForward).multiplyScalar(-0.029 * this.camScale).addScaledVector(_vUp, 0.0115 * this.camScale);
    this.currentCamUp.copy(_vUp);
    this.lastTrajectoryMs = 0;
    this.flushTelemetryNow();
  }
  buildShipVisuals() {
    this.builtShip = buildCustomShip(this.shipConfig, this.textures);
    this.hullScale = this.builtShip.hullScale;
    // Third-person cameras sit a little closer than true scale so the bigger hull reads as bigger
    this.camScale = this.hullScale * 0.82;
    this.hullClearKm = 18e-4 * this.hullScale;
    this.scene.add(this.builtShip.root);
    // Keep engineLight directly in the scene so hiding builtShip.root in interior view never changes active light counts.
    this.engineLightOffset = this.builtShip.engineLight.position.clone();
    this.scene.add(this.builtShip.engineLight);
    this.hyperTrails = this.builtShip.nozzleOffsets.map((_, i) => new HyperTrail(i));
    for (const trail of this.hyperTrails) this.scene.add(trail.group);
  }
  updateShipConfig(config) {
    const fuelPct = this.shipSpecs.fuelCapacityTons > 0 ? this.fuelTons / this.shipSpecs.fuelCapacityTons : 1;
    this.shipConfig = { ...config };
    this.shipSpecs = computeShipSpecs(this.shipConfig);
    this.fuelTons = this.shipSpecs.fuelCapacityTons * Math.max(0.25, fuelPct);
    this.scene.remove(this.builtShip.engineLight);
    this.scene.remove(this.builtShip.root);
    this.builtShip.dispose();
    for (const trail of this.hyperTrails) {
      this.scene.remove(trail.group);
      trail.dispose();
    }
    this.buildShipVisuals();
  }
  setGameState(state) {
    if (state === "playing" && this.gameState === "title" && !this.eva && this.interiorMode === "walk") this.interior.placeAtStart();
    this.gameState = state;
    if (state !== "playing") {
      this.keys.clear();
      this.touchMoveFwd = 0;
      this.touchMoveRight = 0;
      this.touchEvaRun = false;
      this.fireLaserHold = false;
      this.firePlasmaHold = false;
      this.fireEvaPlasmaHold = false;
      this.evaAimZoom = false;
      this.releaseEvaMouse();
      this.audio.silenceLoops();
    }
  }
  setOverlayView(view) {
    this.overlayView = view;
    if (view !== "none") {
      this.keys.clear();
      this.touchMoveFwd = 0;
      this.touchMoveRight = 0;
      this.touchEvaRun = false;
      this.fireLaserHold = false;
      this.firePlasmaHold = false;
      this.fireEvaPlasmaHold = false;
      this.evaAimZoom = false;
      this.releaseEvaMouse();
    }
    if (view === "hangar") {
      this.orbitYaw = 0.62;
      this.orbitPitch = 0.34;
      this.orbitDist = 0.036 * this.camScale;
      _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
      _vUp.set(0, 1, 0).applyQuaternion(this.shipQuat);
      _vRight.set(1, 0, 0).applyQuaternion(this.shipQuat);
      const r = this.orbitDist;
      const lx = Math.cos(this.orbitPitch) * Math.sin(this.orbitYaw) * r;
      const ly = Math.sin(this.orbitPitch) * r + 3e-3 * this.camScale;
      const lz = Math.cos(this.orbitPitch) * Math.cos(this.orbitYaw) * r;
      this.currentCamPos.copy(_vRight).multiplyScalar(lx).addScaledVector(_vUp, ly).addScaledVector(_vForward, -lz);
      this.currentCamUp.copy(_vUp);
    }
  }
  setThrottle(value) {
    this.throttle = Math.max(0, Math.min(1, value));
    this.flushTelemetryNow();
  }
  computeMaxSpeedKmS() {
    if (this.throttle <= 5e-3) return 0;
    const engineBonus = 0.85 + 0.15 * Math.min(1.5, this.shipSpecs.maxThrustKN / 1e4);
    const topKmS = 10.0 * engineBonus;
    return Math.pow(this.throttle, 1.6) * topKmS;
  }
  setRollInput(value) {
    this.rollInput = Math.max(-1, Math.min(1, value));
  }
  setMoveInput(fwd, right) {
    this.touchMoveFwd = Math.max(-1, Math.min(1, Number(fwd) || 0));
    this.touchMoveRight = Math.max(-1, Math.min(1, Number(right) || 0));
  }
  setEvaRun(active) {
    this.touchEvaRun = !!active;
  }
  jumpEvaAction() {
    if (!this.controllingEva) return;
    this.audio.unlock();
    jumpEva(this.eva, this.eva.frame.body.surfaceGravity);
  }
  setEvaAimZoom(active) {
    if (!this.controllingEva || !this.eva?.armed) {
      this.evaAimZoom = false;
      return;
    }
    this.audio.unlock();
    this.evaAimZoom = !!active;
  }
  setEvaFireHold(active) {
    this.audio.unlock();
    if (!this.controllingEva || !this.eva?.armed) {
      this.fireEvaPlasmaHold = false;
      return;
    }
    this.fireEvaPlasmaHold = !!active;
    if (active) this.fireEvaPlasma();
  }
  interactAction() {
    if (this.gameState !== "playing" || this.overlayView !== "none") return;
    this.audio.unlock();
    if (this.eva) this.toggleEva();
    else if (this.interiorMode === "helm") this.leaveHelm();
    else this.interactInterior();
  }
  setSASMode(mode) {
    this.sasMode = mode;
    this.audio.playChime(mode === "off" ? 420 : 680);
    this.flushTelemetryNow();
  }
  updateAutoGear(clearanceKm, canDeploy, playAudio = true) {
    const prev = this.gearDeployed;
    if (this.isLanded) {
      this.gearDeployed = true;
    } else if (!canDeploy) {
      this.gearDeployed = false;
    } else if (clearanceKm <= 4.5) {
      this.gearDeployed = true;
    } else if (clearanceKm >= 5.5) {
      this.gearDeployed = false;
    }
    if (playAudio && this.gearDeployed !== prev) {
      this.audio.playChime(this.gearDeployed ? 520 : 620);
    }
  }
  toggleAntiGravity() {
    this.setAntiGravity(!this.antiGravityEnabled);
  }
  setAntiGravity(enabled) {
    this.audio.unlock();
    this.antiGravityEnabled = enabled;
    this.audio.playChime(enabled ? 780 : 410);
    this.flushTelemetryNow();
  }
  setCameraMode(mode) {
    this.cameraMode = mode;
    this.audio.playChime(600);
    this.flushTelemetryNow();
  }
  get canFireWeapons() {
    return (
      this.gameState === "playing" &&
      this.overlayView === "none" &&
      !this.eva &&
      this.interiorMode === "helm" &&
      !this.hyperSpeedActive &&
      !this.hyperStopping
    );
  }
  setSelectedWeapon(kind) {
    this.selectedWeapon = kind === "plasma" ? "plasma" : "laser";
    this.weapons?.setSelectedWeapon(this.selectedWeapon);
    this.audio.playChime(this.selectedWeapon === "plasma" ? 480 : 720);
    this.flushTelemetryNow();
  }
  setWeaponHold(kind, active) {
    this.audio.unlock();
    if (kind === "plasma") {
      this.firePlasmaHold = !!active;
      if (active) this.firePlasma();
    } else {
      this.fireLaserHold = !!active;
      if (active) this.fireLaser();
    }
  }
  fireLaser() {
    if (!this.canFireWeapons || !this.weapons) return false;
    this.audio.unlock();
    const fired = this.weapons.fireLaser({
      shipPos: this.shipPos,
      shipVel: this.relVel,
      shipQuat: this.shipQuat,
      builtShip: this.builtShip
    });
    if (fired) {
      this.audio.playLaserShot();
      this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.018);
      this.weaponFlashKind = "laser";
      this.weaponFlashUntilS = this.elapsedRealS + 0.12;
    }
    return fired;
  }
  firePlasma() {
    if (!this.canFireWeapons || !this.weapons) return false;
    this.audio.unlock();
    const fired = this.weapons.firePlasma({
      shipPos: this.shipPos,
      shipVel: this.relVel,
      shipQuat: this.shipQuat,
      builtShip: this.builtShip
    });
    if (fired) {
      this.audio.playPlasmaShot();
      this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.065);
      this.weaponFlashKind = "plasma";
      this.weaponFlashUntilS = this.elapsedRealS + 0.2;
    }
    return fired;
  }
  setTimeWarp(warp) {
    // Warp would multiply the per-frame hyperdrive step past the collision-guard range; keep it at 1x while cruising.
    if (this.hyperSpeedActive) return;
    const dom = findDominantBody(this.shipPos, this.system, this.simTimeS);
    const altKm = dom.distanceKm - dom.body.radius;
    const maxSafe = this.isLanded ? 1e3 : altKm < 35 ? 100 : altKm < 120 ? 100 : 1e3;
    this.timeWarp = Math.max(1, Math.min(maxSafe, warp));
    this.flushTelemetryNow();
  }
  setTargetBody(bodyId) {
    this.targetBodyId = bodyId;
    this.audio.playChime(740);
  }
  toggleHyperSpeed() {
    this.setHyperSpeed(!this.hyperSpeedActive);
  }
  setHyperSpeed(active) {
    this.audio.unlock();
    if (active) {
      if (this.hyperStopping) return;
      if (this.isLanded && this.landedBodyId) this.liftOffForHyperdrive();
      const dom = findDominantBody(this.shipPos, this.system, this.simTimeS);
      const relPos = vecSub(this.shipPos, dom.bodyPos);
      const distKm = vecLen(relPos);
      const bodyLocalDir = worldToBodyLocal(dom.body, this.simTimeS, vecNorm(relPos));
      const { surfaceRadiusKm } = computeSurfaceNormalAndSlope(dom.body, bodyLocalDir);
      const terrainAltKm = distKm - surfaceRadiusKm;
      if (!canEngageHyperdrive(this.isLanded, terrainAltKm)) {
        this.audio.playChime(320);
        return;
      }
      this.hyperSpeedActive = true;
      this.hyperStopping = false;
      this.timeWarp = 1;
      this.autopilotMode = "none";
      this.sasMode = "off";
      this.gearDeployed = false;
      this.hyperLockedQuat.copy(this.shipQuat);
      this.targetQuat.copy(this.shipQuat);
      this.currentTurnRate = 0;
      this.hyperdriveVisual.triggerJumpBurst(0.24);
      this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.14);
      this.audio.playHyperJump(true);
    } else if (this.hyperSpeedActive) {
      this.hyperSpeedActive = false;
      this.hyperStopping = true;
      this.hyperStopSpeedKmS = vecLen(this.relVel);
      this.hyperdriveVisual.triggerJumpBurst(0.42);
      this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.16);
      this.audio.playHyperJump(false, { factor: this.hyperSpeedFactor });
    }
  }
  /**
   * A landed ship can't start the hyperdrive from the ground, so lift it to a point
   * clear of the terrain collision shell first (the hyperdrive then starts from the air).
   */
  liftOffForHyperdrive() {
    const body = this.findBody(this.landedBodyId);
    if (body) {
      const bState = this.stateOfBody(body, this.simTimeS);
      const worldDir = rotateBodyLocalToWorld(body, this.simTimeS, this.landedLocalDir);
      const clearanceKm = (body.terrain?.maxElevation ?? 0) + 6;
      this.shipPos = vecAdd(bState.position, vecScale(worldDir, body.radius + clearanceKm));
      this.shipVel = [...bState.velocity];
    }
    this.isLanded = false;
    this.landedBodyId = null;
    this.gearDeployed = false;
  }
  engageAutopilot(mode) {
    this.audio.unlock();
    if (this.hyperSpeedActive) this.setHyperSpeed(false);
    if (mode === "transfer") {
      this.spawnAtPlanet(this.targetBodyId, 0.34);
      this.audio.playChime(820);
      return;
    }
    if (mode === "brake") {
      this.autopilotMode = "brake";
      this.brakeHolding = false;
      this.timeWarp = 1;
      this.audio.playChime(660);
      this.flushTelemetryNow();
      return;
    }
    this.brakeHolding = false;
    this.autopilotMode = this.autopilotMode === mode ? "none" : mode;
    if (this.autopilotMode === "descent") {
      // Capture the sub-ship point before any residual cruise velocity can move it.
      const dom = findDominantBody(this.shipPos, this.system, this.simTimeS);
      this.relVel = [0, 0, 0];
      this.shipVel = dom.distanceKm <= dom.body.soiRadius ? [...dom.bodyVel] : [0, 0, 0];
      this.hyperStopping = false;
      this.hyperSpeedFactor = 0;
      this.timeWarp = 1;
      this.isLanded = false;
      this.landedBodyId = null;
    }
    this.audio.playChime(this.autopilotMode === "none" ? 440 : 780);
    this.flushTelemetryNow();
  }
  /**
   * Map/deep-space shortcut to a scenic site, separate from an in-orbit descent.
   */
  initiateLowApproach(planetId) {
    this.clearEva();
    this.hyperSpeedActive = false;
    this.hyperSpeedFactor = 0;
    const id = planetId || this.targetBodyId;
    const planet = this.system.planets.find((p) => p.id === id) || this.system.planets[1] || this.system.planets[0];
    if (!planet.landable) {
      this.spawnAtPlanet(planet.id, 0.45);
      return;
    }
    const bodyState = getBodyStateAtTime(planet, this.system.planets, this.simTimeS);
    const toStar = vecNorm(vecScale(bodyState.position, -1));
    const side = vecNorm(vecCross([0, 1, 0], toStar));
    let bestDir = vecNorm([
      toStar[0] * 0.78 + side[0] * 0.52,
      0.24,
      toStar[2] * 0.78 + side[2] * 0.52
    ]);
    let bestScore = -999;
    for (let attempt = 0; attempt < 42; attempt++) {
      const ang = (attempt - 18) * 0.085;
      const lat = 0.06 + attempt % 7 * 0.065;
      const cand = vecNorm([
        toStar[0] * Math.cos(ang) + side[0] * Math.sin(ang),
        lat,
        toStar[2] * Math.cos(ang) + side[2] * Math.sin(ang)
      ]);
      const localCand = worldToBodyLocal(planet, this.simTimeS, cand);
      const sample = samplePlanetTerrain(localCand, planet.terrain, 6);
      const { slopeDeg } = computeSurfaceNormalAndSlope(planet, localCand);
      const oceanCut = planet.terrain.hasOcean ? planet.terrain.oceanLevel + 0.045 : -0.5;
      let score = 0;
      if (sample.normalized > oceanCut) score += 20;
      else score -= 50;
      if (sample.normalized > oceanCut && sample.normalized < 0.44) score += 16;
      if (slopeDeg < 14) score += 10;
      score += vecDot(cand, toStar) * 12;
      if (score > bestScore) {
        bestScore = score;
        bestDir = cand;
      }
    }
    const bestLocalDir = worldToBodyLocal(planet, this.simTimeS, bestDir);
    const { surfaceRadiusKm } = computeSurfaceNormalAndSlope(planet, bestLocalDir);
    const approachAltKm = 0.24;
    this.shipPos = vecAdd(bodyState.position, vecScale(bestDir, surfaceRadiusKm + approachAltKm));
    const tangent = vecNorm(vecCross([0, 1, 0], bestDir));
    this.relVel = [0, 0, 0];
    this.shipVel = [...bodyState.velocity];
    const up = new THREE.Vector3(...bestDir).normalize();
    const fwd = new THREE.Vector3(...tangent).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, fwd).normalize();
    this.shipQuat.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, orthoUp, fwd.clone().negate()));
    this.targetQuat.copy(this.shipQuat);
    this.currentTurnRate = 0;
    _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
    _vUp.set(0, 1, 0).applyQuaternion(this.shipQuat);
    this.currentCamPos.copy(_vForward).multiplyScalar(-0.028 * this.camScale).addScaledVector(_vUp, 68e-4 * this.camScale);
    this.currentCamUp.copy(_vUp);
    this.angularVel.set(0, 0, 0);
    this.isLanded = false;
    this.landedBodyId = null;
    this.gearDeployed = true;
    this.timeWarp = 1;
    this.targetBodyId = planet.id;
    this.autopilotMode = "descent";
    this.sasMode = "surface_level";
    this.audio.playChime(760);
  }
  getSystem() {
    return this.system;
  }
  getShipConfig() {
    return { ...this.shipConfig };
  }
  bindEvents() {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onWindowBlur);
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    const dom = this.renderer.domElement;
    dom.style.touchAction = "none";
    dom.addEventListener("pointerdown", this.onPointerDown);
    dom.addEventListener("contextmenu", this.onContextMenu);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("mousemove", this.onLockedMouseMove);
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
    dom.addEventListener("wheel", this.onWheel, { passive: true });
    dom.addEventListener("webglcontextlost", this.onContextLost);
  }
  onContextMenu = (e) => {
    if (this.gameState === "playing" && this.overlayView === "none" && (this.interiorMode === "helm" || this.eva)) {
      e.preventDefault();
    }
  };
  onContextLost = (e) => {
    e.preventDefault();
  };
  onWindowBlur = () => {
    this.releaseEvaMouse();
    this.keys.clear();
    this.isDragging = false;
    this.activePointerId = null;
    this.touchPointers.clear();
    this.lastPinchDist = 0;
    this.touchMoveFwd = 0;
    this.touchMoveRight = 0;
    this.touchEvaRun = false;
    this.rollInput = 0;
    this.fireLaserHold = false;
    this.firePlasmaHold = false;
    this.fireEvaPlasmaHold = false;
    this.evaAimZoom = false;
  };
  onVisibilityChange = () => {
    if (document.hidden) this.onWindowBlur();
  };
  onKeyDown = (e) => {
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (this.gameState !== "playing" || this.overlayView !== "none") return;
    this.audio.unlock();
    const code = e.code;
    if (code === "Space" || code === "KeyW" || code === "KeyS" || code === "KeyA" || code === "KeyD") {
      e.preventDefault();
    }
    if (e.repeat) return;
    this.keys.add(code);
    if (code === "KeyF") {
      if (this.eva) this.toggleEva();
      else if (this.interiorMode === "helm") this.leaveHelm();
      else this.interactInterior();
    } else if (this.eva) {
      if (code === "Space") jumpEva(this.eva, this.eva.frame.body.surfaceGravity);
      else if (code === "Digit1") this.toggleEvaWeapon();
      else if ((code === "KeyJ" || code === "KeyK") && this.eva.armed) this.fireEvaPlasma();
    } else if (this.interiorMode === "walk") {
      // On foot inside the ship: movement keys are read by the cabin walker, flight keys are inert.
    } else {
      if (code === "Space" || code === "KeyB") this.toggleHyperSpeed();
      else if (code === "KeyJ" || code === "ShiftLeft" || code === "ShiftRight") this.fireLaser();
      else if (code === "KeyK") this.firePlasma();
      else if (code === "Digit1") this.setSelectedWeapon("laser");
      else if (code === "Digit2") this.setSelectedWeapon("plasma");
      else if (code === "KeyX") this.setThrottle(0);
      else if (code === "KeyZ") this.setThrottle(1);
      else if (code === "Equal" || code === "BracketRight") this.setThrottle(this.throttle + 0.05);
      else if (code === "Minus" || code === "BracketLeft") this.setThrottle(this.throttle - 0.05);
      else if (code === "KeyV") {
        const order = ["chase", "cockpit", "orbit"];
        const next = order[(order.indexOf(this.cameraMode) + 1) % order.length];
        this.setCameraMode(next);
      } else if (code === "Period") {
        const steps = [1, 10, 100, 1e3];
        const idx = steps.indexOf(this.timeWarp);
        this.setTimeWarp(steps[Math.min(steps.length - 1, idx + 1)]);
      } else if (code === "Comma") {
        const steps = [1, 10, 100, 1e3];
        const idx = steps.indexOf(this.timeWarp);
        this.setTimeWarp(steps[Math.max(0, idx - 1)]);
      }
    }
  };
  onKeyUp = (e) => {
    this.keys.delete(e.code);
  };
  get controllingEva() {
    return this.eva && this.gameState === "playing" && this.overlayView === "none";
  }
  get walkingInside() {
    return !this.eva && this.interiorMode === "walk" && this.gameState === "playing" && this.overlayView === "none";
  }
  get controllingOnFoot() {
    return this.controllingEva || this.walkingInside;
  }
  // The cabin (and its windows onto space) is drawn instead of the exterior hull
  get interiorActive() {
    return this.gameState !== "title" && this.overlayView !== "hangar" && !this.eva && (this.interiorMode === "walk" || this.cameraMode === "cockpit");
  }
  onFootLook(dx, dy) {
    if (this.eva) lookEva(this.eva, dx, dy);
    else this.interior.look(dx, dy);
  }
  interactInterior() {
    if (!this.walkingInside) return;
    const it = this.interior.getInteraction(this.interiorContext());
    if (!it) return;
    this.audio.playChime(560);
    if (it.id === "helm") this.enterHelm();
    else if (it.id === "map" || it.id === "hangar") this.callbacks.onRequestOverlay?.(it.id);
    else if (it.id === "airlock" && this.isLanded) this.toggleEva();
  }
  interiorContext() {
    return { landed: this.isLanded && !!this.landedBodyId && this.landedBodyId !== STAR_BODY_ID, active: this.interiorActive };
  }
  enterHelm() {
    this.interiorMode = "helm";
    this.interior.enterHelm();
    this.cameraMode = "cockpit";
    this.releaseEvaMouse();
    this.keys.clear();
    this.flushTelemetryNow();
  }
  leaveHelm() {
    this.interiorMode = "walk";
    this.interior.leaveHelm();
    this.keys.clear();
    this.lockEvaMouse();
    this.audio.playChime(440);
    this.flushTelemetryNow();
  }
  lockEvaMouse() {
    if (window.matchMedia?.("(pointer: coarse)")?.matches || document.documentElement.classList.contains("touch-device")) return;
    const canvas = this.renderer.domElement;
    if (!canvas.requestPointerLock || document.pointerLockElement === canvas) return;
    canvas.requestPointerLock()?.then(() => {
      if (!this.controllingOnFoot) this.releaseEvaMouse();
      else {
        this.isDragging = false;
        this.activePointerId = null;
      }
    }).catch(error => console.warn("Mouse lock unavailable; drag to look around.", error));
  }
  releaseEvaMouse() {
    if (document.pointerLockElement === this.renderer.domElement) document.exitPointerLock();
    this.isDragging = false;
    this.activePointerId = null;
  }
  onLockedMouseMove = (e) => {
    if (this.controllingOnFoot && document.pointerLockElement === this.renderer.domElement) {
      this.onFootLook(e.movementX * 0.003, e.movementY * 0.003);
    }
  };
  onPointerDown = (e) => {
    if (e.pointerType === "touch") {
      this.audio.unlock();
      this.touchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture failures
      }
      if (this.touchPointers.size === 1) {
        this.isDragging = true;
        this.activePointerId = e.pointerId;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.pointerDragDist = 0;
        this.lastPinchDist = 0;
      } else if (this.touchPointers.size >= 2) {
        const pts = [...this.touchPointers.values()];
        this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        this.isDragging = false;
      }
      return;
    }
    if (e.isPrimary === false) return;
    if (e.pointerType === "mouse" && e.button === 2) {
      if (this.controllingEva && this.eva.armed) {
        e.preventDefault();
        this.audio.unlock();
        this.evaAimZoom = true;
      } else if (this.canFireWeapons) {
        e.preventDefault();
        this.audio.unlock();
        this.firePlasmaHold = true;
        this.firePlasma();
      }
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    this.audio.unlock();
    const lockMouse = this.controllingOnFoot && e.pointerType === "mouse";
    if (lockMouse && document.pointerLockElement === this.renderer.domElement) {
      if (this.controllingEva && this.eva.armed) {
        this.fireEvaPlasmaHold = true;
        this.fireEvaPlasma();
      }
      return;
    }
    this.isDragging = true;
    this.activePointerId = e.pointerId;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.pointerDragDist = 0;
    if (lockMouse) this.lockEvaMouse();
    else e.currentTarget.setPointerCapture(e.pointerId);
  };
  onPointerMove = (e) => {
    if (e.pointerType === "touch" && this.touchPointers.has(e.pointerId)) {
      this.touchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.touchPointers.size >= 2) {
        const pts = [...this.touchPointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (this.lastPinchDist > 0) {
          const delta = dist - this.lastPinchDist;
          if (this.controllingEva) {
            this.eva.distance = THREE.MathUtils.clamp(this.eva.distance - delta * 0.015, 2.2, 8);
          } else if (this.overlayView === "hangar" || this.cameraMode === "orbit") {
            this.orbitDist = Math.max(
              0.016 * this.camScale,
              Math.min(0.11 * this.camScale, this.orbitDist * (1 - delta * 0.0035))
            );
          }
        }
        this.lastPinchDist = dist;
        return;
      }
    }
    if (!this.isDragging || e.pointerId !== this.activePointerId) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.pointerDragDist += Math.hypot(dx, dy);
    if (this.controllingOnFoot) {
      if (document.pointerLockElement !== this.renderer.domElement) {
        const lookSens = e.pointerType === "touch" ? 5.5e-3 : 5e-3;
        this.onFootLook(dx * lookSens, dy * lookSens);
      }
    } else if (this.overlayView === "hangar" || this.cameraMode === "orbit") {
      this.orbitYaw -= dx * 7e-3;
      this.orbitPitch = Math.max(-1.25, Math.min(1.25, this.orbitPitch + dy * 6e-3));
    } else if (this.gameState === "playing" && this.overlayView === "none" && !this.isLanded && !this.hyperSpeedActive && !this.hyperStopping && this.interiorMode === "helm" && (dx !== 0 || dy !== 0)) {
      const sensitivity = e.pointerType === "touch" ? 5e-3 : 3e-3;
      _qA.setFromAxisAngle(_vAxisY, -dx * sensitivity);
      _qB.setFromAxisAngle(_vAxisX, -dy * sensitivity);
      this.targetQuat.multiply(_qA).multiply(_qB).normalize();
      this.mouseYawInput = Math.sign(-dx);
      this.mousePitchInput = Math.sign(-dy);
      if (this.autopilotMode !== "none") {
        this.autopilotMode = "none";
        this.brakeHolding = false;
        this.flushTelemetryNow();
      }
      if (this.sasMode !== "off") {
        this.sasMode = "off";
        this.flushTelemetryNow();
      }
    }
  };
  onPointerUp = (e) => {
    if (e.pointerType === "touch") {
      const hadPinch = this.touchPointers.size >= 2;
      this.touchPointers.delete(e.pointerId);
      if (this.touchPointers.size < 2) this.lastPinchDist = 0;
      if (this.touchPointers.size === 1) {
        const [remId, remPt] = this.touchPointers.entries().next().value;
        this.activePointerId = remId;
        this.lastPointerX = remPt.x;
        this.lastPointerY = remPt.y;
        this.isDragging = true;
        return;
      }
      if (e.pointerId !== this.activePointerId) return;
      const wasQuickTap = !hadPinch && this.pointerDragDist < 8;
      this.isDragging = false;
      this.activePointerId = null;
      if (wasQuickTap && this.controllingEva && this.eva.armed) {
        this.fireEvaPlasma();
      } else if (wasQuickTap && this.canFireWeapons) {
        if (this.selectedWeapon === "plasma") this.firePlasma();
        else this.fireLaser();
      }
      return;
    }
    if (e.pointerType === "mouse" && e.button === 2) {
      this.firePlasmaHold = false;
      this.evaAimZoom = false;
      return;
    }
    if (e.pointerType === "mouse" && e.button === 0) {
      this.fireEvaPlasmaHold = false;
    }
    if (e.pointerId !== this.activePointerId) return;
    const wasQuickClick = this.pointerDragDist < 6;
    this.isDragging = false;
    this.activePointerId = null;
    if (wasQuickClick && this.controllingEva && this.eva.armed) {
      this.fireEvaPlasma();
    } else if (wasQuickClick && this.canFireWeapons) {
      if (this.selectedWeapon === "plasma") this.firePlasma();
      else this.fireLaser();
    }
  };
  onWheel = (e) => {
    if (this.controllingEva) {
      this.eva.distance = THREE.MathUtils.clamp(this.eva.distance + Math.sign(e.deltaY) * 0.35, 2.2, 8);
    } else if (this.walkingInside) {
      // nothing to zoom while walking the cabin
    } else if (this.overlayView === "hangar" || this.cameraMode === "orbit") {
      this.orbitDist = Math.max(0.016 * this.camScale, Math.min(0.11 * this.camScale, this.orbitDist * (1 + Math.sign(e.deltaY) * 0.1)));
    } else if (this.gameState === "playing" && this.overlayView === "none" && !this.hyperSpeedActive && !this.hyperStopping) {
      this.setThrottle(this.throttle + (e.deltaY < 0 ? 0.05 : -0.05));
    }
  };
  handleResize() {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.syncBloomSize();
  }
  syncBloomSize() {
    if (!this.bloom) return;
    const size = new THREE.Vector2();
    this.renderer.getDrawingBufferSize(size);
    this.bloom.setSize(size.x, size.y);
  }
  alignShipToward(targetForward, targetUp, dt, strength = 4.2) {
    const fwd = targetForward.clone().normalize();
    let up = targetUp.clone().normalize();
    if (Math.abs(fwd.dot(up)) > 0.96) {
      up.set(1, 0, 0);
    }
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const orthoUp = new THREE.Vector3().crossVectors(right, fwd).normalize();
    _mA.makeBasis(right, orthoUp, fwd.clone().negate());
    _qB.setFromRotationMatrix(_mA);
    this.targetQuat.copy(_qB);
    this.shipQuat.slerp(_qB, 1 - Math.exp(-strength * dt));
    this.angularVel.multiplyScalar(Math.exp(-5 * dt));
  }
  stepSimulation(rawDt) {
    const dt = Math.min(rawDt, 0.05);
    this.elapsedRealS += dt;
    const isPlayingSim = this.gameState === "playing" && this.overlayView === "none";
    const simDt = isPlayingSim ? dt * this.timeWarp : dt * 0.4;
    const prevSimTimeS = this.simTimeS;
    const preDom = findDominantBody(this.shipPos, this.system, prevSimTimeS);
    this.simTimeS += simDt;
    const dom = findDominantBody(this.shipPos, this.system, this.simTimeS);
    if (this.orbitingStarMode && dom.distanceKm <= dom.body.soiRadius) {
      this.orbitingStarMode = false;
    }
    const useStarRef = this.orbitingStarMode || dom.distanceKm > dom.body.soiRadius;
    const bodyAfter = useStarRef ? { position: [0, 0, 0], velocity: [0, 0, 0] } : getBodyStateAtTime(dom.body, this.system.planets, this.simTimeS);
    const bodyBefore = useStarRef ? [0, 0, 0] : preDom.body.id === dom.body.id ? preDom.bodyPos : getBodyStateAtTime(dom.body, this.system.planets, prevSimTimeS).position;
    const deltaBodyPos = vecSub(bodyAfter.position, bodyBefore);
    // Hyperdrive flies in the inertial frame; otherwise the ship co-moves with the dominant body and the trail must too
    this.trailFrameShift = this.hyperSpeedActive ? [0, 0, 0] : deltaBodyPos;
    const relPos = vecSub(this.shipPos, bodyBefore);
    const distKm = vecLen(relPos);
    const localDir = vecNorm(relPos);
    const bodyLocalDirPre = worldToBodyLocal(dom.body, prevSimTimeS, localDir);
    const { normal: localSurfNormalPre, surfaceRadiusKm } = computeSurfaceNormalAndSlope(
      dom.body,
      bodyLocalDirPre
    );
    const surfaceNormal = rotateBodyLocalToWorld(dom.body, prevSimTimeS, localSurfNormalPre);
    const terrainAltKm = distKm - surfaceRadiusKm;
    const preGearClearanceKm = useStarRef ? Math.max(0, distKm - this.system.star.radius) : terrainAltKm;
    const preGearCanDeploy = (useStarRef || dom.body.landable) && !this.hyperSpeedActive && !this.hyperStopping;
    this.updateAutoGear(preGearClearanceKm, preGearCanDeploy, isPlayingSim);
    const atmPressure = computeAtmosphericPressure(dom.body, distKm - dom.body.radius);
    let pitchIn = this.mousePitchInput;
    let yawIn = this.mouseYawInput;
    this.mousePitchInput = 0;
    this.mouseYawInput = 0;
    let rollIn = 0;
    let moveFwd = 0;
    let moveRight = 0;
    let walkFwd = 0;
    let walkRight = 0;
    if (isPlayingSim) {
      if (!this.eva && this.interiorMode === "helm") {
        if (this.keys.has("KeyQ")) rollIn += 1;
        if (this.keys.has("KeyE")) rollIn -= 1;
        rollIn = Math.max(-1, Math.min(1, rollIn + this.rollInput));
      }
      const keyFwd = (this.keys.has("KeyW") ? 1 : 0) - (this.keys.has("KeyS") ? 1 : 0);
      const keyRight = (this.keys.has("KeyD") ? 1 : 0) - (this.keys.has("KeyA") ? 1 : 0);
      moveFwd = Math.max(-1, Math.min(1, keyFwd + this.touchMoveFwd));
      moveRight = Math.max(-1, Math.min(1, keyRight + this.touchMoveRight));
      if (!this.eva && this.interiorMode === "walk") {
        walkFwd = moveFwd;
        walkRight = moveRight;
        moveFwd = 0;
        moveRight = 0;
      }
      if ((moveFwd !== 0 || moveRight !== 0 || rollIn !== 0) && this.autopilotMode !== "none" && !this.hyperSpeedActive && !this.hyperStopping) {
        this.autopilotMode = "none";
      }
      if (rollIn !== 0 && this.sasMode !== "off") {
        this.sasMode = "off";
      }
    }
    const maxSpeedKmS = this.computeMaxSpeedKmS();
    if (isPlayingSim && !this.hyperSpeedActive && !this.hyperStopping) {
      if (this.isLanded && !this.eva && (moveFwd !== 0 || moveRight !== 0) && maxSpeedKmS > 0) {
        const landedBody = this.findBody(this.landedBodyId) || dom.body;
        const takeoffWorldDir = rotateBodyLocalToWorld(landedBody, prevSimTimeS, this.landedLocalDir);
        this.isLanded = false;
        this.landedBodyId = null;
        this.autopilotMode = "none";
        this.shipPos = vecAdd(this.shipPos, vecScale(takeoffWorldDir, 3e-3 * this.hullScale));
      }
      if (!this.isLanded) {
        if (this.autopilotMode === "descent") {
          const surfUp = new THREE.Vector3(...localDir).lerp(
            _vA.set(...surfaceNormal), 1 - THREE.MathUtils.smoothstep(terrainAltKm, 0.012, 0.35)
          ).normalize();
          const levelFwd = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), surfUp);
          if (levelFwd.lengthSq() < 0.01) levelFwd.set(1, 0, 0);
          this.alignShipToward(levelFwd.normalize(), surfUp, dt, 4.5);
        } else if (this.sasMode === "surface_level") {
          const surfUp = new THREE.Vector3(...surfaceNormal).normalize();
          _vForward.set(0, 0, -1).applyQuaternion(this.targetQuat);
          const projFwd = _vForward.clone().addScaledVector(surfUp, -_vForward.dot(surfUp));
          if (projFwd.lengthSq() < 0.01) projFwd.set(1, 0, 0);
          this.alignShipToward(projFwd.normalize(), surfUp, dt, 4.2);
        } else {
          if (rollIn !== 0) {
            _qA.setFromAxisAngle(_vAxisZ, rollIn * 1.75 * dt);
            this.targetQuat.multiply(_qA).normalize();
          }
          const steerAngle = this.shipQuat.angleTo(this.targetQuat);
          if (steerAngle > 1e-5) {
            const maxTurnRate = Math.max(1.35, Math.min(2.35, 1.45 * this.shipSpecs.rcsTorque));
            const desiredRate = Math.min(maxTurnRate, steerAngle * 6.5);
            this.currentTurnRate = THREE.MathUtils.damp(this.currentTurnRate, desiredRate, 11.0, dt);
            const stepAngle = Math.min(steerAngle, this.currentTurnRate * dt);
            this.shipQuat.rotateTowards(this.targetQuat, stepAngle);
          } else {
            this.currentTurnRate = THREE.MathUtils.damp(this.currentTurnRate, 0, 12.0, dt);
          }
        }
      }
    }
    const steerErr = this.hyperSpeedActive || this.hyperStopping ? 0 : this.shipQuat.angleTo(this.targetQuat);
    for (const cone of this.builtShip.rcsCones) {
      cone.mesh.visible = !this.isLanded && (
        cone.axis === "pitch+" && pitchIn > 0.1 ||
        cone.axis === "pitch-" && pitchIn < -0.1 ||
        cone.axis === "yaw+" && yawIn > 0.1 ||
        cone.axis === "yaw-" && yawIn < -0.1 ||
        cone.axis === "roll+" && rollIn > 0.1 ||
        cone.axis === "roll-" && rollIn < -0.1 ||
        steerErr > 0.08 && (cone.axis === "yaw+" || cone.axis === "yaw-")
      );
    }
    let hasMovementCommand = false;
    let weaponCoRotQuat = null;
    let weaponCoRotCenter = bodyAfter.position;
    if (this.hyperSpeedActive && isPlayingSim) {
      this.shipQuat.copy(this.hyperLockedQuat);
      this.targetQuat.copy(this.hyperLockedQuat);
      this.currentTurnRate = 0;
      const prevFactor = this.hyperSpeedFactor;
      this.hyperSpeedFactor = Math.min(1, this.hyperSpeedFactor + simDt / 3.0);
      if (prevFactor < 0.96 && this.hyperSpeedFactor >= 0.96) {
        this.hyperdriveVisual.triggerJumpBurst(0.55);
      }
      let nearestSurfaceDistKm = Number.POSITIVE_INFINITY;
      for (const planet of this.system.planets) {
        const pState = getBodyStateAtTime(planet, this.system.planets, this.simTimeS);
        const distToCenter = vecLen(vecSub(pState.position, this.shipPos));
        nearestSurfaceDistKm = Math.min(nearestSurfaceDistKm, Math.max(0, distToCenter - planet.radius));
      }
      // Sweep with the same speed the ship will actually fly this frame (already slowed near surfaces).
      _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
      const fwdVec = [_vForward.x, _vForward.y, _vForward.z];
      const hyperKmS = computeHyperSpeedKmS(this.hyperSpeedFactor, nearestSurfaceDistKm);
      const stepLen = hyperKmS * simDt;
      let unsafeApproach = false;
      let maxSafeStepFrac = 1;
      for (const planet of this.system.planets) {
        const pState = getBodyStateAtTime(planet, this.system.planets, this.simTimeS);
        const toPlanet = vecSub(pState.position, this.shipPos);
        const distToCenter = vecLen(toPlanet);
        // Collision shell just above the highest terrain (+4 km clearance), so close flying can still engage and leave
        const safeR = planet.radius + (planet.terrain?.maxElevation ?? 0) + 4;
        const along = vecDot(toPlanet, fwdVec);
        if (along > 0 && distToCenter < safeR) {
          unsafeApproach = true;
        } else if (stepLen > 1e-3 && along > 0 && along < stepLen + safeR) {
          const perpSq = Math.max(0, distToCenter * distToCenter - along * along);
          if (perpSq < safeR * safeR) {
            const hitDist = Math.max(0, along - Math.sqrt(safeR * safeR - perpSq));
            const frac = hitDist / stepLen;
            if (frac < maxSafeStepFrac) {
              maxSafeStepFrac = frac;
              unsafeApproach = frac <= 0.02;
            }
          }
        }
      }
      this.relVel = [fwdVec[0] * hyperKmS, fwdVec[1] * hyperKmS, fwdVec[2] * hyperKmS];
      this.shipVel = vecAdd(bodyAfter.velocity, this.relVel);
      this.shipPos = vecAdd(this.shipPos, vecScale(this.relVel, simDt * maxSafeStepFrac));
      this.gForce = THREE.MathUtils.damp(this.gForce, 0.35 + this.hyperSpeedFactor * 1.45, 5, dt);
      this.hullTempC = THREE.MathUtils.damp(this.hullTempC, 22, 2, dt);
      if (unsafeApproach || maxSafeStepFrac < 1) {
        this.setHyperSpeed(false);
      }
    } else if (this.hyperStopping) {
      this.shipQuat.copy(this.hyperLockedQuat);
      this.targetQuat.copy(this.hyperLockedQuat);
      this.currentTurnRate = 0;
      this.hyperSpeedFactor = Math.max(0, this.hyperSpeedFactor - simDt / 0.22);
      const stopStep = Math.max(this.hyperStopSpeedKmS / 0.2, 15) * simDt;
      const curMag = vecLen(this.relVel);
      if (curMag <= stopStep) {
        this.relVel = [0, 0, 0];
      } else {
        this.relVel = vecScale(this.relVel, (curMag - stopStep) / curMag);
      }
      this.shipPos = vecAdd(this.shipPos, vecAdd(deltaBodyPos, vecScale(this.relVel, simDt)));
      this.shipVel = vecAdd(bodyAfter.velocity, this.relVel);
      this.gForce = THREE.MathUtils.damp(this.gForce, 0, 12, dt);
      this.hullTempC = THREE.MathUtils.damp(this.hullTempC, 22, 4, dt);
      if (this.hyperSpeedFactor <= 1e-4 && vecLen(this.relVel) <= 1e-4) {
        this.hyperSpeedFactor = 0;
        this.relVel = [0, 0, 0];
        this.shipVel = [...bodyAfter.velocity];
        this.hyperStopping = false;
      }
    } else if (this.isLanded && this.landedBodyId) {
      const landedBody = this.findBody(this.landedBodyId) || dom.body;
      const bState = this.stateOfBody(landedBody, this.simTimeS);
      const { surfaceRadiusKm: sRad } = computeSurfaceNormalAndSlope(landedBody, this.landedLocalDir);
      const padHeight = this.gearDeployed ? this.builtShip.gearFootOffsetKm : this.hullClearKm;
      const worldDir = rotateBodyLocalToWorld(landedBody, this.simTimeS, this.landedLocalDir);
      this.shipPos = vecAdd(bState.position, vecScale(worldDir, sRad + padHeight));
      const spinDelta = computeBodySpinDeltaQuat(landedBody, prevSimTimeS, this.simTimeS, 1);
      this.shipQuat.premultiply(spinDelta).normalize();
      this.targetQuat.premultiply(spinDelta).normalize();
      this.currentCamPos.applyQuaternion(spinDelta);
      this.currentCamUp.applyQuaternion(spinDelta).normalize();
      if (this.landedBodyId !== STAR_BODY_ID) {
        weaponCoRotQuat = _qWeaponCoRot.copy(spinDelta);
        weaponCoRotCenter = bState.position;
      }
      this.relVel = [0, 0, 0];
      this.shipVel = [...bState.velocity];
      this.gForce = 0;
      this.hullTempC = THREE.MathUtils.damp(this.hullTempC, 22, 2.5, dt);
    } else if (this.gameState === "playing" || this.gameState === "title") {
      let coRotW = 0;
      if (!useStarRef && !this.hyperSpeedActive && !this.hyperStopping) {
        if (dom.body.atmosphere.enabled) {
          const atmoH = Math.max(1, dom.body.atmosphere.height);
          coRotW = Math.max(0, Math.min(1, 1 - (terrainAltKm - atmoH * 0.45) / (atmoH * 0.55)));
        } else {
          const coRotMaxAlt = Math.max(12, dom.body.radius * 0.12);
          coRotW = Math.max(0, Math.min(1, 1 - (terrainAltKm - coRotMaxAlt * 0.35) / (coRotMaxAlt * 0.65)));
        }
      }
      let targetRelVel = [0, 0, 0];
      let accelRateKmS2 = Math.max(maxSpeedKmS, vecLen(this.relVel) * 0.75, 0.04) / 1.05;
      if (isPlayingSim && this.autopilotMode === "descent") {
        hasMovementCommand = true;
        if (!useStarRef) coRotW = 1;
        const clearance = useStarRef ? distKm - this.system.star.radius : terrainAltKm;
        const sinkKmS = clearance > 8 ? clearance * 0.08 : clearance > 1.2 ? 0.14 : clearance > 0.25 ? 0.032 : clearance > 0.04 ? 0.01 : 4e-3;
        targetRelVel = vecScale(localDir, -sinkKmS);
        accelRateKmS2 = Math.max(sinkKmS * 2.5, 0.08);
      } else if (isPlayingSim && this.autopilotMode === "brake") {
        targetRelVel = [0, 0, 0];
        accelRateKmS2 = Math.max(maxSpeedKmS, vecLen(this.relVel) * 2.5, 0.25) / 0.32;
        if (vecLen(this.relVel) < 1e-3) {
          this.relVel = [0, 0, 0];
          this.autopilotMode = "none";
          this.audio.playChime(880);
        }
      } else if (isPlayingSim && (moveFwd !== 0 || moveRight !== 0) && maxSpeedKmS > 0) {
        hasMovementCommand = true;
        const thrustScale = Math.min(1, Math.hypot(moveFwd, moveRight));
        _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
        _vRight.set(1, 0, 0).applyQuaternion(this.shipQuat);
        _vA.copy(_vForward).multiplyScalar(moveFwd).addScaledVector(_vRight, moveRight);
        if (_vA.lengthSq() > 1e-6) _vA.normalize();
        const scaledMax = maxSpeedKmS * thrustScale;
        targetRelVel = [_vA.x * scaledMax, _vA.y * scaledMax, _vA.z * scaledMax];
        accelRateKmS2 = Math.max(maxSpeedKmS, 0.04) / 1.5;
      }
      if (!useStarRef && coRotW > 1e-4) {
        weaponCoRotQuat = _qWeaponCoRot.copy(computeBodySpinDeltaQuat(dom.body, prevSimTimeS, this.simTimeS, coRotW));
        weaponCoRotCenter = bodyAfter.position;
      }
      const prevSpeed = vecLen(this.relVel);
      const subSteps = this.timeWarp > 10 ? 8 : this.timeWarp > 1 ? 4 : 1;
      const stepDt = simDt / subSteps;
      const deltaBodyStep = vecScale(deltaBodyPos, 1 / subSteps);
      for (let s = 0; s < subSteps; s++) {
        const tSub0 = prevSimTimeS + stepDt * s;
        const tSub1 = prevSimTimeS + stepDt * (s + 1);
        const stepBodyBefore = vecAdd(bodyBefore, vecScale(deltaBodyPos, s / subSteps));
        const stepBodyPos = vecAdd(bodyBefore, vecScale(deltaBodyPos, (s + 1) / subSteps));
        if (coRotW > 1e-4) {
          const spinQ = computeBodySpinDeltaQuat(dom.body, tSub0, tSub1, coRotW);
          _vA.set(
            this.shipPos[0] - stepBodyBefore[0],
            this.shipPos[1] - stepBodyBefore[1],
            this.shipPos[2] - stepBodyBefore[2]
          ).applyQuaternion(spinQ);
          this.shipPos = [
            stepBodyBefore[0] + _vA.x,
            stepBodyBefore[1] + _vA.y,
            stepBodyBefore[2] + _vA.z
          ];
          _vA.set(this.relVel[0], this.relVel[1], this.relVel[2]).applyQuaternion(spinQ);
          this.relVel = [_vA.x, _vA.y, _vA.z];
          _vA.set(targetRelVel[0], targetRelVel[1], targetRelVel[2]).applyQuaternion(spinQ);
          targetRelVel = [_vA.x, _vA.y, _vA.z];
          this.shipQuat.premultiply(spinQ).normalize();
          this.targetQuat.premultiply(spinQ).normalize();
          this.currentCamPos.applyQuaternion(spinQ);
          this.currentCamUp.applyQuaternion(spinQ).normalize();
        }
        const diff = vecSub(targetRelVel, this.relVel);
        const diffLen = vecLen(diff);
        const maxStep = accelRateKmS2 * stepDt;
        if (diffLen <= maxStep) {
          this.relVel = targetRelVel;
        } else {
          this.relVel = vecAdd(this.relVel, vecScale(diff, maxStep / diffLen));
        }
        this.shipPos = vecAdd(this.shipPos, vecAdd(deltaBodyStep, vecScale(this.relVel, stepDt)));
        this.shipVel = vecAdd(bodyAfter.velocity, this.relVel);
        if (!useStarRef && dom.body.landable) {
          const postRel = vecSub(this.shipPos, stepBodyPos);
          const postDist = vecLen(postRel);
          const postDir = vecNorm(postRel);
          const postBodyLocalDir = worldToBodyLocal(dom.body, tSub1, postDir);
          const { normal: postLocalSurfNormal, surfaceRadiusKm: postSurfR } = computeSurfaceNormalAndSlope(
            dom.body,
            postBodyLocalDir
          );
          const postSurfNormal = rotateBodyLocalToWorld(dom.body, tSub1, postLocalSurfNormal);
          const clearanceKm = this.gearDeployed ? this.builtShip.gearFootOffsetKm : this.hullClearKm;
          if (postDist <= postSurfR + clearanceKm) {
            const radialVel = vecDot(this.relVel, postDir);
            const pushingUp = hasMovementCommand && vecDot(targetRelVel, postDir) > 0.01;
            this.shipPos = vecAdd(stepBodyPos, vecScale(postDir, postSurfR + clearanceKm));
            if (!pushingUp && (this.autopilotMode === "descent" || radialVel <= 0)) {
              this.isLanded = true;
              this.landedBodyId = dom.body.id;
              this.landedLocalDir = postBodyLocalDir;
              this.relVel = [0, 0, 0];
              this.shipVel = [...bodyAfter.velocity];
              this.autopilotMode = "none";
              this.timeWarp = 1;
              this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.24);
              const sUp = new THREE.Vector3(...postSurfNormal).normalize();
              _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
              const projF = _vForward.clone().addScaledVector(sUp, -_vForward.dot(sUp));
              if (projF.lengthSq() < 0.01) projF.set(1, 0, 0);
              this.alignShipToward(projF.normalize(), sUp, 1, 20);
              this.audio.playTouchdown();
              break;
            } else if (radialVel < 0) {
              this.relVel = vecSub(this.relVel, vecScale(postDir, radialVel));
              this.shipVel = vecAdd(bodyAfter.velocity, this.relVel);
            }
          }
        }
      }
      const curSpeed = vecLen(this.relVel);
      const accelG = Math.abs(curSpeed - prevSpeed) / Math.max(1e-4, simDt) * 1e3 / 9.81;
      this.gForce = THREE.MathUtils.damp(this.gForce, accelG, 6, dt);
      const speedMs = curSpeed * 1e3;
      const heatRate = atmPressure * Math.pow(Math.max(0, speedMs - 450) / 1400, 1.8) * 320;
      const targetTemp = 22 + heatRate * (1.15 - this.shipSpecs.heatTolerance * 4e-3);
      this.hullTempC = THREE.MathUtils.damp(this.hullTempC, Math.min(950, targetTemp), 2.8, dt);
    }
    const evaRunning = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchEvaRun;
    if (this.eva) this.updateEva(isPlayingSim ? dt : 0, moveFwd, moveRight, evaRunning);
    // Sun surface: touch down on the photosphere the same way planets are landed on
    if (!this.isLanded && !this.hyperSpeedActive && !this.hyperStopping) {
      const starR = this.system.star.radius;
      const starClearKm = this.gearDeployed ? this.builtShip.gearFootOffsetKm : this.hullClearKm;
      const starDistKm = vecLen(this.shipPos);
      if (starDistKm > 0 && starDistKm <= starR + starClearKm) {
        const starUp = vecNorm(this.shipPos);
        const radialVel = vecDot(this.relVel, starUp);
        this.shipPos = vecScale(starUp, starR + starClearKm);
        if (radialVel <= 0 || this.autopilotMode === "descent") {
          this.isLanded = true;
          this.landedBodyId = STAR_BODY_ID;
          this.landedLocalDir = worldToBodyLocal(this.starBody, this.simTimeS, starUp);
          this.relVel = [0, 0, 0];
          this.shipVel = [0, 0, 0];
          this.autopilotMode = "none";
          this.audio.playTouchdown();
        }
      }
    }
    if (this.isLanded && this.landedBodyId === STAR_BODY_ID) {
      this.hullTempC = THREE.MathUtils.damp(this.hullTempC, 950, 2.8, dt);
    }
    // Recompute post-step relative state at current simTimeS so camera, LOD patches, props, and telemetry never lag behind planetary motion
    const postDom = this.isLanded && this.landedBodyId ? (() => {
      const landedBody = this.findBody(this.landedBodyId) || dom.body;
      const bState = this.stateOfBody(landedBody, this.simTimeS);
      return {
        body: landedBody,
        bodyPos: bState.position,
        bodyVel: bState.velocity,
        distanceKm: vecLen(vecSub(this.shipPos, bState.position))
      };
    })() : findDominantBody(this.shipPos, this.system, this.simTimeS);
    const postRelPos = vecSub(this.shipPos, postDom.bodyPos);
    const postUseStarRef = this.orbitingStarMode || postDom.distanceKm > postDom.body.soiRadius;
    const postRelVel = postUseStarRef ? [...this.relVel] : vecSub(this.shipVel, postDom.bodyVel);
    const postDistKm = vecLen(postRelPos);
    const postWorldDir = this.isLanded && this.landedBodyId ? rotateBodyLocalToWorld(postDom.body, this.simTimeS, this.landedLocalDir) : vecNorm(postRelPos);
    const postBodyLocalDir = this.isLanded && this.landedBodyId ? [...this.landedLocalDir] : worldToBodyLocal(postDom.body, this.simTimeS, postWorldDir);
    const {
      slopeDeg: postSlopeDeg,
      surfaceRadiusKm: postSurfaceRadiusKm
    } = computeSurfaceNormalAndSlope(postDom.body, postBodyLocalDir);
    const postTerrainAltKm = Math.max(0, postDistKm - postSurfaceRadiusKm);
    const postAtmPressure = computeAtmosphericPressure(postDom.body, postDistKm - postDom.body.radius);
    const postGearClearanceKm = postUseStarRef ? Math.max(0, postDistKm - this.system.star.radius) : postTerrainAltKm;
    const postGearCanDeploy = (postUseStarRef || postDom.body.landable) && !this.hyperSpeedActive && !this.hyperStopping;
    this.updateAutoGear(postGearClearanceKm, postGearCanDeploy, isPlayingSim);
    const targetGear = this.gearDeployed || this.isLanded ? 1 : 0;
    this.gearDeployAnim = THREE.MathUtils.damp(this.gearDeployAnim, targetGear, 5.5, dt);
    for (const gp of this.builtShip.gearPivots) {
      const fold = 1 - this.gearDeployAnim;
      gp.group.rotation.z = gp.baseAngle * this.gearDeployAnim;
      gp.group.rotation.x = (gp.foldAngle ?? 0) * fold;
      gp.group.scale.y = 0.05 + 0.95 * this.gearDeployAnim;
      gp.group.visible = this.gearDeployAnim > 0.04;
    }
    const speedRatio = maxSpeedKmS > 1e-4 ? Math.min(1, vecLen(this.relVel) / maxSpeedKmS) : 0;
    const targetMoveVisual = isPlayingSim && (this.hyperSpeedActive || this.hyperStopping)
      ? Math.max(0.25, this.hyperSpeedFactor)
      : isPlayingSim && !this.isLanded
      ? Math.min(1, speedRatio * 0.72 + (hasMovementCommand ? 0.35 : 0))
      : this.gameState === "title"
      ? 0.22
      : 0;
    this.moveVisualFactor = THREE.MathUtils.damp(this.moveVisualFactor, targetMoveVisual, 8, dt);
    const activeThrottle = this.moveVisualFactor;
    // Afterburner: lit for the whole hyperdrive (spooling up with the drive), or forward thrust (W) at high throttle when flying free
    const flightAfterburn = isPlayingSim && moveFwd > 0.25 && this.throttle >= AFTERBURN_MIN_THROTTLE && !this.eva && !this.isLanded && !this.hyperSpeedActive && !this.hyperStopping;
    const afterburnTarget = this.hyperSpeedActive ? this.hyperSpeedFactor : flightAfterburn ? 1 : 0;
    this.afterburnAmount = THREE.MathUtils.damp(this.afterburnAmount, afterburnTarget, afterburnTarget > this.afterburnAmount ? 14 : 6, dt);
    // Flame colour follows exhaust speed through the blackbody curve (orange at crawl → blue-white at hyperdrive)
    const exhaustSpeedKmS = vecLen(this.relVel);
    const plumeThrottle = this.builtShip.isInterceptor && !this.isLanded
      ? Math.max(activeThrottle, 0.28)
      : activeThrottle;
    for (const plume of this.builtShip.plumeMaterials) {
      const u = plume.uniforms;
      u.uTime.value = this.elapsedRealS;
      u.uThrottle.value = plumeThrottle;
      u.uPressure.value = postAtmPressure * (1 - this.hyperSpeedFactor);
      u.uHyper.value = this.hyperSpeedFactor;
      u.uAmount.value = this.afterburnAmount;
      u.uLength.value = 2 + 4 * plumeThrottle + AFTERBURN_LENGTH_UNITS * this.afterburnAmount + 4 * this.hyperSpeedFactor;
      setAfterburnFlameColor(plume, exhaustSpeedKmS);
    }
    for (const tMat of this.builtShip.throatMaterials) {
      if (this.builtShip.isInterceptor) {
        tMat.emissiveIntensity = this.isLanded ? 0.45 : 1.35 + plumeThrottle * 1.45;
      } else {
        tMat.emissiveIntensity = activeThrottle > 0.01 ? 0.35 + activeThrottle * 1.45 : 0;
      }
    }
    const jumpBurst = this.hyperdriveVisual.getJumpBurst();
    const warpGlow = Math.max(this.hyperSpeedFactor, jumpBurst * 0.85);
    this.builtShip.engineLight.intensity = this.interiorActive ? 0 : activeThrottle * (0.42 + warpGlow * 1.45) + jumpBurst * 0.85 + this.afterburnAmount * 1.6;
    if (warpGlow > 0.06) {
      this.builtShip.engineLight.color.setHex(3990783);
    } else {
      this.builtShip.engineLight.color.setHex(16758900);
    }
    if (this.afterburnAmount > 0.02 && this.builtShip.plumeMaterials.length) {
      // Light the surroundings in the flame's own colour
      this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value, this.afterburnAmount);
    }
    const hyperVisualDt = dt * (this.timeWarp > 1 ? Math.min(6, Math.log10(this.timeWarp) * 1.6 + 1) : 1);
    this.hyperdriveVisual.update(
      this.shipQuat,
      this.hyperSpeedFactor,
      hyperVisualDt,
      this.elapsedRealS,
      this.overlayView === "none"
    );
    const plasmaIntensity = Math.max(0, Math.min(1, (this.hullTempC - 260) / 850));
    this.builtShip.entryPlasmaMaterial.uniforms.uTime.value = this.elapsedRealS;
    this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value = plasmaIntensity;
    const terrainAltM = Math.max(0, postTerrainAltKm * 1e3);
    if (terrainAltM < 110 && postDom.body.landable) {
      const shadowAlpha = Math.max(0, 1 - terrainAltM / 110) * 0.68;
      this.builtShip.contactShadow.material.opacity = shadowAlpha;
      this.builtShip.contactShadow.position.y = -Math.max(3.6, (terrainAltM + 1.2) / this.hullScale);
      this.builtShip.contactShadow.visible = true;
    } else {
      this.builtShip.contactShadow.visible = false;
    }
    this.builtShip.root.position.set(0, 0, 0);
    this.builtShip.root.quaternion.copy(this.shipQuat);
    this.builtShip.root.visible = !this.interiorActive;
    this.builtShip.engineLight.position.copy(this.engineLightOffset).applyQuaternion(this.shipQuat);
    // Advance existing projectiles first with this frame's planetary frame shift,
    // THEN fire new held-trigger shots at post-step shipPos so new bolts never double-shift!
    this.weapons?.update({
      dt,
      simDt,
      elapsedS: this.elapsedRealS,
      shipPos: this.shipPos,
      shipQuat: this.shipQuat,
      builtShip: this.builtShip,
      frameShiftKm: this.trailFrameShift,
      coRotQuat: weaponCoRotQuat,
      coRotCenterKm: weaponCoRotCenter,
      dominantBody: postDom.body,
      dominantBodyPos: postDom.bodyPos,
      dominantBodyVisual: !postUseStarRef ? this.planetVisuals.get(postDom.body.id) ?? null : null,
      simTimeS: this.simTimeS,
      interiorActive: this.interiorActive,
      visible: this.overlayView === "none",
      onImpact: (kind, distKm) => {
        this.audio.playWeaponImpact(kind, distKm);
        if (distKm < 0.25) {
          this.cameraTrauma = Math.min(1, this.cameraTrauma + (kind === "plasma" ? 0.14 : 0.06));
        }
      }
    });
    if (this.canFireWeapons) {
      if (this.fireLaserHold || this.keys.has("KeyJ") || this.keys.has("ShiftLeft") || this.keys.has("ShiftRight")) {
        this.fireLaser();
      }
      if (this.firePlasmaHold || this.keys.has("KeyK")) {
        this.firePlasma();
      }
    } else if (this.controllingEva && this.eva.armed) {
      if (this.fireEvaPlasmaHold || this.keys.has("KeyJ") || this.keys.has("KeyK")) {
        this.fireEvaPlasma();
      }
    }
    this.updateInterior(dt, walkFwd, walkRight);
    this.updateCamera(dt, postWorldDir, postTerrainAltKm);
    this.updateHyperTrail();
    this.updateWorldVisuals(postDom, postRelPos, postRelVel, postTerrainAltKm, postAtmPressure, dt);
    this.audio.updateFlightLoops(
      this.hyperSpeedActive ? 0.15 : activeThrottle,
      postAtmPressure,
      vecLen(postRelVel) * 1e3,
      isPlayingSim,
      this.hyperSpeedFactor
    );
    const nowMs = performance.now();
    if (nowMs - this.lastTelemetryMs > 100) {
      this.lastTelemetryMs = nowMs;
      this.emitTelemetry(postDom, postRelPos, postRelVel, postDistKm, postTerrainAltKm, postAtmPressure, postSlopeDeg);
    }
    this.emitNavMarkers(postDom, postRelVel);
  }
  // Lays the hyperdrive trace from the aft end of the hull; samples are world-anchored, so it stays put as the ship moves on
  updateHyperTrail() {
    const b = this.builtShip;
    const emitting = (this.hyperSpeedActive || this.hyperStopping) && this.hyperSpeedFactor > HYPER_TRAIL_MIN_FACTOR;
    const visible = this.overlayView === "none" && !this.eva;
    b.nozzleOffsets.forEach(([nx, ny, nz], i) => {
      // Nozzle positions are in ship-local model units; the hull is locked during hyperdrive, so each offset is fixed in the ship frame
      _vTrailEmit.set(nx, ny, nz).multiplyScalar(b.shipScaleKm).applyQuaternion(this.shipQuat);
      this.hyperTrails[i].update({
        nowS: this.elapsedRealS,
        shipPosKm: this.shipPos,
        emitPosKm: [this.shipPos[0] + _vTrailEmit.x, this.shipPos[1] + _vTrailEmit.y, this.shipPos[2] + _vTrailEmit.z],
        emitting,
        drive: this.hyperSpeedFactor,
        frameShiftKm: this.trailFrameShift,
        cameraPos: this.camera.position,
        visible
      });
    });
  }
  get starBody() {
    if (this._starBodyFor !== this.system.star) {
      this._starBody = makeStarSurfaceBody(this.system.star);
      this._starBodyFor = this.system.star;
    }
    return this._starBody;
  }
  // Toggles on-foot mode: F leaves the landed ship (not on the Sun) and F again climbs back in near it
  toggleEva() {
    if (this.eva) {
      this.exitEva();
      return;
    }
    if (!this.isLanded || !this.landedBodyId || this.landedBodyId === STAR_BODY_ID || this.hyperSpeedActive || this.hyperStopping) return;
    this.enterEva();
  }
  toggleEvaWeapon() {
    if (!this.eva) return;
    this.eva.armed = !this.eva.armed;
    if (!this.eva.armed) {
      this.fireEvaPlasmaHold = false;
      this.evaAimZoom = false;
    }
    this.audio.playChime(this.eva.armed ? 640 : 420);
    this.flushTelemetryNow();
  }
  enterEva() {
    const body = this.findBody(this.landedBodyId);
    if (!body) return;
    const t = this.simTimeS;
    const bodyPos = this.stateOfBody(body, t).position;
    const up = new THREE.Vector3(...rotateBodyLocalToWorld(body, t, this.landedLocalDir)).normalize();
    const shipRight = new THREE.Vector3(1, 0, 0).applyQuaternion(this.shipQuat);
    const side = shipRight.sub(up.clone().multiplyScalar(shipRight.dot(up))).normalize();
    // Give the chase camera clearance from the deployed landing struts.
    const offsetDir = new THREE.Vector3(...vecSub(this.shipPos, bodyPos)).addScaledVector(side, 0.0085 * this.hullScale).normalize();
    const fwd = new THREE.Vector3().crossVectors(up, side).normalize();
    this.eva = createEva(worldToBodyLocal(body, t, offsetDir.toArray()), worldToBodyLocal(body, t, fwd.toArray()));
    if (!this.evaModel) {
      this.evaModel = buildAstronautModel(this.textures);
      this.scene.add(this.evaModel.group);
    }
    this.evaModel.group.visible = true;
    this.fireEvaPlasmaHold = false;
    this.evaAimZoom = false;
    this.evaAimZoomFactor = 0;
    this.evaArmedFactor = 1;
    this.evaPistolRecoil = 0;
    this.timeWarp = 1;
    this.audio.playChime(520);
    this.updateEva(0, 0, 0, false);
    this.lockEvaMouse();
    this.flushTelemetryNow();
  }
  exitEva() {
    if (this.eva.frame.distanceKm > EVA_BOARD_RANGE_KM) return;
    this.clearEva();
    this.interiorMode = "walk";
    this.interior.placeAtAirlock();
    this.audio.playChime(440);
    this.flushTelemetryNow();
  }
  clearEva() {
    if (!this.eva) return;
    this.releaseEvaMouse();
    this.keys.clear();
    this.fireEvaPlasmaHold = false;
    this.evaAimZoom = false;
    this.evaAimZoomFactor = 0;
    this.evaPistolRecoil = 0;
    this.eva = null;
    this.evaModel.group.visible = false;
  }
  evaGroundRadius(body, localDir, normal) {
    const radius = this.planetVisuals.get(body.id).surfaceRadiusAt(_vA.fromArray(localDir), normal);
    if (radius !== null) return radius;
    if (!normal) return getSurfaceRadiusKm(body, localDir, 7);
    const surface = computeSurfaceNormalAndSlope(body, localDir);
    normal.fromArray(surface.normal);
    return surface.surfaceRadiusKm;
  }
  computeEvaCameraPose(outCamPos, outLookPos) {
    const { frame: f, height, distance, pitch } = this.eva;
    const armedT = this.evaArmedFactor;
    const zoomT = this.evaAimZoomFactor * armedT;
    const effDist = THREE.MathUtils.lerp(distance, Math.min(distance, 2.25), zoomT);
    const armedRightOffset = THREE.MathUtils.lerp(0.00062, 0.00054, zoomT);
    const rightOffset = THREE.MathUtils.lerp(0, armedRightOffset, armedT);
    const armedLookUp = THREE.MathUtils.lerp(1.7, 1.68, zoomT);
    const lookUp = THREE.MathUtils.lerp(1.15, armedLookUp, armedT) + height * 0.84;
    outLookPos.copy(this.evaModel.group.position)
      .addScaledVector(f.up, lookUp * 0.001)
      .addScaledVector(f.right, rightOffset);
    outCamPos.copy(outLookPos)
      .addScaledVector(f.fwd, -Math.cos(pitch) * effDist * 0.001)
      .addScaledVector(f.up, Math.sin(pitch) * effDist * 0.001);
    const radial = _vB.copy(outCamPos).sub(f.center);
    const radiusKm = radial.length();
    const dir = worldToBodyLocal(f.body, this.simTimeS, radial.normalize().toArray());
    const floor = this.evaGroundRadius(f.body, dir) + 0.00032;
    if (radiusKm < floor) outCamPos.addScaledVector(radial, floor - radiusKm);
    return effDist;
  }
  computeEvaAimTarget(camPos, camLook, effDistM, outTarget) {
    const f = this.eva.frame;
    const camDir = _vAimFwd.copy(camLook).sub(camPos).normalize();
    const minT = effDistM * 0.001 + 0.00045;
    const maxT = 0.25;
    let bestT = maxT;
    if (this.builtShip?.root?.visible) {
      _evaRaycaster.set(camPos, camDir);
      _evaRaycaster.near = minT;
      _evaRaycaster.far = bestT;
      const hits = _evaRaycaster.intersectObject(this.builtShip.root, true);
      const hit = hits.find((h) => h.object.visible && !h.object.material?.transparent && h.object !== this.builtShip.contactShadow);
      if (hit && hit.distance < bestT) bestT = hit.distance;
    }
    const startPos = [
      camPos.x + camDir.x * minT,
      camPos.y + camDir.y * minT,
      camPos.z + camDir.z * minT
    ];
    const endPos = [
      camPos.x + camDir.x * bestT,
      camPos.y + camDir.y * bestT,
      camPos.z + camDir.z * bestT
    ];
    const centerArr = [f.center.x, f.center.y, f.center.z];
    const terrainHit = findSweptTerrainHit(
      startPos,
      endPos,
      centerArr,
      (worldDir) => this.evaGroundRadius(f.body, worldToBodyLocal(f.body, this.simTimeS, worldDir)),
      10
    );
    if (terrainHit) {
      outTarget.set(terrainHit.hitPos[0], terrainHit.hitPos[1], terrainHit.hitPos[2]);
      return;
    }
    outTarget.copy(camPos).addScaledVector(camDir, bestT);
  }
  fireEvaPlasma() {
    if (!this.controllingEva || !this.eva.armed || !this.weapons || !this.evaModel?.muzzle) return false;
    this.audio.unlock();
    this.evaModel.group.updateMatrixWorld(true);
    this.evaModel.muzzle.getWorldPosition(_vD);
    const aimDir = _vProj.copy(this.evaAimTargetScene).sub(_vD);
    if (aimDir.lengthSq() < 1e-10) aimDir.copy(this.eva.frame.fwd);
    aimDir.normalize();
    const fired = this.weapons.firePistolPlasma({
      shipPos: this.shipPos,
      muzzleScenePos: _vD,
      aimDir
    });
    if (fired) {
      this.evaPistolRecoil = 1;
      this.audio.playPlasmaPistolShot();
      this.cameraTrauma = Math.min(1, this.cameraTrauma + 0.015);
      this.weaponFlashKind = "plasma";
      this.weaponFlashUntilS = this.elapsedRealS + 0.14;
    }
    return fired;
  }
  updateEva(dt, moveFwd, moveRight, running = false) {
    const e = this.eva;
    const t = this.simTimeS;
    const body = this.findBody(this.landedBodyId);
    stepEva(e, dt, moveFwd, moveRight, e.frame?.radiusKm ?? body.radius, body.surfaceGravity, running);
    const normal = _vC;
    const radiusKm = this.evaGroundRadius(body, e.localDir, normal);
    const up = new THREE.Vector3(...rotateBodyLocalToWorld(body, t, e.localDir)).normalize();
    const fwd = new THREE.Vector3(...rotateBodyLocalToWorld(body, t, e.forward)).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    const center = new THREE.Vector3(...vecSub(this.stateOfBody(body, t).position, this.shipPos));
    const model = this.evaModel;
    model.group.position.copy(center).addScaledVector(up, radiusKm);
    const distanceKm = _vA.copy(model.group.position).addScaledVector(up, e.height * 0.001).length();
    e.frame = { body, center, radiusKm, up, fwd, right, distanceKm };
    model.group.quaternion.setFromRotationMatrix(_mA.makeBasis(right, up, _vA.copy(fwd).negate()));
    model.group.rotateY(-e.facingYaw);
    normal.fromArray(rotateBodyLocalToWorld(body, t, normal.toArray()));
    normal.applyQuaternion(_qA.copy(model.group.quaternion).invert());

    if (!e.armed) this.evaAimZoom = false;
    this.evaArmedFactor += ((e.armed ? 1 : 0) - this.evaArmedFactor) * (1 - Math.exp(-12 * dt));
    this.evaAimZoomFactor += ((this.evaAimZoom ? 1 : 0) - this.evaAimZoomFactor) * (1 - Math.exp(-14 * dt));
    this.evaPistolRecoil = this.evaPistolRecoil > 1e-4 ? this.evaPistolRecoil * Math.exp(-14 * dt) : 0;
    const effDistM = this.computeEvaCameraPose(_vCamPos, _vCamLook);
    let targetLocal = null;
    if (e.armed) {
      this.computeEvaAimTarget(_vCamPos, _vCamLook, effDistM, this.evaAimTargetScene);
      targetLocal = _vProj.copy(this.evaAimTargetScene)
        .sub(model.group.position)
        .applyQuaternion(_qB.copy(model.group.quaternion).invert())
        .multiplyScalar(1000);
    }
    model.animate(e, normal, { targetLocal, armed: e.armed, recoil: this.evaPistolRecoil });
    model.group.updateMatrixWorld(true);
  }
  updateEvaCamera(dt = 0.016) {
    this.computeEvaCameraPose(_vCamPos, _vCamLook);
    this.camera.position.copy(_vCamPos);
    this.camera.up.copy(this.eva.frame.up);
    this.camera.lookAt(_vCamLook);
    const targetFov = THREE.MathUtils.lerp(
      56 + 3.5 * (this.eva.runBlend ?? 0),
      44,
      this.evaAimZoomFactor * this.evaArmedFactor
    );
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 12, dt);
      this.camera.updateProjectionMatrix();
    }
    this.currentCamPos.copy(_vCamPos);
    this.currentCamUp.copy(this.eva.frame.up);
  }
  updateInterior(dt, walkFwd, walkRight) {
    const it = this.interior;
    it.update(this.gameState === "playing" ? dt : 0, this.walkingInside ? walkFwd : 0, this.walkingInside ? walkRight : 0, this.interiorContext());
    this.holoClock += dt;
    if (this.holoClock > 0.25 && this.interiorActive) {
      this.holoClock = 0;
      it.updateHolo(this.buildHoloData());
    }
  }
  buildHoloData() {
    if (this._holoSys !== this.system) {
      this._holoSys = this.system;
      this._holoKey++;
    }
    const planets = this.system.planets.filter((p) => p.category === "planet" || p.category === "dwarf_planet");
    const bodies = planets.map((p) => {
      const pos = getBodyStateAtTime(p, this.system.planets, this.simTimeS).position;
      return {
        id: p.id, name: p.name, category: p.category, radius: p.radius, x: pos[0], y: pos[1], z: pos[2],
        color: BIOME_COLORS[p.biome] ?? 0xcfe3ff, rings: !!p.rings?.enabled
      };
    });
    const dists = bodies.map((b) => Math.hypot(b.x, b.z)).filter((d) => d > 0);
    const minDist = Math.max(1, Math.min(...dists, Math.hypot(this.shipPos[0], this.shipPos[2]) || Infinity));
    const maxDist = Math.max(minDist * 1.5, ...dists);
    return {
      key: this._holoKey, bodies, minDist, maxDist, targetId: this.targetBodyId,
      starColor: this.system.star.colorHex, ship: { x: this.shipPos[0], z: this.shipPos[2] }
    };
  }
  updateInteriorCamera(dt) {
    const it = this.interior;
    it.getEye(this._intEye);
    it.getQuat(this._intQuat);
    this.camera.position.copy(this._intEye).multiplyScalar(1e-3).applyQuaternion(this.shipQuat);
    this.camera.quaternion.copy(this.shipQuat).multiply(this._intQuat);
    this.camera.up.set(0, 1, 0).applyQuaternion(this.shipQuat);
    const targetFov = 72 + this.hyperSpeedFactor * 6;
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 7.5, dt);
      this.camera.updateProjectionMatrix();
    }
    this.currentCamPos.copy(this.camera.position);
    this.currentCamUp.copy(this.camera.up);
  }
  findBody(id) {
    if (id === STAR_BODY_ID) return this.starBody;
    return this.system.planets.find((p) => p.id === id) || null;
  }
  stateOfBody(body, simTimeS) {
    if (body.id === STAR_BODY_ID) return { position: [0, 0, 0], velocity: [0, 0, 0] };
    return getBodyStateAtTime(body, this.system.planets, simTimeS);
  }
  updateCamera(dt, planetUpVec, terrainAltKm) {
    this.cameraTrauma = Math.max(0, this.cameraTrauma - dt * 1.4);
    const shake = this.cameraTrauma * this.cameraTrauma * 9e-4;
    _vForward.set(0, 0, -1).applyQuaternion(this.shipQuat);
    _vUp.set(0, 1, 0).applyQuaternion(this.shipQuat);
    _vRight.set(1, 0, 0).applyQuaternion(this.shipQuat);
    this.hangarFillLight.position.copy(_vUp).addScaledVector(_vRight, -0.85).addScaledVector(_vForward, -0.48);
    this.hangarFillLight.intensity = 0.74 * THREE.MathUtils.smoothstep(terrainAltKm, 2, 55);
    if (this.eva && this.gameState === "playing" && this.overlayView === "none") {
      this.updateEvaCamera(dt);
      return;
    }
    if (this.gameState === "title") {
      this.titleOrbitAngle += dt * 0.065;
      const sway = Math.sin(this.titleOrbitAngle) * 55e-4 * this.camScale;
      const elev = (0.0155 + Math.cos(this.titleOrbitAngle * 0.7) * 2e-3) * this.camScale;
      _vCamPos.copy(_vForward).multiplyScalar(-0.024 * this.camScale).addScaledVector(_vUp, elev).addScaledVector(_vRight, 0.014 * this.camScale + sway);
      this.camera.position.copy(_vCamPos);
      this.camera.up.copy(_vUp);
      _vCamLook.copy(_vRight).multiplyScalar(-45e-4 * this.camScale).addScaledVector(_vUp, -45e-4 * this.camScale).addScaledVector(_vForward, 6e-3 * this.camScale);
      this.camera.lookAt(_vCamLook);
      this.hangarFillLight.intensity = 0.45;
      return;
    }
    if (this.overlayView === "hangar") {
      this.orbitYaw += dt * 0.14 * (this.isDragging ? 0 : 1);
      const viewW = this.container.clientWidth || window.innerWidth;
      const viewH = this.container.clientHeight || window.innerHeight;
      const portraitSheet = viewW < 768 && viewH > viewW;
      const r = Math.max((portraitSheet ? 0.032 : 0.026) * this.camScale, this.orbitDist);
      const localX = Math.cos(this.orbitPitch) * Math.sin(this.orbitYaw) * r;
      const localY = Math.sin(this.orbitPitch) * r + 3e-3 * this.camScale;
      const localZ = Math.cos(this.orbitPitch) * Math.cos(this.orbitYaw) * r;
      _vCamPos.copy(_vRight).multiplyScalar(localX).addScaledVector(_vUp, localY).addScaledVector(_vForward, -localZ);
      this.currentCamPos.lerp(_vCamPos, 1 - Math.exp(-9 * dt));
      this.currentCamUp.lerp(_vUp, 1 - Math.exp(-9 * dt)).normalize();
      this.camera.position.copy(this.currentCamPos);
      this.camera.up.copy(this.currentCamUp);
      if (portraitSheet) {
        // Shift look target down so the spacecraft centers in the upper 40% above the mobile bottom sheet
        _vCamLook.copy(this.currentCamUp).multiplyScalar(-5.8e-3 * this.camScale);
      } else {
        _vA.crossVectors(_vCamPos, this.currentCamUp).normalize();
        _vCamLook.copy(_vA).multiplyScalar(-52e-4 * this.camScale);
      }
      this.camera.lookAt(_vCamLook);
      this.hangarFillLight.intensity = 1.25;
      return;
    }
    if (this.interiorActive) {
      this.updateInteriorCamera(dt);
    } else if (this.cameraMode === "orbit") {
      const r = Math.max(0.022 * this.camScale, this.orbitDist);
      const localX = Math.cos(this.orbitPitch) * Math.sin(this.orbitYaw) * r;
      const localY = Math.sin(this.orbitPitch) * r;
      const localZ = Math.cos(this.orbitPitch) * Math.cos(this.orbitYaw) * r;
      _vCamPos.copy(_vRight).multiplyScalar(localX).addScaledVector(_vUp, localY).addScaledVector(_vForward, -localZ);
      this.currentCamPos.lerp(_vCamPos, 1 - Math.exp(-9 * dt));
      this.currentCamUp.lerp(_vUp, 1 - Math.exp(-9 * dt)).normalize();
      this.camera.position.copy(this.currentCamPos);
      this.camera.up.copy(this.currentCamUp);
      this.camera.lookAt(0, 0, 0);
    } else {
      const camLead = this.isLanded || this.hyperSpeedActive || this.hyperStopping ? 0 : 0.32;
      _qAim.copy(this.shipQuat).slerp(this.targetQuat, camLead);
      _vAimFwd.set(0, 0, -1).applyQuaternion(_qAim);
      _vAimUp.set(0, 1, 0).applyQuaternion(_qAim);
      _vA.copy(_vAimUp);
      if (this.isLanded || terrainAltKm < 4) {
        _vB.set(...planetUpVec).normalize();
        _vA.lerp(_vB, this.isLanded ? 0.85 : 0.45).normalize();
      }
      const jumpBurst = this.hyperdriveVisual.getJumpBurst();
      const vp = computeHyperdriveVisualParams(this.hyperSpeedFactor, jumpBurst);
      const lowAltBlend = 1 - Math.min(1, Math.max(0, (terrainAltKm - 0.35) / 4.5));
      const distBack = (0.029 + this.moveVisualFactor * 5e-3 + this.hyperSpeedFactor * 9e-3 + jumpBurst * 5e-3) * this.camScale;
      const camElev = (0.0115 - lowAltBlend * 46e-4 - this.hyperSpeedFactor * 24e-4) * this.camScale;
      _vCamPos.copy(_vAimFwd).multiplyScalar(-distBack).addScaledVector(_vA, camElev);
      const damp = 1 - Math.exp(-7.5 * dt);
      this.currentCamPos.lerp(_vCamPos, damp);
      this.currentCamUp.lerp(_vA, damp).normalize();
      this.camera.position.copy(this.currentCamPos);
      const totalShake = shake + this.hyperSpeedFactor * 9e-5 + jumpBurst * 20e-5;
      if (totalShake > 0) {
        this.camera.position.x += (Math.random() - 0.5) * totalShake;
        this.camera.position.y += (Math.random() - 0.5) * totalShake;
      }
      this.camera.up.copy(this.currentCamUp);
      const lookVert = (-3e-3 + lowAltBlend * 42e-4 + this.hyperSpeedFactor * 24e-4) * this.camScale;
      _vCamLook.copy(_vAimFwd).multiplyScalar(0.018 * this.camScale).addScaledVector(_vA, lookVert);
      this.camera.lookAt(_vCamLook);
      const targetFov = vp.targetFovDeg + this.moveVisualFactor * 4.5;
      if (Math.abs(this.camera.fov - targetFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 7.5, dt);
        this.camera.updateProjectionMatrix();
      }
    }
  }
  updateWorldVisuals(dom, relPos, relVel, terrainAltKm, atmPressure, dt) {
    const starRelX = -this.shipPos[0];
    const starRelY = -this.shipPos[1];
    const starRelZ = -this.shipPos[2];
    this.starGroup.position.set(starRelX, starRelY, starRelZ);
    _vSunDir.set(starRelX, starRelY, starRelZ).normalize();
    if (this.blackHoleVisual) {
      this.blackHoleVisual.update(_vA.set(0, 0, 0), this.camera.quaternion, this.elapsedRealS);
    } else if (this.pulsarVisual) {
      this.pulsarVisual.update(_vA.set(0, 0, 0), this.camera.position, this.elapsedRealS);
    } else {
      if (this.starSurfaceMat) this.starSurfaceMat.uniforms.uTime.value = this.elapsedRealS;
      if (this.starCoronaMat) this.starCoronaMat.uniforms.uTime.value = this.elapsedRealS;
      if (this.starCoronaMesh) {
        // A screen-parallel plane cuts in front of the visible limb when the star is off-axis.
        this.starCoronaMesh.lookAt(this.camera.position);
      }
    }
    _vA.set(starRelX, starRelY, starRelZ);
    for (const belt of this.asteroidBeltVisuals) {
      belt.update(_vA, this.simTimeS);
    }
    const shipDirOnDom = _vB.set(relPos[0], relPos[1], relPos[2]).normalize();
    const sunElevAtShip = shipDirOnDom.dot(_vSunDir);
    const atmoHeight = dom.body.atmosphere.enabled ? Math.max(1, dom.body.atmosphere.height) : 0;
    const insideAtmo = atmoHeight > 0 ? Math.max(0, Math.min(1, 1 - terrainAltKm / (atmoHeight * 1.05))) : 0;
    const dayFactor = Math.max(0, Math.min(1, (sunElevAtShip + 0.12) / 0.36));
    this.sunLight.position.copy(_vSunDir).multiplyScalar(0.18);
    this.sunLight.target.position.set(0, 0, 0);
    const baseSunIntensity = 2.65 + this.system.star.luminosity * 0.35;
    const atmoSunVis = Math.max(0, Math.min(1, (sunElevAtShip + 0.06) / 0.22));
    const effectiveSun = baseSunIntensity * (1 - insideAtmo * (1 - atmoSunVis * 0.92));
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.intensity = this.overlayView === "hangar" ? 2.4 : effectiveSun;
    this.sunLight.color.set(this.system.star.colorHex);
    if (insideAtmo > 0.02) {
      const sunsetWarmth = Math.max(0, Math.min(1, 1 - Math.max(0, sunElevAtShip) / 0.34)) * insideAtmo;
      this.sunLight.color.r = THREE.MathUtils.lerp(this.sunLight.color.r, 1, sunsetWarmth * 0.65);
      this.sunLight.color.g = THREE.MathUtils.lerp(this.sunLight.color.g, 0.58, sunsetWarmth * 0.65);
      this.sunLight.color.b = THREE.MathUtils.lerp(this.sunLight.color.b, 0.26, sunsetWarmth * 0.72);
    }
    if (this.interiorActive) {
      _qA.copy(this.shipQuat).invert();
      _vA.copy(_vSunDir).applyQuaternion(_qA);
      this.interior.setSun(_vA, this.sunLight.color, effectiveSun);
    }
    const atmoOpt = computeAtmosphereOpticalProfile(
      dom.body.atmosphere.enabled,
      dom.body.atmosphere.surfacePressureAtm,
      dom.body.atmosphere.height,
      dom.body.radius,
      dom.body.atmosphere.rayleighColor,
      dom.body.atmosphere.mieColor
    );
    this.hemiLight.position.copy(shipDirOnDom).multiplyScalar(10);
    if (dom.body.atmosphere.enabled && insideAtmo > 0.02) {
      const skyC = atmoOpt.midSkyColor;
      const gc = dom.body.terrain.midColor;
      this.hemiLight.color.setRGB(
        Math.min(1, 0.18 + skyC[0] * 0.95),
        Math.min(1, 0.2 + skyC[1] * 0.95),
        Math.min(1, 0.24 + skyC[2] * 0.95)
      );
      this.hemiLight.groundColor.setRGB(
        gc[0] * 0.42 + 0.04,
        gc[1] * 0.42 + 0.04,
        gc[2] * 0.42 + 0.03
      );
      const thickGain = Math.max(0.45, Math.min(1.25, 0.48 + atmoOpt.opticalDepth * 0.44));
      this.hemiLight.intensity = (0.04 + 0.66 * dayFactor * thickGain) * insideAtmo + 0.08 * (1 - insideAtmo);
    } else {
      this.hemiLight.color.setHex(4877204);
      this.hemiLight.groundColor.setHex(724760);
      this.hemiLight.intensity = this.overlayView === "hangar" ? 0.55 : 0.08;
    }
    this.scene.environmentIntensity = this.overlayView === "hangar" ? 0.92 : 0.64 + insideAtmo * dayFactor * Math.min(0.36, 0.14 + atmoOpt.opticalDepth * 0.14);
    _vA.copy(shipDirOnDom).negate();
    const prox = Math.max(0, 1 - terrainAltKm / (dom.body.radius * 1.4));
    const subPlanetSunlit = Math.max(0, sunElevAtShip);
    this.bounceLight.position.copy(_vA);
    this.bounceLight.intensity = this.overlayView === "hangar" ? 0.35 : prox * subPlanetSunlit * THREE.MathUtils.lerp(0.36, 0.08, insideAtmo);
    this.bounceLight.color.setRGB(
      dom.body.atmosphere.enabled ? Math.min(1, atmoOpt.horizonColor[0] * 0.92) : 0.38,
      dom.body.atmosphere.enabled ? Math.min(1, atmoOpt.horizonColor[1] * 0.92) : 0.42,
      dom.body.atmosphere.enabled ? Math.min(1, atmoOpt.horizonColor[2] * 0.95) : 0.5
    );
    const starVisibility = computeStarVisibility(
      sunElevAtShip, vecLen(relPos) - dom.body.radius, dom.body.radius, atmoHeight, atmoOpt.dayStarVisibilityMax
    );
    this.backdrop.setDaytimeSkyVisibility(starVisibility);
    if (this.neighborStarsVisual) {
      this.neighborStarsVisual.points.position.copy(this.camera.position);
      this.neighborStarsVisual.points.material.opacity = starVisibility * 0.94;
    }
    const camPos = this.camera.position;
    const starDx = starRelX - camPos.x;
    const starDy = starRelY - camPos.y;
    const starDz = starRelZ - camPos.z;
    const renderOrderEntries = [
      {
        kind: "star",
        pv: null,
        distSq: starDx * starDx + starDy * starDy + starDz * starDz,
        insideAtmo: false,
        baseOrder: 10,
        localSkyOrder: 500
      }
    ];
    const dominantVisual = !this.orbitingStarMode && this.planetVisuals.get(dom.body.id);
    let upgrade = dominantVisual?.lowRes ? dominantVisual : null;
    this.flareOccluders.length = 0;
    for (const planet of this.system.planets) {
      const pv = this.planetVisuals.get(planet.id);
      if (!pv) continue;
      const state = getBodyStateAtTime(planet, this.system.planets, this.simTimeS);
      _vC.set(
        state.position[0] - this.shipPos[0],
        state.position[1] - this.shipPos[1],
        state.position[2] - this.shipPos[2]
      );
      this.flareOccluders.push({
        x: _vC.x,
        y: _vC.y,
        z: _vC.z,
        r: planet.radius + (planet.atmosphere.enabled ? planet.atmosphere.height * 0.12 : 0)
      });
      const isDom = !this.orbitingStarMode && planet.id === dom.body.id;
      if (!upgrade && pv.lowRes && _vC.length() < planet.radius * PLANET_DETAIL_RANGE) upgrade = pv;
      if (pv === upgrade) pv.advanceDetailUpgrade();
      const alt = isDom ? terrainAltKm : _vC.length() - planet.radius;
      // A planet's terminator follows the star, not the observer's orbit.
      const planetSunDir = _vD.fromArray(state.position).negate().normalize();
      pv.update(_vC, planetSunDir, this.system.star.colorHex, shipDirOnDom, alt, isDom, this.simTimeS, camPos);
      const dx = _vC.x - camPos.x;
      const dy = _vC.y - camPos.y;
      const dz = _vC.z - camPos.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      const atmoOuterR = planet.atmosphere.enabled ? planet.radius + planet.atmosphere.height : 0;
      const insidePlanetAtmo = planet.atmosphere.enabled && distSq < atmoOuterR * atmoOuterR;
      renderOrderEntries.push({
        kind: "planet",
        pv,
        distSq,
        insideAtmo: insidePlanetAtmo,
        baseOrder: 10,
        localSkyOrder: 500
      });
    }
    assignCelestialRenderOrders(renderOrderEntries);
    for (const entry of renderOrderEntries) {
      if (entry.kind === "star") {
        if (this.blackHoleVisual) this.blackHoleVisual.setRenderOrder(entry.baseOrder);
        else if (this.pulsarVisual) this.pulsarVisual.setRenderOrder(entry.baseOrder);
        else if (this.starCoronaMesh) this.starCoronaMesh.renderOrder = entry.baseOrder + 1;
      } else if (entry.pv) {
        entry.pv.setRenderOrder(entry.baseOrder, entry.insideAtmo, entry.localSkyOrder);
      }
    }
    this.backdropGroup.position.copy(this.camera.position);
    this.orbitLine.visible = false;
    const speedMag = vecLen(relVel);
    const visualDrift = Math.min(0.18, speedMag * 0.08) * Math.min(12, Math.max(1, this.timeWarp));
    const vDir = speedMag > 2e-3 ? vecNorm(relVel) : [0, 0, -1];
    const halfBox = 0.07;
    for (let i = 0; i < this.dustCount; i++) {
      let x = this.dustPositions[i * 3] - vDir[0] * visualDrift * dt;
      let y = this.dustPositions[i * 3 + 1] - vDir[1] * visualDrift * dt;
      let z = this.dustPositions[i * 3 + 2] - vDir[2] * visualDrift * dt;
      if (x > halfBox) x -= halfBox * 2;
      if (x < -halfBox) x += halfBox * 2;
      if (y > halfBox) y -= halfBox * 2;
      if (y < -halfBox) y += halfBox * 2;
      if (z > halfBox) z -= halfBox * 2;
      if (z < -halfBox) z += halfBox * 2;
      this.dustPositions[i * 3] = x;
      this.dustPositions[i * 3 + 1] = y;
      this.dustPositions[i * 3 + 2] = z;
    }
    this.dustPoints.geometry.attributes.position.needsUpdate = true;
    const spaceDustFade = Math.max(0, 1 - insideAtmo * 1.15);
    this.dustPoints.material.opacity = this.isLanded || spaceDustFade < 0.02 ? 0 : spaceDustFade * Math.min(0.32, Math.max(0, speedMag - 0.06) * 0.09);
  }
  projectDirection(dir) {
    _vProj.copy(dir).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera);
    const visible = _vProj.z >= -1 && _vProj.z <= 1 && Math.abs(_vProj.x) <= 0.96 && Math.abs(_vProj.y) <= 0.94;
    return {
      visible,
      x: (_vProj.x + 1) * 0.5,
      y: (1 - _vProj.y) * 0.5
    };
  }
  emitNavMarkers(dom, relVel) {
    if (this.gameState !== "playing" || this.overlayView !== "none") return;
    const speed = vecLen(relVel);
    let prograde = { visible: false, x: 0.5, y: 0.5 };
    let retrograde = { visible: false, x: 0.5, y: 0.5 };
    if (speed > 4e-3 && !this.isLanded) {
      _vD.set(relVel[0], relVel[1], relVel[2]).normalize();
      prograde = this.projectDirection(_vD);
      _vD.negate();
      retrograde = this.projectDirection(_vD);
    }
    if (this.targetBodyId === "star-prime") {
      _vD.set(-this.shipPos[0], -this.shipPos[1], -this.shipPos[2]);
    } else {
      const targetBody = this.system.planets.find((p) => p.id === this.targetBodyId) || dom.body;
      const tState = getBodyStateAtTime(targetBody, this.system.planets, this.simTimeS);
      _vD.set(
        tState.position[0] - this.shipPos[0],
        tState.position[1] - this.shipPos[1],
        tState.position[2] - this.shipPos[2]
      );
    }
    const target = _vD.lengthSq() > 1 ? this.projectDirection(_vD) : { visible: false, x: 0.5, y: 0.5 };
    this.callbacks.onNavMarkers({ prograde, retrograde, target });
  }
  flushTelemetryNow() {
    if (this.disposed) return;
    const dom = findDominantBody(this.shipPos, this.system, this.simTimeS);
    const relPos = vecSub(this.shipPos, dom.bodyPos);
    const useStarRef = this.orbitingStarMode || dom.distanceKm > dom.body.soiRadius;
    const relVel = useStarRef ? [...this.relVel] : vecSub(this.shipVel, dom.bodyVel);
    const distKm = vecLen(relPos);
    const bodyLocalDir = this.isLanded && this.landedBodyId ? this.landedLocalDir : worldToBodyLocal(dom.body, this.simTimeS, vecNorm(relPos));
    const { slopeDeg, surfaceRadiusKm } = computeSurfaceNormalAndSlope(dom.body, bodyLocalDir);
    const terrainAltKm = distKm - surfaceRadiusKm;
    const atmPressure = computeAtmosphericPressure(dom.body, distKm - dom.body.radius);
    this.emitTelemetry(dom, relPos, relVel, distKm, terrainAltKm, atmPressure, slopeDeg);
  }
  emitTelemetry(dom, relPos, relVel, distKm, terrainAltKm, atmPressure, slopeDeg) {
    const distFromStar = vecLen(this.shipPos);
    const starDominant = this.orbitingStarMode || distFromStar < this.system.star.safeOrbitRadius * 1.75 && dom.distanceKm > dom.body.soiRadius;
    const effPos = starDominant ? this.shipPos : relPos;
    const effVel = starDominant ? this.shipVel : relVel;
    const effMu = starDominant ? this.system.star.mu : dom.body.mu;
    const effRad = starDominant ? this.system.star.radius : dom.body.radius;
    const effDistKm = starDominant ? distFromStar : distKm;
    const orbital = computeOrbitalElements(effPos, effVel, effMu, effRad);
    const localUp = vecNorm(effPos);
    const vVertKmS = vecDot(effVel, localUp);
    const vHorizKmS = vecLen(vecSub(effVel, vecScale(localUp, vVertKmS)));
    let targetId = dom.body.id;
    let targetName = dom.body.name;
    let targetDistKm = distKm;
    if (this.targetBodyId === "star-prime") {
      targetId = "star-prime";
      targetName = this.system.star.name;
      targetDistKm = distFromStar;
    } else {
      const targetBody = this.system.planets.find((p) => p.id === this.targetBodyId) || dom.body;
      const tState = getBodyStateAtTime(targetBody, this.system.planets, this.simTimeS);
      targetId = targetBody.id;
      targetName = targetBody.name;
      targetDistKm = vecLen(vecSub(tState.position, this.shipPos));
    }
    const flightPhase = starDominant ? (this.hyperSpeedActive || this.hyperStopping) ? "hyperdrive" : this.isLanded ? "landed" : "orbit" : classifyFlightPhase(
      this.isLanded,
      terrainAltKm,
      dom.body,
      orbital,
      distKm,
      this.hyperSpeedActive || this.hyperStopping
    );
    const dominantBodyCategory = starDominant ? "star" : dom.body.category;
    const snap = {
      interior: {
        mode: this.eva ? "eva" : this.interiorMode,
        prompt: this.walkingInside ? this.interior.getInteraction(this.interiorContext()) : null
      },
      eva: this.eva && {
        speed: this.eva.speed, height: this.eva.height,
        armed: !!this.eva.armed,
        running: !!this.eva.running,
        runBlend: this.eva.runBlend ?? 0,
        aimZoom: !!this.evaAimZoom,
        distanceM: this.eva.frame.distanceKm * 1000,
        canBoard: this.eva.frame.distanceKm <= EVA_BOARD_RANGE_KM,
        mouseLocked: document.pointerLockElement === this.renderer.domElement
      },
      altitudeKm: Math.max(0, effDistKm - effRad),
      terrainAltitudeM: starDominant ? Math.max(0, (effDistKm - effRad) * 1e3) : Math.max(0, terrainAltKm * 1e3),
      speedMs: vecLen(effVel) * 1e3,
      verticalSpeedMs: vVertKmS * 1e3,
      horizontalSpeedMs: vHorizKmS * 1e3,
      throttle: this.throttle,
      fuelPct: this.shipSpecs.fuelCapacityTons > 0 ? this.fuelTons / this.shipSpecs.fuelCapacityTons * 100 : 0,
      hullTempC: this.hullTempC,
      gForce: this.gForce,
      atmPressureAtm: starDominant ? 0 : atmPressure,
      flightPhase,
      systemName: this.system.name,
      starClass: this.system.star.spectralClass,
      dominantBodyId: starDominant ? "star-prime" : dom.body.id,
      dominantBodyName: starDominant ? this.system.star.name : dom.body.name,
      dominantBodyCategory,
      dominantBodyBiome: dom.body.biome,
      dominantBodyLandable: starDominant ? true : dom.body.landable,
      targetBodyId: targetId,
      targetBodyName: targetName,
      targetDistanceKm: targetDistKm,
      orbital,
      sasMode: this.sasMode,
      gearDeployed: this.gearDeployed,
      timeWarp: this.timeWarp,
      cameraMode: this.cameraMode,
      autopilotMode: this.autopilotMode,
      hyperSpeedActive: this.hyperSpeedActive,
      hyperSpeedFactor: this.hyperSpeedFactor,
      antiGravityEnabled: this.antiGravityEnabled,
      simTimeS: this.simTimeS,
      surfaceSlopeDeg: starDominant ? 0 : slopeDeg,
      selectedWeapon: this.selectedWeapon,
      weaponFlashKind: this.elapsedRealS < this.weaponFlashUntilS ? this.weaponFlashKind : null
    };
    this.interior.setStatus({
      speedMs: snap.speedMs, altitudeKm: snap.altitudeKm, throttle: snap.throttle, fuelPct: snap.fuelPct,
      hullTempC: snap.hullTempC, phase: (flightPhase || "").toUpperCase().replace("_", " "), targetName: snap.targetBodyName,
      targetDistanceKm: snap.targetDistanceKm, systemName: snap.systemName, starClass: snap.starClass,
      gear: snap.gearDeployed, hyper: snap.hyperSpeedActive, targetId: snap.targetBodyId,
      bodies: this.system.planets.filter((p) => p.category === "planet" || p.category === "dwarf_planet").map((p) => ({
        id: p.id, name: p.name, category: p.category, color: BIOME_COLORS[p.biome] ?? 0xcfe3ff
      }))
    });
    this.callbacks.onTelemetry(snap);
  }
  /**
   * Software-WebGL-safe frame pacing using WebGL2 fenceSync (`afterDraw`) so headless Chromium never stalls!
   */
  afterDraw(cb) {
    const gl = this.renderer.getContext();
    if (gl && typeof gl.fenceSync === "function") {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 90);
    }
  }
  /**
   * Fraction (0..1) of the sun disc not hidden behind the ship or astronaut, found by casting rays
   * through the disc. The flare is a screen overlay, so it needs this to stay behind solid geometry.
   */
  sampleShipClearance(ndcX, ndcY, size) {
    const meshes = this.flareShipMeshes;
    meshes.length = 0;
    const collect = (o) => {
      if (!o.visible) return;
      if (o.isMesh && !o.material?.transparent && !o.material?.isShaderMaterial) meshes.push(o);
      for (const ch of o.children) collect(ch);
    };
    if (this.builtShip?.root) collect(this.builtShip.root);
    if (this.evaModel?.group?.parent) collect(this.evaModel.group);
    if (meshes.length === 0) return 1;
    const aspect = this.camera.aspect || 1;
    const rad = Math.max(size, 0.02);
    let clear = 0;
    for (const [sx, sy] of _flareSamples) {
      _flareNdc.set(ndcX + (sx * rad * 0.8) / aspect, ndcY + sy * rad * 0.8);
      _flareRaycaster.setFromCamera(_flareNdc, this.camera);
      if (_flareRaycaster.intersectObjects(meshes, false).length === 0) clear++;
    }
    return clear / _flareSamples.length;
  }
  probeSunOcclusion() {
    const flare = this.lensFlare;
    const star = this.system?.star;
    if (!flare || !star || !this.starSurfaceMat || star.isBlackHole || star.isPulsar || this.overlayView === "hangar") {
      if (flare) flare.depthClear = 1;
      return;
    }
    const cam = this.camera.position;
    _vFlareDir.copy(this.starGroup.position).sub(cam);
    const dist = _vFlareDir.length();
    this.camera.updateMatrixWorld();
    this.camera.getWorldDirection(_vFlareFwd);
    if (dist <= star.radius * 1.05 || _vFlareDir.dot(_vFlareFwd) / dist <= 0.02) {
      flare.depthClear = 1;
      return;
    }
    flare.sampleOcclusion(this.camera, this.starGroup.position, star.radius);
  }
  updateLensFlare(dt) {
    const flare = this.lensFlare;
    const star = this.system?.star;
    const usable = star && this.starSurfaceMat && !star.isBlackHole && !star.isPulsar && this.overlayView !== "hangar";
    let target = 0;
    let ndcX = 0;
    let ndcY = 0;
    let size = 0.1;
    if (usable) {
      const cam = this.camera.position;
      _vFlareDir.copy(this.starGroup.position).sub(cam);
      const dist = _vFlareDir.length();
      if (dist > star.radius * 1.05) {
        _vFlareDir.multiplyScalar(1 / dist);
        this.camera.updateMatrixWorld();
        this.camera.getWorldDirection(_vFlareFwd);
        if (_vFlareDir.dot(_vFlareFwd) > 0.02) {
          _vProj.copy(cam).addScaledVector(_vFlareDir, 1).project(this.camera);
          ndcX = _vProj.x;
          ndcY = _vProj.y;
          const sunAng = Math.asin(Math.min(1, star.radius / dist));
          const halfFov = THREE.MathUtils.degToRad(this.camera.fov) * 0.5;
          size = Math.tan(sunAng) / Math.tan(halfFov);
          let vis = 1;
          for (const o of this.flareOccluders) {
            const ox = o.x - cam.x;
            const oy = o.y - cam.y;
            const oz = o.z - cam.z;
            const dc = Math.hypot(ox, oy, oz);
            if (dc >= dist) continue;
            if (dc <= o.r) {
              vis = 0;
              break;
            }
            const planetAng = Math.asin(o.r / dc);
            const cosSep = (ox * _vFlareDir.x + oy * _vFlareDir.y + oz * _vFlareDir.z) / dc;
            const sep = Math.acos(Math.min(1, Math.max(-1, cosSep)));
            if (sep >= planetAng + sunAng) continue;
            let v = THREE.MathUtils.smoothstep(sep, planetAng - sunAng, planetAng + sunAng);
            if (planetAng < sunAng) v = Math.max(v, 1 - (planetAng / sunAng) ** 2);
            vis = Math.min(vis, v);
          }
          if (vis > 0) vis *= this.sampleShipClearance(ndcX, ndcY, size);
          // Terrain, props and other depth-buffer occluders (GPU occlusion probes)
          if (vis > 0) vis *= flare.depthClear;
          const edge = Math.max(Math.abs(ndcX), Math.abs(ndcY));
          const edgeFade = 1 - THREE.MathUtils.smoothstep(edge, 1.0, 1.7);
          const lum = THREE.MathUtils.clamp(0.55 + 0.45 * (star.luminosity ?? 1), 0.5, 1.3);
          target = vis * edgeFade * lum;
        }
      }
    }
    // Never composite a lingering flare over an occluder or at the fallback screen centre.
    this.flareVisibility = target > 0
      ? THREE.MathUtils.damp(this.flareVisibility, target, target > this.flareVisibility ? 10 : 14, dt)
      : 0;
    if (usable) this.flareColor.set(star.colorHex).lerp(_flareWhite, 0.4);
    flare.update({
      ndcX,
      ndcY,
      intensity: this.flareVisibility,
      size,
      color: this.flareColor,
      time: this.elapsedRealS
    });
  }
  tick = () => {
    if (this.disposed) return;
    const now = performance.now();
    const rawDt = Math.max(1e-3, (now - this.lastFrameMs) / 1e3);
    this.lastFrameMs = now;
    if (this.gameState !== "paused") {
      this.stepSimulation(rawDt);
    }
    // The cabin is fill-rate heavy on hi-dpi screens, so render it at a capped pixel ratio.
    const wantRatio = this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, this.interiorActive ? 1.5 : 2);
    if (this._pixelRatio !== wantRatio) {
      this._pixelRatio = wantRatio;
      this.renderer.setPixelRatio(wantRatio);
      this.handleResize();
    }
    if (this.interiorActive) {
      // Hardware Early-Stencil window masking: opaque cabin writes stencil=1 first so the outer space
      // scene only shades pixels visible through the viewports and skylight.
      this.interior.renderOpaque(this.camera.fov, this.camera.aspect, this._intEye, this._intQuat);
      const gl = this.renderer.getContext();
      const stencil = this.renderer.state.buffers.stencil;
      const prevAutoClear = this.renderer.autoClear;
      this.renderer.autoClear = false;
      stencil.setLocked(false);
      stencil.setTest(true);
      stencil.setFunc(gl.EQUAL, 0, 0xff);
      stencil.setOp(gl.KEEP, gl.KEEP, gl.KEEP);
      stencil.setMask(0x00);
      stencil.setLocked(true);
      this.renderer.render(this.scene, this.camera);
      stencil.setLocked(false);
      stencil.setTest(false);
      this.renderer.autoClear = prevAutoClear;
      this.probeSunOcclusion();
      this.interior.renderTransparent();
    } else {
      this.renderer.render(this.scene, this.camera);
      this.probeSunOcclusion();
    }
    this.bloom?.render();
    if (this.lensFlare) {
      this.updateLensFlare(rawDt);
      this.lensFlare.render();
    }
    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onWindowBlur);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this.onPointerDown);
    dom.removeEventListener("contextmenu", this.onContextMenu);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("mousemove", this.onLockedMouseMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    dom.removeEventListener("wheel", this.onWheel);
    dom.removeEventListener("webglcontextlost", this.onContextLost);
    this.bloom?.dispose();
    this.lensFlare?.dispose();
    for (const pv of this.planetVisuals.values()) pv.dispose();
    for (const belt of this.asteroidBeltVisuals) belt.dispose();
    this.blackHoleVisual?.dispose();
    this.pulsarVisual?.dispose();
    this.neighborStarsVisual?.dispose();
    this.hyperdriveVisual.dispose();
    this.weapons?.dispose();
    this.interior.dispose();
    for (const trail of this.hyperTrails) trail.dispose();
    this.clearEva();
    this.evaModel?.dispose();
    this.scene.remove(this.builtShip.engineLight);
    this.builtShip.dispose();
    this.backdrop.dispose();
    this.scene.environment?.dispose();
    this.textures.dispose();
    this.audio.dispose();
    this.renderer.dispose();
    if (dom.parentNode) dom.parentNode.removeChild(dom);
  }
}
export {
  DEFAULT_SHIP_CONFIG,
  SpaceFlightEngine
};
