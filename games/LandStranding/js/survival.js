/**
 * Survival, Temperature, Wetness, Whole-Body Water Dripping, Stamina,
 * Wood/Grass Gathering & Placement, Mechanic Arm Plasma Shooting, and Campfire System.
 */
import * as THREE from 'three';
import { clamp, mix, smoothstep, hash2i } from './noise.js';
import {
  getTerrainHeight,
  sampleWorld,
  sampleCaveState,
  findSpawnPosition,
  getCellCaves
} from './world.js';
import { ATMO_UNIFORMS, enhanceMaterialWithAtmo } from './atmosphere.js';
import { getSurvivalItemTextures, createTiedGrassSheafGeometry } from './textures.js';
import { createEnemySystem } from './enemies.js';

const WOOD_FUEL_SEC = 45.0;
const GRASS_FUEL_SEC = 20.0;
const MAX_FIRE_FUEL = 300.0;
const MAX_FIRE_LIGHTS = 4;
const MAX_FIRE_PILES = 12;
const NODE_CELL_SIZE = 120.0;
const DRIP_COUNT = 120;
const SPARK_COUNT = 72;
const PLASMA_SHOT_COST = 20.0;
const MAX_INVENTORY_CAPACITY = 64;
const MAX_RAW_MEAT = 2;
const MAX_COOKED_MEAT = 2;
const MAX_STARTING_RAW_MEAT = 2;
const COOK_DURATION_SEC = 20.0;
const COOK_RADIUS = 2.85;
const MAX_GROUND_FOOD_ITEMS = 24;

export function createSurvivalSystem(scene, porter, envCtrl, bikeSys, terrainSys, landmarkSys, audioSys, waterSys = null) {
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const state = {
    stamina: 100.0,
    maxStamina: 100.0,
    plasmaEnergy: 100.0,
    maxPlasmaEnergy: 100.0,
    plasmaRecharging: false,
    wetness: 0.0,
    envTempC: 8.0,
    feltTempC: 8.0,
    isCold: false,
    isFreezing: false,
    isWet: false,
    inShelter: false,
    shelterKind: 'none', // 'none' | 'cave' | 'building' | 'tent'
    nearAnyFire: false,
    nearShelterFire: false,
    nearFireEfficiency: 0.0,
    isEating: false,
    isSitting: false,
    tentCharges: 0,
    maxTentCharges: 3,
    tentPrinting: false,
    tentPrintProgress: 0.0,
    tentRefilling: false,
    tentRefillProgress: 0.0,
    hasActiveTent: false,
    tentDoorOpen: false,
    staminaDeltaPerSec: 0.0,
    isDead: false,
    deathReason: '',
    survivalTime: 0.0,
    chiralEssence: 0,
    inventory: { wood: 0, grass: 0, rawMeat: MAX_STARTING_RAW_MEAT, cookedMeat: 0 },
    heldItem: 'none', // 'none' | 'wood' | 'grass' | 'rawMeat' | 'cookedMeat'
    aimMode: false,
    aimWorldPos: new THREE.Vector3(),
    aimTargetPile: null,
    aimTargetGhost: null,
    enemiesNeutralized: 0,
    nearestGatherNode: null,
    nearestFirePile: null,
    statusMsg: '',
    statusTimer: 0.0
  };

  function showStatus(msg, dur = 3.2) {
    state.statusMsg = msg;
    state.statusTimer = dur;
  }

  function getInventoryTotal() {
    return (state.inventory.wood || 0)
      + (state.inventory.grass || 0)
      + (state.inventory.rawMeat || 0)
      + (state.inventory.cookedMeat || 0);
  }

  // ---------------------------------------------------------------------------
  // 1. Shared Materials & Geometries for Gatherable Wood/Grass & Fire Piles
  // ---------------------------------------------------------------------------
  const itemTex = getSurvivalItemTextures();
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0xd8ccb8,
    map: itemTex.trunkBarkMap,
    normalMap: itemTex.trunkBarkNormalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.90,
    metalness: 0.02
  });
  const woodCharMat = new THREE.MeshStandardMaterial({
    color: 0x3b2c24,
    map: itemTex.trunkBarkMap,
    normalMap: itemTex.trunkBarkNormalMap,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 0.95,
    metalness: 0.04
  });
  const dryGrassMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: itemTex.grassWrapMap,
    normalMap: itemTex.grassWrapNormalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const hearthStoneMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.86, metalness: 0.08 });
  enhanceMaterialWithAtmo(woodMat, { cacheKey: 'ls_surv_wood_v2', wetnessBoost: 0.65, snow: true });
  enhanceMaterialWithAtmo(dryGrassMat, { cacheKey: 'ls_surv_grass_v3', windSway: 0.0, wetnessBoost: 0.45, snow: false });
  enhanceMaterialWithAtmo(hearthStoneMat, { cacheKey: 'ls_surv_stone_v1', wetnessBoost: 0.6, snow: false });

  function mergePickupGeos(items) {
    const baked = [];
    const obj = new THREE.Object3D();
    let totalVerts = 0;
    let hasUv = false;
    for (const { geo, px, py, pz, rx, ry, rz } of items) {
      obj.position.set(px, py, pz);
      obj.rotation.set(rx, ry, rz);
      obj.scale.set(1, 1, 1);
      obj.updateMatrix();
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      g.applyMatrix4(obj.matrix);
      geo.dispose();
      const pa = g.attributes.position;
      if (pa) {
        totalVerts += pa.count;
        if (g.attributes.uv) hasUv = true;
        baked.push(g);
      }
    }
    const posArr = new Float32Array(totalVerts * 3);
    const normArr = new Float32Array(totalVerts * 3);
    const uvArr = hasUv ? new Float32Array(totalVerts * 2) : null;
    let off = 0;
    for (const g of baked) {
      const pa = g.attributes.position;
      const na = g.attributes.normal;
      const ua = g.attributes.uv;
      posArr.set(pa.array, off * 3);
      if (na) normArr.set(na.array, off * 3);
      if (uvArr && ua) uvArr.set(ua.array, off * 2);
      off += pa.count;
      g.dispose();
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
    if (uvArr) merged.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    merged.computeBoundingSphere();
    return merged;
  }

  // Shared merged templates eliminate ~550 separate pickup draw calls & hundreds of redundant geometries
  const woodPickupGeo = mergePickupGeos([
    {
      geo: new THREE.CylinderGeometry(0.105, 0.132, 0.88, 12),
      px: 0,
      py: 0.118,
      pz: 0,
      rx: Math.PI * 0.5,
      ry: 0.22,
      rz: 0.04
    }
  ]);

  const grassPickupGeo = createTiedGrassSheafGeometry({
    height: 0.62,
    bladeCount: 52,
    waistRadius: 0.056,
    baseRadius: 0.16,
    topRadius: 0.255,
    waistFrac: 0.30,
    seed: 71
  });

  function createWoodPickupMesh() {
    const m = new THREE.Mesh(woodPickupGeo, woodMat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function createGrassPickupMesh() {
    const m = new THREE.Mesh(grassPickupGeo, dryGrassMat);
    m.castShadow = true;
    return m;
  }

  // Chiral Essence dropped by defeated Shadow Ghosts
  const chiralCrystalMat = new THREE.MeshStandardMaterial({
    color: 0xffd24a,
    emissive: 0xff9b1f,
    emissiveIntensity: 1.55,
    roughness: 0.16,
    metalness: 0.72
  });
  const chiralGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.4, 2.2, 2.6),
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const chiralDropHaloGeo = new THREE.RingGeometry(0.18, 0.34, 18);
  chiralDropHaloGeo.rotateX(-Math.PI * 0.5);
  const chiralShardClusterGeo = mergePickupGeos([
    [0.0, 0.24, 0.0, 0.075, 0.46, 0.08, -0.06, 0.2],
    [-0.08, 0.18, 0.05, 0.055, 0.34, -0.28, 0.22, 1.3],
    [0.09, 0.17, 0.04, 0.052, 0.32, 0.30, 0.18, 2.4],
    [-0.03, 0.15, -0.08, 0.048, 0.28, 0.14, -0.32, 0.8],
    [0.06, 0.14, -0.06, 0.045, 0.26, -0.20, -0.28, 1.9]
  ].map(([px, py, pz, r, h, rx, rz, ry]) => ({
    geo: new THREE.ConeGeometry(r, h, 5),
    px, py, pz, rx, ry, rz
  })));

  function createChiralDropMesh() {
    const g = new THREE.Group();
    const crystals = new THREE.Mesh(chiralShardClusterGeo, chiralCrystalMat);
    crystals.matrixAutoUpdate = false;
    crystals.updateMatrix();
    g.add(crystals);
    const halo = new THREE.Mesh(chiralDropHaloGeo, chiralGlowMat);
    halo.position.y = 0.04;
    halo.matrixAutoUpdate = false;
    halo.updateMatrix();
    g.add(halo);
    return g;
  }

  const chiralDrops = [];
  let nextChiralDropId = 1;

  function spawnChiralDrop(x, z, amount = 1) {
    const surf = getSurfaceHeightAt(x, porter.state.pos.y + 1.0, z);
    const wy = surf.y;
    const mesh = createChiralDropMesh();
    mesh.position.set(x, wy, z);
    mesh.rotation.y = Math.random() * Math.PI * 2;
    rootGroup.add(mesh);
    const node = {
      id: `chiral_${nextChiralDropId++}`,
      kind: 'chiral',
      x,
      y: wy,
      z,
      yaw: mesh.rotation.y,
      amount,
      collected: false,
      respawnAt: 1e12,
      mesh
    };
    chiralDrops.push(node);
    return node;
  }

  // Subtle cyan target ring showing the nearest gatherable resource
  const gatherRingGeo = new THREE.RingGeometry(0.42, 0.50, 24);
  gatherRingGeo.rotateX(-Math.PI * 0.5);
  const gatherRingMat = new THREE.MeshBasicMaterial({
    color: 0x38e2ff,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const gatherRingMesh = new THREE.Mesh(gatherRingGeo, gatherRingMat);
  gatherRingMesh.visible = false;
  rootGroup.add(gatherRingMesh);

  // ---------------------------------------------------------------------------
  // 2. Deterministic World Resource Nodes (Wood & Grass)
  // ---------------------------------------------------------------------------
  const resourceCells = new Map();
  let starterCellKey = '';
  const starterNodes = [];
  let lastNodeCellX = 1e9;
  let lastNodeCellZ = 1e9;
  const _nodeSample = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5
  };

  function makeNodeObject(id, kind, x, y, z, yaw) {
    const mesh = kind === 'wood' ? createWoodPickupMesh() : createGrassPickupMesh();
    mesh.position.set(x, y, z);
    mesh.rotation.y = yaw;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    rootGroup.add(mesh);
    return { id, kind, x, y, z, yaw, collected: false, respawnAt: 0, mesh };
  }

  function ensureStarterNodes() {
    if (starterNodes.length > 0) return;
    const sp = findSpawnPosition();
    const dirs = [
      { ang: 0.4, dist: 9.5, kind: 'wood' },
      { ang: 1.2, dist: 12.0, kind: 'grass' },
      { ang: -0.7, dist: 11.0, kind: 'wood' },
      { ang: -1.6, dist: 14.0, kind: 'grass' },
      { ang: 2.3, dist: 16.5, kind: 'wood' },
      { ang: -2.4, dist: 18.0, kind: 'grass' },
      { ang: 0.1, dist: 23.0, kind: 'wood' },
      { ang: 3.0, dist: 21.0, kind: 'grass' }
    ];
    for (let i = 0; i < dirs.length; i++) {
      const d = dirs[i];
      const wx = sp.x + Math.sin(sp.yaw + d.ang) * d.dist;
      const wz = sp.z + Math.cos(sp.yaw + d.ang) * d.dist;
      sampleWorld(wx, wz, _nodeSample);
      if (_nodeSample.riverDepth > 0.15 || _nodeSample.lakeDepth > 0.1) continue;
      const wy = _nodeSample.height;
      starterNodes.push(makeNodeObject(`starter_${i}`, d.kind, wx, wy, wz, i * 1.1));
    }

    // Also ensure wood & grass near the nearest land cave entrance around origin
    const caves = getCellCaves(0, 0);
    if (caves && caves.length > 0) {
      const c0 = caves[0];
      const mouthX = c0.px - c0.inX * 8.0;
      const mouthZ = c0.pz - c0.inZ * 8.0;
      const sideX = -c0.inZ;
      const sideZ = c0.inX;
      const caveOffsets = [
        { s: 3.2, f: -2.0, kind: 'wood' },
        { s: -3.4, f: -2.5, kind: 'grass' },
        { s: 2.2, f: 4.5, kind: 'wood' },
        { s: -2.0, f: 5.0, kind: 'grass' }
      ];
      for (let i = 0; i < caveOffsets.length; i++) {
        const co = caveOffsets[i];
        const wx = mouthX + sideX * co.s + c0.inX * co.f;
        const wz = mouthZ + sideZ * co.s + c0.inZ * co.f;
        const cSt = sampleCaveState(wx, c0.floorY0, wz);
        const wy = cSt.inCave ? cSt.floorY : getTerrainHeight(wx, wz);
        starterNodes.push(makeNodeObject(`cave0_${i}`, co.kind, wx, wy, wz, i * 1.7));
      }
    }
    starterCellKey = `${Math.round(sp.x)},${Math.round(sp.z)}`;
  }

  function buildResourceCell(cx, cz) {
    const key = `${cx},${cz}`;
    if (resourceCells.has(key)) return;
    const nodes = [];
    const ox = cx * NODE_CELL_SIZE;
    const oz = cz * NODE_CELL_SIZE;
    const count = 26;
    for (let i = 0; i < count; i++) {
      const hx = (hash2i(cx * 97 + i, cz * 53, 811) - 0.5) * NODE_CELL_SIZE;
      const hz = (hash2i(cx * 41, cz * 109 + i, 823) - 0.5) * NODE_CELL_SIZE;
      const wx = ox + hx;
      const wz = oz + hz;
      sampleWorld(wx, wz, _nodeSample);
      if (_nodeSample.riverDepth > 0.12 || _nodeSample.lakeDepth > 0.08 || _nodeSample.cliff > 0.48 || _nodeSample.height > 155) {
        continue;
      }
      const kind = (hash2i(i, cx * 19 + cz * 31, 829) < 0.48) ? 'wood' : 'grass';
      // Grass prefers mossy ground; wood can spawn near shores/scree/moss
      if (kind === 'grass' && _nodeSample.moss < 0.14) continue;
      const yaw = hash2i(i * 7, cx + cz, 839) * Math.PI * 2;
      nodes.push(makeNodeObject(`cell_${key}_${i}`, kind, wx, _nodeSample.height, wz, yaw));
    }
    resourceCells.set(key, nodes);
  }

  function disposeResourceCell(key) {
    const nodes = resourceCells.get(key);
    if (!nodes) return;
    for (const n of nodes) {
      if (n.mesh && n.mesh.parent) n.mesh.parent.remove(n.mesh);
    }
    resourceCells.delete(key);
  }

  function updateResourceStreaming(px, pz, nowSec) {
    ensureStarterNodes();
    const ncx = Math.round(px / NODE_CELL_SIZE);
    const ncz = Math.round(pz / NODE_CELL_SIZE);
    if (ncx !== lastNodeCellX || ncz !== lastNodeCellZ) {
      lastNodeCellX = ncx;
      lastNodeCellZ = ncz;
      const keep = new Set();
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const key = `${ncx + dx},${ncz + dz}`;
          keep.add(key);
          buildResourceCell(ncx + dx, ncz + dz);
        }
      }
      for (const key of Array.from(resourceCells.keys())) {
        if (!keep.has(key)) disposeResourceCell(key);
      }
    }

    // Respawn collected nodes, distance-cull far pickups (>85m), & find nearest uncollected node
    let nearest = null;
    let bestD = 3.4;
    const scanList = (list, cullFar) => {
      for (let i = 0; i < list.length; i++) {
        const n = list[i];
        if (n.collected) {
          if (nowSec >= n.respawnAt) {
            n.collected = false;
          } else {
            if (n.mesh.visible) n.mesh.visible = false;
            continue;
          }
        }
        const dx = n.x - px;
        const dz = n.z - pz;
        const dSq = dx * dx + dz * dz;
        if (cullFar) {
          const vis = dSq <= 7225.0;
          if (n.mesh.visible !== vis) n.mesh.visible = vis;
        } else if (!n.mesh.visible) {
          n.mesh.visible = true;
        }
        if (dSq < bestD * bestD && Math.abs(n.y - porter.state.pos.y) < 2.6) {
          bestD = Math.sqrt(dSq);
          nearest = n;
        }
      }
    };
    scanList(starterNodes, false);
    for (const nodes of resourceCells.values()) scanList(nodes, true);
    for (const cd of chiralDrops) {
      if (!cd.collected && cd.mesh) {
        cd.mesh.rotation.y = cd.yaw + nowSec * 0.9;
      }
    }
    scanList(chiralDrops, false);

    state.nearestGatherNode = nearest;
    if (nearest && !state.isDead && !bikeSys.state.riding) {
      gatherRingMesh.visible = true;
      gatherRingMesh.position.set(nearest.x, nearest.y + 0.04, nearest.z);
      const pulse = 1.0 + Math.sin(nowSec * 5.0) * 0.08;
      gatherRingMesh.scale.set(pulse, 1, pulse);
    } else {
      gatherRingMesh.visible = false;
    }
  }

  function getNearbyGatherNodes(x, y, z, outList, maxDist = 3.4) {
    outList.length = 0;
    const scan = (list) => {
      for (const n of list) {
        if (n.collected) continue;
        if (Math.hypot(n.x - x, n.z - z) < maxDist && Math.abs(n.y - y) < 2.6) {
          outList.push(n);
        }
      }
    };
    scan(chiralDrops);
    scan(starterNodes);
    for (const nodes of resourceCells.values()) scan(nodes);
    return outList;
  }

  function setSelectedGatherNode(node) {
    if (node && !node.collected && !state.isDead && !bikeSys.state.riding) {
      state.nearestGatherNode = node;
      gatherRingMesh.visible = true;
      gatherRingMesh.position.set(node.x, node.y + 0.04, node.z);
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Expedition Tent (Outdoor 3D Print Shelter + Cloth Door) & Shelter Check
  // ---------------------------------------------------------------------------
  const TENT_HALF_W = 2.45;
  const TENT_HALF_L = 2.75;
  const TENT_HEIGHT = 2.75;
  const TENT_TABLE_X = 1.15;
  const TENT_TABLE_Z = -0.55;
  const TENT_TABLE_Y = 0.78;

  const tentState = {
    active: false,
    printing: false,
    printProgress: 0.0,
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    cosY: 1,
    sinY: 0,
    doorOpen: true,
    openProgress: 1.0
  };

  const tentRoot = new THREE.Group();
  tentRoot.visible = false;
  rootGroup.add(tentRoot);

  function createTentFabricTexture(baseHex, accentHex, seamHex, repeatX, repeatY, isDoor = false) {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 256;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle organic weathered tonal mottling
    for (let i = 0; i < 160; i++) {
      const rx = ((i * 73) % 256);
      const ry = ((i * 137) % 256);
      const rad = 10 + (i % 20);
      ctx.fillStyle = i % 2 === 0 ? accentHex : 'rgba(18, 28, 20, 0.14)';
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ripstop woven crosshatch pattern
    ctx.strokeStyle = 'rgba(220, 235, 210, 0.07)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 256; k += 8) {
      ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, k); ctx.lineTo(256, k); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(10, 18, 12, 0.16)';
    for (let k = 4; k < 256; k += 16) {
      ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, k); ctx.lineTo(256, k); ctx.stroke();
    }

    // Stitched panel seams & storm reinforcement tape
    ctx.fillStyle = seamHex;
    if (isDoor) {
      ctx.fillRect(0, 0, 10, 256);
      ctx.fillRect(246, 0, 10, 256);
      ctx.fillRect(0, 240, 256, 16);
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = 'rgba(215, 226, 195, 0.25)';
      ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(16, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(240, 0); ctx.lineTo(240, 256); ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillRect(0, 122, 256, 8);
      ctx.fillRect(124, 0, 8, 256);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(200, 215, 190, 0.22)';
      ctx.beginPath(); ctx.moveTo(0, 120); ctx.lineTo(256, 120); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 132); ctx.lineTo(256, 132); ctx.stroke();
      ctx.setLineDash([]);
    }

    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const tentMainTex = createTentFabricTexture('#415943', 'rgba(92, 118, 86, 0.16)', 'rgba(24, 34, 26, 0.55)', 3, 2, false);
  const tentFlyTex = createTentFabricTexture('#2f4433', 'rgba(65, 92, 68, 0.18)', 'rgba(18, 26, 20, 0.65)', 2, 2, false);
  const clothDoorTex = createTentFabricTexture('#617857', 'rgba(128, 150, 110, 0.16)', 'rgba(28, 38, 30, 0.55)', 1, 1, true);

  const tentFloorMat = new THREE.MeshStandardMaterial({ color: 0x1d2522, roughness: 0.90, metalness: 0.06 });
  const tentMatPadMat = new THREE.MeshStandardMaterial({ color: 0x344638, roughness: 0.92, metalness: 0.02 });
  const tentPoleMat = new THREE.MeshStandardMaterial({ color: 0x454e56, roughness: 0.34, metalness: 0.78 });
  const tentFabricMat = new THREE.MeshStandardMaterial({ map: tentMainTex, roughness: 0.84, metalness: 0.03, side: THREE.DoubleSide });
  const tentFlyMat = new THREE.MeshStandardMaterial({ map: tentFlyTex, roughness: 0.80, metalness: 0.05, side: THREE.DoubleSide });
  const tentTrimMat = new THREE.MeshStandardMaterial({ color: 0x243127, roughness: 0.80, metalness: 0.10, side: THREE.DoubleSide });
  const tentVentMeshMat = new THREE.MeshStandardMaterial({ color: 0x161d19, roughness: 0.95, metalness: 0.08, side: THREE.DoubleSide });
  const clothDoorMat = new THREE.MeshStandardMaterial({ map: clothDoorTex, roughness: 0.90, metalness: 0.0, side: THREE.DoubleSide });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0x9aa494, roughness: 0.85, metalness: 0.05 });
  const stakeMat = new THREE.MeshStandardMaterial({ color: 0x6c757d, roughness: 0.42, metalness: 0.75 });
  const tentHoloMat = new THREE.MeshBasicMaterial({ color: 0x38e2ff, wireframe: true, transparent: true, opacity: 0.45 });
  const tentScanRingMat = new THREE.MeshBasicMaterial({
    color: 0x5ef0ff,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const tentLanternMat = new THREE.MeshBasicMaterial({ color: 0xffcf82 });

  enhanceMaterialWithAtmo(tentFloorMat, { cacheKey: 'ls_tent_floor_v2', wetnessBoost: 0.3, snow: false });
  enhanceMaterialWithAtmo(tentFabricMat, { cacheKey: 'ls_tent_fabric_v2', wetnessBoost: 0.45, snow: true });
  enhanceMaterialWithAtmo(tentFlyMat, { cacheKey: 'ls_tent_fly_v2', wetnessBoost: 0.45, snow: true });
  enhanceMaterialWithAtmo(tentTrimMat, { cacheKey: 'ls_tent_trim_v2', wetnessBoost: 0.4, snow: true });
  enhanceMaterialWithAtmo(clothDoorMat, { cacheKey: 'ls_tent_cloth_v2', wetnessBoost: 0.35, snow: false });

  const tentSolidGroup = new THREE.Group();
  tentRoot.add(tentSolidGroup);

  // Waterproof bathtub floor basin + raised perimeter curb + olive sleeping mat
  const tentGroundsheet = new THREE.Mesh(new THREE.BoxGeometry(TENT_HALF_W * 2 - 0.06, 0.024, TENT_HALF_L * 2 - 0.06), tentFloorMat);
  tentGroundsheet.position.y = 0.012;
  tentGroundsheet.receiveShadow = true;
  tentSolidGroup.add(tentGroundsheet);

  for (const sx of [-1, 1]) {
    const sideCurb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, TENT_HALF_L * 2 - 0.08), tentTrimMat);
    sideCurb.position.set(sx * (TENT_HALF_W - 0.05), 0.04, 0);
    tentSolidGroup.add(sideCurb);
  }
  const backCurb = new THREE.Mesh(new THREE.BoxGeometry(TENT_HALF_W * 2 - 0.06, 0.08, 0.06), tentTrimMat);
  backCurb.position.set(0, 0.04, -(TENT_HALF_L - 0.05));
  tentSolidGroup.add(backCurb);

  const innerSleepMat = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.036, 2.15), tentMatPadMat);
  innerSleepMat.position.set(-1.25, 0.032, -0.55);
  innerSleepMat.receiveShadow = true;
  tentSolidGroup.add(innerSleepMat);

  // Curved external alloy arch frame hoops + sleeve collars (rear, mid, front)
  function addTentHoop(zPos) {
    const segs = 14;
    const hoop = new THREE.Group();
    hoop.position.z = zPos;
    let prevX = -TENT_HALF_W;
    let prevY = 0.02;
    for (let i = 1; i <= segs; i++) {
      const a = Math.PI - (i / segs) * Math.PI;
      const nx = Math.cos(a) * (TENT_HALF_W + 0.015);
      const ny = 0.04 + Math.sin(a) * (TENT_HEIGHT + 0.015);
      const dx = nx - prevX;
      const dy = ny - prevY;
      const len = Math.hypot(dx, dy);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, len + 0.035, 6), tentPoleMat);
      strut.position.set(0.5 * (prevX + nx), 0.5 * (prevY + ny), 0);
      strut.rotation.z = Math.atan2(dy, dx) - Math.PI * 0.5;
      strut.castShadow = true;
      hoop.add(strut);
      prevX = nx;
      prevY = ny;
    }
    tentSolidGroup.add(hoop);
  }
  addTentHoop(-TENT_HALF_L + 0.08);
  addTentHoop(0.0);
  addTentHoop(TENT_HALF_L - 0.08);

  // Ridge spine pole, brass grommet lantern hook, & interior warm camp lantern
  const ridgePole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, TENT_HALF_L * 2 + 0.14, 6), tentPoleMat);
  ridgePole.rotation.x = Math.PI * 0.5;
  ridgePole.position.set(0, TENT_HEIGHT + 0.01, 0.04);
  tentSolidGroup.add(ridgePole);

  const tentLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.14, 8), tentLanternMat);
  tentLantern.position.set(0, TENT_HEIGHT - 0.18, 0.25);
  tentSolidGroup.add(tentLantern);

  // Side-wall screened ventilation windows & flared rain-hood awnings
  for (const sx of [-1, 1]) {
    const winMesh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.48, 1.35), tentVentMeshMat);
    winMesh.position.set(sx * (TENT_HALF_W - 0.25), 1.12, 0.0);
    winMesh.rotation.z = -sx * 0.46;
    tentSolidGroup.add(winMesh);

    const winHood = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 1.45), tentFlyMat);
    winHood.position.set(sx * (TENT_HALF_W - 0.14), 1.36, 0.0);
    winHood.rotation.z = -sx * 0.35;
    winHood.castShadow = true;
    tentSolidGroup.add(winHood);
  }

  // Tension guyline ropes & driven metallic tent stakes around left/right flanks
  for (const sx of [-1, 1]) {
    for (const sz of [-1.85, 0.0, 1.85]) {
      const topX = sx * (TENT_HALF_W - 0.06);
      const topY = 1.38;
      const stakeX = sx * (TENT_HALF_W + 0.62);
      const stakeY = 0.04;
      const gLen = Math.hypot(stakeX - topX, stakeY - topY);
      const guyCord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, gLen, 5), ropeMat);
      guyCord.position.set(0.5 * (topX + stakeX), 0.5 * (topY + stakeY), sz);
      guyCord.rotation.z = Math.atan2(stakeY - topY, stakeX - topX) - Math.PI * 0.5;
      tentSolidGroup.add(guyCord);

      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.010, 0.22, 5), stakeMat);
      stake.position.set(stakeX, 0.06, sz);
      stake.rotation.z = -sx * 0.28;
      tentSolidGroup.add(stake);
    }
  }

  // Expedition Camp Table inside Right Side (no food dishes on the tent table)
  const tentTableTop = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 1.55), tentTrimMat);
  tentTableTop.position.set(TENT_TABLE_X, TENT_TABLE_Y - 0.03, TENT_TABLE_Z);
  tentTableTop.castShadow = true;
  tentTableTop.receiveShadow = true;
  tentSolidGroup.add(tentTableTop);
  for (const lx of [-0.38, 0.38]) {
    for (const lz of [-0.66, 0.66]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, TENT_TABLE_Y - 0.06, 0.05), tentPoleMat);
      leg.position.set(TENT_TABLE_X + lx, (TENT_TABLE_Y - 0.06) * 0.5 + 0.02, TENT_TABLE_Z + lz);
      tentSolidGroup.add(leg);
    }
  }

  // UV-mapped Main Olive Ripstop Canopy + Darker Upper Rainfly Crown + Sealed Rear Gable
  {
    const segs = 14;
    const posArr = [];
    const normArr = [];
    const uvArr = [];
    const idxArr = [];
    for (let s = 0; s <= segs; s++) {
      const frac = s / segs;
      const a = Math.PI - frac * Math.PI;
      const ax = Math.cos(a) * (TENT_HALF_W - 0.02);
      const ay = 0.02 + Math.sin(a) * (TENT_HEIGHT - 0.02);
      const nx = Math.cos(a);
      const ny = Math.sin(a);
      posArr.push(ax, ay, -TENT_HALF_L + 0.06, ax, ay, TENT_HALF_L - 0.06);
      normArr.push(nx, ny, 0, nx, ny, 0);
      uvArr.push(frac, 0.0, frac, 1.0);
      if (s < segs) {
        const b = s * 2;
        idxArr.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const canopyGeo = new THREE.BufferGeometry();
    canopyGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
    canopyGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
    canopyGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
    canopyGeo.setIndex(idxArr);
    const canopyMesh = new THREE.Mesh(canopyGeo, tentFabricMat);
    canopyMesh.castShadow = true;
    canopyMesh.receiveShadow = true;
    tentSolidGroup.add(canopyMesh);

    // Secondary raised waterproof Rainfly crown over upper arch & front brow
    const flyPos = [];
    const flyNorm = [];
    const flyUv = [];
    const flyIdx = [];
    const flySegs = 10;
    for (let s = 0; s <= flySegs; s++) {
      const frac = s / flySegs;
      const a = Math.PI * 0.80 - frac * Math.PI * 0.60;
      const ax = Math.cos(a) * (TENT_HALF_W + 0.045);
      const ay = 0.05 + Math.sin(a) * (TENT_HEIGHT + 0.045);
      flyPos.push(ax, ay, -TENT_HALF_L - 0.04, ax, ay, TENT_HALF_L + 0.22);
      flyNorm.push(Math.cos(a), Math.sin(a), 0, Math.cos(a), Math.sin(a), 0);
      flyUv.push(frac, 0, frac, 1);
      if (s < flySegs) {
        const b = s * 2;
        flyIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const flyGeo = new THREE.BufferGeometry();
    flyGeo.setAttribute('position', new THREE.Float32BufferAttribute(flyPos, 3));
    flyGeo.setAttribute('normal', new THREE.Float32BufferAttribute(flyNorm, 3));
    flyGeo.setAttribute('uv', new THREE.Float32BufferAttribute(flyUv, 2));
    flyGeo.setIndex(flyIdx);
    const flyMesh = new THREE.Mesh(flyGeo, tentFlyMat);
    flyMesh.castShadow = true;
    tentSolidGroup.add(flyMesh);

    // Sealed rear gable panel with UV mapping & rear guyed storm vent flap
    const backPos = [0, 0.04, -TENT_HALF_L + 0.07];
    const backUv = [0.5, 0.0];
    const backIdx = [];
    for (let s = 0; s <= segs; s++) {
      const a = Math.PI - (s / segs) * Math.PI;
      const bx = Math.cos(a) * (TENT_HALF_W - 0.02);
      const by = 0.02 + Math.sin(a) * (TENT_HEIGHT - 0.02);
      backPos.push(bx, by, -TENT_HALF_L + 0.07);
      backUv.push(0.5 + bx / (TENT_HALF_W * 2), by / TENT_HEIGHT);
      if (s < segs) backIdx.push(0, s + 2, s + 1);
    }
    const backGeo = new THREE.BufferGeometry();
    backGeo.setAttribute('position', new THREE.Float32BufferAttribute(backPos, 3));
    backGeo.setAttribute('uv', new THREE.Float32BufferAttribute(backUv, 2));
    backGeo.setIndex(backIdx);
    backGeo.computeVertexNormals();
    const backWall = new THREE.Mesh(backGeo, tentTrimMat);
    backWall.castShadow = true;
    tentSolidGroup.add(backWall);

    const rearPatch = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.05), tentFlyMat);
    rearPatch.position.set(0, 1.15, -TENT_HALF_L + 0.04);
    tentSolidGroup.add(rearPatch);
  }

  // Front arched facade surrounding an inner 1.76m x 1.66m arched doorway + Cloth Door trigger marker
  let clothDoorLeftPivot;
  let clothDoorRightPivot;
  const clothDoorMarker = new THREE.Object3D();
  clothDoorMarker.position.set(0, 0.0, TENT_HALF_L);
  tentSolidGroup.add(clothDoorMarker);

  {
    const segs = 14;
    const fz = TENT_HALF_L - 0.07;
    const inW = 1.05;
    const inH = 2.02;
    const outW = TENT_HALF_W - 0.02;
    const outH = TENT_HEIGHT - 0.02;
    const ringPos = [];
    const ringUv = [];
    const ringIdx = [];
    for (let s = 0; s <= segs; s++) {
      const a = Math.PI - (s / segs) * Math.PI;
      const ix = Math.cos(a) * inW;
      const iy = 0.04 + Math.sin(a) * inH;
      const ox = Math.cos(a) * outW;
      const oy = 0.02 + Math.sin(a) * outH;
      ringPos.push(ix, iy, fz, ox, oy, fz);
      ringUv.push(0.5 + ix / (outW * 2), iy / outH, 0.5 + ox / (outW * 2), oy / outH);
      if (s < segs) {
        const b = s * 2;
        ringIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const frontArchGeo = new THREE.BufferGeometry();
    frontArchGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPos, 3));
    frontArchGeo.setAttribute('uv', new THREE.Float32BufferAttribute(ringUv, 2));
    frontArchGeo.setIndex(ringIdx);
    frontArchGeo.computeVertexNormals();
    const frontArchMesh = new THREE.Mesh(frontArchGeo, tentTrimMat);
    frontArchMesh.castShadow = true;
    tentSolidGroup.add(frontArchMesh);

    // Interactive Arch-Topped Woven Sage-Green Cloth Door Flaps at Front (+Z = TENT_HALF_L - 0.05)
    function makeClothFlapGeo(isLeft) {
      const flapPos = [0, 0, 0];
      const flapUv = [isLeft ? 0.0 : 1.0, 0.0];
      const flapIdx = [];
      const hSegs = 8;
      for (let i = 0; i <= hSegs; i++) {
        const a = isLeft ? (Math.PI - (i / hSegs) * (Math.PI * 0.5)) : ((i / hSegs) * (Math.PI * 0.5));
        const px = Math.cos(a) * (inW + 0.02) - (isLeft ? -inW : inW);
        const py = Math.sin(a) * (inH + 0.02);
        flapPos.push(px, py, 0);
        flapUv.push(clamp(0.5 + (isLeft ? (px - inW) : (px + inW)) / (inW * 2), 0, 1), py / inH);
        if (i < hSegs) {
          if (isLeft) flapIdx.push(0, i + 1, i + 2);
          else flapIdx.push(0, i + 2, i + 1);
        }
      }
      const centerX = isLeft ? inW : -inW;
      const topCenterIdx = hSegs + 1;
      flapPos.push(centerX, 0, 0);
      flapUv.push(0.5, 0.0);
      const bottomCenterIdx = hSegs + 2;
      if (isLeft) flapIdx.push(0, topCenterIdx, bottomCenterIdx);
      else flapIdx.push(0, bottomCenterIdx, topCenterIdx);

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(flapPos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(flapUv, 2));
      g.setIndex(flapIdx);
      g.computeVertexNormals();
      return g;
    }

    const clothFlapLGeo = makeClothFlapGeo(true);
    const clothFlapRGeo = makeClothFlapGeo(false);

    clothDoorLeftPivot = new THREE.Group();
    clothDoorLeftPivot.position.set(-inW, 0.04, TENT_HALF_L - 0.05);
    tentSolidGroup.add(clothDoorLeftPivot);
    const clothFlapL = new THREE.Mesh(clothFlapLGeo, clothDoorMat);
    clothFlapL.castShadow = true;
    clothDoorLeftPivot.add(clothFlapL);

    clothDoorRightPivot = new THREE.Group();
    clothDoorRightPivot.position.set(inW, 0.04, TENT_HALF_L - 0.05);
    tentSolidGroup.add(clothDoorRightPivot);
    const clothFlapR = new THREE.Mesh(clothFlapRGeo, clothDoorMat);
    clothFlapR.castShadow = true;
    clothDoorRightPivot.add(clothFlapR);
  }

  // Wireframe print preview shell & scan sweep ring
  const tentHoloGroup = new THREE.Group();
  const tentHoloDome = new THREE.Mesh(
    new THREE.CylinderGeometry(TENT_HALF_W, TENT_HALF_W, TENT_HALF_L * 2, 10, 1, false, -Math.PI * 0.5, Math.PI),
    tentHoloMat
  );
  tentHoloDome.rotation.x = -Math.PI * 0.5;
  tentHoloDome.scale.set(1.0, 1.0, TENT_HEIGHT / TENT_HALF_W);
  tentHoloGroup.add(tentHoloDome);
  tentHoloGroup.visible = false;
  tentRoot.add(tentHoloGroup);

  const tentScanRing = new THREE.Mesh(
    new THREE.RingGeometry(TENT_HALF_W * 0.88, TENT_HALF_W * 1.12, 28),
    tentScanRingMat
  );
  tentScanRing.rotation.x = -Math.PI * 0.5;
  tentScanRing.visible = false;
  tentRoot.add(tentScanRing);

  // Shared Laser Beam Rig Factory (Tent printing + Base Console -> Bike charging laser)
  const survBeamGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  survBeamGeo.translate(0, 0.5, 0);
  const _laserUpVec = new THREE.Vector3(0, 1, 0);
  const _laserStartPos = new THREE.Vector3();
  const _laserEndPos = new THREE.Vector3();
  const _laserDir = new THREE.Vector3();

  function createLaserBeamRig(coreRgb = [1.9, 3.0, 3.8], glowRgb = [0.22, 1.75, 2.55], flareRgb = [0.7, 2.4, 3.2]) {
    const group = new THREE.Group();
    group.visible = false;
    rootGroup.add(group);
    const coreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(coreRgb[0], coreRgb[1], coreRgb[2]),
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(glowRgb[0], glowRgb[1], glowRgb[2]),
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const flareMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(flareRgb[0], flareRgb[1], flareRgb[2]),
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const pivot = new THREE.Group();
    const core = new THREE.Mesh(survBeamGeo, coreMat);
    const glow = new THREE.Mesh(survBeamGeo, glowMat);
    pivot.add(core);
    pivot.add(glow);
    group.add(pivot);

    const flareA = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 10), flareMat);
    const flareB = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), flareMat);
    group.add(flareA);
    group.add(flareB);

    return {
      group,
      setEndpoints(ax, ay, az, bx, by, bz, nowSec) {
        _laserStartPos.set(ax, ay, az);
        _laserEndPos.set(bx, by, bz);
        _laserDir.subVectors(_laserEndPos, _laserStartPos);
        const len = _laserDir.length();
        if (len < 0.05) {
          group.visible = false;
          return;
        }
        group.visible = true;
        _laserDir.divideScalar(len);
        const pulse = 0.85 + 0.18 * Math.sin(nowSec * 32.0);
        pivot.position.copy(_laserStartPos);
        pivot.quaternion.setFromUnitVectors(_laserUpVec, _laserDir);
        core.scale.set(0.015 * pulse, len, 0.015 * pulse);
        glow.scale.set(0.055 * pulse, len, 0.055 * pulse);
        flareA.position.copy(_laserStartPos);
        flareA.scale.setScalar(pulse * 1.1);
        flareB.position.copy(_laserEndPos);
        flareB.scale.setScalar(pulse * 1.25);
      },
      hide() {
        group.visible = false;
      }
    };
  }

  const survLaserRig = createLaserBeamRig([1.9, 3.0, 3.8], [0.22, 1.75, 2.55], [0.7, 2.4, 3.2]);
  const survLaserGroup = survLaserRig.group;
  const bikeChargeLaserRig = createLaserBeamRig([2.2, 2.8, 3.6], [0.35, 1.85, 2.55], [1.4, 2.2, 2.8]);

  const _tentShelterBox = {
    cx: 0, cz: 0, roofY: 0, wallTopY: 0,
    cosY: 1, sinY: 0, halfW: TENT_HALF_W, halfL: TENT_HALF_L,
    doorOpen: 1.0, inside: false, isCave: false, isTent: true
  };

  function isPointInsideTent(x, y, z, pad = 0.0) {
    if (!tentState.active || tentState.printing) return false;
    const dx = x - tentState.x;
    const dz = z - tentState.z;
    const lx = dx * tentState.cosY - dz * tentState.sinY;
    const lz = dx * tentState.sinY + dz * tentState.cosY;
    const hw = TENT_HALF_W - pad;
    const hl = TENT_HALF_L - pad;
    return Math.abs(lx) <= hw && Math.abs(lz) <= hl && y >= tentState.y - 0.6 && y <= tentState.y + TENT_HEIGHT + 0.35;
  }

  function getTentShelterBox(x, y, z) {
    if (!tentState.active || tentState.printing) return null;
    const inside = isPointInsideTent(x, y, z, 0.12);
    if (!inside) return null;
    _tentShelterBox.cx = tentState.x;
    _tentShelterBox.cz = tentState.z;
    _tentShelterBox.roofY = tentState.y + TENT_HEIGHT;
    _tentShelterBox.wallTopY = tentState.y + TENT_HEIGHT - 0.15;
    _tentShelterBox.indoorMinY = tentState.y - 0.15;
    _tentShelterBox.indoorHalfW = TENT_HALF_W - 0.04;
    _tentShelterBox.indoorHalfL = TENT_HALF_L - 0.04;
    _tentShelterBox.cosY = tentState.cosY;
    _tentShelterBox.sinY = tentState.sinY;
    _tentShelterBox.halfW = TENT_HALF_W;
    _tentShelterBox.halfL = TENT_HALF_L;
    _tentShelterBox.doorOpen = tentState.openProgress;
    _tentShelterBox.inside = true;
    return _tentShelterBox;
  }

  const _doorWorldTmp = new THREE.Vector3();
  function getNearestTentDoor(x, y, z, maxDist = 3.0) {
    if (!tentState.active || tentState.printing) return null;
    if (Math.abs(y - tentState.y) > 2.2) return null;
    // Transform to tent local coordinates so only players on the doorway side (lz > 0) see the prompt, never behind rear wall
    const dx = x - tentState.x;
    const dz = z - tentState.z;
    const lx = dx * tentState.cosY - dz * tentState.sinY;
    const lz = dx * tentState.sinY + dz * tentState.cosY;
    if (lz < 0.0 || Math.abs(lx) > 2.8) return null;
    tentRoot.updateMatrixWorld(true);
    clothDoorMarker.getWorldPosition(_doorWorldTmp);
    if (Math.hypot(x - _doorWorldTmp.x, z - _doorWorldTmp.z) <= maxDist) {
      return {
        isOpen: tentState.doorOpen,
        openProgress: tentState.openProgress,
        label: 'Cloth Tent',
        worldX: _doorWorldTmp.x,
        worldY: tentState.y,
        worldZ: _doorWorldTmp.z
      };
    }
    return null;
  }

  function getNearbyTentTableActions(x, y, z, outList) {
    outList.length = 0;
    return outList;
  }

  function consumeTentDish() {
    return false;
  }

  function toggleTentDoor() {
    if (!tentState.active || tentState.printing) return false;
    tentState.doorOpen = !tentState.doorOpen;
    state.tentDoorOpen = tentState.doorOpen;
    showStatus(tentState.doorOpen ? 'Cloth tent door opened' : 'Cloth tent door closed', 1.8);
    return true;
  }

  function clampTentCameraPos(targetPos, desiredPos) {
    if (!tentState.active || tentState.printing) return false;
    if (!isPointInsideTent(targetPos.x, targetPos.y - 0.6, targetPos.z, 0.05)) return false;
    const dx = desiredPos.x - tentState.x;
    const dz = desiredPos.z - tentState.z;
    let clx = dx * tentState.cosY - dz * tentState.sinY;
    let clz = dx * tentState.sinY + dz * tentState.cosY;
    const maxLx = TENT_HALF_W - 0.25;
    const maxLz = TENT_HALF_L - 0.25;
    const throughOpenDoor = tentState.openProgress > 0.5 && Math.abs(clx) < 1.02 && clz > maxLz && desiredPos.y < tentState.y + 1.98;
    clx = clamp(clx, -maxLx, maxLx);
    if (!throughOpenDoor) {
      clz = clamp(clz, -maxLz, maxLz);
    }
    const archCeil = tentState.y + Math.max(0.85, Math.sqrt(Math.max(0.1, 1.0 - (clx / TENT_HALF_W) ** 2)) * (TENT_HEIGHT - 0.22));
    desiredPos.y = clamp(desiredPos.y, tentState.y + 0.42, archCeil);
    desiredPos.x = tentState.x + clx * tentState.cosY + clz * tentState.sinY;
    desiredPos.z = tentState.z - clx * tentState.sinY + clz * tentState.cosY;
    return true;
  }

  const _shelterSampleTmp = {};
  function isPositionSheltered(x, y, z) {
    if (isPointInsideTent(x, y, z, 0.14)) return { sheltered: true, kind: 'tent', isWetSpot: false };
    const cave = sampleCaveState(x, y, z, _shelterSampleTmp);
    if (cave.inCave) return { sheltered: true, kind: 'cave', isWetSpot: cave.isWet };
    if (landmarkSys && landmarkSys.getNearestShelterBox) {
      const box = landmarkSys.getNearestShelterBox(x, y, z);
      if (box && box.inside) return { sheltered: true, kind: 'building', isWetSpot: false };
    }
    return { sheltered: false, kind: 'none', isWetSpot: false };
  }

  function getSurfaceHeightAt(x, yRef, z) {
    sampleWorld(x, z, _nodeSample);
    const cave = sampleCaveState(x, yRef, z, _shelterSampleTmp);
    let y = cave.inCave ? cave.floorY : _nodeSample.height;
    if (landmarkSys && landmarkSys.getFloorHeightAt) {
      const bFloor = landmarkSys.getFloorHeightAt(x, z, yRef + 1.2);
      if (bFloor !== null) y = Math.max(y, bFloor);
    }
    if (isPointInsideTent(x, yRef, z, 0.05)) {
      y = Math.max(y, tentState.y + 0.05);
    }
    const wSurfY = waterSys && waterSys.getWaterSurfaceYAt
      ? waterSys.getWaterSurfaceYAt(x, z, yRef)
      : (cave.inCave ? cave.waterY : (_nodeSample.lakeDepth > 0.12 ? _nodeSample.lakeWaterY : -1e6));
    return {
      y,
      inCave: cave.inCave,
      inWater: wSurfY > y + 0.04
    };
  }

  // ---------------------------------------------------------------------------
  // 4. Placed Fire Piles, Animated Flame Shader, Pooled PointLights & Embers
  // ---------------------------------------------------------------------------
  const fireLights = [];
  for (let i = 0; i < MAX_FIRE_LIGHTS; i++) {
    const pl = new THREE.PointLight(0xff8432, 0.0, 18.0, 1.6);
    pl.castShadow = false;
    pl.position.set(0, -300, 0);
    scene.add(pl);
    fireLights.push(pl);
  }

  const flameMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: ATMO_UNIFORMS.uTime
    },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec2 uv = vUv;
        float sway = sin(uTime * 8.5 + uv.y * 5.0) * 0.08 * uv.y;
        float x = (uv.x - 0.5 + sway) * 2.0;
        float y = uv.y;
        float n1 = vnoise(vec2(uv.x * 4.5, uv.y * 4.0 - uTime * 4.8));
        float n2 = vnoise(vec2(uv.x * 8.5 + 3.1, uv.y * 7.0 - uTime * 7.6));
        float width = mix(0.75, 0.08, pow(y, 0.85)) + (n1 - 0.5) * 0.25;
        float shape = smoothstep(width, width * 0.25, abs(x)) * smoothstep(0.0, 0.14, y) * (1.0 - smoothstep(0.55, 1.0, y + (n2 - 0.5) * 0.28));
        float core = smoothstep(width * 0.55, 0.0, abs(x)) * (1.0 - smoothstep(0.08, 0.65, y));
        vec3 colOuter = vec3(1.55, 0.36, 0.04);
        vec3 colMid   = vec3(2.15, 0.92, 0.16);
        vec3 colCore  = vec3(3.10, 2.35, 1.05);
        vec3 col = mix(colOuter, colMid, smoothstep(0.12, 0.72, shape));
        col = mix(col, colCore, core * 0.92);
        float alpha = clamp(shape * 1.35, 0.0, 1.0);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });

  const firePiles = [];

  function createFirePileMesh(hasWood, hasGrass) {
    const grp = new THREE.Group();

    // Small ring of volcanic hearth stones (scales up as more fuel is added)
    const hearthRingGroup = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), hearthStoneMat);
      st.scale.set(1.2, 0.62, 0.95);
      st.position.set(Math.cos(a) * 0.34, 0.035, Math.sin(a) * 0.34);
      st.rotation.y = a;
      hearthRingGroup.add(st);
    }
    grp.add(hearthRingGroup);

    const fuelGroup = new THREE.Group();
    grp.add(fuelGroup);

    const emberCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.04, 10),
      new THREE.MeshBasicMaterial({ color: 0xff5a18, transparent: true, opacity: 0.0 })
    );
    emberCore.position.y = 0.025;
    grp.add(emberCore);

    // Crossed additive flame planes (4 angles so fire looks rich from all angles)
    const flameGroup = new THREE.Group();
    const planeGeo = new THREE.PlaneGeometry(0.86, 1.28);
    planeGeo.translate(0, 0.56, 0);
    for (let i = 0; i < 4; i++) {
      const fMesh = new THREE.Mesh(planeGeo, flameMat);
      fMesh.rotation.y = (i / 4) * Math.PI;
      flameGroup.add(fMesh);
    }
    flameGroup.visible = false;
    grp.add(flameGroup);

    const pile = {
      id: `fire_${Math.random().toString(36).slice(2, 8)}`,
      x: 0,
      y: 0,
      z: 0,
      fuel: 0,
      maxFuelSeen: 0,
      addCount: 1,
      sizeScale: 1.0,
      efficiency: 1.0,
      lit: false,
      isSheltered: false,
      shelterKind: 'none',
      hasWood: false,
      hasGrass: false,
      fuelItems: [hasWood ? 'wood' : 'grass'],
      mesh: grp,
      hearthRingGroup,
      fuelGroup,
      emberCore,
      flameGroup,
      visualPieces: 0
    };

    addFuelVisuals(pile, hasWood ? 'wood' : 'grass');
    rootGroup.add(grp);
    return pile;
  }

  function updatePileScale(pile) {
    const s = clamp(0.86 + (pile.addCount - 1) * 0.24 + (pile.fuel / 120.0) * 0.24, 0.86, 1.95);
    pile.sizeScale = s;
    if (pile.hearthRingGroup) {
      pile.hearthRingGroup.scale.set(s, 0.82 + s * 0.22, s);
    }
    if (pile.fuelGroup) {
      pile.fuelGroup.scale.set(s, 0.86 + s * 0.24, s);
    }
    if (pile.emberCore) {
      pile.emberCore.scale.set(s, 1.0, s);
    }
  }

  function addFuelVisuals(pile, kind) {
    if (pile.visualPieces >= 16) return;
    const idx = pile.visualPieces++;
    if (kind === 'wood') {
      pile.hasWood = true;
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.076, 0.62, 10), woodMat);
      const a = idx * 1.12;
      log.position.set(Math.cos(a) * 0.045, 0.075 + Math.min(idx, 6) * 0.026, Math.sin(a) * 0.045);
      log.rotation.set(Math.PI * 0.5 - 0.18, a, 0.06);
      log.castShadow = true;
      pile.fuelGroup.add(log);
    } else {
      pile.hasGrass = true;
      const sheafGeo = createTiedGrassSheafGeometry({
        height: 0.44,
        bladeCount: 36,
        waistRadius: 0.044,
        baseRadius: 0.12,
        topRadius: 0.19,
        waistFrac: 0.30,
        seed: 103 + idx * 17
      });
      const sheaf = new THREE.Mesh(sheafGeo, dryGrassMat);
      const a = idx * 1.15;
      sheaf.position.set(Math.cos(a) * 0.05, 0.02 + Math.min(idx, 4) * 0.02, Math.sin(a) * 0.05);
      sheaf.rotation.set(0.24, a, -0.14);
      sheaf.castShadow = true;
      pile.fuelGroup.add(sheaf);
    }
  }

  function rebuildFirePileFuelVisuals(pile) {
    while (pile.fuelGroup.children.length > 0) {
      const ch = pile.fuelGroup.children[0];
      pile.fuelGroup.remove(ch);
      if (ch.geometry) ch.geometry.dispose();
    }
    pile.visualPieces = 0;
    pile.hasWood = false;
    pile.hasGrass = false;
    const items = pile.fuelItems || [];
    for (let i = 0; i < items.length; i++) {
      addFuelVisuals(pile, items[i]);
    }
    pile.addCount = Math.max(1, items.length);
    updatePileScale(pile);
  }

  // ---------------------------------------------------------------------------
  // 4b. Placed Ground Food (Raw Meat -> 20s Cooking Gauge Near Fire -> Cooked Meat)
  // ---------------------------------------------------------------------------
  const groundFoodItems = [];
  let nextGroundFoodId = 1;
  const _gMeatSlabGeo = new THREE.BoxGeometry(0.22, 0.068, 0.16, 3, 2, 3);
  const _gMeatLobeGeo = new THREE.CylinderGeometry(0.084, 0.092, 0.064, 10);
  const _gMeatFatGeo = new THREE.BoxGeometry(0.21, 0.022, 0.034);
  const _gMeatBoneGeo = new THREE.CylinderGeometry(0.022, 0.020, 0.072, 8);
  const _gMeatSkewerStoneGeo = new THREE.CylinderGeometry(0.19, 0.21, 0.028, 10);
  const _gMeatBoneMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.56, metalness: 0.02 });
  const _rawFleshCol = new THREE.Color(0xc92c34);
  const _cookedFleshCol = new THREE.Color(0x7c3e1e);
  const _rawFatCol = new THREE.Color(0xebd7c7);
  const _cookedFatCol = new THREE.Color(0xc99652);

  function updateFoodCookingGauge(item) {
    const progress = clamp(item.cookTime / COOK_DURATION_SEC, 0.0, 1.0);
    const remSec = Math.max(0, Math.ceil(COOK_DURATION_SEC - item.cookTime));
    const tickKey = `${Math.floor(item.cookTime * 8)}_${remSec}`;
    if (item.lastGaugeKey === tickKey) return;
    item.lastGaugeKey = tickKey;

    const ctx = item.gaugeCtx;
    const w = item.gaugeCanvas.width;
    const h = item.gaugeCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Rounded dark pill background
    ctx.fillStyle = 'rgba(10, 14, 20, 0.88)';
    ctx.strokeStyle = 'rgba(255, 174, 68, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(3, 3, w - 6, h - 6, 10);
    ctx.fill();
    ctx.stroke();

    // Label + remaining seconds
    ctx.font = 'bold 18px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffd699';
    ctx.textAlign = 'left';
    ctx.fillText('COOKING', 14, 9);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.fillText(`${remSec}s`, w - 14, 9);

    // Progress bar track & fill
    const bx = 14;
    const by = 34;
    const bw = w - 28;
    const bh = 12;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 6);
    ctx.fill();

    const fillW = Math.max(progress > 0.01 ? 8 : 0, bw * progress);
    if (fillW > 0) {
      const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      grad.addColorStop(0, '#ff8828');
      grad.addColorStop(0.65, '#ffc43d');
      grad.addColorStop(1, '#58e688');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(bx, by, fillW, bh, 6);
      ctx.fill();
    }

    item.gaugeTex.needsUpdate = true;
  }

  function applyFoodCookVisuals(item) {
    const p = item.cooked ? 1.0 : clamp(item.cookTime / COOK_DURATION_SEC, 0.0, 1.0);
    item.fleshMat.color.copy(_rawFleshCol).lerp(_cookedFleshCol, p);
    item.fleshMat.roughness = mix(0.42, 0.68, p);
    item.fatMat.color.copy(_rawFatCol).lerp(_cookedFatCol, p);
    item.fatMat.roughness = mix(0.48, 0.56, p);
  }

  function createGroundFoodItem(x, y, z, yaw, isCooked = false) {
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    grp.rotation.y = yaw;

    // Flat slate cooking stone base so meat sits cleanly above grass/moss
    const stone = new THREE.Mesh(_gMeatSkewerStoneGeo, hearthStoneMat);
    stone.position.y = 0.016;
    stone.receiveShadow = true;
    grp.add(stone);

    const fleshMat = new THREE.MeshStandardMaterial({
      color: isCooked ? _cookedFleshCol.getHex() : _rawFleshCol.getHex(),
      map: itemTex.meatMap,
      normalMap: itemTex.meatNormalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: isCooked ? 0.68 : 0.42,
      metalness: 0.04
    });
    const fatMat = new THREE.MeshStandardMaterial({
      color: isCooked ? 0xc99652 : 0xebd7c7,
      roughness: isCooked ? 0.56 : 0.48,
      metalness: 0.02
    });

    const slab = new THREE.Mesh(_gMeatSlabGeo, fleshMat);
    slab.position.set(-0.014, 0.064, 0.0);
    slab.rotation.y = 0.14;
    slab.castShadow = true;
    grp.add(slab);

    const lobe = new THREE.Mesh(_gMeatLobeGeo, fleshMat);
    lobe.position.set(0.066, 0.062, 0.016);
    lobe.scale.set(1.1, 1.0, 0.92);
    lobe.castShadow = true;
    grp.add(lobe);

    const fatRim = new THREE.Mesh(_gMeatFatGeo, fatMat);
    fatRim.position.set(-0.012, 0.072, -0.068);
    fatRim.rotation.y = 0.12;
    grp.add(fatRim);

    const marbling = new THREE.Mesh(_gMeatFatGeo, fatMat);
    marbling.position.set(-0.022, 0.094, 0.008);
    marbling.scale.set(0.72, 0.5, 0.45);
    marbling.rotation.y = -0.35;
    grp.add(marbling);

    const bone = new THREE.Mesh(_gMeatBoneGeo, _gMeatBoneMat);
    bone.position.set(-0.076, 0.064, -0.024);
    grp.add(bone);

    const gaugeCanvas = document.createElement('canvas');
    gaugeCanvas.width = 200;
    gaugeCanvas.height = 56;
    const gaugeCtx = gaugeCanvas.getContext('2d');
    const gaugeTex = new THREE.CanvasTexture(gaugeCanvas);
    gaugeTex.colorSpace = THREE.SRGBColorSpace;
    const gaugeMat = new THREE.SpriteMaterial({
      map: gaugeTex,
      transparent: true,
      depthWrite: false
    });
    const gaugeSprite = new THREE.Sprite(gaugeMat);
    gaugeSprite.position.set(0, 0.44, 0);
    gaugeSprite.scale.set(0.92, 0.26, 1.0);
    gaugeSprite.visible = false;
    gaugeSprite.renderOrder = 19;
    grp.add(gaugeSprite);

    rootGroup.add(grp);

    const item = {
      id: `food_${nextGroundFoodId++}`,
      x,
      y,
      z,
      cooked: !!isCooked,
      cookTime: isCooked ? COOK_DURATION_SEC : 0.0,
      isNearFire: false,
      mesh: grp,
      fleshMat,
      fatMat,
      gaugeCanvas,
      gaugeCtx,
      gaugeTex,
      gaugeMat,
      gaugeSprite,
      lastGaugeKey: ''
    };
    applyFoodCookVisuals(item);
    return item;
  }

  function disposeGroundFoodItem(item) {
    if (!item) return;
    if (item.mesh && item.mesh.parent) item.mesh.parent.remove(item.mesh);
    if (item.fleshMat) item.fleshMat.dispose();
    if (item.fatMat) item.fatMat.dispose();
    if (item.gaugeTex) item.gaugeTex.dispose();
    if (item.gaugeMat) item.gaugeMat.dispose();
  }

  // ---------------------------------------------------------------------------
  // 5. Plasma Projectiles (26 m/s), Impact Sparks & Steam Puff FX (Zero-Stutter Pooled)
  // ---------------------------------------------------------------------------
  const PLASMA_SPEED = 48.0; // m/s fast long-range plasma bolt
  const MAX_PROJECTILES = 6;

  const plasmaLight = new THREE.PointLight(0x5aeaff, 0.0, 16.0, 1.6);
  plasmaLight.castShadow = false;
  plasmaLight.position.set(0, -300, 0);
  scene.add(plasmaLight);

  const orbGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const orbMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.95, 2.1, 2.5),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const tailGeo = new THREE.ConeGeometry(0.085, 0.95, 8, 1, true);
  tailGeo.rotateX(-Math.PI * 0.5);
  tailGeo.translate(0, 0, -0.475);
  const tailMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.45, 1.85, 2.35),
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const plasmaProjectiles = Array.from({ length: MAX_PROJECTILES }, () => {
    const grp = new THREE.Group();
    const orb = new THREE.Mesh(orbGeo, orbMat);
    const tail = new THREE.Mesh(tailGeo, tailMat);
    grp.add(orb);
    grp.add(tail);
    grp.visible = false;
    rootGroup.add(grp);
    return {
      active: false,
      age: 0.0,
      maxDist: 45.0,
      dist: 0.0,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      mesh: grp
    };
  });
  let projCursor = 0;

  const plasmaShotState = {
    cooldown: 0.0,
    impactFlashAge: 99.0,
    impactFlashPos: new THREE.Vector3()
  };

  // Pooled sparks & steam puffs (used for plasma impacts, fire embers, and rain fizzle)
  const sparkGeo = new THREE.PlaneGeometry(0.055, 0.055);
  const sparkMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      attribute vec4 aSpark; // x=alpha, y=warmth(0=cyan plasma, 1=amber fire, 2=white steam), z=scale
      varying vec2 vUv;
      varying vec4 vSpark;
      void main() {
        vUv = uv;
        vSpark = aSpark;
        vec3 center = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = center + (camR * position.x + camU * position.y) * aSpark.z;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      varying vec4 vSpark;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        if (d > 1.0 || vSpark.x <= 0.01) discard;
        float glow = exp(-d * d * 3.8);
        vec3 col = vSpark.y < 0.5
          ? vec3(0.45, 1.65, 2.2)
          : (vSpark.y < 1.5 ? vec3(2.2, 0.85, 0.22) : vec3(0.82, 0.88, 0.94));
        gl_FragColor = vec4(col, glow * vSpark.x);
      }
    `
  });
  const sparkAttr = new Float32Array(SPARK_COUNT * 4);
  const sparkAttrBuf = new THREE.InstancedBufferAttribute(sparkAttr, 4);
  sparkGeo.setAttribute('aSpark', sparkAttrBuf);
  const sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_COUNT);
  sparkMesh.frustumCulled = false;
  sparkMesh.renderOrder = 17;
  rootGroup.add(sparkMesh);

  const sparks = Array.from({ length: SPARK_COUNT }, () => ({
    alive: false, age: 0, life: 0.5, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, kind: 1, scale: 1
  }));
  let sparkCursor = 0;

  function emitParticle(x, y, z, vx, vy, vz, life, kind, scale) {
    const s = sparks[sparkCursor];
    sparkCursor = (sparkCursor + 1) % SPARK_COUNT;
    s.alive = true;
    s.age = 0;
    s.life = life;
    s.x = x; s.y = y; s.z = z;
    s.vx = vx; s.vy = vy; s.vz = vz;
    s.kind = kind;
    s.scale = scale;
  }

  let enemySys = null;
  function getOrInitEnemySys() {
    if (enemySys) return enemySys;
    enemySys = createEnemySystem({
      scene,
      landmarkSys,
      envCtrl,
      audioSys,
      isPointInTent: (x, y, z, margin) => isPointInsideTent(x, y, z, margin),
      getTentCenter: () => (tentState.active ? {
        active: true,
        x: tentState.x,
        z: tentState.z,
        radius: Math.max(TENT_HALF_W, TENT_HALF_L)
      } : null),
      emitParticle,
      onGhostAlert: () => {
        showStatus('Shadow Ghost detected! Shoot Plasma [V] or retreat into a house.', 3.2);
      },
      onGhostHit: (g, killed) => {
        state.enemiesNeutralized = enemySys ? enemySys.getNeutralizedCount() : state.enemiesNeutralized;
        const label = g.isGolden ? 'Golden Ghost' : 'Shadow Ghost';
        if (killed) {
          const dropAmt = g.chiralDrop || (g.isGolden ? 3 : 1);
          spawnChiralDrop(g.x, g.z, dropAmt);
          showStatus(`${label} neutralized! Dropped ${dropAmt} Chiral Essence.`, 2.8);
        } else {
          showStatus(`${label} hit! (${g.hp}/${g.maxHp} HP left)`, 2.0);
        }
      },
      onAttackPlayer: (dmg, g, atkKind = 'melee') => {
        if (state.isDead) return;
        state.stamina = Math.max(0, state.stamina - dmg);
        const label = (g && g.isGolden) ? 'Golden Ghost' : 'Shadow Ghost';
        if (atkKind === 'spray') {
          showStatus(`Struck by ${label} Black Spray! (-${Math.round(dmg)} Stamina)`, 2.4);
        } else {
          showStatus(`Struck by ${label}! (-${Math.round(dmg)} Stamina)`, 2.4);
        }
        if (state.stamina <= 0.0) {
          state.stamina = 0.0;
          state.isDead = true;
          state.deathReason = (g && g.isGolden)
            ? 'Dissolved by Golden Ghost Tar'
            : 'Pulled into the Void by a Shadow Ghost';
          if (bikeSys.state.riding) {
            bikeSys.dismount(porter, terrainSys, landmarkSys);
          }
          porter.die();
        }
      }
    });
    return enemySys;
  }

  // ---------------------------------------------------------------------------
  // 6. Whole-Body Water Drip Particle Pool (Dripping Off Entire Body When Wet)
  // ---------------------------------------------------------------------------
  const dripGeo = new THREE.PlaneGeometry(0.030, 0.17);
  const dripAttr = new Float32Array(DRIP_COUNT * 2); // x = alpha, y = stretch
  const dripAttrBuf = new THREE.InstancedBufferAttribute(dripAttr, 2);
  dripGeo.setAttribute('aDrip', dripAttrBuf);

  const dripMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uSunColor: ATMO_UNIFORMS.uSunColor,
      uNightFactor: ATMO_UNIFORMS.uNightFactor
    },
    vertexShader: /* glsl */`
      attribute vec2 aDrip;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        vUv = uv;
        vAlpha = aDrip.x;
        vec3 center = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vec3 toCam = vec3(cameraPosition.x - center.x, 0.0, cameraPosition.z - center.z);
        vec3 right = length(toCam) > 0.001 ? normalize(cross(vec3(0.0, 1.0, 0.0), toCam)) : vec3(1.0, 0.0, 0.0);
        vec3 wp = center + right * position.x + vec3(0.0, position.y * aDrip.y, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.01) discard;
        float dx = (vUv.x - 0.5) * 2.0;
        float taper = mix(0.25, 1.0, 1.0 - vUv.y); // wider droplet bead at bottom, slender tail above
        float xProfile = exp(-dx * dx * 4.5 / max(taper, 0.15));
        float yProfile = sin(vUv.y * 3.14159265);
        float a = xProfile * yProfile * vAlpha;
        if (a < 0.02) discard;
        vec3 col = mix(vec3(0.76, 0.90, 1.0) * uSunColor, vec3(0.32, 0.52, 0.70), uNightFactor * 0.72);
        gl_FragColor = vec4(col, a);
      }
    `
  });

  const dripMesh = new THREE.InstancedMesh(dripGeo, dripMat, DRIP_COUNT);
  dripMesh.frustumCulled = false;
  dripMesh.renderOrder = 16;
  rootGroup.add(dripMesh);

  const drips = Array.from({ length: DRIP_COUNT }, () => ({
    alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, floorY: 0, alpha: 0
  }));
  let dripCursor = 0;
  let dripSpawnAccum = 0;
  const _dripAnchors = [];
  const _dummy = new THREE.Object3D();

  function updateWholeBodyDrips(dt, inShelter) {
    const wet = state.wetness;
    if (wet > 0.08 && !bikeSys.state.riding) {
      porter.getBodyDripAnchors(_dripAnchors);
      const rate = 22.0 + wet * 115.0; // drips/sec across whole body
      dripSpawnAccum += dt * rate;
      const windX = inShelter ? 0 : ATMO_UNIFORMS.uWindDir.value.x * ATMO_UNIFORMS.uWindStrength.value * 0.45;
      const windZ = inShelter ? 0 : ATMO_UNIFORMS.uWindDir.value.y * ATMO_UNIFORMS.uWindStrength.value * 0.45;
      while (dripSpawnAccum >= 1.0 && _dripAnchors.length > 0) {
        dripSpawnAccum -= 1.0;
        const anc = _dripAnchors[Math.floor(Math.random() * _dripAnchors.length)];
        const d = drips[dripCursor];
        dripCursor = (dripCursor + 1) % DRIP_COUNT;
        d.alive = true;
        d.x = anc.x + (Math.random() - 0.5) * 0.09;
        d.y = anc.y;
        d.z = anc.z + (Math.random() - 0.5) * 0.09;
        d.vx = windX + (Math.random() - 0.5) * 0.14;
        d.vy = -0.35 - Math.random() * 0.55;
        d.vz = windZ + (Math.random() - 0.5) * 0.14;
        d.floorY = porter.state.pos.y + 0.02;
        d.alpha = clamp(0.35 + wet * 0.55, 0.25, 0.92);
      }
    } else {
      dripSpawnAccum = 0;
    }

    let anyDrip = false;
    for (let i = 0; i < DRIP_COUNT; i++) {
      const d = drips[i];
      if (!d.alive) {
        dripAttr[i * 2] = 0.0;
        dripAttr[i * 2 + 1] = 0.0;
        continue;
      }
      d.vy -= 9.8 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      if (d.y <= d.floorY) {
        d.alive = false;
        dripAttr[i * 2] = 0.0;
        dripAttr[i * 2 + 1] = 0.0;
        continue;
      }
      anyDrip = true;
      _dummy.position.set(d.x, d.y, d.z);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      dripMesh.setMatrixAt(i, _dummy.matrix);
      dripAttr[i * 2] = d.alpha;
      dripAttr[i * 2 + 1] = clamp(-d.vy * 0.26, 0.65, 1.85);
    }
    dripMesh.visible = anyDrip;
    if (anyDrip) {
      dripMesh.instanceMatrix.needsUpdate = true;
      dripAttrBuf.needsUpdate = true;
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Crosshair Raycast & Actions (Gather, Hold, Place, Shoot Plasma, Respawn)
  // ---------------------------------------------------------------------------
  const _rayOrigin = new THREE.Vector3();
  const _rayDir = new THREE.Vector3();
  const _camRaycaster = new THREE.Raycaster();
  const _probePt = new THREE.Vector3();
  const _segPrevPos = new THREE.Vector3();
  const _emitterPos = new THREE.Vector3();
  const _beamMid = new THREE.Vector3();
  const _beamDir = new THREE.Vector3();
  const _upVec = new THREE.Vector3(0, 1, 0);

  function computeCrosshairAim(camera) {
    _camRaycaster.setFromCamera({ x: 0, y: 0 }, camera);
    _rayOrigin.copy(_camRaycaster.ray.origin);
    _rayDir.copy(_camRaycaster.ray.direction).normalize();

    const terrainMaxDist = 52.0;
    const ghostMaxDist = 12000.0;
    let hitDist = terrainMaxDist;
    let targetPile = null;
    let targetGhost = null;

    // First test bounding spheres of placed fire piles and floating ghosts (ghosts lockable at any distance)
    for (const p of firePiles) {
      const ocX = p.x - _rayOrigin.x;
      const ocY = (p.y + 0.22) - _rayOrigin.y;
      const ocZ = p.z - _rayOrigin.z;
      const proj = ocX * _rayDir.x + ocY * _rayDir.y + ocZ * _rayDir.z;
      if (proj < 1.2 || proj > hitDist) continue;
      const d2 = (ocX * ocX + ocY * ocY + ocZ * ocZ) - proj * proj;
      if (d2 <= 0.85 * 0.85) {
        hitDist = proj;
        targetPile = p;
      }
    }

    const eSys = getOrInitEnemySys();
    const ghostLimit = targetPile ? hitDist : ghostMaxDist;
    const gHit = eSys.raycastGhost(_rayOrigin, _rayDir, ghostLimit);
    if (gHit) {
      hitDist = gHit.dist;
      targetPile = null;
      targetGhost = gHit.ghost;
    }

    // Occlude aim & target lock against building walls, roofs, and CLOSED doors (open doorways remain shootable!)
    let wallBlocked = false;
    if (landmarkSys && landmarkSys.raycastBuildings) {
      const bHit = landmarkSys.raycastBuildings(
        _rayOrigin.x, _rayOrigin.y, _rayOrigin.z,
        _rayDir.x, _rayDir.y, _rayDir.z,
        Math.max(hitDist, 120.0)
      );
      if (bHit && bHit.dist < hitDist) {
        hitDist = bHit.dist;
        targetPile = null;
        targetGhost = null;
        wallBlocked = true;
      }
    }

    // Ray-march terrain / cave floor / building floor up to hitDist (coarser step before 4-step binary refine saves ~50% terrain noise samples)
    let terrainBlocked = false;
    let prevT = 1.5;
    const rayStep = targetGhost && hitDist > terrainMaxDist ? Math.max(1.25, hitDist / 26.0) : 1.15;
    for (let t = 2.0; t <= hitDist; t += rayStep) {
      _probePt.copy(_rayOrigin).addScaledVector(_rayDir, t);
      const surf = getSurfaceHeightAt(_probePt.x, _probePt.y, _probePt.z);
      if (_probePt.y <= surf.y + 0.04) {
        let lo = prevT;
        let hi = t;
        for (let it = 0; it < 4; it++) {
          const mid = 0.5 * (lo + hi);
          _probePt.copy(_rayOrigin).addScaledVector(_rayDir, mid);
          const sMid = getSurfaceHeightAt(_probePt.x, _probePt.y, _probePt.z);
          if (_probePt.y <= sMid.y + 0.04) hi = mid;
          else lo = mid;
        }
        const surfDist = 0.5 * (lo + hi);
        if (!targetPile && !targetGhost && !wallBlocked) {
          hitDist = surfDist;
          terrainBlocked = true;
        } else if (surfDist < hitDist - 0.25) {
          hitDist = surfDist;
          targetPile = null;
          targetGhost = null;
          wallBlocked = false;
          terrainBlocked = true;
        }
        break;
      }
      prevT = t;
    }

    state.aimTerrainHit = terrainBlocked;
    state.aimWallHit = wallBlocked;
    if (!targetPile && !targetGhost && !terrainBlocked && !wallBlocked) {
      // Open-air horizon aim extends far so long-range straight shots don't terminate prematurely
      state.aimWorldPos.copy(_rayOrigin).addScaledVector(_rayDir, 600.0);
    } else {
      state.aimWorldPos.copy(_rayOrigin).addScaledVector(_rayDir, hitDist);
    }
    // Snap slightly toward any pile very close to hit point
    if (!targetPile && !targetGhost && !terrainBlocked) {
      let bestPD = 1.25;
      for (const p of firePiles) {
        const pd = Math.hypot(p.x - state.aimWorldPos.x, p.z - state.aimWorldPos.z);
        if (pd < bestPD && Math.abs(p.y - state.aimWorldPos.y) < 1.4) {
          bestPD = pd;
          targetPile = p;
        }
      }
    }
    state.aimTargetPile = targetPile;
    state.aimTargetGhost = targetGhost;
  }

  function gatherNearby(preferredNode = null) {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    const n = (preferredNode && !preferredNode.collected) ? preferredNode : state.nearestGatherNode;
    if (!n || n.collected) {
      showStatus('No resources close enough to gather', 1.8);
      return false;
    }
    if (n.kind === 'chiral') {
      n.collected = true;
      if (n.mesh) n.mesh.visible = false;
      const gain = n.amount || 1;
      state.chiralEssence += gain;
      if (audioSys && audioSys.playPrintCompleteChime) audioSys.playPrintCompleteChime();
      else if (audioSys && audioSys.playGather) audioSys.playGather();
      showStatus(`Collected +${gain} Chiral Essence (Total: ${state.chiralEssence})`, 2.4);
      return true;
    }
    if (getInventoryTotal() >= MAX_INVENTORY_CAPACITY) {
      showStatus(`Inventory full (${MAX_INVENTORY_CAPACITY}/${MAX_INVENTORY_CAPACITY}) — place or eat items first!`, 2.4);
      return false;
    }
    n.collected = true;
    n.mesh.visible = false;
    n.respawnAt = ATMO_UNIFORMS.uTime.value + 95.0;
    state.inventory[n.kind] += 1;
    if (state.heldItem === 'none') {
      selectHeldItem(n.kind);
    }
    if (audioSys && audioSys.playGather) audioSys.playGather();
    showStatus(`Gathered ${n.kind === 'wood' ? 'Wood' : 'Dry Grass'}`, 2.0);
    return true;
  }

  function selectHeldItem(kind) {
    if (state.isDead) return false;
    if (kind === 'none') {
      state.heldItem = 'none';
      porter.setHeldItem('none');
      return true;
    }
    if ((kind === 'wood' || kind === 'grass' || kind === 'rawMeat' || kind === 'cookedMeat') && (state.inventory[kind] || 0) > 0) {
      state.heldItem = kind;
      porter.setHeldItem(kind);
      return true;
    }
    state.heldItem = 'none';
    porter.setHeldItem('none');
    return false;
  }

  function autoSelectFallbackHeldItem() {
    if ((state.inventory.wood || 0) > 0) selectHeldItem('wood');
    else if ((state.inventory.grass || 0) > 0) selectHeldItem('grass');
    else if ((state.inventory.rawMeat || 0) > 0) selectHeldItem('rawMeat');
    else if ((state.inventory.cookedMeat || 0) > 0) selectHeldItem('cookedMeat');
    else selectHeldItem('none');
  }

  function placeHeldItem() {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    const item = state.heldItem;
    if (item !== 'wood' && item !== 'grass' && item !== 'rawMeat' && item !== 'cookedMeat') {
      if ((state.inventory.wood || 0) > 0) selectHeldItem('wood');
      else if ((state.inventory.grass || 0) > 0) selectHeldItem('grass');
      else if ((state.inventory.rawMeat || 0) > 0) selectHeldItem('rawMeat');
      else if ((state.inventory.cookedMeat || 0) > 0) selectHeldItem('cookedMeat');
      else {
        showStatus('No items in inventory to place!', 2.2);
        return false;
      }
    }
    const activeKind = state.heldItem;
    if (activeKind === 'none' || (state.inventory[activeKind] || 0) <= 0) return false;

    const fwdX = Math.sin(porter.state.yaw);
    const fwdZ = Math.cos(porter.state.yaw);
    const px = porter.state.pos.x + fwdX * 1.15;
    const pz = porter.state.pos.z + fwdZ * 1.15;
    const surf = getSurfaceHeightAt(px, porter.state.pos.y + 0.5, pz);

    if (surf.inWater) {
      showStatus(
        (activeKind === 'rawMeat' || activeKind === 'cookedMeat')
          ? 'Cannot place food in water!'
          : 'Cannot place fuel in water!',
        2.2
      );
      return false;
    }

    if (activeKind === 'rawMeat' || activeKind === 'cookedMeat') {
      if (groundFoodItems.length >= MAX_GROUND_FOOD_ITEMS) {
        const old = groundFoodItems.shift();
        disposeGroundFoodItem(old);
      }
      const isCooked = activeKind === 'cookedMeat';
      const foodObj = createGroundFoodItem(px, surf.y, pz, porter.state.yaw, isCooked);
      groundFoodItems.push(foodObj);

      // Check immediately if placed near a lit fire
      let nearLit = false;
      for (const p of firePiles) {
        if (!p.lit) continue;
        const r = COOK_RADIUS + Math.max(0, ((p.sizeScale || 1.0) - 1.0) * 1.1);
        if (Math.hypot(px - p.x, pz - p.z) <= r && Math.abs(surf.y - p.y) <= 1.5) {
          nearLit = true;
          break;
        }
      }
      if (!isCooked && nearLit) {
        foodObj.isNearFire = true;
        updateFoodCookingGauge(foodObj);
        foodObj.gaugeSprite.visible = true;
        showStatus('Placed Raw Meat near fire — cooking (20s)!', 2.6);
      } else {
        showStatus(
          isCooked
            ? 'Placed Cooked Meat on ground — press [E] to take.'
            : 'Placed Raw Meat on ground — place near a lit fire to cook (20s)!',
          2.6
        );
      }

      state.inventory[activeKind] -= 1;
      if (state.inventory[activeKind] <= 0) autoSelectFallbackHeldItem();
      if (audioSys && audioSys.playPlace) audioSys.playPlace();
      return true;
    }

    const fuelAdd = activeKind === 'wood' ? WOOD_FUEL_SEC : GRASS_FUEL_SEC;

    // Stack onto an existing pile within 1.45m
    let existing = null;
    let bestD = 1.45;
    for (const p of firePiles) {
      const d = Math.hypot(p.x - px, p.z - pz);
      if (d < bestD && Math.abs(p.y - surf.y) < 1.3) {
        bestD = d;
        existing = p;
      }
    }

    if (existing) {
      existing.fuel = Math.min(MAX_FIRE_FUEL, existing.fuel + fuelAdd);
      existing.maxFuelSeen = Math.max(existing.maxFuelSeen, existing.fuel);
      existing.addCount = (existing.addCount || 1) + 1;
      if (!existing.fuelItems) existing.fuelItems = [];
      existing.fuelItems.push(activeKind);
      addFuelVisuals(existing, activeKind);
      updatePileScale(existing);
      showStatus(`Added ${activeKind === 'wood' ? 'Wood' : 'Grass'} fuel (${Math.round(existing.fuel)}s · x${existing.sizeScale.toFixed(2)} fire)`, 2.4);
    } else {
      if (firePiles.length >= MAX_FIRE_PILES) {
        const oldestIdx = firePiles.findIndex((fp) => !fp.lit);
        const removeIdx = oldestIdx >= 0 ? oldestIdx : 0;
        const old = firePiles.splice(removeIdx, 1)[0];
        if (old && old.mesh.parent) old.mesh.parent.remove(old.mesh);
      }
      const sh = isPositionSheltered(px, surf.y, pz);
      const pile = createFirePileMesh(activeKind === 'wood', activeKind === 'grass');
      pile.x = px;
      pile.y = surf.y;
      pile.z = pz;
      pile.fuel = fuelAdd;
      pile.maxFuelSeen = fuelAdd;
      pile.isSheltered = sh.sheltered;
      pile.shelterKind = sh.kind;
      pile.efficiency = sh.sheltered ? 1.0 : 0.5;
      updatePileScale(pile);
      pile.mesh.position.set(px, surf.y, pz);
      firePiles.push(pile);
      showStatus(`Placed ${activeKind === 'wood' ? 'Wood' : 'Grass'} — aim crosshair & shoot plasma!`, 2.8);
    }

    state.inventory[activeKind] -= 1;
    if (state.inventory[activeKind] <= 0) {
      autoSelectFallbackHeldItem();
    }
    if (audioSys && audioSys.playPlace) audioSys.playPlace();
    return true;
  }

  function getNearbyPickupTargets(x, y, z, outList, maxDist = 3.4) {
    outList.length = 0;
    for (let i = 0; i < groundFoodItems.length; i++) {
      const f = groundFoodItems[i];
      if (Math.hypot(f.x - x, f.z - z) < maxDist && Math.abs(f.y - y) < 2.6) {
        const rem = Math.max(0, Math.ceil(COOK_DURATION_SEC - f.cookTime));
        outList.push({
          kind: 'food',
          item: f,
          x: f.x,
          y: f.y,
          z: f.z,
          label: f.cooked
            ? ((state.inventory.cookedMeat || 0) >= MAX_COOKED_MEAT ? 'Eat Cooked Meat (2/2 Full)' : 'Take Cooked Meat')
            : (f.isNearFire ? `Pick Up Raw Meat (${rem}s)` : 'Pick Up Raw Meat')
        });
      }
    }
    // Unlit fuel piles can be picked back up; burning fuel (pile.lit === true) CANNOT be picked up
    for (let i = 0; i < firePiles.length; i++) {
      const p = firePiles[i];
      if (p.lit || p.fuel <= 0.01) continue;
      if (Math.hypot(p.x - x, p.z - z) < maxDist && Math.abs(p.y - y) < 2.6) {
        const items = p.fuelItems && p.fuelItems.length > 0
          ? p.fuelItems
          : [p.hasWood ? 'wood' : 'grass'];
        const nextFuel = items[items.length - 1];
        outList.push({
          kind: 'fuel',
          pile: p,
          fuelKind: nextFuel,
          x: p.x,
          y: p.y,
          z: p.z,
          label: `Pick Up ${nextFuel === 'wood' ? 'Wood' : 'Grass'}`
        });
      }
    }
    return outList;
  }

  function pickupGroundItem(target) {
    if (!target || state.isDead || bikeSys.state.riding || porter.state.isEating) return false;

    if (target.kind === 'food') {
      const idx = groundFoodItems.indexOf(target.item);
      if (idx < 0) return false;
      const f = groundFoodItems[idx];
      if (f.cooked) {
        const cookedCount = state.inventory.cookedMeat || 0;
        if (cookedCount >= MAX_COOKED_MEAT || getInventoryTotal() >= MAX_INVENTORY_CAPACITY) {
          if (!startEatingCookedMeat(
            { x: f.x, y: f.y, z: f.z },
            `Cooked Meat full (${MAX_COOKED_MEAT}/${MAX_COOKED_MEAT}) — eating directly!`
          )) {
            return false;
          }
          groundFoodItems.splice(idx, 1);
          disposeGroundFoodItem(f);
          return true;
        }
        groundFoodItems.splice(idx, 1);
        disposeGroundFoodItem(f);
        state.inventory.cookedMeat = cookedCount + 1;
        if (state.heldItem === 'none') selectHeldItem('cookedMeat');
        if (audioSys && audioSys.playGather) audioSys.playGather();
        showStatus(`Took Cooked Meat (${state.inventory.cookedMeat}/${MAX_COOKED_MEAT})`, 2.2);
        return true;
      }

      if ((state.inventory.rawMeat || 0) >= MAX_RAW_MEAT) {
        showStatus(`Raw Meat full (${MAX_RAW_MEAT}/${MAX_RAW_MEAT}) — place or cook raw meat first!`, 2.4);
        return false;
      }
      if (getInventoryTotal() >= MAX_INVENTORY_CAPACITY) {
        showStatus(`Inventory full (${MAX_INVENTORY_CAPACITY}/${MAX_INVENTORY_CAPACITY}) — cannot pick up!`, 2.4);
        return false;
      }
      groundFoodItems.splice(idx, 1);
      disposeGroundFoodItem(f);
      state.inventory.rawMeat = (state.inventory.rawMeat || 0) + 1;
      if (state.heldItem === 'none') selectHeldItem('rawMeat');
      if (audioSys && audioSys.playGather) audioSys.playGather();
      showStatus(`Picked up Raw Meat (${state.inventory.rawMeat}/${MAX_RAW_MEAT})`, 2.2);
      return true;
    }

    if (getInventoryTotal() >= MAX_INVENTORY_CAPACITY) {
      showStatus(`Inventory full (${MAX_INVENTORY_CAPACITY}/${MAX_INVENTORY_CAPACITY}) — cannot pick up!`, 2.4);
      return false;
    }

    if (target.kind === 'fuel') {
      const p = target.pile;
      if (!p || p.lit) {
        showStatus('Cannot pick up burning fuel!', 2.2);
        return false;
      }
      const pIdx = firePiles.indexOf(p);
      if (pIdx < 0) return false;
      const items = p.fuelItems && p.fuelItems.length > 0
        ? p.fuelItems
        : [p.hasWood ? 'wood' : 'grass'];
      const fuelKind = items.pop() || 'wood';
      const fuelVal = fuelKind === 'wood' ? WOOD_FUEL_SEC : GRASS_FUEL_SEC;
      p.fuel = Math.max(0, p.fuel - fuelVal);

      if (items.length === 0 || p.fuel <= 0.05) {
        if (p.mesh && p.mesh.parent) p.mesh.parent.remove(p.mesh);
        firePiles.splice(pIdx, 1);
      } else {
        rebuildFirePileFuelVisuals(p);
      }

      state.inventory[fuelKind] = (state.inventory[fuelKind] || 0) + 1;
      if (state.heldItem === 'none') selectHeldItem(fuelKind);
      if (audioSys && audioSys.playGather) audioSys.playGather();
      showStatus(`Picked up ${fuelKind === 'wood' ? 'Wood' : 'Grass'}`, 2.0);
      return true;
    }

    return false;
  }

  function resolvePlasmaImpact(hitPos, directPile = null, directGhost = null, projVel = null) {
    plasmaShotState.impactFlashAge = 0.0;
    plasmaShotState.impactFlashPos.copy(hitPos);

    for (let i = 0; i < 14; i++) {
      emitParticle(
        hitPos.x,
        hitPos.y + 0.06,
        hitPos.z,
        (Math.random() - 0.5) * 4.2,
        1.2 + Math.random() * 3.2,
        (Math.random() - 0.5) * 4.2,
        0.28 + Math.random() * 0.25,
        0,
        0.8 + Math.random() * 0.8
      );
    }

    if (directGhost) {
      getOrInitEnemySys().damageGhost(directGhost, hitPos, projVel);
      return;
    }

    let hitPile = directPile;
    if (!hitPile) {
      let bestD = 1.65;
      for (const p of firePiles) {
        const d = Math.hypot(p.x - hitPos.x, p.z - hitPos.z);
        if (d < bestD && Math.abs(p.y - hitPos.y) < 1.5) {
          bestD = d;
          hitPile = p;
        }
      }
    }

    if (hitPile) {
      const sh = isPositionSheltered(hitPile.x, hitPile.y, hitPile.z);
      hitPile.isSheltered = sh.sheltered;
      hitPile.shelterKind = sh.kind;
      hitPile.efficiency = sh.sheltered ? 1.0 : 0.5;
      const rainingAtPile = envCtrl.curWx.rainIntensity > 0.15 && !sh.sheltered;
      if (rainingAtPile) {
        if (audioSys && audioSys.playFireFizzle) audioSys.playFireFizzle();
        for (let i = 0; i < 10; i++) {
          emitParticle(
            hitPile.x + (Math.random() - 0.5) * 0.3,
            hitPile.y + 0.15,
            hitPile.z + (Math.random() - 0.5) * 0.3,
            (Math.random() - 0.5) * 0.8,
            1.1 + Math.random() * 1.4,
            (Math.random() - 0.5) * 0.8,
            0.55 + Math.random() * 0.35,
            2,
            2.2
          );
        }
        showStatus('Cannot light fire in rain — build inside a cave or shelter!', 3.2);
        return;
      }
      if (sh.isWetSpot) {
        if (audioSys && audioSys.playFireFizzle) audioSys.playFireFizzle();
        showStatus('Ground is too wet here to ignite!', 2.6);
        return;
      }
      if (hitPile.fuel > 0) {
        hitPile.lit = true;
        if (audioSys && audioSys.playFireIgnite) audioSys.playFireIgnite();
        showStatus(
          sh.sheltered
            ? 'Shelter fire lit! 100% heat & drying suit.'
            : 'Campfire lit! Outdoor efficiency 50%.',
          3.0
        );
      }
    }
  }

  function shootPlasma(camera) {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    if (plasmaShotState.cooldown > 0.0) return false;
    if (state.plasmaEnergy < PLASMA_SHOT_COST) {
      showStatus('Plasma energy depleted — recharges fast in daylight, 1/10 indoors/night!', 2.6);
      return false;
    }

    if (camera) computeCrosshairAim(camera);
    const target = state.aimWorldPos;
    porter.setArmAimTarget(target, true);
    porter.triggerPlasmaRecoil();
    porter.getArmEmitterWorldPos(_emitterPos);

    state.plasmaEnergy = Math.max(0.0, state.plasmaEnergy - PLASMA_SHOT_COST);

    const proj = plasmaProjectiles[projCursor];
    projCursor = (projCursor + 1) % MAX_PROJECTILES;
    proj.active = true;
    proj.age = 0.0;
    proj.dist = 0.0;
    proj.pos.copy(_emitterPos);
    proj.targetPos.copy(target);
    _beamDir.subVectors(target, _emitterPos);
    if (_beamDir.lengthSq() < 0.0001) _beamDir.set(Math.sin(porter.state.yaw), -0.3, Math.cos(porter.state.yaw));
    _beamDir.normalize();
    proj.vel.copy(_beamDir).multiplyScalar(PLASMA_SPEED);
    proj.maxDist = (state.aimTargetPile || state.aimTerrainHit || state.aimWallHit)
      ? Math.max(4.0, _emitterPos.distanceTo(target) + 2.0)
      : 15000.0;
    proj.mesh.visible = true;
    proj.mesh.position.copy(proj.pos);
    proj.mesh.lookAt(target);

    plasmaShotState.cooldown = 0.34;
    if (audioSys && audioSys.playPlasmaShot) audioSys.playPlasmaShot();
    return true;
  }

  function eatAtTable(table) {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    const label = table && table.label ? table.label : 'Table';
    if (table && (table.availableDishes !== undefined && table.availableDishes <= 0 || !table.dishId)) {
      if (table.noRegen) {
        showStatus(`No Raw Meat left on ${label} — does not regenerate`, 2.8);
        return false;
      }
      const rem = Math.max(0.02, table.regenRemainingHours || 0);
      const rh = Math.floor(rem);
      const rm = Math.max(1, Math.round((rem - rh) * 60));
      const remTxt = rh > 0 ? `${rh}h ${rm}m` : `${rm}m`;
      showStatus(`No Raw Meat left on ${label} — regenerates in ${remTxt}`, 2.8);
      return false;
    }
    return takeDishFromTable(table);
  }

  function takeDishFromTable(table) {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    if (!table || (table.availableDishes !== undefined && table.availableDishes <= 0) || !table.dishId) {
      return eatAtTable(table);
    }
    if ((state.inventory.rawMeat || 0) >= MAX_RAW_MEAT) {
      showStatus(`Raw Meat full (${MAX_RAW_MEAT}/${MAX_RAW_MEAT}) — place or cook raw meat first!`, 2.6);
      return false;
    }
    if (getInventoryTotal() >= MAX_INVENTORY_CAPACITY) {
      showStatus(`Inventory full (${MAX_INVENTORY_CAPACITY}/${MAX_INVENTORY_CAPACITY}) — cannot take Raw Meat!`, 2.4);
      return false;
    }
    if (landmarkSys && landmarkSys.consumeDish) {
      landmarkSys.consumeDish(table.dishId, 4.0);
    }
    state.inventory.rawMeat = (state.inventory.rawMeat || 0) + 1;
    if (state.heldItem === 'none') selectHeldItem('rawMeat');
    if (audioSys && audioSys.playGather) audioSys.playGather();
    showStatus(`Took Raw Meat (${state.inventory.rawMeat}/${MAX_RAW_MEAT} Raw) — place [F] near fire (20s) to cook!`, 2.8);
    return true;
  }

  function startEatingCookedMeat(foodWorldPos, statusMsg) {
    const pPos = porter.state.pos;
    const targetPos = foodWorldPos || {
      x: pPos.x + Math.sin(porter.state.yaw),
      y: pPos.y,
      z: pPos.z + Math.cos(porter.state.yaw)
    };
    if (!porter.startEating(targetPos)) return false;
    state.isEating = true;
    if (audioSys && audioSys.playEat) audioSys.playEat();
    if (statusMsg) showStatus(statusMsg, 2.6);
    return true;
  }

  function consumeCookedMeat() {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    if ((state.inventory.cookedMeat || 0) <= 0) {
      if ((state.inventory.rawMeat || 0) > 0) {
        showStatus('Cook Raw Meat near a fire first! Hold [3], press [F] near fire (20s).', 2.8);
      } else {
        showStatus('No Cooked Meat in inventory — take Raw Meat from a house table & cook it!', 2.6);
      }
      return false;
    }
    if (!startEatingCookedMeat(null, null)) {
      return false;
    }
    state.inventory.cookedMeat -= 1;
    if (state.heldItem === 'cookedMeat' && state.inventory.cookedMeat <= 0) {
      state.heldItem = 'none';
    }
    showStatus(`Eating Cooked Meat (${state.inventory.cookedMeat}/${MAX_COOKED_MEAT} left) — restoring stamina...`, 2.6);
    return true;
  }

  function consumeInventoryDish() {
    return consumeCookedMeat();
  }

  const TENT_CHIRAL_COST = 5;
  const BIKE_CHIRAL_COST = 10;

  function addChiralEssence(amount) {
    const n = Math.max(0, Math.round(amount || 0));
    state.chiralEssence += n;
    return state.chiralEssence;
  }

  function spendChiralEssence(cost) {
    const c = Math.max(0, Math.round(cost || 0));
    if (state.chiralEssence < c) return false;
    state.chiralEssence -= c;
    return true;
  }

  function fabricateConsoleTent(consoleInfo = null) {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating || porter.state.isSitting) return false;
    if (state.tentCharges >= state.maxTentCharges) {
      showStatus(`Tent kit capacity full (${state.tentCharges}/${state.maxTentCharges})`, 2.4);
      return false;
    }
    if (!spendChiralEssence(TENT_CHIRAL_COST)) {
      showStatus(`Need ${TENT_CHIRAL_COST} Chiral Essence to fabricate Tent (Have: ${state.chiralEssence})`, 2.6);
      return false;
    }
    state.tentCharges += 1;
    if (consoleInfo) {
      for (let i = 0; i < 16; i++) {
        emitParticle(
          consoleInfo.tentHoloX || consoleInfo.worldX,
          (consoleInfo.tentHoloY || consoleInfo.worldY + 1.4),
          consoleInfo.tentHoloZ || consoleInfo.worldZ,
          (Math.random() - 0.5) * 1.4,
          0.9 + Math.random() * 1.6,
          (Math.random() - 0.5) * 1.4,
          0.55,
          0,
          1.1
        );
      }
    }
    if (audioSys && audioSys.playPrintCompleteChime) audioSys.playPrintCompleteChime();
    showStatus(`Tent fabricated at Console (-${TENT_CHIRAL_COST} Chiral · Kits: ${state.tentCharges})`, 2.8);
    return true;
  }

  function printTent() {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating || porter.state.isSitting) return false;
    if (state.tentPrinting) return false;
    if (state.tentCharges <= 0) {
      showStatus(`No Tent kit — interact with Base Console to fabricate (${TENT_CHIRAL_COST} Chiral Essence)!`, 2.8);
      return false;
    }
    const pPos = porter.state.pos;
    const sh = isPositionSheltered(pPos.x, pPos.y, pPos.z);
    if (sh.sheltered && sh.kind !== 'tent') {
      showStatus('Tent can only be printed outdoors!', 2.5);
      return false;
    }
    const px = pPos.x + Math.sin(porter.state.yaw) * 4.0;
    const pz = pPos.z + Math.cos(porter.state.yaw) * 4.0;
    const surf = getSurfaceHeightAt(px, pPos.y, pz);
    if (surf.inWater) {
      showStatus('Cannot print tent in water!', 2.4);
      return false;
    }

    const yaw = porter.state.yaw + Math.PI;
    tentState.active = true;
    tentState.printing = true;
    tentState.printProgress = 0.0;
    tentState.x = px;
    tentState.y = surf.y;
    tentState.z = pz;
    tentState.yaw = yaw;
    tentState.cosY = Math.cos(yaw);
    tentState.sinY = Math.sin(yaw);
    tentState.doorOpen = true;
    tentState.openProgress = 1.0;

    state.tentCharges = Math.max(0, state.tentCharges - 1);
    state.tentPrinting = true;
    state.tentPrintProgress = 0.0;
    state.hasActiveTent = true;
    state.tentDoorOpen = true;

    tentRoot.visible = true;
    tentRoot.position.set(px, surf.y, pz);
    tentRoot.rotation.y = yaw;
    tentSolidGroup.visible = true;
    tentSolidGroup.scale.set(1, 0.04, 1);
    tentHoloGroup.visible = true;
    tentScanRing.visible = true;

    if (audioSys && audioSys.playPlace) audioSys.playPlace();
    showStatus('Printing expedition tent...', 2.2);
    return true;
  }

  function toggleSit() {
    if (state.isDead || bikeSys.state.riding || porter.state.isEating) return false;
    const next = !porter.state.isSitting;
    const ok = porter.setSitting(next);
    if (!ok) return false;
    state.isSitting = next;
    showStatus(next ? 'Sitting on ground — fire warmth boosted +50%' : 'Standing up', 2.2);
    return true;
  }

  function respawn() {
    if (bikeSys.state.riding) {
      bikeSys.dismount(porter, terrainSys, landmarkSys);
    }
    const sp = findSpawnPosition();
    porter.revive();
    porter.placeAt(sp.x, sp.z, sp.yaw);
    state.stamina = state.maxStamina;
    state.plasmaEnergy = state.maxPlasmaEnergy;
    state.plasmaRecharging = false;
    state.wetness = 0.0;
    state.isDead = false;
    state.isEating = false;
    state.isSitting = false;
    const usedNonFood = (state.inventory.wood || 0) + (state.inventory.grass || 0) + (state.inventory.cookedMeat || 0);
    state.inventory.rawMeat = Math.min(
      Math.max(state.inventory.rawMeat || 0, MAX_STARTING_RAW_MEAT),
      MAX_RAW_MEAT,
      Math.max(0, MAX_INVENTORY_CAPACITY - usedNonFood)
    );
    state.tentCharges = 0;
    state.tentPrinting = false;
    state.tentPrintProgress = 0.0;
    state.tentRefilling = false;
    state.tentRefillProgress = 0.0;
    state.deathReason = '';
    state.survivalTime = 0.0;
    tentState.printing = false;
    survLaserRig.hide();
    bikeChargeLaserRig.hide();
    porter.setArmLaserTarget(null, false);
    showStatus('Expedition restored at Base Outpost', 3.0);
  }

  // ---------------------------------------------------------------------------
  // 8. Main Update Loop
  // ---------------------------------------------------------------------------
  let wasGroundedPrev = true;

  function setLaserBeamEndpoints(ax, ay, az, bx, by, bz, nowSec) {
    survLaserRig.setEndpoints(ax, ay, az, bx, by, bz, nowSec);
  }

  function updateBikeChargeLaser(link, dt = 0.016) {
    if (!link || !link.active) {
      bikeChargeLaserRig.hide();
      return;
    }
    const nowSec = ATMO_UNIFORMS.uTime.value;
    bikeChargeLaserRig.setEndpoints(link.fromX, link.fromY, link.fromZ, link.toX, link.toY, link.toZ, nowSec);
    if (Math.random() < Math.min(dt, 0.05) * 18.0) {
      emitParticle(
        link.toX + (Math.random() - 0.5) * 0.25,
        link.toY + (Math.random() - 0.5) * 0.25,
        link.toZ + (Math.random() - 0.5) * 0.25,
        (Math.random() - 0.5) * 1.1,
        0.9 + Math.random() * 1.1,
        (Math.random() - 0.5) * 1.1,
        0.38,
        0,
        0.95
      );
    }
  }

  function resolveTentWallsAndFloor(pos) {
    if (!tentState.active || tentState.printing) return;
    const dx = pos.x - tentState.x;
    const dz = pos.z - tentState.z;
    if (dx * dx + dz * dz > 25.0 || Math.abs(pos.y - tentState.y) > 2.6) return;
    const cosY = tentState.cosY;
    const sinY = tentState.sinY;
    let lx = dx * cosY - dz * sinY;
    let lz = dx * sinY + dz * cosY;

    const wasInsideX = Math.abs(lx) < TENT_HALF_W;
    const wasInsideZ = Math.abs(lz) < TENT_HALF_L;

    const r = 0.36;
    // Left, right, and rear solid tent walls
    if (lz >= -TENT_HALF_L - r && lz <= TENT_HALF_L + r) {
      if (wasInsideZ && Math.abs(lx) > TENT_HALF_W - r && Math.abs(lx) < TENT_HALF_W + r) {
        lx = (lx >= 0 ? 1 : -1) * (Math.abs(lx) < TENT_HALF_W ? TENT_HALF_W - r : TENT_HALF_W + r);
      }
      if (wasInsideX && lz < -TENT_HALF_L + r && lz > -TENT_HALF_L - r) {
        lz = lz > -TENT_HALF_L ? -TENT_HALF_L + r : -TENT_HALF_L - r;
      }
      // Front cloth door barrier when closed
      if (!tentState.doorOpen && Math.abs(lx) < 1.25 && Math.abs(lz - TENT_HALF_L) < r) {
        lz = lz < TENT_HALF_L ? TENT_HALF_L - r : TENT_HALF_L + r;
      }
    }

    // Camp table interior collider
    const thX = 0.50 + r * 0.7;
    const thZ = 0.80 + r * 0.7;
    const tdx = lx - TENT_TABLE_X;
    const tdz = lz - TENT_TABLE_Z;
    if (Math.abs(tdx) < thX && Math.abs(tdz) < thZ) {
      const penX = thX - Math.abs(tdx);
      const penZ = thZ - Math.abs(tdz);
      if (penX < penZ) lx += (tdx >= 0 ? penX : -penX);
      else lz += (tdz >= 0 ? penZ : -penZ);
    }

    pos.x = tentState.x + lx * cosY + lz * sinY;
    pos.z = tentState.z - lx * sinY + lz * cosY;
  }

  function update(dt, camera, shelter, isPlaying) {
    const safeDt = Math.min(dt, 0.05);
    const nowSec = ATMO_UNIFORMS.uTime.value;
    const pPos = porter.state.pos;

    if (state.statusTimer > 0) {
      state.statusTimer = Math.max(0, state.statusTimer - safeDt);
      if (state.statusTimer === 0) state.statusMsg = '';
    }

    // Update Tent Printing, Cloth Door Animation & Collisions
    if (tentState.active) {
      if (tentState.printing) {
        tentState.printProgress = Math.min(1.0, tentState.printProgress + safeDt / 1.8);
        state.tentPrintProgress = tentState.printProgress;
        const p = tentState.printProgress;
        const easeY = clamp(0.06 + p * 0.94, 0.06, 1.0);
        tentSolidGroup.scale.set(1, easeY, 1);
        tentScanRing.position.y = p * TENT_HEIGHT;
        tentScanRing.scale.set(Math.sqrt(Math.max(0.08, 1.0 - p * 0.82)), 1.08, 1.0);
        tentScanRingMat.opacity = Math.sin(p * Math.PI) * 0.85;
        tentHoloMat.opacity = (1.0 - p) * 0.45;
        if (p >= 1.0) {
          tentState.printing = false;
          state.tentPrinting = false;
          tentSolidGroup.scale.set(1, 1, 1);
          tentHoloGroup.visible = false;
          tentScanRing.visible = false;
          porter.setArmLaserTarget(null, false);
          if (audioSys && audioSys.playPrintCompleteChime) audioSys.playPrintCompleteChime();
          showStatus('Expedition tent ready! Enter through the Cloth Door [E]', 3.0);
        }
      }

      const targetDoor = tentState.doorOpen ? 1.0 : 0.0;
      tentState.openProgress += (targetDoor - tentState.openProgress) * Math.min(1.0, safeDt * 7.5);
      const de = tentState.openProgress * tentState.openProgress * (3.0 - 2.0 * tentState.openProgress);
      clothDoorLeftPivot.rotation.y = -de * 2.15;
      clothDoorRightPivot.rotation.y = de * 2.15;

      if (!bikeSys.state.riding && !state.isDead) {
        resolveTentWallsAndFloor(pPos);
      }
    }

    // Update resource pickups around player
    updateResourceStreaming(pPos.x, pPos.z, nowSec);

    // Compute shelter state (building, cave, or printed tent)
    const inTent = isPointInsideTent(pPos.x, pPos.y, pPos.z, 0.14);
    const inShelter = !!(shelter && shelter.inside) || inTent;
    state.inShelter = inShelter;
    state.shelterKind = inTent
      ? 'tent'
      : (inShelter ? (shelter.isCave ? 'cave' : 'building') : 'none');

    // Update placed fire piles (burn fuel, rain extinguish check, flame & ember visuals, lights)
    let nearestFireDist = 9999;
    let nearestFirePile = null;
    let nearestShelterFireDist = 9999;
    let bestFireIntensity = 0;

    const litList = [];
    for (let i = firePiles.length - 1; i >= 0; i--) {
      const p = firePiles[i];
      if (p.lit) {
        const sh = isPositionSheltered(p.x, p.y, p.z);
        p.isSheltered = sh.sheltered;
        p.shelterKind = sh.kind;

        // Rain puts out exposed outdoor fires
        if (envCtrl.curWx.rainIntensity > 0.18 && !sh.sheltered) {
          p.lit = false;
          p.flameGroup.visible = false;
          p.emberCore.material.opacity = 0.0;
          if (audioSys && audioSys.playFireFizzle) audioSys.playFireFizzle();
          for (let k = 0; k < 10; k++) {
            emitParticle(
              p.x + (Math.random() - 0.5) * 0.25,
              p.y + 0.18,
              p.z + (Math.random() - 0.5) * 0.25,
              (Math.random() - 0.5) * 0.7,
              1.1 + Math.random() * 1.2,
              (Math.random() - 0.5) * 0.7,
              0.6,
              2,
              2.4
            );
          }
          if (Math.hypot(p.x - pPos.x, p.z - pPos.z) < 16.0) {
            showStatus('Rain extinguished the outdoor fire!', 2.8);
          }
          continue;
        }

        const eff = p.isSheltered ? 1.0 : 0.5;
        p.efficiency = eff;
        const burnRate = p.isSheltered ? 1.0 : 2.0; // Outdoor fires have 50% efficiency (burn 2x fuel, half heat)
        p.fuel = Math.max(0, p.fuel - safeDt * burnRate);
        if (p.fuel <= 0) {
          p.lit = false;
          p.flameGroup.visible = false;
          p.emberCore.material.opacity = 0.0;
          if (Math.hypot(p.x - pPos.x, p.z - pPos.z) < 14.0) {
            showStatus('Fire burned out — fuel depleted.', 2.6);
          }
          // Remove depleted pile cleanly
          if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
          firePiles.splice(i, 1);
          continue;
        }

        const fuelFrac = clamp(p.fuel / 12.0, 0.48, 1.0);
        const flicker = 0.88 + 0.16 * Math.sin(nowSec * 14.0 + i * 2.1) + 0.08 * Math.sin(nowSec * 29.0);
        const sizeMult = p.sizeScale || 1.0;
        const effVisual = p.isSheltered ? 1.0 : 0.72;
        const scale = fuelFrac * sizeMult * effVisual;

        p.flameGroup.visible = true;
        p.flameGroup.scale.set(scale, scale * flicker * 1.06, scale);
        p.emberCore.material.opacity = 0.78 * fuelFrac * effVisual;

        // Rising embers
        if (Math.random() < safeDt * 12.0 * fuelFrac * sizeMult) {
          emitParticle(
            p.x + (Math.random() - 0.5) * 0.24 * sizeMult,
            p.y + 0.25 * sizeMult,
            p.z + (Math.random() - 0.5) * 0.24 * sizeMult,
            (Math.random() - 0.5) * 0.45,
            0.85 + Math.random() * 1.15 * sizeMult,
            (Math.random() - 0.5) * 0.45,
            0.55 + Math.random() * 0.45,
            1,
            0.95 * sizeMult
          );
        }

        const warmthRadius = 7.0 + Math.max(0, sizeMult - 1.0) * 3.0;
        const d = Math.hypot(p.x - pPos.x, p.z - pPos.z) + Math.abs(p.y - pPos.y) * 0.5;
        if (d < nearestFireDist && d <= warmthRadius) {
          nearestFireDist = d;
          nearestFirePile = p;
          bestFireIntensity = fuelFrac * effVisual;
        }
        if (p.isSheltered && d < nearestShelterFireDist && d <= warmthRadius) {
          nearestShelterFireDist = d;
        }
        litList.push({ pile: p, d, flicker, scale: fuelFrac * sizeMult * effVisual });
      } else {
        p.flameGroup.visible = false;
        p.emberCore.material.opacity = 0.0;
      }
    }

    litList.sort((a, b) => a.d - b.d);
    for (let li = 0; li < MAX_FIRE_LIGHTS; li++) {
      const pl = fireLights[li];
      if (li < litList.length && litList[li].d < 65.0) {
        const { pile, flicker, scale } = litList[li];
        pl.position.set(pile.x, pile.y + 0.55, pile.z);
        pl.intensity = 10.5 * scale * flicker;
      } else {
        pl.intensity = 0.0;
      }
    }

    if (audioSys && audioSys.updateCampfireAudio) {
      audioSys.updateCampfireAudio(nearestFireDist, bestFireIntensity);
    }

    state.nearestFirePile = nearestFirePile;
    state.nearAnyFire = !!nearestFirePile;
    state.nearShelterFire = inShelter && nearestShelterFireDist <= 9.5;
    state.nearFireEfficiency = nearestFirePile ? (nearestFirePile.isSheltered ? 1.0 : 0.5) : 0.0;

    // Update ground food items (20s cooking near any lit fire + floating cooking gauge)
    for (let fi = 0; fi < groundFoodItems.length; fi++) {
      const f = groundFoodItems[fi];
      if (!f.cooked) {
        let nearLitFire = false;
        for (let pi = 0; pi < firePiles.length; pi++) {
          const p = firePiles[pi];
          if (!p.lit) continue;
          const cookRad = COOK_RADIUS + Math.max(0, ((p.sizeScale || 1.0) - 1.0) * 1.1);
          if (Math.hypot(f.x - p.x, f.z - p.z) <= cookRad && Math.abs(f.y - p.y) <= 1.5) {
            nearLitFire = true;
            break;
          }
        }
        f.isNearFire = nearLitFire;
        if (nearLitFire && isPlaying && !state.isDead) {
          f.cookTime = Math.min(COOK_DURATION_SEC, f.cookTime + safeDt);
          applyFoodCookVisuals(f);
          updateFoodCookingGauge(f);
          f.gaugeSprite.visible = true;
          if (Math.random() < safeDt * 4.5) {
            emitParticle(
              f.x + (Math.random() - 0.5) * 0.14,
              f.y + 0.12,
              f.z + (Math.random() - 0.5) * 0.14,
              (Math.random() - 0.5) * 0.25,
              0.45 + Math.random() * 0.45,
              (Math.random() - 0.5) * 0.25,
              0.55,
              2,
              1.1
            );
          }
          if (f.cookTime >= COOK_DURATION_SEC) {
            f.cooked = true;
            f.isNearFire = false;
            f.gaugeSprite.visible = false;
            applyFoodCookVisuals(f);
            if (audioSys && audioSys.playPrintCompleteChime) audioSys.playPrintCompleteChime();
            else if (audioSys && audioSys.playGather) audioSys.playGather();
            if (Math.hypot(f.x - pPos.x, f.z - pPos.z) < 14.0) {
              showStatus('Meat cooked! Press [E] to take Cooked Meat.', 2.8);
            }
          }
        } else if (nearLitFire) {
          updateFoodCookingGauge(f);
          f.gaugeSprite.visible = true;
        } else {
          f.gaugeSprite.visible = false;
        }
      } else {
        f.isNearFire = false;
        f.gaugeSprite.visible = false;
        if (Math.random() < safeDt * 2.5) {
          emitParticle(
            f.x + (Math.random() - 0.5) * 0.10,
            f.y + 0.12,
            f.z + (Math.random() - 0.5) * 0.10,
            (Math.random() - 0.5) * 0.18,
            0.35 + Math.random() * 0.35,
            (Math.random() - 0.5) * 0.18,
            0.50,
            2,
            0.85
          );
        }
      }
    }

    // -------------------------------------------------------------------------
    // Environment Temperature (Height + Weather + Night + Wind Chill + Shelter + Fire)
    // Outdoor fire only gives 50% heat efficiency; larger fire boosts reach
    // -------------------------------------------------------------------------
    const wx = envCtrl.curWx;
    const altM = pPos.y;
    const baseTemp = 8.5 - Math.max(0.0, altM - 15.0) * 0.085;
    const clearBonus = (1.0 - wx.cloudCoverage) * 3.5;
    const doorClosed = (inShelter && shelter && !shelter.isCave)
      ? (1.0 - Math.min(1.0, Math.max(0.0, shelter.doorOpen !== undefined ? shelter.doorOpen : 1.0)))
      : 0.0;
    const shelterLeak = 1.0 - 0.55 * doorClosed;
    const rainCool = inShelter ? -wx.rainIntensity * 1.5 * shelterLeak : -wx.rainIntensity * 4.5;
    const snowCool = inShelter ? -wx.snowIntensity * 5.0 * shelterLeak : -wx.snowIntensity * 10.5;
    const fogCool = inShelter ? -wx.valleyFog * 1.4 * shelterLeak : -wx.valleyFog * 2.0;
    const nightCool = -ATMO_UNIFORMS.uNightFactor.value * 4.2 * (inShelter ? (0.45 + 0.55 * (1.0 - doorClosed)) : 1.0);
    const windChill = inShelter ? 0.0 : -Math.max(0.0, ATMO_UNIFORMS.uWindStrength.value - 0.3) * 2.2;
    const shelterWarmth = inShelter
      ? (state.shelterKind === 'cave'
        ? 6.5
        : (state.shelterKind === 'tent' ? (7.5 + 5.5 * doorClosed) : (8.5 + 6.5 * doorClosed)))
      : 0.0;
    state.doorClosed = Number(doorClosed.toFixed(2));

    state.envTempC = baseTemp + clearBonus + rainCool + snowCool + fogCool + nightCool + windChill + shelterWarmth;
    state.isSitting = !state.isDead && !bikeSys.state.riding && porter.state.isSitting;
    const sitFireMult = (state.isSitting && state.nearAnyFire) ? 1.50 : 1.0;
    const sitRangeBonus = state.isSitting ? 1.5 : 0.0;
    const fireSizeBoost = nearestFirePile ? clamp(0.85 + ((nearestFirePile.sizeScale || 1.0) - 0.86) * 0.35, 0.85, 1.32) : 1.0;
    const fireRange = 6.0 + sitRangeBonus + (nearestFirePile ? Math.max(0, (nearestFirePile.sizeScale || 1.0) - 1.0) * 3.0 : 0.0);
    const fireHeat = state.nearAnyFire
      ? clamp(1.0 - (nearestFireDist - 1.0) / fireRange, 0.0, 1.0) * 28.0 * state.nearFireEfficiency * fireSizeBoost * sitFireMult
      : 0.0;
    state.feltTempC = state.envTempC + fireHeat;
    state.isCold = state.feltTempC < 3.5;
    state.isFreezing = state.feltTempC < 0.0;

    // -------------------------------------------------------------------------
    // Wetness & Drying (Wet in rain/water; fast dry by shelter fire; very slow dry on non-raining day or indoor)
    // -------------------------------------------------------------------------
    state.isEating = !state.isDead && porter.state.isEating;
    if (isPlaying && !state.isDead) {
      state.survivalTime += safeDt;
      const inRain = wx.rainIntensity > 0.12 && !inShelter;
      const inSnow = wx.snowIntensity > 0.15 && !inShelter;
      const inWater = !bikeSys.state.riding && porter.state.surfaceType === 'water';
      const isDaytime = ATMO_UNIFORMS.uNightFactor.value < 0.45;

      if (inRain) {
        state.wetness = clamp(state.wetness + wx.rainIntensity * 0.032 * safeDt, 0, 1);
      } else if (inWater) {
        state.wetness = clamp(state.wetness + 0.09 * safeDt, 0, 1);
      }

      if (state.nearShelterFire && state.wetness > 0.0) {
        const drySpeed = state.isSitting ? 0.18 : 0.11;
        state.wetness = Math.max(0.0, state.wetness - drySpeed * safeDt);
      } else if (!inWater && !inRain && !inSnow && (inShelter || isDaytime) && state.wetness > 0.0) {
        // Non-raining daytime or indoor shelter dries wetness very slowly
        state.wetness = Math.max(0.0, state.wetness - 0.006 * safeDt);
      }

      state.isWet = state.wetness > 0.12;

      // -----------------------------------------------------------------------
      // Temperature-Based Stamina Drain (4x Base Endurance = 2x Longer Than Before) & Eating Recovery
      // -----------------------------------------------------------------------
      let drainPerSec = 0.0;
      const coldSeverity = clamp((3.5 - state.feltTempC) / 8.5, 0.0, 1.8);
      const exposedToWeather = !inShelter || inWater;

      // Continuous temperature-dependent stamina drain everywhere (halved so stamina lasts 2x longer)
      const coldGap = clamp(26.0 - state.feltTempC, 0.0, 44.0);
      const sitEase = state.isSitting ? 0.80 : 1.0;
      drainPerSec -= (0.035 + Math.pow(coldGap / 18.0, 1.35) * 0.24) * sitEase;

      if (exposedToWeather && state.isCold && state.isWet) {
        // Accelerated cold + wet hypothermia drain outdoors or in water
        drainPerSec -= (0.28 + coldSeverity * 0.48) * (0.55 + state.wetness * 0.65);
      } else if (exposedToWeather && state.isCold && state.feltTempC < 0.5) {
        drainPerSec -= clamp((0.5 - state.feltTempC) * 0.032, 0.0, 0.35);
      }

      if (!bikeSys.state.riding && !state.isEating && !state.isSitting) {
        if (porter.state.isSprinting) {
          drainPerSec -= 0.42;
        } else if (porter.state.isMoving) {
          drainPerSec -= porter.state.surfaceType === 'water' ? 0.22 : 0.14;
        }
        if (wasGroundedPrev && !porter.state.grounded && porter.state.vel.y > 3.5) {
          state.stamina = Math.max(0, state.stamina - 0.125);
        }
        wasGroundedPrev = porter.state.grounded;
      } else {
        wasGroundedPrev = true;
      }

      let delta = drainPerSec * 0.5;

      // Eating restores stamina cleanly over the 2.4s meal animation
      if (state.isEating) {
        delta += 26.0;
      }

      state.staminaDeltaPerSec = delta;
      state.stamina = clamp(state.stamina + delta * safeDt, 0.0, state.maxStamina);

      if (state.stamina <= 0.0 && !state.isDead) {
        state.stamina = 0.0;
        state.isDead = true;
        state.deathReason = (state.isCold && state.isWet)
          ? 'Hypothermia & Stamina Collapse (Cold + Wet)'
          : (state.isCold ? 'Severe Freezing Exposure' : 'Complete Exhaustion');
        if (bikeSys.state.riding) {
          bikeSys.dismount(porter, terrainSys, landmarkSys);
        }
        porter.die();
      }
    }

    // Sync Porter visual state
    porter.state.wetness = state.wetness;
    porter.state.stamina = state.stamina;
    porter.state.shiverFactor = (!state.isDead && state.isCold)
      ? clamp((3.5 - state.feltTempC) / 10.0 + (state.isWet ? 0.35 : 0.0), 0.0, 1.0)
      : 0.0;

    // Update enemy ghosts (cannot enter houses/buildings/tent)
    getOrInitEnemySys().update(safeDt, pPos, shelter, inTent, isPlaying, state.isDead);
    state.enemiesNeutralized = getOrInitEnemySys().getNeutralizedCount();

    // Whole-body water dripping FX
    updateWholeBodyDrips(safeDt, inShelter);

    // -------------------------------------------------------------------------
    // Tent Print Laser (paid Console fabrication replaced free auto-refill)
    // -------------------------------------------------------------------------
    if (tentState.active && tentState.printing && isPlaying && !state.isDead) {
      porter.getArmEmitterWorldPos(_emitterPos);
      const tgtX = tentState.x + Math.sin(nowSec * 9.0) * 0.95;
      const tgtY = tentState.y + tentState.printProgress * TENT_HEIGHT;
      const tgtZ = tentState.z + Math.cos(nowSec * 9.0) * 0.95;
      _laserEndPos.set(tgtX, tgtY, tgtZ);
      porter.setArmLaserTarget(_laserEndPos, true);
      setLaserBeamEndpoints(_emitterPos.x, _emitterPos.y, _emitterPos.z, tgtX, tgtY, tgtZ, nowSec);
      if (Math.random() < safeDt * 18.0) {
        emitParticle(tgtX, tgtY, tgtZ, (Math.random() - 0.5) * 1.1, 0.8 + Math.random(), (Math.random() - 0.5) * 1.1, 0.45, 0, 1.0);
      }
    } else {
      if (state.tentRefilling || !tentState.printing) {
        if (state.tentRefilling || (porter.state.laserPrintActive && !bikeSys.state.printing)) {
          porter.setArmLaserTarget(null, false);
        }
        state.tentRefilling = false;
        state.tentRefillProgress = 0.0;
        survLaserGroup.visible = false;
      }
    }

    // -------------------------------------------------------------------------
    // Solar Plasma Energy Recharge (full speed outdoors in daylight; 1/10 indoors or night; 2x faster at night near fire)
    // -------------------------------------------------------------------------
    const inDaylight = ATMO_UNIFORMS.uNightFactor.value < 0.45;
    const solarFull = !inShelter && inDaylight;
    const chargeAllowed = !state.isDead && isPlaying;
    state.plasmaRecharging = chargeAllowed && state.plasmaEnergy < state.maxPlasmaEnergy - 0.05;
    if (chargeAllowed && state.plasmaEnergy < state.maxPlasmaEnergy) {
      const sunStrength = clamp((1.0 - ATMO_UNIFORMS.uNightFactor.value * 1.4) * mix(1.0, 0.45, wx.cloudCoverage), 0.30, 1.0);
      const nightRate = state.nearAnyFire ? 2.4 : 1.2;
      const rechargeRate = solarFull
        ? (12.0 * sunStrength)
        : (inDaylight ? (12.0 * sunStrength * 0.1) : nightRate);
      state.plasmaEnergy = Math.min(state.maxPlasmaEnergy, state.plasmaEnergy + rechargeRate * safeDt);
    }

    // -------------------------------------------------------------------------
    // Crosshair Aim (Always Active On Foot) & Fast 26 m/s Plasma Projectiles
    // -------------------------------------------------------------------------
    if (plasmaShotState.cooldown > 0) {
      plasmaShotState.cooldown = Math.max(0, plasmaShotState.cooldown - safeDt);
    }

    if (isPlaying && !state.isDead && !bikeSys.state.riding && !state.isEating && !state.tentRefilling && !tentState.printing) {
      computeCrosshairAim(camera);
      porter.setArmAimTarget(state.aimWorldPos, true);
    } else {
      state.aimTargetPile = null;
      state.aimTargetGhost = null;
      porter.setArmAimTarget(null, false);
    }

    let leadingProj = null;
    for (let i = 0; i < MAX_PROJECTILES; i++) {
      const proj = plasmaProjectiles[i];
      if (!proj.active) continue;

      const prevX = proj.pos.x;
      const prevY = proj.pos.y;
      const prevZ = proj.pos.z;
      _segPrevPos.set(prevX, prevY, prevZ);
      proj.age += safeDt;
      const stepDist = PLASMA_SPEED * safeDt;
      proj.pos.addScaledVector(proj.vel, safeDt);
      proj.dist += stepDist;
      proj.mesh.position.copy(proj.pos);

      if (Math.random() < safeDt * 42.0) {
        emitParticle(
          proj.pos.x + (Math.random() - 0.5) * 0.08,
          proj.pos.y + (Math.random() - 0.5) * 0.08,
          proj.pos.z + (Math.random() - 0.5) * 0.08,
          (Math.random() - 0.5) * 0.4,
          0.2 + Math.random() * 0.4,
          (Math.random() - 0.5) * 0.4,
          0.22,
          0,
          0.65
        );
      }

      // Segment collision against building walls/roofs/closed doors, then floating shadow ghosts
      const stepDx = proj.pos.x - prevX;
      const stepDy = proj.pos.y - prevY;
      const stepDz = proj.pos.z - prevZ;
      const stepLen = Math.hypot(stepDx, stepDy, stepDz) || 1.0;
      const wallHit = (landmarkSys && landmarkSys.raycastBuildings)
        ? landmarkSys.raycastBuildings(prevX, prevY, prevZ, stepDx / stepLen, stepDy / stepLen, stepDz / stepLen, stepLen + 0.04)
        : null;
      const ghostHit = getOrInitEnemySys().checkSegmentHit(_segPrevPos, proj.pos);
      if (wallHit && (!ghostHit || wallHit.dist <= Math.hypot(ghostHit.hitX - prevX, ghostHit.hitY - prevY, ghostHit.hitZ - prevZ))) {
        proj.pos.set(wallHit.x, wallHit.y, wallHit.z);
        proj.active = false;
        proj.mesh.visible = false;
        resolvePlasmaImpact(proj.pos);
        continue;
      }
      if (ghostHit) {
        proj.pos.set(ghostHit.hitX, ghostHit.hitY, ghostHit.hitZ);
        proj.active = false;
        proj.mesh.visible = false;
        resolvePlasmaImpact(proj.pos, null, ghostHit.ghost, proj.vel);
        continue;
      }

      const segDx = proj.pos.x - prevX;
      const segDy = proj.pos.y - prevY;
      const segDz = proj.pos.z - prevZ;
      const segLenSq = segDx * segDx + segDy * segDy + segDz * segDz;
      let hitPile = null;
      for (const p of firePiles) {
        let tProj = 1.0;
        if (segLenSq > 1e-6) {
          tProj = clamp(((p.x - prevX) * segDx + ((p.y + 0.25) - prevY) * segDy + (p.z - prevZ) * segDz) / segLenSq, 0.0, 1.0);
        }
        const cx = prevX + segDx * tProj;
        const cy = prevY + segDy * tProj;
        const cz = prevZ + segDz * tProj;
        const dXZ = Math.hypot(p.x - cx, p.z - cz);
        if (dXZ <= 0.98 && Math.abs((p.y + 0.25) - cy) <= 0.98) {
          proj.pos.set(cx, cy, cz);
          hitPile = p;
          break;
        }
      }

      const midX = 0.5 * (prevX + proj.pos.x);
      const midY = 0.5 * (prevY + proj.pos.y);
      const midZ = 0.5 * (prevZ + proj.pos.z);
      const midSurf = getSurfaceHeightAt(midX, midY + 0.3, midZ);
      const surf = getSurfaceHeightAt(proj.pos.x, proj.pos.y + 0.3, proj.pos.z);
      const hitGround = midY <= midSurf.y + 0.12 || proj.pos.y <= surf.y + 0.12;
      const expired = proj.dist >= proj.maxDist || proj.age >= 250.0;

      if (hitPile || hitGround || expired) {
        if (hitGround) proj.pos.y = surf.y;
        proj.active = false;
        proj.mesh.visible = false;
        resolvePlasmaImpact(proj.pos, hitPile);
      } else if (!leadingProj) {
        leadingProj = proj;
      }
    }

    plasmaShotState.impactFlashAge += safeDt;
    if (leadingProj) {
      plasmaLight.position.copy(leadingProj.pos);
      plasmaLight.intensity = 6.5;
    } else if (plasmaShotState.impactFlashAge < 0.24) {
      const f = 1.0 - plasmaShotState.impactFlashAge / 0.24;
      plasmaLight.position.copy(plasmaShotState.impactFlashPos);
      plasmaLight.intensity = 7.5 * f;
    } else {
      plasmaLight.intensity = 0.0;
    }

    // Update spark / steam particles
    let anySpark = false;
    for (let i = 0; i < SPARK_COUNT; i++) {
      const s = sparks[i];
      if (!s.alive) {
        sparkAttr[i * 4] = 0.0;
        continue;
      }
      s.age += safeDt;
      if (s.age >= s.life) {
        s.alive = false;
        sparkAttr[i * 4] = 0.0;
        continue;
      }
      anySpark = true;
      const u = s.age / s.life;
      if (s.kind === 0) s.vy -= 9.0 * safeDt;
      s.x += s.vx * safeDt;
      s.y += s.vy * safeDt;
      s.z += s.vz * safeDt;
      _dummy.position.set(s.x, s.y, s.z);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      sparkMesh.setMatrixAt(i, _dummy.matrix);
      sparkAttr[i * 4] = (1.0 - u) * (s.kind === 2 ? 0.55 : 0.95);
      sparkAttr[i * 4 + 1] = s.kind;
      sparkAttr[i * 4 + 2] = s.scale * (s.kind === 2 ? (1.0 + u * 2.2) : (1.0 - u * 0.4));
    }
    sparkMesh.visible = anySpark;
    if (anySpark) {
      sparkMesh.instanceMatrix.needsUpdate = true;
      sparkAttrBuf.needsUpdate = true;
    }
  }

  function clear() {
    for (const key of Array.from(resourceCells.keys())) disposeResourceCell(key);
    for (const n of starterNodes) {
      if (n.mesh && n.mesh.parent) n.mesh.parent.remove(n.mesh);
    }
    starterNodes.length = 0;
    for (const cd of chiralDrops) {
      if (cd.mesh && cd.mesh.parent) cd.mesh.parent.remove(cd.mesh);
    }
    chiralDrops.length = 0;
    starterCellKey = '';
    lastNodeCellX = 1e9;
    lastNodeCellZ = 1e9;

    for (const p of firePiles) {
      if (p.mesh && p.mesh.parent) p.mesh.parent.remove(p.mesh);
    }
    firePiles.length = 0;
    for (const f of groundFoodItems) {
      disposeGroundFoodItem(f);
    }
    groundFoodItems.length = 0;
    for (const pl of fireLights) pl.intensity = 0.0;
    for (const proj of plasmaProjectiles) {
      proj.active = false;
      proj.mesh.visible = false;
    }
    plasmaLight.intensity = 0.0;
    tentState.active = false;
    tentState.printing = false;
    tentRoot.visible = false;
    survLaserRig.hide();
    bikeChargeLaserRig.hide();
    state.hasActiveTent = false;
    state.chiralEssence = 0;
    state.inventory.wood = 0;
    state.inventory.grass = 0;
    state.inventory.rawMeat = MAX_STARTING_RAW_MEAT;
    state.inventory.cookedMeat = 0;
    selectHeldItem('none');
    if (enemySys) enemySys.clear(true);
    state.enemiesNeutralized = 0;
    respawn();
  }

  function prewarmShaders(renderer, camera) {
    if (!renderer || !camera) return;
    const eSys = getOrInitEnemySys();
    const prevTent = tentRoot.visible;
    const prevSpark = sparkMesh.visible;
    const prevProj = plasmaProjectiles[0] ? plasmaProjectiles[0].mesh.visible : false;
    const prevLaser = survLaserGroup.visible;

    tentRoot.visible = true;
    sparkMesh.visible = true;
    if (plasmaProjectiles[0]) plasmaProjectiles[0].mesh.visible = true;
    survLaserGroup.visible = true;

    eSys.prewarmMaterials(() => {
      scene.updateMatrixWorld();
      renderer.compile(scene, camera);
    });

    tentRoot.visible = prevTent;
    sparkMesh.visible = prevSpark;
    if (plasmaProjectiles[0]) plasmaProjectiles[0].mesh.visible = prevProj;
    survLaserGroup.visible = prevLaser;
  }

  return {
    state,
    update,
    prewarmShaders,
    gatherNearby,
    getNearbyGatherNodes,
    setSelectedGatherNode,
    selectHeldItem,
    placeHeldItem,
    getNearbyPickupTargets,
    pickupGroundItem,
    shootPlasma,
    eatAtTable,
    takeDishFromTable,
    consumeCookedMeat,
    consumeInventoryDish,
    getInventoryTotal,
    printTent,
    fabricateConsoleTent,
    addChiralEssence,
    spendChiralEssence,
    updateBikeChargeLaser,
    tentChiralCost: TENT_CHIRAL_COST,
    bikeChiralCost: BIKE_CHIRAL_COST,
    getChiralEssence: () => state.chiralEssence,
    toggleSit,
    getNearestTentDoor,
    getNearbyTentTableActions,
    consumeTentDish,
    toggleTentDoor,
    getTentShelterBox,
    isPointInsideTent,
    clampTentCameraPos,
    respawn,
    clear,
    showStatus,
    plasmaSpeed: PLASMA_SPEED,
    plasmaShotCost: PLASMA_SHOT_COST,
    maxInventoryCapacity: MAX_INVENTORY_CAPACITY,
    maxRawMeat: MAX_RAW_MEAT,
    maxCookedMeat: MAX_COOKED_MEAT,
    cookDurationSec: COOK_DURATION_SEC,
    cookRadius: COOK_RADIUS,
    getGroundFoodItems: () => groundFoodItems,
    setMobileMode: (v) => getOrInitEnemySys().setMobileMode(v),
    getEnemies: () => getOrInitEnemySys().getEnemiesSummary(porter.state.pos.x, porter.state.pos.z),
    spawnGhostAt: (x, z, variant = null) => getOrInitEnemySys().spawnGhostAt(x, z, variant),
    getEnemySprayProjectiles: () => getOrInitEnemySys().getSprayProjectiles(),
    getTentState: () => (tentState.active ? {
      x: Number(tentState.x.toFixed(2)),
      y: Number(tentState.y.toFixed(2)),
      z: Number(tentState.z.toFixed(2)),
      yaw: Number(tentState.yaw.toFixed(3)),
      halfW: TENT_HALF_W,
      halfL: TENT_HALF_L,
      height: TENT_HEIGHT,
      tableX: Number((tentState.x + TENT_TABLE_X * tentState.cosY + TENT_TABLE_Z * tentState.sinY).toFixed(2)),
      tableZ: Number((tentState.z - TENT_TABLE_X * tentState.sinY + TENT_TABLE_Z * tentState.cosY).toFixed(2)),
      dishesAvailable: 0,
      dishesTotal: 0,
      doorOpen: tentState.doorOpen,
      openProgress: Number(tentState.openProgress.toFixed(3)),
      printing: tentState.printing,
      printProgress: Number(tentState.printProgress.toFixed(3))
    } : null),
    getFirePiles: () => firePiles,
    getActiveProjectiles: () => plasmaProjectiles.filter((p) => p.active).map((p) => ({
      x: Number(p.pos.x.toFixed(2)),
      y: Number(p.pos.y.toFixed(2)),
      z: Number(p.pos.z.toFixed(2)),
      dist: Number(p.dist.toFixed(2)),
      speed: PLASMA_SPEED
    }))
  };
}
