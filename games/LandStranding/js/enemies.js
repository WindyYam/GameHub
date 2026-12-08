/**
 * Corded Shadow Ghost Enemy System ("BT-style" Floating Shadow Entities).
 *
 * - Deep-black tar/void humanoids hovering mid-air with an articulated 32m
 *   umbilical cord stretching up into the sky and continuously swaying.
 * - Procedural outdoor spawning per 160m cell, excluded from caves, spawn pad,
 *   and all house/building interiors (cannot pass inside even through open doors).
 * - 20m detection radius (when player is outdoors), chase + telegraphed melee
 *   lunge attacks, and 2-hit plasma gun elimination.
 */
import * as THREE from 'three';
import { clamp, mix, hash2i, seedFromString } from './noise.js';
import { enhanceMaterialWithAtmo, ATMO_UNIFORMS } from './atmosphere.js';
import {
  getWorldSeed,
  sampleWorld,
  sampleCaveState,
  findSpawnPosition
} from './world.js';

const ENEMY_CELL_SIZE = 200.0;
const MIN_SPAWN_DIST_M = 85.0;
const MAX_ACTIVE_RIGS = 12;
const MAX_LOD_RIGS = 48;
const MAX_DEGEN_INSTANCES = 2048;
const NIGHT_SPAWN_THRESHOLD = 0.45;
const DAY_CELL_GROUPS = 1;
const NIGHT_CELL_GROUPS = 2;
const DAY_WAVE_INTERVAL_SEC = 75.0;
const NIGHT_WAVE_INTERVAL_SEC = 18.0;
const MAX_DYNAMIC_WAVE_GHOSTS = 30;
const GROUP_MIN_SIZE = 2;
const GROUP_MAX_SIZE = 5;
const DETECT_RADIUS = 50.0;
const LOSE_AGGRO_RADIUS = 64.0;
const HIT_CHASE_DURATION = 10.0;
const PROVOKE_RADIUS = 45.0;
const PROVOKE_DELAY_SEC = 1.0;
const PROVOKE_CHASE_DURATION = 5.0;
const CHASE_SPEED = 4.05;
const PATROL_SPEED = 1.15;
const GOLDEN_CHASE_SPEED = 6.25;
const GOLDEN_PATROL_SPEED = 1.95;
const GOLDEN_SPAWN_CHANCE = 0.25;
const GOLDEN_MAX_HP = 3;
const GOLDEN_ATTACK_COOLDOWN_SEC = 1.05;
const GOLDEN_SPRAY_MIN_DIST = 4.0;
const GOLDEN_SPRAY_MAX_DIST = 26.0;
const GOLDEN_SPRAY_COOLDOWN_SEC = 2.6;
const GOLDEN_SPRAY_SPEED = 20.5;
const GOLDEN_SPRAY_DAMAGE = 16.0;
const MAX_SPRAY_PROJECTILES = 96;
const ATTACK_RANGE = 2.25;
const ATTACK_WINDUP_SEC = 0.28;
const ATTACK_COOLDOWN_SEC = 1.35;
const ATTACK_DAMAGE = 34.0;
const GHOST_MAX_HP = 2;
const CORD_SEGS = 10;
const CORD_SEG_LEN = 3.2;

export function createEnemySystem({
  scene,
  landmarkSys,
  envCtrl,
  audioSys,
  isPointInTent = null,
  getTentCenter = null,
  emitParticle = null,
  onAttackPlayer = null,
  onGhostAlert = null,
  onGhostHit = null
}) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'enemyRoot';
  scene.add(rootGroup);

  const _sampleTmp = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5
  };
  const _caveTmp = {
    inCave: false, floorY: 0, roofY: 0, distToMouth: 999, clearance: 999
  };
  const _pushTmp = { x: 0, z: 0 };

  // Cohesive floating wraith + billowing cloud-shroud geometries (tapered organic forms, no stiff toy joints)
  const headGeo = new THREE.SphereGeometry(0.115, 16, 14);
  const torsoGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.012, -0.62),
    new THREE.Vector2(0.048, -0.38),
    new THREE.Vector2(0.072, -0.14),
    new THREE.Vector2(0.105, 0.08),
    new THREE.Vector2(0.175, 0.28),
    new THREE.Vector2(0.155, 0.42),
    new THREE.Vector2(0.062, 0.50),
    new THREE.Vector2(0.042, 0.56),
    new THREE.Vector2(0.010, 0.59)
  ], 16);
  // Flowing cloud veils enveloping upper body & dissolving smoothly downward
  const shroudGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.22, -0.96),
    new THREE.Vector2(0.27, -0.54),
    new THREE.Vector2(0.24, -0.15),
    new THREE.Vector2(0.28, 0.18),
    new THREE.Vector2(0.24, 0.44),
    new THREE.Vector2(0.14, 0.64),
    new THREE.Vector2(0.02, 0.78)
  ], 18);
  const outerMistGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.30, -1.08),
    new THREE.Vector2(0.36, -0.56),
    new THREE.Vector2(0.33, -0.06),
    new THREE.Vector2(0.36, 0.30),
    new THREE.Vector2(0.26, 0.60),
    new THREE.Vector2(0.05, 0.86)
  ], 18);
  const upperArmGeo = new THREE.CylinderGeometry(0.034, 0.020, 0.44, 8, 5);
  const forearmGeo = new THREE.CylinderGeometry(0.020, 0.005, 0.48, 8, 5);
  const clawGeo = new THREE.ConeGeometry(0.007, 0.15, 5);
  const tendrilGeo = new THREE.CylinderGeometry(0.042, 0.002, 1.05, 6, 6);
  const legWispGeo = new THREE.CylinderGeometry(0.048, 0.002, 1.15, 7, 6);
  const cordGeos = Array.from({ length: CORD_SEGS }, (_, k) => {
    const rBot = mix(0.058, 0.018, k / CORD_SEGS);
    const rTop = mix(0.058, 0.018, (k + 1) / CORD_SEGS);
    return new THREE.CylinderGeometry(rTop, rBot, CORD_SEG_LEN + 0.08, 7, 4);
  });
  const lodBodyGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.04, -0.95),
    new THREE.Vector2(0.18, -0.45),
    new THREE.Vector2(0.26, 0.15),
    new THREE.Vector2(0.21, 0.55),
    new THREE.Vector2(0.06, 0.85)
  ], 10);
  const lodCordGeo = new THREE.CylinderGeometry(0.048, 0.016, 34.0, 5, 6);

  function makeAtmoGasGhostMat(opts, gasOpts = {}) {
    const {
      density = 0.86,
      swirlScale = 1.65,
      billowAmp = 0.045,
      edgeSoftness = 0.72,
      golden = 0.0,
      seed = 0.0,
      yFlowScale = 1.0,
      topFadeStart = 1e6,
      topFadeEnd = 1e6,
      isInstancedDegen = false
    } = gasOpts;

    const gasUniforms = {
      uGasDensity: { value: density },
      uGasSwirlScale: { value: swirlScale },
      uGasBillowAmp: { value: billowAmp },
      uGasEdgeSoftness: { value: edgeSoftness },
      uGasGolden: { value: golden },
      uGasHit: { value: 0.0 },
      uGasAggro: { value: 0.0 },
      uGasSeed: { value: seed },
      uGasYFlowScale: { value: yFlowScale },
      uGasTopFade: { value: new THREE.Vector2(topFadeStart, topFadeEnd) }
    };

    const m = new THREE.MeshStandardMaterial({
      ...opts,
      transparent: false,
      depthWrite: true,
      side: THREE.DoubleSide
    });
    enhanceMaterialWithAtmo(m, {
      cacheKey: isInstancedDegen ? 'ls_ghost_gas_degen' : 'ls_ghost_gas_shared',
      wetnessBoost: 0.10,
      snow: false
    });
    const atmoCompile = m.onBeforeCompile;
    m.customProgramCacheKey = () => (isInstancedDegen ? 'ls_atmo_cloud_degen_v2' : 'ls_atmo_cloud_v2');

    m.onBeforeCompile = (shader, renderer) => {
      if (atmoCompile) atmoCompile(shader, renderer);
      Object.assign(shader.uniforms, gasUniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */`
          #include <common>
          uniform float uGasBillowAmp;
          uniform float uGasSeed;
          varying vec3 vLsGasLocalPos;
          `
        )
        .replace(
          '#include <begin_vertex>',
          /* glsl */`
          #include <begin_vertex>
          vLsGasLocalPos = position;
          if (uGasBillowAmp > 0.0001) {
            float gP1 = position.y * 4.4 - uTime * 2.4 + uGasSeed * 6.2831;
            float gP2 = position.x * 6.8 + position.z * 5.9 + uTime * 1.7 + uGasSeed * 3.14;
            float gBillow = sin(gP1 + cos(gP2) * 0.9) * 0.62 + cos(gP1 * 0.65 - gP2 * 0.8) * 0.38;
            transformed += objectNormal * (gBillow * uGasBillowAmp);
          }
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */`
          #include <common>
          uniform float uGasDensity;
          uniform float uGasSwirlScale;
          uniform float uGasEdgeSoftness;
          uniform float uGasGolden;
          uniform float uGasHit;
          uniform float uGasAggro;
          uniform float uGasSeed;
          uniform float uGasYFlowScale;
          uniform vec2 uGasTopFade;
          varying vec3 vLsGasLocalPos;

          float lsGasHash3(vec3 p) {
            p = fract(p * 0.1031);
            p += dot(p, p.zyx + 31.32);
            return fract((p.x + p.y) * p.z);
          }

          float lsGasNoise3(vec3 p) {
            vec3 i = floor(p);
            vec3 f = fract(p);
            vec3 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(
                mix(lsGasHash3(i + vec3(0.0, 0.0, 0.0)), lsGasHash3(i + vec3(1.0, 0.0, 0.0)), u.x),
                mix(lsGasHash3(i + vec3(0.0, 1.0, 0.0)), lsGasHash3(i + vec3(1.0, 1.0, 0.0)), u.x),
                u.y
              ),
              mix(
                mix(lsGasHash3(i + vec3(0.0, 0.0, 1.0)), lsGasHash3(i + vec3(1.0, 0.0, 1.0)), u.x),
                mix(lsGasHash3(i + vec3(0.0, 1.0, 1.0)), lsGasHash3(i + vec3(1.0, 1.0, 1.0)), u.x),
                u.y
              ),
              u.z
            );
          }

          float lsCloudOct(vec3 p) {
            float n = lsGasNoise3(p);
            // Smooth cumulus-style billow shaping (rounded cloud puffs, zero harsh spikes)
            return mix(n, 1.0 - abs(n * 2.0 - 1.0), 0.36);
          }

          float lsCloudFbm4(vec3 p) {
            float v = 0.0;
            float a = 0.52;
            v += a * lsCloudOct(p);
            p = p * 2.03 + vec3(13.1, 7.7, 19.3);
            a *= 0.52;
            v += a * lsCloudOct(p);
            p = p * 2.07 + vec3(5.3, 17.9, 11.7);
            a *= 0.52;
            v += a * lsCloudOct(p);
            p = p * 2.11 + vec3(23.7, 3.1, 15.9);
            a *= 0.50;
            v += a * lsCloudOct(p);
            return v;
          }
          `
        )
        .replace(
          'void main() {',
          /* glsl */`
          void main() {
            vec3 lsFlowCoord = vec3(vLsWorldPos.x, vLsWorldPos.y * uGasYFlowScale, vLsWorldPos.z);
            vec3 lsGasFlow = lsFlowCoord * uGasSwirlScale + vec3(uGasSeed * 9.7, -uTime * 1.10, uGasSeed * 5.3);
            lsGasFlow.xz -= uWindDir * (uWindTime * 0.44);
            float lsSwirlA = vLsWorldPos.y * 0.95 - uTime * 0.85 + uGasSeed * 6.2831;
            lsGasFlow.xz += vec2(cos(lsSwirlA), sin(lsSwirlA)) * 0.42;

            vec3 lsGasWarp = vec3(
              lsGasNoise3(lsGasFlow * 0.58 + vec3(1.7, 0.0, 5.2)),
              lsGasNoise3(lsGasFlow * 0.58 + vec3(8.3, 4.1, 2.9)),
              lsGasNoise3(lsGasFlow * 0.58 + vec3(3.4, 9.7, 1.1))
            ) - 0.5;
            float lsCloudRaw = lsCloudFbm4(lsGasFlow + lsGasWarp * 1.65);
            // Smooth 3D cloud density spanning [0..1] with generous airy gaps between wisps
            float lsCloudShape = smoothstep(0.38, 0.72, lsCloudRaw);
            // Multi-scale cloudy grain in 3D world space (soft cumulus vapor tufts, not screen-door sand dots)
            float lsCloudGrainMed = lsGasNoise3(vLsWorldPos * (uGasSwirlScale * 4.2) - vec3(0.0, uTime * 1.6, 0.0) + lsGasWarp * 1.3);
            float lsCloudGrainFine = lsGasNoise3(vLsWorldPos * (uGasSwirlScale * 11.5) - vec3(0.0, uTime * 2.5, 0.0) + lsGasWarp * 0.8);
            float lsCloudGrain = mix(lsCloudGrainMed, lsCloudGrainFine, 0.42);

            vec3 lsGasN = normalize(vLsWorldNorm);
            vec3 lsGasV = normalize(cameraPosition - vLsWorldPos);
            float lsGasNdotV = abs(dot(lsGasN, lsGasV));
            float lsGasEdge = pow(clamp(lsGasNdotV, 0.0, 1.0), uGasEdgeSoftness);

            float lsCamDist = length(cameraPosition - vLsWorldPos);
            float lsDistBoost = mix(1.0, 1.38, clamp((lsCamDist - 45.0) / 150.0, 0.0, 1.0));
            float lsTopFade = uGasTopFade.y > uGasTopFade.x
              ? (1.0 - smoothstep(uGasTopFade.x, uGasTopFade.y, vLsGasLocalPos.y))
              : 1.0;

            // Continuous cloud optical density [0..1]
            float lsCloudDensity = clamp(uGasDensity * lsDistBoost * lsTopFade * mix(0.18, 1.18, lsGasEdge) * mix(0.10, 1.25, lsCloudShape), 0.0, 0.94);

            // Feathered cloud-grain sampling: fine 3D cloud-vapor tufts + subtle polynomial hash mist in wispy edges
            float lsPixelMist = lsGasHash3(vec3(gl_FragCoord.xy, 1.0));
            float lsCloudThresh = mix(smoothstep(0.16, 0.86, lsCloudGrain), lsPixelMist, 0.22);
            if (lsCloudDensity < lsCloudThresh) discard;
            float lsCloudExcess = clamp((lsCloudDensity - lsCloudThresh) / 0.52, 0.0, 1.0);
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          /* glsl */`
          #include <emissivemap_fragment>
          {
            // Volumetric cloud lighting: soft misty outer vapor -> deep dark storm-smoke core + top sky scatter
            float lsCloudEdgeMist = (1.0 - lsCloudExcess) * 0.88 + (1.0 - lsGasEdge) * 0.42;
            float lsCloudTopLight = clamp(lsGasN.y * 0.5 + 0.5, 0.0, 1.0) * (1.0 - lsCloudExcess * 0.62);
            vec3 lsShadowCloud = vec3(0.014, 0.022, 0.036) * (lsCloudEdgeMist * 0.90 + lsCloudTopLight * 0.55) * (0.70 + uGasAggro * 0.65);
            vec3 lsShadowCore = vec3(0.002, 0.003, 0.005) * lsCloudExcess;
            vec3 lsGoldRim = vec3(0.68, 0.40, 0.06) * (lsCloudEdgeMist * 0.72 + lsCloudTopLight * 0.42) * (0.65 + uGasAggro * 0.45);
            vec3 lsGoldCore = vec3(0.07, 0.035, 0.004) * lsCloudExcess;
            totalEmissiveRadiance += mix(lsShadowCloud + lsShadowCore, lsGoldRim + lsGoldCore, uGasGolden);
            totalEmissiveRadiance += vec3(0.45, 1.45, 1.85) * uGasHit * (0.45 + (1.0 - lsCloudExcess) * 0.95);
          }
          `
        );
    };

    m.userData.gasUniforms = gasUniforms;
    return m;
  }

  // Cloud-sampled gaseous materials (no alpha blending — transparent via smooth 3D cloud-noise discard)
  function createRigBodyMat() {
    return makeAtmoGasGhostMat({
      color: 0x050608,
      roughness: 0.95,
      metalness: 0.02,
      emissive: 0x030406,
      emissiveIntensity: 0.16
    }, {
      density: 0.86,
      swirlScale: 1.95,
      billowAmp: 0.034,
      edgeSoftness: 0.80
    });
  }

  function createRigShroudMat() {
    return makeAtmoGasGhostMat({
      color: 0x07090e,
      roughness: 0.97,
      metalness: 0.01,
      emissive: 0x04060a,
      emissiveIntensity: 0.14
    }, {
      density: 0.62,
      swirlScale: 1.35,
      billowAmp: 0.085,
      edgeSoftness: 0.95
    });
  }

  const cordMats = Array.from({ length: CORD_SEGS }, (_, k) => {
    const tSeg = k / Math.max(1, CORD_SEGS - 1);
    const density = k < 3 ? 0.78 : mix(0.78, 0.34, (k - 2) / Math.max(1, CORD_SEGS - 3));
    const isLast = k === CORD_SEGS - 1;
    return makeAtmoGasGhostMat({
      color: 0x050609,
      roughness: 0.95,
      metalness: 0.02,
      emissive: 0x030406,
      emissiveIntensity: 0.14
    }, {
      density,
      swirlScale: mix(1.85, 1.15, tSeg),
      billowAmp: 0.024,
      edgeSoftness: 0.24,
      yFlowScale: 0.42,
      topFadeStart: isLast ? -CORD_SEG_LEN * 0.45 : 1e6,
      topFadeEnd: isLast ? CORD_SEG_LEN * 0.52 : 1e6
    });
  });

  const lodMat = makeAtmoGasGhostMat({
    color: 0x06070b,
    roughness: 0.94,
    metalness: 0.02,
    emissive: 0x04060a,
    emissiveIntensity: 0.18
  }, {
    density: 0.96,
    swirlScale: 1.20,
    billowAmp: 0.045,
    edgeSoftness: 0.44
  });

  const lodCordMat = makeAtmoGasGhostMat({
    color: 0x050609,
    roughness: 0.95,
    metalness: 0.02,
    emissive: 0x040609,
    emissiveIntensity: 0.16
  }, {
    density: 0.82,
    swirlScale: 1.10,
    billowAmp: 0.022,
    edgeSoftness: 0.25,
    yFlowScale: 0.42,
    topFadeStart: 4.0,
    topFadeEnd: 17.0
  });

  const goldenLodMat = makeAtmoGasGhostMat({
    color: 0x3a2206,
    roughness: 0.88,
    metalness: 0.15,
    emissive: 0x4d2a04,
    emissiveIntensity: 0.34
  }, {
    density: 0.86,
    swirlScale: 1.25,
    billowAmp: 0.048,
    edgeSoftness: 0.42,
    golden: 1.0
  });

  // Pooled Glossy Pitch-Black Tar Spray Projectiles (launched by Golden Ghosts)
  const sprayGeo = new THREE.SphereGeometry(0.13, 7, 6);
  const sprayMat = new THREE.MeshStandardMaterial({
    color: 0x050508,
    roughness: 0.14,
    metalness: 0.35,
    emissive: 0x020204,
    emissiveIntensity: 0.2
  });
  const sprayMesh = new THREE.InstancedMesh(sprayGeo, sprayMat, MAX_SPRAY_PROJECTILES);
  sprayMesh.frustumCulled = false;
  sprayMesh.castShadow = false;
  sprayMesh.receiveShadow = false;
  sprayMesh.matrixAutoUpdate = false;
  sprayMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 25000);
  sprayMesh.count = 0;
  sprayMesh.visible = false;
  rootGroup.add(sprayMesh);
  const sprayDrops = Array.from({ length: MAX_SPRAY_PROJECTILES }, () => ({
    alive: false, isSplash: false, burstId: 0, sourceGhost: null,
    x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1.6, scale: 1.0
  }));
  let sprayCursor = 0;
  let sprayBurstSeq = 0;
  const hitSprayBursts = new Set();
  const _sprayMat4 = new THREE.Matrix4();
  const _sprayPos = new THREE.Vector3();
  const _sprayQuat = new THREE.Quaternion();
  const _sprayScale = new THREE.Vector3();
  const _sprayDir = new THREE.Vector3();
  const _sprayVelDir = new THREE.Vector3();
  const _upAxis = new THREE.Vector3(0, 1, 0);

  // Degenerated ultra-far instanced LOD (single 3-sided dark spire per horizon ghost, 1 draw call to infinity)
  const degenGeo = new THREE.CylinderGeometry(0.16, 0.04, 34.0, 3);
  degenGeo.translate(0, 16.5, 0);
  const degenMat = makeAtmoGasGhostMat({
    color: 0x050609,
    roughness: 0.94,
    metalness: 0.02,
    emissive: 0x030406,
    emissiveIntensity: 0.14
  }, {
    density: 1.05,
    swirlScale: 0.95,
    billowAmp: 0.0,
    edgeSoftness: 0.22,
    yFlowScale: 0.35,
    topFadeStart: 16.0,
    topFadeEnd: 33.5,
    isInstancedDegen: true
  });
  const degenMesh = new THREE.InstancedMesh(degenGeo, degenMat, MAX_DEGEN_INSTANCES);
  degenMesh.frustumCulled = false;
  degenMesh.castShadow = false;
  degenMesh.receiveShadow = false;
  degenMesh.matrixAutoUpdate = false;
  degenMesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 25000);
  degenMesh.count = 0;
  degenMesh.visible = false;
  rootGroup.add(degenMesh);

  function createGhostRig() {
    const grp = new THREE.Group();
    grp.rotation.order = 'YXZ';
    grp.visible = false;
    grp.matrixWorldAutoUpdate = false;
    rootGroup.add(grp);

    const bodyMat = createRigBodyMat();
    const shroudMat = createRigShroudMat();

    const bodyGroup = new THREE.Group();
    grp.add(bodyGroup);

    // Gaunt V-tapered hunched silhouette
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.set(0, 0.06, 0.02);
    torso.scale.set(0.92, 1.05, 0.78);
    torso.castShadow = false;
    bodyGroup.add(torso);

    // Smooth dual-layer billowing cloud cloak (inner & outer mist veils)
    const shroud = new THREE.Mesh(shroudGeo, shroudMat);
    shroud.position.set(0, 0.05, -0.02);
    shroud.scale.set(1.02, 1.08, 0.92);
    shroud.castShadow = false;
    bodyGroup.add(shroud);

    const outerMist = new THREE.Mesh(outerMistGeo, shroudMat);
    outerMist.position.set(0, 0.02, -0.04);
    outerMist.scale.set(1.05, 1.12, 0.95);
    outerMist.castShadow = false;
    bodyGroup.add(outerMist);

    // Rounded-gaunt bowed head (no pointed cone cap)
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.56, 0.07);
    bodyGroup.add(headPivot);

    const head = new THREE.Mesh(headGeo, bodyMat);
    head.scale.set(0.84, 1.18, 0.94);
    head.position.set(0, 0.12, 0.02);
    head.castShadow = false;
    headPivot.add(head);

    // Long, tattered smoke tendrils & trailing spectral wisps (no stubby toy legs)
    const tendrils = [];
    for (let t = 0; t < 7; t++) {
      const ang = (t / 7) * Math.PI * 2 + (t % 2) * 0.18;
      const piv = new THREE.Group();
      piv.position.set(Math.cos(ang) * 0.16, -0.24, Math.sin(ang) * 0.14 - 0.02);
      const strip = new THREE.Mesh(tendrilGeo, shroudMat);
      strip.position.y = -0.44;
      strip.scale.set(1.1, 0.85 + (t % 3) * 0.16, 1.1);
      piv.add(strip);
      bodyGroup.add(piv);
      tendrils.push(piv);
    }

    const legs = [];
    for (const side of [-1, 1]) {
      const legPiv = new THREE.Group();
      legPiv.position.set(side * 0.075, -0.34, -0.04);
      const legMesh = new THREE.Mesh(legWispGeo, shroudMat);
      legMesh.position.y = -0.50;
      legPiv.add(legMesh);
      bodyGroup.add(legPiv);
      legs.push(legPiv);
    }

    // Gaunt arms emerging smoothly from smoky shoulders into wispy claws
    const arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.165, 0.34, 0.02);
      bodyGroup.add(shoulder);

      const uArm = new THREE.Mesh(upperArmGeo, bodyMat);
      uArm.position.y = -0.21;
      uArm.castShadow = false;
      shoulder.add(uArm);

      const elbow = new THREE.Group();
      elbow.position.y = -0.40;
      shoulder.add(elbow);

      const fArm = new THREE.Mesh(forearmGeo, bodyMat);
      fArm.position.y = -0.23;
      fArm.castShadow = false;
      elbow.add(fArm);

      for (const cx of [-0.018, -0.006, 0.006, 0.018]) {
        const claw = new THREE.Mesh(clawGeo, bodyMat);
        claw.position.set(cx, -0.57, 0.01);
        claw.rotation.x = Math.PI - 0.18;
        elbow.add(claw);
      }
      arms.push({ side, shoulder, elbow });
    }

    // Umbilical sky cord anchored at upper back & waving ~32m upward into the sky
    const cordMount = new THREE.Group();
    cordMount.position.set(0, 0.36, -0.10);
    grp.add(cordMount);

    const cordSegs = [];
    let parentObj = cordMount;
    for (let k = 0; k < CORD_SEGS; k++) {
      const piv = new THREE.Group();
      piv.position.y = k === 0 ? 0.0 : CORD_SEG_LEN;
      const segMesh = new THREE.Mesh(cordGeos[k], cordMats[k]);
      segMesh.position.y = CORD_SEG_LEN * 0.5;
      piv.add(segMesh);
      parentObj.add(piv);
      cordSegs.push(piv);
      parentObj = piv;
    }

    return {
      inUse: false,
      ghost: null,
      grp,
      bodyGroup,
      headPivot,
      arms,
      tendrils,
      legs,
      cordMount,
      cordSegs,
      bodyMat,
      shroudMat
    };
  }

  function createLodRig() {
    const grp = new THREE.Group();
    grp.visible = false;
    grp.matrixWorldAutoUpdate = false;
    rootGroup.add(grp);

    const body = new THREE.Mesh(lodBodyGeo, lodMat);
    body.position.y = -0.10;
    grp.add(body);

    const cord = new THREE.Mesh(lodCordGeo, lodCordMat);
    cord.position.y = 17.2;
    grp.add(cord);

    return { inUse: false, ghost: null, grp, body, cord };
  }

  const rigPool = Array.from({ length: MAX_ACTIVE_RIGS }, () => createGhostRig());
  const lodPool = Array.from({ length: MAX_LOD_RIGS }, () => createLodRig());
  const enemyCells = new Map();
  const deadGhostIds = new Set();
  const manualGhosts = [];
  const pendingProvokes = [];

  let activeSeedInt = seedFromString(getWorldSeed());
  let mobileMode = false;
  let enemyGridRange = 3;
  let lodSwitchDist = 95.0;
  let degenSwitchDist = 360.0;
  let activeRigCap = MAX_ACTIVE_RIGS;
  let lodRigCap = MAX_LOD_RIGS;
  let lastCellX = 1e9;
  let lastCellZ = 1e9;
  let hasPendingEnemyCells = false;
  let pendingNightSync = false;

  function setMobileMode(enabled) {
    const next = Boolean(enabled);
    const changed = next !== mobileMode;
    mobileMode = next;
    enemyGridRange = mobileMode ? 2 : 3;
    lodSwitchDist = mobileMode ? 58.0 : 95.0;
    degenSwitchDist = mobileMode ? 260.0 : 360.0;
    activeRigCap = mobileMode ? 6 : MAX_ACTIVE_RIGS;
    lodRigCap = mobileMode ? 20 : MAX_LOD_RIGS;
    if (changed) {
      lastCellX = 1e9;
      lastCellZ = 1e9;
    }
  }
  let timeSec = 0.0;
  let enemiesNeutralized = 0;
  let nearestAlertId = null;
  let lastNightActive = ATMO_UNIFORMS.uNightFactor.value >= NIGHT_SPAWN_THRESHOLD;
  let nightWaveTimer = lastNightActive ? 2.5 : DAY_WAVE_INTERVAL_SEC;
  let waveSeq = 0;

  function canSpawnAt(x, z, sp, px, pz) {
    if (Math.hypot(x - sp.x, z - sp.z) < MIN_SPAWN_DIST_M) return false;
    if (Math.hypot(x - px, z - pz) < MIN_SPAWN_DIST_M) return false;
    sampleWorld(x, z, _sampleTmp);
    if (_sampleTmp.lakeDepth > 0.25 || _sampleTmp.cliff > 0.72) return false;
    const cv = sampleCaveState(x, _sampleTmp.height, z, _caveTmp);
    if (cv.inCave) return false;
    if (landmarkSys && landmarkSys.isInsideOrNearBuilding && landmarkSys.isInsideOrNearBuilding(x, z, 5.5)) {
      return false;
    }
    if (isPointInTent && isPointInTent(x, _sampleTmp.height, z, 4.0)) return false;
    return true;
  }

  function createGhostRecord(id, wx, wz, phase, groupId = null, isNightSpawn = false, nightSlot = 0, forceVariant = null) {
    sampleWorld(wx, wz, _sampleTmp);
    const groundY = _sampleTmp.height;
    const isGolden = forceVariant
      ? (forceVariant === 'golden')
      : (hash2i(Math.round(wx) * 19 + nightSlot, Math.round(wz) * 31, activeSeedInt + 1409) < GOLDEN_SPAWN_CHANCE);
    const maxHp = isGolden ? GOLDEN_MAX_HP : GHOST_MAX_HP;
    return {
      id,
      groupId: groupId || id,
      variant: isGolden ? 'golden' : 'shadow',
      isGolden,
      chiralDrop: isGolden ? 3 : 1,
      isNightSpawn: !!isNightSpawn,
      nightSlot,
      isDynamicWave: false,
      homeX: wx,
      homeZ: wz,
      x: wx,
      y: groundY + 2.15,
      z: wz,
      groundY,
      vx: 0,
      vz: 0,
      yaw: (phase * 1.7) % (Math.PI * 2),
      hp: maxHp,
      maxHp,
      dead: deadGhostIds.has(id),
      state: deadGhostIds.has(id) ? 'dying' : 'idle',
      aggroed: false,
      phase,
      alertTimer: 0.0,
      windupTimer: 0.0,
      attackCooldown: 0.0,
      sprayWindupTimer: 0.0,
      sprayCooldown: 0.85,
      sprayAttackCount: 0,
      hitFlashTimer: 0.0,
      deathTimer: 0.0,
      shelteredStallTimer: 0.0,
      forcedChaseTimer: 0.0,
      wasForcedChase: false,
      attackCount: 0,
      lastHeadPitch: 0,
      lastArmSpread: 0,
      lastCordSway: 0,
      lodTier: 'none',
      rig: null,
      lodRig: null
    };
  }

  function spawnGroupNearAnchor(wx, wz, idPrefix, groupId, phaseSeed, sp, px, pz, outList, isNightSpawn = false, nightSlot = 0) {
    if (!canSpawnAt(wx, wz, sp, px, pz)) return false;
    const sizeRoll = hash2i(Math.round(wx) * 37 + nightSlot, Math.round(wz) * 67, activeSeedInt + 971);
    const targetSize = Math.min(GROUP_MAX_SIZE, GROUP_MIN_SIZE + Math.floor(sizeRoll * (GROUP_MAX_SIZE - GROUP_MIN_SIZE + 1)));
    const members = [[wx, wz]];

    for (let mTry = 0; mTry < 16 && members.length < targetSize; mTry++) {
      const ang = hash2i(Math.round(wx) * 11 + mTry, Math.round(wz) * 29 + nightSlot * 13, activeSeedInt + 983) * Math.PI * 2;
      const rad = 5.5 + hash2i(Math.round(wz) * 17 + mTry, Math.round(wx) * 31 + nightSlot * 29, activeSeedInt + 991) * 12.5;
      const mx = wx + Math.cos(ang) * rad;
      const mz = wz + Math.sin(ang) * rad;
      if (!canSpawnAt(mx, mz, sp, px, pz)) continue;
      let overlap = false;
      for (const [ex, ez] of members) {
        if (Math.hypot(ex - mx, ez - mz) < 3.8) {
          overlap = true;
          break;
        }
      }
      if (!overlap) members.push([mx, mz]);
    }

    if (members.length < GROUP_MIN_SIZE) return false;
    for (let m = 0; m < members.length; m++) {
      const [mx, mz] = members[m];
      const gid = `${idPrefix}_${m}`;
      const rec = createGhostRecord(gid, mx, mz, (m + phaseSeed) * 1.13, groupId, isNightSpawn, nightSlot);
      outList.push(rec);
    }
    return true;
  }

  function populateCellGroups(cx, cz, list, sp, px, pz, nightActive) {
    const ox = cx * ENEMY_CELL_SIZE;
    const oz = cz * ENEMY_CELL_SIZE;
    const halfCellDiag = ENEMY_CELL_SIZE * 0.72;

    // Fast skip when entire cell lies inside the exclusion zone of spawn or player
    if (Math.hypot(ox - sp.x, oz - sp.z) + halfCellDiag < MIN_SPAWN_DIST_M ||
        Math.hypot(ox - px, oz - pz) + halfCellDiag < MIN_SPAWN_DIST_M) {
      return;
    }

    const targetSlots = nightActive ? NIGHT_CELL_GROUPS : DAY_CELL_GROUPS;
    const attempts = 14;
    for (let slot = 0; slot < targetSlots; slot++) {
      if (list.some((g) => g.nightSlot === slot)) continue;
      const isNightSlot = slot >= DAY_CELL_GROUPS;
      const salt = slot * 101;
      for (let i = 0; i < attempts; i++) {
        const hx = (hash2i(cx * 73 + i + salt, cz * 41 + slot * 17, activeSeedInt + 941) - 0.5) * ENEMY_CELL_SIZE;
        const hz = (hash2i(cx * 59 + slot * 23, cz * 83 + i + salt, activeSeedInt + 953) - 0.5) * ENEMY_CELL_SIZE;
        const wx = ox + hx;
        const wz = oz + hz;
        const gidPrefix = `ghost_${cx}_${cz}${slot > 0 ? `_n${slot}` : ''}_g${i}`;
        const groupId = `grp_${cx}_${cz}_s${slot}_${i}`;
        if (spawnGroupNearAnchor(wx, wz, gidPrefix, groupId, i * 2 + cx * 3 + cz * 5 + slot * 7, sp, px, pz, list, isNightSlot, slot)) {
          break;
        }
      }
    }
  }

  function buildEnemyCell(cx, cz, sp, px, pz, nightActive = lastNightActive) {
    const key = `${cx},${cz}`;
    if (enemyCells.has(key)) return;
    const list = [];
    populateCellGroups(cx, cz, list, sp, px, pz, nightActive);
    enemyCells.set(key, list);
  }

  function syncNightCells(px, pz, sp, nightActive, maxCells = Infinity) {
    if (!nightActive) {
      for (const list of enemyCells.values()) {
        for (let i = list.length - 1; i >= 0; i--) {
          const g = list[i];
          if (g.isNightSpawn && !g.aggroed && g.forcedChaseTimer <= 0 && g.state === 'idle') {
            releaseRig(g);
            list.splice(i, 1);
          }
        }
      }
      for (let i = manualGhosts.length - 1; i >= 0; i--) {
        const g = manualGhosts[i];
        if (g.isDynamicWave && g.isNightSpawn && !g.aggroed && g.forcedChaseTimer <= 0 && g.state === 'idle') {
          releaseRig(g);
          manualGhosts.splice(i, 1);
        }
      }
      return false;
    }

    let built = 0;
    for (const [key, list] of enemyCells.entries()) {
      if (list.some((g) => g.nightSlot >= DAY_CELL_GROUPS)) continue;
      if (built >= maxCells) return true;
      const comma = key.indexOf(',');
      const cx = Number(key.slice(0, comma));
      const cz = Number(key.slice(comma + 1));
      populateCellGroups(cx, cz, list, sp, px, pz, true);
      built++;
    }
    return false;
  }

  function spawnPeriodicWaveGroup(px, pz, nightActive) {
    const sp = findSpawnPosition();
    waveSeq += 1;
    for (let t = 0; t < 10; t++) {
      const ang = hash2i(waveSeq * 43 + t, Math.round(px * 0.1), activeSeedInt + 1103) * Math.PI * 2;
      const dist = MIN_SPAWN_DIST_M + 10.0 + hash2i(waveSeq * 61 + t, Math.round(pz * 0.1), activeSeedInt + 1117) * (200.0 - MIN_SPAWN_DIST_M - 10.0);
      const wx = px + Math.cos(ang) * dist;
      const wz = pz + Math.sin(ang) * dist;
      const added = [];
      const gidPrefix = `wave_${waveSeq}_${t}`;
      const groupId = `grp_wave_${waveSeq}`;
      if (spawnGroupNearAnchor(wx, wz, gidPrefix, groupId, waveSeq * 1.7 + t, sp, px, pz, added, nightActive, nightActive ? 1 : 0)) {
        for (const rec of added) {
          rec.isDynamicWave = true;
          manualGhosts.push(rec);
        }
        break;
      }
    }

    // Keep dynamic wave pool bounded by pruning farthest idle wave ghosts beyond 900m
    let waveCount = 0;
    for (const g of manualGhosts) {
      if (g.isDynamicWave && !g.dead && g.state !== 'dying') waveCount++;
    }
    if (waveCount > MAX_DYNAMIC_WAVE_GHOSTS) {
      for (let i = 0; i < manualGhosts.length && waveCount > MAX_DYNAMIC_WAVE_GHOSTS; i++) {
        const g = manualGhosts[i];
        if (g.isDynamicWave && !g.aggroed && g.forcedChaseTimer <= 0 && g.state === 'idle' && Math.hypot(g.x - px, g.z - pz) > 900.0) {
          releaseRig(g);
          manualGhosts.splice(i, 1);
          i--;
          waveCount--;
        }
      }
    }
  }

  function releaseRig(g) {
    if (g.rig) {
      g.rig.inUse = false;
      g.rig.ghost = null;
      g.rig.grp.visible = false;
      g.rig.grp.matrixWorldAutoUpdate = false;
      g.rig = null;
    }
    if (g.lodRig) {
      g.lodRig.inUse = false;
      g.lodRig.ghost = null;
      g.lodRig.grp.visible = false;
      g.lodRig.grp.matrixWorldAutoUpdate = false;
      g.lodRig = null;
    }
    g.lodTier = 'none';
  }

  function disposeEnemyCell(key, migrateForcedChase = true) {
    const list = enemyCells.get(key);
    if (!list) return;
    for (const g of list) {
      if (migrateForcedChase && !g.dead && g.state !== 'dying' && g.forcedChaseTimer > 0) {
        if (!manualGhosts.includes(g)) manualGhosts.push(g);
      } else {
        releaseRig(g);
      }
    }
    enemyCells.delete(key);
  }

  function updateStreaming(px, pz) {
    const curSeed = seedFromString(getWorldSeed());
    if (curSeed !== activeSeedInt) {
      clear();
      activeSeedInt = curSeed;
    }
    const nf = ATMO_UNIFORMS.uNightFactor.value;
    const nightActive = nf >= NIGHT_SPAWN_THRESHOLD;
    const ecx = Math.round(px / ENEMY_CELL_SIZE);
    const ecz = Math.round(pz / ENEMY_CELL_SIZE);
    const cellMoved = ecx !== lastCellX || ecz !== lastCellZ;
    if (!cellMoved && nightActive === lastNightActive && !hasPendingEnemyCells && !pendingNightSync) return;

    const sp = findSpawnPosition();
    if (cellMoved || hasPendingEnemyCells) {
      const isSync = lastCellX > 1e8 || Math.abs(ecx - lastCellX) > 1 || Math.abs(ecz - lastCellZ) > 1;
      lastCellX = ecx;
      lastCellZ = ecz;
      const keep = new Set();
      const missing = [];
      for (let dz = -enemyGridRange; dz <= enemyGridRange; dz++) {
        for (let dx = -enemyGridRange; dx <= enemyGridRange; dx++) {
          const key = `${ecx + dx},${ecz + dz}`;
          keep.add(key);
          if (!enemyCells.has(key)) {
            missing.push({ cx: ecx + dx, cz: ecz + dz, d2: dx * dx + dz * dz });
          }
        }
      }
      for (const key of Array.from(enemyCells.keys())) {
        if (!keep.has(key)) disposeEnemyCell(key);
      }
      missing.sort((a, b) => a.d2 - b.d2);
      const maxBuild = isSync ? missing.length : 2;
      for (let i = 0; i < missing.length && i < maxBuild; i++) {
        buildEnemyCell(missing[i].cx, missing[i].cz, sp, px, pz, nightActive);
      }
      hasPendingEnemyCells = missing.length > maxBuild;
    }
    if (nightActive !== lastNightActive || pendingNightSync) {
      lastNightActive = nightActive;
      pendingNightSync = syncNightCells(px, pz, sp, nightActive, 3);
      if (nightActive) nightWaveTimer = Math.min(nightWaveTimer, 2.5);
    }
  }

  function pushGhostOutsideExclusions(g) {
    _pushTmp.x = g.x;
    _pushTmp.z = g.z;
    if (landmarkSys && landmarkSys.resolveGhostCollisions) {
      landmarkSys.resolveGhostCollisions(_pushTmp, 0.55);
    } else if (landmarkSys && landmarkSys.pushOutsideBuildings) {
      landmarkSys.pushOutsideBuildings(_pushTmp, 1.05);
    }
    if (getTentCenter) {
      const tent = getTentCenter();
      if (tent && tent.active) {
        const dx = _pushTmp.x - tent.x;
        const dz = _pushTmp.z - tent.z;
        const dist = Math.hypot(dx, dz);
        const minR = (tent.radius || 3.4) + 1.05;
        if (dist < minR) {
          const ang = dist > 1e-4 ? Math.atan2(dz, dx) : 0;
          _pushTmp.x = tent.x + Math.cos(ang) * minR;
          _pushTmp.z = tent.z + Math.sin(ang) * minR;
        }
      }
    }
    g.x = _pushTmp.x;
    g.z = _pushTmp.z;

    sampleWorld(g.x, g.z, _sampleTmp);
    const cv = sampleCaveState(g.x, _sampleTmp.height, g.z, _caveTmp);
    if (!cv.inCave) {
      g.groundY = _sampleTmp.height;
    } else {
      // Nudge away from cave interior toward home anchor
      const dx = g.homeX - g.x;
      const dz = g.homeZ - g.z;
      const dl = Math.hypot(dx, dz) || 1.0;
      g.x += (dx / dl) * 0.6;
      g.z += (dz / dl) * 0.6;
      sampleWorld(g.x, g.z, _sampleTmp);
      g.groundY = _sampleTmp.height;
    }
    if (landmarkSys && landmarkSys.getFloorHeightAt) {
      const bFloor = landmarkSys.getFloorHeightAt(g.x, g.z, g.groundY + 2.5);
      if (bFloor !== null && bFloor > g.groundY) {
        g.groundY = bFloor;
      }
    }
  }

  function gatherAllActiveGhosts(outList) {
    outList.length = 0;
    for (const list of enemyCells.values()) {
      for (const g of list) {
        if (!g.dead || g.state === 'dying') outList.push(g);
      }
    }
    for (const g of manualGhosts) {
      if (!g.dead || g.state === 'dying') outList.push(g);
    }
  }

  const _allGhosts = [];
  const _sepGhosts = [];

  function animateGhostRig(g, dt, distToPlayer = 0) {
    const rig = g.rig;
    if (!rig) return;
    rig.grp.visible = true;
    rig.grp.matrixWorldAutoUpdate = true;
    rig.grp.position.set(g.x, g.y, g.z);
    rig.grp.rotation.y = g.yaw;

    const t = timeSec + g.phase;
    const dying = g.state === 'dying';
    const chasing = g.state === 'chase' || g.state === 'attack';
    const bodyGas = rig.bodyMat.userData.gasUniforms;
    const shroudGas = rig.shroudMat.userData.gasUniforms;
    const gSeed = (g.phase || 0) * 0.37;

    if (dying) {
      const u = clamp(1.0 - g.deathTimer / 0.65, 0.0, 1.0);
      if (bodyGas) {
        bodyGas.uGasDensity.value = 0.92 * (1.0 - u);
        bodyGas.uGasHit.value = 1.35 * (1.0 - u);
        bodyGas.uGasBillowAmp.value = 0.035 + u * 0.11;
        bodyGas.uGasSeed.value = gSeed;
      }
      if (shroudGas) {
        shroudGas.uGasDensity.value = 0.68 * (1.0 - u);
        shroudGas.uGasHit.value = 1.15 * (1.0 - u);
        shroudGas.uGasBillowAmp.value = 0.075 + u * 0.16;
        shroudGas.uGasSeed.value = gSeed + 0.5;
      }
      rig.bodyMat.emissive.setHex(0x38e2ff);
      rig.bodyMat.emissiveIntensity = 1.8 * (1.0 - u);
      rig.bodyGroup.scale.setScalar(1.0 + u * 0.45);
      rig.bodyGroup.rotation.x = u * 0.45;
      rig.cordMount.position.y = 0.36 + u * 8.0;
      rig.cordMount.visible = u < 0.72;
      return;
    }

    rig.cordMount.visible = true;
    rig.cordMount.position.y = 0.36;
    rig.bodyGroup.scale.setScalar(1.0);

    // Thin outer cloud veil gently with distance via cloud-noise density (no alpha blending)
    const shroudNear = 1.0 - clamp((distToPlayer - 38.0) / 35.0, 0.0, 1.0);
    const hitF = g.hitFlashTimer > 0 ? clamp(g.hitFlashTimer / 0.45, 0.0, 1.0) : 0.0;
    const aggroF = chasing ? 1.0 : (g.hp < g.maxHp ? 0.55 : 0.0);
    if (bodyGas) {
      bodyGas.uGasDensity.value = g.isGolden ? 0.68 : (chasing ? 0.76 : 0.70);
      bodyGas.uGasBillowAmp.value = chasing ? 0.045 : 0.034;
      bodyGas.uGasGolden.value = g.isGolden ? 1.0 : 0.0;
      bodyGas.uGasHit.value = hitF;
      bodyGas.uGasAggro.value = aggroF;
      bodyGas.uGasSeed.value = gSeed;
    }
    if (shroudGas) {
      shroudGas.uGasDensity.value = (g.isGolden ? 0.38 : 0.40) * shroudNear;
      shroudGas.uGasBillowAmp.value = chasing ? 0.105 : 0.085;
      shroudGas.uGasGolden.value = g.isGolden ? 1.0 : 0.0;
      shroudGas.uGasHit.value = hitF * 0.85;
      shroudGas.uGasAggro.value = aggroF;
      shroudGas.uGasSeed.value = gSeed + 0.5;
    }

    if (g.isGolden) {
      rig.bodyMat.color.setHex(0x3a2206);
      rig.bodyMat.metalness = 0.15;
      rig.bodyMat.roughness = 0.88;
      rig.shroudMat.color.setHex(0x6b400a);
      rig.shroudMat.emissive.setHex(0x331d03);
    } else {
      rig.bodyMat.color.setHex(0x040507);
      rig.bodyMat.metalness = 0.02;
      rig.bodyMat.roughness = 0.95;
      rig.shroudMat.color.setHex(0x07090e);
      rig.shroudMat.emissive.setHex(0x04060a);
    }

    if (g.hitFlashTimer > 0) {
      const hf = hitF;
      rig.bodyMat.emissive.setRGB(0.28 * hf, 0.85 * hf, 1.0 * hf);
      rig.bodyMat.emissiveIntensity = 0.4 + hf * 2.4;
    } else if (g.isGolden) {
      rig.bodyMat.emissive.setHex(g.hp < g.maxHp ? 0x8c4e08 : 0x4d2a04);
      rig.bodyMat.emissiveIntensity = (chasing ? 0.52 : 0.34) + (g.sprayWindupTimer > 0 ? 0.75 : 0.0);
    } else if (g.hp < g.maxHp) {
      rig.bodyMat.emissive.setHex(0x0c1a26);
      rig.bodyMat.emissiveIntensity = 0.42 + Math.sin(t * 7.0) * 0.15;
    } else {
      rig.bodyMat.emissive.setHex(0x030406);
      rig.bodyMat.emissiveIntensity = chasing ? 0.22 : 0.15;
    }

    const speed = Math.hypot(g.vx, g.vz);
    const leanTarget = dying ? 0 : (g.state === 'attack'
      ? (g.windupTimer > 0.09 ? -0.18 : 0.52)
      : (0.14 + clamp(speed * 0.08, 0, 0.34)));
    rig.bodyGroup.rotation.x = mix(rig.bodyGroup.rotation.x, leanTarget, clamp(dt * 9.0, 0, 1));
    rig.bodyGroup.rotation.z = Math.sin(t * 1.45) * 0.065;

    // Bowed haunted head scanning or locking onto player
    const headPitch = chasing ? (-0.08 + Math.sin(t * 6.5) * 0.08) : (0.36 + Math.sin(t * 1.05) * 0.11);
    const headYaw = chasing ? Math.sin(t * 5.2) * 0.08 : Math.sin(t * 0.78) * 0.38;
    rig.headPivot.rotation.x = mix(rig.headPivot.rotation.x, headPitch, clamp(dt * 8.0, 0, 1));
    rig.headPivot.rotation.y = mix(rig.headPivot.rotation.y, headYaw, clamp(dt * 6.0, 0, 1));
    g.lastHeadPitch = rig.headPivot.rotation.x;

    // Gaunt drooping arms in idle, outstretched & clawing in chase/attack
    const slashWave = g.state === 'attack'
      ? (g.windupTimer > 0.09 ? -0.95 : 1.15)
      : (chasing ? 0.86 + Math.sin(t * 7.2) * 0.22 : (-0.18 + Math.sin(t * 1.35) * 0.12));
    for (const a of rig.arms) {
      const spread = chasing ? (0.28 + Math.sin(t * 5.5 + a.side) * 0.09) : (0.07 + Math.sin(t * 1.1 + a.side) * 0.04);
      a.shoulder.rotation.x = mix(a.shoulder.rotation.x, -slashWave - a.side * 0.04, clamp(dt * 10.0, 0, 1));
      a.shoulder.rotation.z = mix(a.shoulder.rotation.z, a.side * spread, clamp(dt * 8.0, 0, 1));
      a.elbow.rotation.x = mix(a.elbow.rotation.x, chasing ? -0.42 : (-0.38 + Math.sin(t * 1.6 + a.side) * 0.10), clamp(dt * 9.0, 0, 1));
      if (a.side > 0) g.lastArmSpread = a.shoulder.rotation.x;
    }

    // Flowing smoke tails & tendrils
    for (let i = 0; i < rig.tendrils.length; i++) {
      rig.tendrils[i].rotation.x = 0.12 + Math.sin(t * 2.2 + i * 1.1) * (chasing ? 0.28 : 0.15) - speed * 0.07;
      rig.tendrils[i].rotation.z = Math.cos(t * 1.8 + i * 0.9) * 0.14;
    }
    for (let i = 0; i < rig.legs.length; i++) {
      rig.legs[i].rotation.x = 0.20 + Math.sin(t * 1.6 + i * Math.PI) * 0.15 - speed * 0.06;
    }

    // 32m Umbilical Sky Cord continuous traveling wave + chase drag
    const trailPitch = clamp(speed * 0.045, 0, 0.22);
    for (let k = 0; k < rig.cordSegs.length; k++) {
      const waveAmp = 0.045 + (k / CORD_SEGS) * 0.065;
      const sx = Math.sin(t * 2.05 - k * 0.58) * waveAmp + (k === 0 ? -trailPitch : -trailPitch * 0.18);
      const sz = Math.cos(t * 1.65 - k * 0.52) * waveAmp;
      rig.cordSegs[k].rotation.x = sx;
      rig.cordSegs[k].rotation.z = sz;
      if (k === 3) g.lastCordSway = sx;
    }
  }

  function update(dt, porterPos, shelterBox, inTent, isPlaying, playerDead) {
    const safeDt = clamp(dt, 0.0, 0.05);
    timeSec += safeDt;

    updateStreaming(porterPos.x, porterPos.z);
    if (isPlaying && !playerDead) {
      const nf = ATMO_UNIFORMS.uNightFactor.value;
      const waveInterval = mix(DAY_WAVE_INTERVAL_SEC, NIGHT_WAVE_INTERVAL_SEC, clamp(nf, 0.0, 1.0));
      if (nightWaveTimer > waveInterval) nightWaveTimer = waveInterval;
      nightWaveTimer -= safeDt;
      if (nightWaveTimer <= 0) {
        nightWaveTimer = waveInterval;
        spawnPeriodicWaveGroup(porterPos.x, porterPos.z, nf >= NIGHT_SPAWN_THRESHOLD);
      }
    }
    gatherAllActiveGhosts(_allGhosts);

    const bEntry = (landmarkSys && landmarkSys.getBuildingEntryForPoint)
      ? landmarkSys.getBuildingEntryForPoint(porterPos.x, porterPos.y, porterPos.z)
      : null;
    const doorOpenForEntry = Boolean(bEntry && bEntry.doorOpen);
    const playerInsideHouse = Boolean(
      inTent || (shelterBox && shelterBox.inside && !doorOpenForEntry)
    );

    // Resolve delayed provoke waves (1s after a ghost is hit, provoke nearby enemies for 5s regardless of range)
    for (let pi = pendingProvokes.length - 1; pi >= 0; pi--) {
      const ev = pendingProvokes[pi];
      ev.delay -= safeDt;
      if (ev.delay <= 0) {
        pendingProvokes.splice(pi, 1);
        if (isPlaying && !playerDead) {
          let provokedAny = false;
          for (const other of _allGhosts) {
            if (other.dead || other.state === 'dying' || other.id === ev.sourceId) continue;
            if (Math.hypot(other.x - ev.x, other.z - ev.z) <= PROVOKE_RADIUS) {
              other.forcedChaseTimer = Math.max(other.forcedChaseTimer, PROVOKE_CHASE_DURATION);
              other.wasForcedChase = true;
              other.aggroed = true;
              other.state = 'chase';
              other.alertTimer = 0.40;
              other.shelteredStallTimer = 0.0;
              provokedAny = true;
            }
          }
          if (provokedAny && audioSys && audioSys.playGhostAlert) {
            audioSys.playGhostAlert();
          }
        }
      }
    }

    let closestAlert = null;
    let closestAlertD = Infinity;
    _sepGhosts.length = 0;

    for (let i = 0; i < _allGhosts.length; i++) {
      const g = _allGhosts[i];

      if (g.hitFlashTimer > 0) g.hitFlashTimer = Math.max(0, g.hitFlashTimer - safeDt);
      if (g.attackCooldown > 0) g.attackCooldown = Math.max(0, g.attackCooldown - safeDt);
      if (g.sprayCooldown > 0) g.sprayCooldown = Math.max(0, g.sprayCooldown - safeDt);
      if (g.alertTimer > 0) g.alertTimer = Math.max(0, g.alertTimer - safeDt);
      if (g.forcedChaseTimer > 0) g.forcedChaseTimer = Math.max(0, g.forcedChaseTimer - safeDt);

      if (g.state === 'dying') {
        g.deathTimer -= safeDt;
        g.y += safeDt * 0.45;
        if (g.deathTimer <= 0) {
          g.dead = true;
          deadGhostIds.add(g.id);
          releaseRig(g);
        }
        continue;
      }

      const dxP = porterPos.x - g.x;
      const dzP = porterPos.z - g.z;
      const distP = Math.hypot(dxP, dzP);
      const dyP = Math.abs(porterPos.y - g.groundY);

      if (isPlaying && !playerDead) {
        if (g.forcedChaseTimer > 0) {
          // Chasing relentlessly for timer duration (10s when hit, 5s when provoked) regardless of distance
          g.wasForcedChase = true;
          g.aggroed = true;
          if (g.state === 'idle') g.state = 'chase';
          if (playerInsideHouse) {
            g.windupTimer = 0;
            if (g.state === 'attack') g.state = 'chase';
          }
        } else {
          if (g.wasForcedChase) {
            g.wasForcedChase = false;
            if (distP > DETECT_RADIUS) {
              g.aggroed = false;
              g.state = 'idle';
              g.windupTimer = 0;
            }
          }
          if (!g.aggroed) {
            if (!playerInsideHouse && distP <= DETECT_RADIUS && dyP < 28.0) {
              g.aggroed = true;
              g.state = 'chase';
              g.alertTimer = 0.40;
              g.shelteredStallTimer = 0.0;
              if (audioSys && audioSys.playGhostAlert) audioSys.playGhostAlert();
              if (onGhostAlert) onGhostAlert(distP);
            }
          } else {
            if (distP > LOSE_AGGRO_RADIUS) {
              g.aggroed = false;
              g.state = 'idle';
              g.windupTimer = 0;
            } else if (playerInsideHouse) {
              g.shelteredStallTimer += safeDt;
              g.windupTimer = 0;
              if (g.state === 'attack') g.state = 'chase';
              if (g.shelteredStallTimer > 5.0) {
                g.aggroed = false;
                g.state = 'idle';
              }
            } else {
              g.shelteredStallTimer = 0.0;
            }
          }
        }
      } else {
        g.aggroed = false;
        g.state = 'idle';
        g.windupTimer = 0;
        g.forcedChaseTimer = 0.0;
        g.wasForcedChase = false;
      }

      // Movement & Attack Logic
      let targetVx = 0;
      let targetVz = 0;
      let hoverBase = 2.15;

      if (g.state === 'attack') {
        hoverBase = 1.68;
        const aimYaw = Math.atan2(dxP, dzP);
        g.yaw = aimYaw;
        g.windupTimer -= safeDt;
        if (g.windupTimer <= 0) {
          g.state = 'chase';
          g.attackCooldown = g.isGolden ? GOLDEN_ATTACK_COOLDOWN_SEC : ATTACK_COOLDOWN_SEC;
          if (!playerDead && !playerInsideHouse && distP <= ATTACK_RANGE + 0.75 && Math.abs((g.y - 0.5) - porterPos.y) <= 3.2) {
            g.attackCount += 1;
            if (audioSys && audioSys.playGhostAttack) audioSys.playGhostAttack('melee');
            if (emitParticle) {
              for (let k = 0; k < 12; k++) {
                emitParticle(
                  porterPos.x + (Math.random() - 0.5) * 0.4,
                  porterPos.y + 0.95 + (Math.random() - 0.5) * 0.35,
                  porterPos.z + (Math.random() - 0.5) * 0.4,
                  (Math.random() - 0.5) * 3.0,
                  0.6 + Math.random() * 1.8,
                  (Math.random() - 0.5) * 3.0,
                  0.38,
                  1,
                  1.3
                );
              }
            }
            if (onAttackPlayer) onAttackPlayer(ATTACK_DAMAGE, g, 'melee');
          }
        }
      } else if (g.state === 'chase' && g.aggroed) {
        hoverBase = g.isGolden ? 1.92 : 1.82;
        let moveDx = dxP;
        let moveDz = dzP;
        let moveDist = distP;
        // If player is inside an open-door building and ghost is still outside, path through the open door
        if (bEntry && bEntry.doorOpen && !bEntry.containsPoint(g.x, g.z)) {
          const doorDx = bEntry.doorX - g.x;
          const doorDz = bEntry.doorZ - g.z;
          const doorDist = Math.hypot(doorDx, doorDz);
          const appDx = bEntry.approachX - g.x;
          const appDz = bEntry.approachZ - g.z;
          const appDist = Math.hypot(appDx, appDz);
          const threshLen = Math.hypot(bEntry.doorX - bEntry.approachX, bEntry.doorZ - bEntry.approachZ);
          if (doorDist > 1.8 && appDist > 1.25 && doorDist >= threshLen + 0.35) {
            moveDx = appDx;
            moveDz = appDz;
            moveDist = appDist;
          } else {
            moveDx = doorDx;
            moveDz = doorDz;
            moveDist = doorDist;
          }
        }
        if (moveDist > 0.01) g.yaw = Math.atan2(moveDx, moveDz);

        // Golden Ghost Ranged Black Spray Projectile Attack
        if (g.isGolden && !playerDead && !playerInsideHouse) {
          if (g.sprayWindupTimer > 0) {
            g.sprayWindupTimer -= safeDt;
            g.yaw = Math.atan2(dxP, dzP);
            if (g.sprayWindupTimer <= 0) {
              launchBlackSprayBurst(g, porterPos);
            }
          } else if (
            distP >= GOLDEN_SPRAY_MIN_DIST
            && distP <= GOLDEN_SPRAY_MAX_DIST
            && g.sprayCooldown <= 0
            && Math.abs((g.y - 0.5) - porterPos.y) <= 6.5
          ) {
            const originY = g.y + 0.35;
            const tgtY = porterPos.y + 1.15;
            const sLen = Math.hypot(dxP, tgtY - originY, dzP) || 1.0;
            const wallBlocked = (landmarkSys && landmarkSys.raycastBuildings)
              ? landmarkSys.raycastBuildings(g.x, originY, g.z, dxP / sLen, (tgtY - originY) / sLen, dzP / sLen, sLen - 0.3)
              : null;
            if (!wallBlocked) {
              g.sprayWindupTimer = 0.22;
              g.sprayCooldown = GOLDEN_SPRAY_COOLDOWN_SEC;
            }
          }
        } else {
          g.sprayWindupTimer = 0.0;
        }

        const baseChase = g.isGolden ? GOLDEN_CHASE_SPEED : CHASE_SPEED;
        if (!playerInsideHouse && distP <= ATTACK_RANGE && Math.abs((g.y - 0.5) - porterPos.y) <= 3.2 && g.attackCooldown <= 0) {
          g.state = 'attack';
          g.windupTimer = ATTACK_WINDUP_SEC;
        } else if (distP > 1.35 && g.hitFlashTimer <= 0.15 && moveDist > 0.05) {
          const speed = playerInsideHouse ? baseChase * 0.65 : baseChase;
          targetVx = (moveDx / moveDist) * speed;
          targetVz = (moveDz / moveDist) * speed;
        }
      } else if (distP < 165.0) {
        g.sprayWindupTimer = 0.0;
        // Gentle idle drift around tether anchor (skip far horizon ghosts >165m!)
        const patrolSpeed = g.isGolden ? GOLDEN_PATROL_SPEED : PATROL_SPEED;
        const patrolX = g.homeX + Math.sin(timeSec * (g.isGolden ? 0.58 : 0.38) + g.phase) * 3.8;
        const patrolZ = g.homeZ + Math.cos(timeSec * (g.isGolden ? 0.48 : 0.31) + g.phase * 1.4) * 3.8;
        const dpx = patrolX - g.x;
        const dpz = patrolZ - g.z;
        const dpd = Math.hypot(dpx, dpz);
        if (dpd > 0.25) {
          targetVx = (dpx / dpd) * patrolSpeed;
          targetVz = (dpz / dpd) * patrolSpeed;
          g.yaw = mix(g.yaw, Math.atan2(dpx, dpz), clamp(safeDt * 2.5, 0, 1));
        }
      } else {
        g.sprayWindupTimer = 0.0;
        g._distTmp = distP;
        const farBob = Math.sin(timeSec * 1.55 + g.phase) * 0.22;
        g.y = g.groundY + hoverBase + farBob;
        continue;
      }

      // Skip expensive O(N^2) separation on hundreds of distant idle horizon ghosts
      const nearSep = distP < 120.0 || g.state !== 'idle';
      if (nearSep) {
        for (let s = 0; s < _sepGhosts.length; s++) {
          const o = _sepGhosts[s];
          const sx = g.x - o.x;
          const sz = g.z - o.z;
          const sd = Math.hypot(sx, sz);
          if (sd > 0.01 && sd < 2.2) {
            const push = ((2.2 - sd) / 2.2) * 2.5;
            targetVx += (sx / sd) * push;
            targetVz += (sz / sd) * push;
          }
        }
        _sepGhosts.push(g);
      }

      g.vx = mix(g.vx, targetVx, clamp(safeDt * 6.5, 0, 1));
      g.vz = mix(g.vz, targetVz, clamp(safeDt * 6.5, 0, 1));
      g.x += g.vx * safeDt;
      g.z += g.vz * safeDt;

      // Cache distance for O(1) LOD sorting and enforce building exclusion only when nearby & moved enough (saves 8-octave noise calls)
      g._distTmp = distP;
      if (g.state !== 'idle' || distP < 180.0) {
        const moveSq = g._lastGx !== undefined
          ? ((g.x - g._lastGx) * (g.x - g._lastGx) + (g.z - g._lastGz) * (g.z - g._lastGz))
          : 9999;
        const threshSq = (g.state !== 'idle' || distP < 48.0) ? 0.04 : 0.25;
        if (moveSq >= threshSq) {
          pushGhostOutsideExclusions(g);
          g._lastGx = g.x;
          g._lastGz = g.z;
        }
      }

      const bob = Math.sin(timeSec * 1.55 + g.phase) * 0.22;
      const targetY = g.groundY + hoverBase + bob;
      g.y = mix(g.y, targetY, clamp(safeDt * 5.0, 0, 1));

      if (g.aggroed && distP < closestAlertD) {
        closestAlertD = distP;
        closestAlert = g;
      }
    }

    nearestAlertId = closestAlert ? closestAlert.id : null;

    // 3-Tier Progressive Degeneration LOD: detail (<95m) -> far (<360m) -> degenerated horizon InstancedMesh (>=360m, no max range)
    _allGhosts.sort((a, b) => (a._distTmp || 0) - (b._distTmp || 0));

    let detailUsed = 0;
    let lodUsed = 0;
    let degenUsed = 0;
    const degenArr = degenMesh.instanceMatrix.array;

    for (let i = 0; i < _allGhosts.length; i++) {
      const g = _allGhosts[i];
      const d = g._distTmp !== undefined ? g._distTmp : Math.hypot(g.x - porterPos.x, g.z - porterPos.z);
      const wantDetail = (d < lodSwitchDist || g.state === 'dying') && detailUsed < activeRigCap;
      const wantFar = !wantDetail && d < degenSwitchDist && lodUsed < lodRigCap;

      if (wantDetail) {
        if (g.lodRig) {
          g.lodRig.inUse = false;
          g.lodRig.ghost = null;
          g.lodRig.grp.visible = false;
          g.lodRig.grp.matrixWorldAutoUpdate = false;
          g.lodRig = null;
        }
        if (!g.rig) {
          const freeRig = rigPool.find((r) => !r.inUse);
          if (freeRig) {
            freeRig.inUse = true;
            freeRig.ghost = g;
            g.rig = freeRig;
          }
        }
        if (g.rig) {
          detailUsed++;
          g.lodTier = 'detail';
          animateGhostRig(g, safeDt, d);
        }
      } else if (wantFar) {
        if (g.rig) {
          g.rig.inUse = false;
          g.rig.ghost = null;
          g.rig.grp.visible = false;
          g.rig.grp.matrixWorldAutoUpdate = false;
          g.rig = null;
        }
        if (!g.lodRig) {
          const freeLod = lodPool.find((r) => !r.inUse);
          if (freeLod) {
            freeLod.inUse = true;
            freeLod.ghost = g;
            g.lodRig = freeLod;
          }
        }
        if (g.lodRig) {
          lodUsed++;
          g.lodTier = 'far';
          const lr = g.lodRig;
          lr.body.material = g.isGolden ? goldenLodMat : lodMat;
          lr.grp.visible = true;
          lr.grp.matrixWorldAutoUpdate = true;
          lr.grp.position.set(g.x, g.y, g.z);
          lr.grp.rotation.y = g.yaw;
          const sway = Math.sin(timeSec * 1.6 + g.phase) * 0.04;
          lr.cord.rotation.z = sway;
          lr.cord.rotation.x = Math.cos(timeSec * 1.3 + g.phase) * 0.03;
          g.lastCordSway = sway;
        }
      } else if (degenUsed < MAX_DEGEN_INSTANCES) {
        // Ultra-far ghosts never disappear at a distance cap; they degenerate into a single minimal tapered needle
        if (g.rig || g.lodRig) releaseRig(g);
        g.lodTier = 'degenerate';
        const farFactor = clamp((d - degenSwitchDist) / 3600.0, 0.0, 1.0);
        const xzScale = mix(1.0, 1.65, farFactor);
        const yScale = mix(1.0, 0.42, farFactor);
        const off = degenUsed * 16;
        degenArr[off] = xzScale;
        degenArr[off + 1] = 0;
        degenArr[off + 2] = 0;
        degenArr[off + 3] = 0;
        degenArr[off + 4] = 0;
        degenArr[off + 5] = yScale;
        degenArr[off + 6] = 0;
        degenArr[off + 7] = 0;
        degenArr[off + 8] = 0;
        degenArr[off + 9] = 0;
        degenArr[off + 10] = xzScale;
        degenArr[off + 11] = 0;
        degenArr[off + 12] = g.x;
        degenArr[off + 13] = g.y;
        degenArr[off + 14] = g.z;
        degenArr[off + 15] = 1;
        degenUsed++;
      } else {
        releaseRig(g);
      }
    }

    degenMesh.count = degenUsed;
    degenMesh.visible = degenUsed > 0;
    if (degenUsed > 0) {
      degenMesh.instanceMatrix.needsUpdate = true;
    }

    updateSprayProjectiles(safeDt, porterPos, isPlaying, playerDead);
  }

  function spawnSprayDrop(isSplash, burstId, sourceGhost, x, y, z, vx, vy, vz, life, scale) {
    const d = sprayDrops[sprayCursor];
    sprayCursor = (sprayCursor + 1) % MAX_SPRAY_PROJECTILES;
    d.alive = true;
    d.isSplash = isSplash;
    d.burstId = burstId;
    d.sourceGhost = sourceGhost;
    d.x = x;
    d.y = y;
    d.z = z;
    d.vx = vx;
    d.vy = vy;
    d.vz = vz;
    d.age = 0.0;
    d.life = life;
    d.scale = scale;
  }

  function spawnSpraySplash(x, y, z, normalY = 1.0) {
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2 + Math.random() * 0.6;
      const spd = 1.6 + Math.random() * 2.8;
      spawnSprayDrop(
        true,
        0,
        null,
        x,
        y + 0.04,
        z,
        Math.cos(ang) * spd,
        normalY > 0.35 ? (1.8 + Math.random() * 2.4) : (Math.random() * 1.6 - 0.3),
        Math.sin(ang) * spd,
        0.34 + Math.random() * 0.22,
        0.48 + Math.random() * 0.35
      );
    }
  }

  function launchBlackSprayBurst(g, porterPos) {
    if (!porterPos || g.dead) return;
    sprayBurstSeq++;
    const burstId = sprayBurstSeq;
    g.sprayAttackCount = (g.sprayAttackCount || 0) + 1;

    const originX = g.x + Math.sin(g.yaw) * 0.45;
    const originY = g.y + 0.25;
    const originZ = g.z + Math.cos(g.yaw) * 0.45;

    const tgtX = porterPos.x;
    const tgtY = porterPos.y + 1.12;
    const tgtZ = porterPos.z;
    const dx = tgtX - originX;
    const dy = tgtY - originY;
    const dz = tgtZ - originZ;
    const dist = Math.hypot(dx, dy, dz) || 1.0;

    // Slight upward ballistic lead so gravity forms a clean tar-spray arc
    const flightTime = dist / GOLDEN_SPRAY_SPEED;
    _sprayDir.set(dx, dy + 0.5 * 9.2 * flightTime * flightTime, dz).normalize();

    const pelletCount = 9;
    for (let i = 0; i < pelletCount; i++) {
      const fanYaw = ((i - (pelletCount - 1) * 0.5) / pelletCount) * 0.20 + (Math.random() - 0.5) * 0.05;
      const fanPitch = (Math.random() - 0.5) * 0.08;
      const spd = GOLDEN_SPRAY_SPEED * (0.90 + Math.random() * 0.22);

      const cosY = Math.cos(fanYaw);
      const sinY = Math.sin(fanYaw);
      const rx = _sprayDir.x * cosY - _sprayDir.z * sinY;
      const rz = _sprayDir.x * sinY + _sprayDir.z * cosY;
      const ry = _sprayDir.y + fanPitch;
      const rLen = Math.hypot(rx, ry, rz) || 1.0;

      spawnSprayDrop(
        false,
        burstId,
        g,
        originX + (Math.random() - 0.5) * 0.14,
        originY + (Math.random() - 0.5) * 0.12,
        originZ + (Math.random() - 0.5) * 0.14,
        (rx / rLen) * spd,
        (ry / rLen) * spd,
        (rz / rLen) * spd,
        1.75,
        0.78 + Math.random() * 0.52
      );
    }

    if (audioSys && audioSys.playGhostAttack) {
      audioSys.playGhostAttack('spray');
    }
  }

  function updateSprayProjectiles(dt, porterPos, isPlaying, playerDead) {
    let activeCount = 0;
    const hitCenterY = porterPos ? porterPos.y + 1.05 : 0;

    for (let i = 0; i < MAX_SPRAY_PROJECTILES; i++) {
      const d = sprayDrops[i];
      if (!d.alive) continue;

      d.age += dt;
      if (d.age >= d.life) {
        d.alive = false;
        continue;
      }

      const prevX = d.x;
      const prevY = d.y;
      const prevZ = d.z;
      const grav = d.isSplash ? 14.5 : 9.2;
      d.vy -= grav * dt;
      const nextX = prevX + d.vx * dt;
      const nextY = prevY + d.vy * dt;
      const nextZ = prevZ + d.vz * dt;

      if (!d.isSplash) {
        const segDx = nextX - prevX;
        const segDy = nextY - prevY;
        const segDz = nextZ - prevZ;
        const segLen = Math.hypot(segDx, segDy, segDz);

        // Blocked by buildings & closed doors (passes cleanly through open doorway gaps)
        if (segLen > 0.001 && landmarkSys && landmarkSys.raycastBuildings) {
          const hitBld = landmarkSys.raycastBuildings(
            prevX, prevY, prevZ,
            segDx / segLen, segDy / segLen, segDz / segLen,
            segLen + 0.06
          );
          if (hitBld) {
            d.alive = false;
            spawnSpraySplash(hitBld.point.x, hitBld.point.y, hitBld.point.z, 0.25);
            continue;
          }
        }

        // Blocked by deployed shelter tent shell
        if (isPointInTent && isPointInTent(nextX, nextY, nextZ, 0.25)) {
          d.alive = false;
          spawnSpraySplash(nextX, nextY, nextZ, 0.4);
          continue;
        }

        // Hit player body cylinder
        if (isPlaying && !playerDead && porterPos && !hitSprayBursts.has(d.burstId)) {
          const pdx = nextX - porterPos.x;
          const pdy = nextY - hitCenterY;
          const pdz = nextZ - porterPos.z;
          if (Math.hypot(pdx, pdz) <= 0.72 && Math.abs(pdy) <= 1.02) {
            hitSprayBursts.add(d.burstId);
            if (hitSprayBursts.size > 64) {
              const firstKey = hitSprayBursts.values().next().value;
              hitSprayBursts.delete(firstKey);
            }
            d.alive = false;
            spawnSpraySplash(nextX, nextY, nextZ, 0.5);
            if (onAttackPlayer) onAttackPlayer(GOLDEN_SPRAY_DAMAGE, d.sourceGhost, 'spray');
            continue;
          }
        }
      }

      d.x = nextX;
      d.y = nextY;
      d.z = nextZ;

      sampleWorld(d.x, d.z, _sampleTmp);
      if (d.y <= _sampleTmp.height + 0.05) {
        d.alive = false;
        if (!d.isSplash) {
          spawnSpraySplash(d.x, _sampleTmp.height + 0.06, d.z, 1.0);
        }
        continue;
      }

      // Elongated glossy pitch-black droplet stretched along velocity
      const fade = d.isSplash ? clamp(1.0 - d.age / d.life, 0.0, 1.0) : 1.0;
      const spd = Math.hypot(d.vx, d.vy, d.vz) || 1.0;
      _sprayVelDir.set(d.vx / spd, d.vy / spd, d.vz / spd);
      _sprayQuat.setFromUnitVectors(_upAxis, _sprayVelDir);
      const rScale = d.scale * fade;
      const stretch = d.isSplash ? (1.25 * rScale) : (2.35 * rScale);
      _sprayPos.set(d.x, d.y, d.z);
      _sprayScale.set(rScale * 0.85, stretch, rScale * 0.85);
      _sprayMat4.compose(_sprayPos, _sprayQuat, _sprayScale);
      sprayMesh.setMatrixAt(activeCount, _sprayMat4);
      activeCount++;
    }

    sprayMesh.count = activeCount;
    sprayMesh.visible = activeCount > 0;
    if (activeCount > 0) {
      sprayMesh.instanceMatrix.needsUpdate = true;
    }
  }

  function raycastGhost(origin, dir, maxDist = 12000.0) {
    gatherAllActiveGhosts(_allGhosts);
    let bestG = null;
    let bestDist = maxDist;
    for (const g of _allGhosts) {
      if (g.dead || g.state === 'dying') continue;
      const ocX = g.x - origin.x;
      const ocY = (g.y + 0.08) - origin.y;
      const ocZ = g.z - origin.z;
      const proj = ocX * dir.x + ocY * dir.y + ocZ * dir.z;
      if (proj < 0.8 || proj > bestDist) continue;
      const hitR = Math.min(2.4, 0.95 + proj * 0.009);
      const d2 = (ocX * ocX + ocY * ocY + ocZ * ocZ) - proj * proj;
      if (d2 <= hitR * hitR) {
        bestDist = proj;
        bestG = g;
      }
    }
    return bestG ? { ghost: bestG, dist: bestDist } : null;
  }

  function checkSegmentHit(prevPos, curPos) {
    gatherAllActiveGhosts(_allGhosts);
    const segDx = curPos.x - prevPos.x;
    const segDy = curPos.y - prevPos.y;
    const segDz = curPos.z - prevPos.z;
    const segLenSq = segDx * segDx + segDy * segDy + segDz * segDz;

    for (const g of _allGhosts) {
      if (g.dead || g.state === 'dying') continue;
      let tProj = 1.0;
      if (segLenSq > 1e-6) {
        tProj = clamp(
          ((g.x - prevPos.x) * segDx + ((g.y + 0.08) - prevPos.y) * segDy + (g.z - prevPos.z) * segDz) / segLenSq,
          0.0,
          1.0
        );
      }
      const cx = prevPos.x + segDx * tProj;
      const cy = prevPos.y + segDy * tProj;
      const cz = prevPos.z + segDz * tProj;
      const dXZ = Math.hypot(g.x - cx, g.z - cz);
      if (dXZ <= 1.05 && Math.abs((g.y + 0.08) - cy) <= 1.45) {
        return { ghost: g, hitX: cx, hitY: cy, hitZ: cz };
      }
    }
    return null;
  }

  function damageGhost(g, impactPos, dirVec = null) {
    if (!g || g.dead || g.state === 'dying') return false;
    g.hp = Math.max(0, g.hp - 1);
    g.hitFlashTimer = 0.45;
    if (g.hp > 0) {
      g.forcedChaseTimer = HIT_CHASE_DURATION;
      g.wasForcedChase = true;
      g.aggroed = true;
      g.state = 'chase';
      g.shelteredStallTimer = 0.0;
    }
    // Queue delayed provoke wave (1s delay -> nearby ghosts chase player for 5s regardless of distance)
    pendingProvokes.push({
      x: g.x,
      z: g.z,
      sourceId: g.id,
      delay: PROVOKE_DELAY_SEC
    });
    if (dirVec) {
      const kLen = Math.hypot(dirVec.x, dirVec.z) || 1.0;
      g.x += (dirVec.x / kLen) * 1.65;
      g.z += (dirVec.z / kLen) * 1.65;
      pushGhostOutsideExclusions(g);
    }

    const killed = g.hp <= 0;
    if (killed) {
      g.hp = 0;
      g.dead = true;
      g.state = 'dead';
      deadGhostIds.add(g.id);
      g.aggroed = false;
      g.forcedChaseTimer = 0.0;
      enemiesNeutralized += 1;
      releaseRig(g);
    }

    if (emitParticle) {
      const bx = impactPos ? impactPos.x : g.x;
      const by = impactPos ? impactPos.y : g.y;
      const bz = impactPos ? impactPos.z : g.z;
      for (let i = 0; i < (killed ? 20 : 12); i++) {
        emitParticle(
          bx + (Math.random() - 0.5) * 0.35,
          by + (Math.random() - 0.5) * 0.45,
          bz + (Math.random() - 0.5) * 0.35,
          (Math.random() - 0.5) * 4.5,
          0.8 + Math.random() * 2.8,
          (Math.random() - 0.5) * 4.5,
          killed ? 0.55 : 0.32,
          0,
          killed ? 1.4 : 0.9
        );
      }
    }

    if (audioSys && audioSys.playGhostHit) audioSys.playGhostHit(killed, !!g.isGolden);
    if (onGhostHit) onGhostHit(g, killed);
    return true;
  }

  function spawnGhostAt(x, z, forceVariant = null) {
    const id = `manual_ghost_${manualGhosts.length}_${Math.round(x)}_${Math.round(z)}`;
    const rec = createGhostRecord(id, x, z, manualGhosts.length * 0.91, null, false, 0, forceVariant);
    pushGhostOutsideExclusions(rec);
    manualGhosts.push(rec);
    return rec;
  }

  function clear(resetNeutralized = true) {
    for (const key of Array.from(enemyCells.keys())) disposeEnemyCell(key, false);
    for (const g of manualGhosts) releaseRig(g);
    manualGhosts.length = 0;
    pendingProvokes.length = 0;
    deadGhostIds.clear();
    hitSprayBursts.clear();
    for (let i = 0; i < MAX_SPRAY_PROJECTILES; i++) sprayDrops[i].alive = false;
    sprayMesh.count = 0;
    sprayMesh.visible = false;
    lastCellX = 1e9;
    lastCellZ = 1e9;
    lastNightActive = ATMO_UNIFORMS.uNightFactor.value >= NIGHT_SPAWN_THRESHOLD;
    nightWaveTimer = lastNightActive ? 2.5 : DAY_WAVE_INTERVAL_SEC;
    nearestAlertId = null;
    degenMesh.count = 0;
    degenMesh.visible = false;
    if (resetNeutralized) enemiesNeutralized = 0;
  }

  function getEnemiesSummary(px, pz) {
    gatherAllActiveGhosts(_allGhosts);
    return _allGhosts
      .map((g) => ({
        id: g.id,
        groupId: g.groupId,
        variant: g.variant || (g.isGolden ? 'golden' : 'shadow'),
        isGolden: !!g.isGolden,
        chiralDrop: g.chiralDrop || (g.isGolden ? 3 : 1),
        isNightSpawn: !!g.isNightSpawn,
        x: Number(g.x.toFixed(2)),
        y: Number(g.y.toFixed(2)),
        z: Number(g.z.toFixed(2)),
        groundY: Number(g.groundY.toFixed(2)),
        homeX: Number(g.homeX.toFixed(2)),
        homeZ: Number(g.homeZ.toFixed(2)),
        state: g.state,
        aggroed: g.aggroed,
        forcedChaseTimer: Number(g.forcedChaseTimer.toFixed(2)),
        hp: g.hp,
        maxHp: g.maxHp,
        attackCount: g.attackCount,
        sprayAttackCount: g.sprayAttackCount || 0,
        distToPlayer: Number(Math.hypot(g.x - px, g.z - pz).toFixed(2)),
        hasRig: Boolean(g.rig || g.lodRig || g.lodTier === 'degenerate'),
        lodTier: g.lodTier || 'none',
        cordSegs: CORD_SEGS,
        cordHeightM: CORD_SEGS * CORD_SEG_LEN,
        headPitch: Number(g.lastHeadPitch.toFixed(4)),
        armSpread: Number(g.lastArmSpread.toFixed(4)),
        cordSway: Number(g.lastCordSway.toFixed(4))
      }))
      .sort((a, b) => a.distToPlayer - b.distToPlayer);
  }

  function getSprayProjectiles() {
    const out = [];
    for (let i = 0; i < MAX_SPRAY_PROJECTILES; i++) {
      const d = sprayDrops[i];
      if (!d.alive || d.isSplash) continue;
      out.push({
        x: Number(d.x.toFixed(2)),
        y: Number(d.y.toFixed(2)),
        z: Number(d.z.toFixed(2)),
        vx: Number(d.vx.toFixed(2)),
        vy: Number(d.vy.toFixed(2)),
        vz: Number(d.vz.toFixed(2))
      });
    }
    return out;
  }

  function prewarmMaterials(compileFn) {
    const prevSpray = sprayMesh.visible;
    const prevDegen = degenMesh.visible;
    const prevR0 = rigPool[0] ? rigPool[0].grp.visible : false;
    const prevL0 = lodPool[0] ? lodPool[0].grp.visible : false;
    const prevL1 = lodPool[1] ? lodPool[1].grp.visible : false;

    sprayMesh.count = 1;
    sprayMesh.visible = true;
    degenMesh.count = 1;
    degenMesh.visible = true;
    if (rigPool[0]) rigPool[0].grp.visible = true;
    if (lodPool[0]) { lodPool[0].body.material = lodMat; lodPool[0].grp.visible = true; }
    if (lodPool[1]) { lodPool[1].body.material = goldenLodMat; lodPool[1].grp.visible = true; }

    if (compileFn) compileFn();

    sprayMesh.count = 0;
    sprayMesh.visible = prevSpray;
    degenMesh.count = 0;
    degenMesh.visible = prevDegen;
    if (rigPool[0]) rigPool[0].grp.visible = prevR0;
    if (lodPool[0]) lodPool[0].grp.visible = prevL0;
    if (lodPool[1]) lodPool[1].grp.visible = prevL1;
  }

  return {
    detectRadius: DETECT_RADIUS,
    maxHp: GHOST_MAX_HP,
    update,
    raycastGhost,
    checkSegmentHit,
    damageGhost,
    spawnGhostAt,
    clear,
    prewarmMaterials,
    setMobileMode,
    getEnemiesSummary,
    getSprayProjectiles,
    getNeutralizedCount: () => enemiesNeutralized,
    isAnyAggroed: () => nearestAlertId !== null
  };
}
