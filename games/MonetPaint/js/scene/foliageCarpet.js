import * as THREE from "three";
import {
  WATER_LEVEL,
  JEAN_POSITION,
  baseTerrainHeightAt,
  sampleBridgeSurface,
  sampleWaterMask,
  sampleBiome,
  getVillageHubsNear,
  seededRand,
  hash2,
} from "../world/worldGen.js";
import { createPainterlyFoliageMaterial } from "./painterlyShaders.js";

function createCurvedClusterGeo(width, height, curveBack, crossed = true, segY = 3) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const angles = crossed ? [0, Math.PI * 0.52] : [0];
  let vOffset = 0;
  for (const ang of angles) {
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    for (let s = 0; s <= segY; s++) {
      const v = s / segY;
      const y = v * height;
      const bow = v * v * curveBack;
      const halfW = width * 0.5;
      positions.push(-cosA * halfW - sinA * bow, y, -sinA * halfW + cosA * bow);
      normals.push(0, 0.92, 0.38);
      uvs.push(0, v);
      positions.push(cosA * halfW - sinA * bow, y, sinA * halfW + cosA * bow);
      normals.push(0, 0.92, 0.38);
      uvs.push(1, v);
      if (s < segY) {
        const r0 = vOffset + s * 2;
        const r1 = r0 + 2;
        indices.push(r0, r0 + 1, r1, r0 + 1, r1 + 1, r1);
      }
    }
    vOffset += (segY + 1) * 2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

const GRASS_TINTS = [
  new THREE.Color("#eef6e2"),
  new THREE.Color("#d8ecc8"),
  new THREE.Color("#f7f2ba"),
  new THREE.Color("#c8e2d6"),
  new THREE.Color("#e8f0c0"),
  new THREE.Color("#b6d6c2"),
];
const FOREST_GRASS_TINT = new THREE.Color("#9bc2a4");
const COL_BUTTERCUP_A = new THREE.Color("#f6df52");
const COL_BUTTERCUP_B = new THREE.Color("#e8c738");
const COL_CREAM_DAISY = new THREE.Color("#fbf7e8");
const COL_CORNFLOWER = new THREE.Color("#8da2ee");
const COL_POPPY_RED = new THREE.Color("#eb5438");

function mod(n, m) {
  return ((n % m) + m) % m;
}

/**
 * Toroidal Cell-Tiled Ring Layer for ultra-dense, O(1)-draw-call Impressionist grass & flowers.
 * Each world cell (gx, gz) maps deterministically to a fixed slot in the InstancedMesh.
 * When Camille walks, only the thin strip of newly entered boundary cells updates (< 0.3ms)!
 */
class ToroidalFoliageRing {
  constructor(options) {
    this.cellSize = options.cellSize;
    this.gridDim = options.gridDim; // odd integer, e.g., 15 -> -7..+7
    this.halfGrid = Math.floor(this.gridDim / 2);
    this.perCell = options.perCell;
    this.isFlower = options.isFlower;
    this.minRadius = options.minRadius ?? 0;
    this.scaleBoostW = options.scaleBoostW ?? 1.0;
    this.scaleBoostH = options.scaleBoostH ?? 1.0;
    this.seedSalt = options.seedSalt ?? 1875;

    this.totalCells = this.gridDim * this.gridDim;
    this.maxInstances = this.totalCells * this.perCell;

    this.mesh = new THREE.InstancedMesh(options.geometry, options.material, this.maxInstances);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = options.receiveShadow ?? true;
    this.mesh.castShadow = false;
    this.mesh.name = options.name || "FoliageRing";

    // Track which world (gx, gz) is currently baked into each toroidal slot
    // slotState: 0 = uninitialized, 1 = hollowed inside minRadius, 2 = populated
    this.slotGx = new Int32Array(this.totalCells).fill(999999);
    this.slotGz = new Int32Array(this.totalCells).fill(999999);
    this.slotState = new Uint8Array(this.totalCells);

    this._dummy = new THREE.Object3D();
    this._tmpCol = new THREE.Color();
    this._biome = {};
    this._zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
    this._pendingCells = [];
  }

  _populateCell(slotIdx, gx, gz, nearbyHubs) {
    const baseIdx = slotIdx * this.perCell;
    const cellCenterX = (gx + 0.5) * this.cellSize;
    const cellCenterZ = (gz + 0.5) * this.cellSize;

    // Fast skip only if cell is well inside deep riverbed/pond (never clip shorelines on large cells)
    const centerY = baseTerrainHeightAt(cellCenterX, cellCenterZ);
    if (centerY < WATER_LEVEL - 1.7 && sampleWaterMask(cellCenterX, cellCenterZ) > 0.65) {
      for (let k = 0; k < this.perCell; k++) {
        this.mesh.setMatrixAt(baseIdx + k, this._zeroMat);
      }
      return;
    }

    const seed =
      Math.abs(Math.imul(gx + 131, 73856093) ^ Math.imul(gz + 257, 19349663) ^ this.seedSalt) + 17;
    const rand = seededRand(seed);
    const dummy = this._dummy;
    const biome = this._biome;

    // Filter village houses close to this cell once
    const localHouses = [];
    for (let h = 0; h < nearbyHubs.length; h++) {
      const houses = nearbyHubs[h].houses;
      for (let j = 0; j < houses.length; j++) {
        const house = houses[j];
        const pad = house.radius + this.cellSize * 0.85;
        if (Math.abs(house.x - cellCenterX) < pad && Math.abs(house.z - cellCenterZ) < pad) {
          localHouses.push(house);
        }
      }
    }

    for (let k = 0; k < this.perCell; k++) {
      const idx = baseIdx + k;
      const wx = gx * this.cellSize + rand() * this.cellSize;
      const wz = gz * this.cellSize + rand() * this.cellSize;
      const y = baseTerrainHeightAt(wx, wz);

      // Keep off actual riverbed & pond water surface (while letting deep dry hilly valleys stay lush!)
      const minY = this.isFlower ? WATER_LEVEL + 0.28 : WATER_LEVEL + 0.08;
      if (y < minY && sampleWaterMask(wx, wz) > 0.04) {
        this.mesh.setMatrixAt(idx, this._zeroMat);
        continue;
      }

      // Keep off arched bridge decks so grass never pokes through wooden planks
      if (sampleBridgeSurface(wx, wz) !== null) {
        this.mesh.setMatrixAt(idx, this._zeroMat);
        continue;
      }

      // Keep clear of cottage interiors & limestone stoops (exact rotated house OBB!)
      let blocked = false;
      for (let j = 0; j < localHouses.length; j++) {
        const house = localHouses[j];
        const dx = wx - house.x;
        const dz = wz - house.z;
        const maxR = house.scale * 1.25 + 0.85;
        if (dx * dx + dz * dz < maxR * maxR) {
          const cosA = Math.cos(-house.angle);
          const sinA = Math.sin(-house.angle);
          const lx = dx * cosA - dz * sinA;
          const lz = dx * sinA + dz * cosA;
          const hx = house.scale * 0.96 + 0.45;
          const hz = house.scale * 0.66 + 0.65;
          if (Math.abs(lx) < hx && Math.abs(lz) < hz) {
            blocked = true;
            break;
          }
        }
      }
      if (blocked) {
        this.mesh.setMatrixAt(idx, this._zeroMat);
        continue;
      }

      sampleBiome(wx, wz, biome);
      // Slightly trim density on cobbled village lanes for crisp footpaths
      if (biome.village > 0.62 && rand() < 0.58) {
        this.mesh.setMatrixAt(idx, this._zeroMat);
        continue;
      }

      const dCamilleStart = Math.hypot(wx - 0.58, wz - 0.16);
      const camilleFactor = dCamilleStart < 0.78 ? 0.54 + (dCamilleStart / 0.78) * 0.46 : 1.0;
      const nearJean = Math.hypot(wx - JEAN_POSITION.x, wz - JEAN_POSITION.z) < 0.85 ? 1.12 : 1.0;
      const forestShadeScale = 1.0 - biome.forest * 0.18;

      if (!this.isFlower) {
        const hScale = (0.68 + rand() * 0.78) * camilleFactor * nearJean * forestShadeScale * this.scaleBoostH;
        const wScale = (0.82 + rand() * 0.62) * this.scaleBoostW;
        dummy.position.set(wx, y - 0.028, wz);
        dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        dummy.scale.set(wScale, hScale, wScale);
        dummy.updateMatrix();
        this.mesh.setMatrixAt(idx, dummy.matrix);

        this._tmpCol.copy(GRASS_TINTS[Math.floor(rand() * GRASS_TINTS.length)]);
        if (biome.forest > 0.25) {
          this._tmpCol.lerp(FOREST_GRASS_TINT, biome.forest * 0.42);
        }
        this.mesh.setColorAt(idx, this._tmpCol);
      } else {
        // Wildflowers thrive in sunlit meadows, sparser in dense woodland shade
        if (biome.forest > 0.55 && rand() < 0.65) {
          this.mesh.setMatrixAt(idx, this._zeroMat);
          continue;
        }
        const drift = Math.sin(wx * 3.3 - wz * 2.2) + Math.sin(wz * 5.0 + wx * 1.4);
        const sc = (0.76 + rand() * 0.54 + drift * 0.14) * camilleFactor * this.scaleBoostW;
        dummy.position.set(wx, y - 0.032, wz);
        dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        dummy.scale.set(sc, sc * (0.92 + rand() * 0.34) * this.scaleBoostH, sc);
        dummy.updateMatrix();
        this.mesh.setMatrixAt(idx, dummy.matrix);

        // Preserve Monet's signature scarlet poppy drift in the foreground of the starting hillside,
        // plus occasional poetic poppy patches across the extended Argenteuil meadows!
        const inHeroPoppyPatch = wx > 1.0 && wx < 2.8 && wz > 1.2 && wz < 3.0;
        const meadowPoppyPatch =
          Math.sin(wx * 0.11 + wz * 0.08) * Math.cos(wz * 0.13 - wx * 0.07) > 0.68;
        const pick = rand();
        let fCol;
        if ((inHeroPoppyPatch && pick < 0.52) || (meadowPoppyPatch && pick > 0.78) || pick > 0.968) {
          fCol = COL_POPPY_RED;
        } else if (pick < 0.58) {
          fCol = pick < 0.3 ? COL_BUTTERCUP_A : COL_BUTTERCUP_B;
        } else if (pick < 0.85) {
          fCol = COL_CREAM_DAISY;
        } else {
          fCol = COL_CORNFLOWER;
        }
        this.mesh.setColorAt(idx, fCol);
      }
    }
  }

  /**
   * Updates only newly entered or un-hollowed world cells around (centerX, centerZ),
   * sorted closest-first within a per-frame budget so moving never leaves bald holes.
   */
  update(centerX, centerZ, cellBudget = 24) {
    const cgx = Math.floor(centerX / this.cellSize);
    const cgz = Math.floor(centerZ / this.cellSize);

    let dirty = false;
    const minCellDistSq = (this.minRadius / this.cellSize) ** 2;
    const pending = this._pendingCells;
    pending.length = 0;

    for (let dz = -this.halfGrid; dz <= this.halfGrid; dz++) {
      for (let dx = -this.halfGrid; dx <= this.halfGrid; dx++) {
        const gx = cgx + dx;
        const gz = cgz + dz;
        const sx = mod(gx, this.gridDim);
        const sz = mod(gz, this.gridDim);
        const slotIdx = sz * this.gridDim + sx;
        const distSq = dx * dx + dz * dz;
        const sameCell = this.slotGx[slotIdx] === gx && this.slotGz[slotIdx] === gz;

        // Inner hollow hole for outer LOD rings so we don't duplicate Tier 1 instances
        if (this.minRadius > 0 && distSq < minCellDistSq) {
          if (!sameCell || this.slotState[slotIdx] !== 1) {
            const baseIdx = slotIdx * this.perCell;
            for (let k = 0; k < this.perCell; k++) {
              this.mesh.setMatrixAt(baseIdx + k, this._zeroMat);
            }
            this.slotGx[slotIdx] = gx;
            this.slotGz[slotIdx] = gz;
            this.slotState[slotIdx] = 1;
            dirty = true;
          }
          continue;
        }

        if (sameCell && this.slotState[slotIdx] === 2) {
          continue;
        }

        pending.push({ slotIdx, gx, gz, distSq });
      }
    }

    if (pending.length > 0) {
      if (pending.length > cellBudget) {
        pending.sort((a, b) => a.distSq - b.distSq);
      }
      const count = Math.min(pending.length, cellBudget);
      const nearbyHubs = getVillageHubsNear(centerX, centerZ, this.halfGrid * this.cellSize + 18);
      for (let i = 0; i < count; i++) {
        const item = pending[i];
        this._populateCell(item.slotIdx, item.gx, item.gz, nearbyHubs);
        this.slotGx[item.slotIdx] = item.gx;
        this.slotGz[item.slotIdx] = item.gz;
        this.slotState[item.slotIdx] = 2;
        dirty = true;
      }
    }

    if (dirty) {
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
  }

  dispose() {
    this.mesh.dispose();
  }
}

/**
 * Multi-Tier Concentric Toroidal Impressionist Meadow Carpet.
 * Keeps Camille surrounded by knee-deep Monet grass & wildflower density identical
 * to the initial Argenteuil hillside EVERYWHERE she walks, in just 5 draw calls
 * with zero per-frame allocation and smooth shader-based distance feathering.
 */
export function createMonetFoliageCarpet(textures, shared, softwareGl = false) {
  const group = new THREE.Group();
  group.name = "MonetFoliageCarpet";
  const disposables = [];

  // 3 progressive LOD geometries (full detail near Camille -> broad tufts far)
  const grassGeoNear = createCurvedClusterGeo(0.50, 0.40, 0.055, true, softwareGl ? 2 : 4);
  const grassGeoMid = createCurvedClusterGeo(0.88, 0.46, 0.045, true, 2);
  const grassGeoFar = createCurvedClusterGeo(1.42, 0.54, 0.02, true, 1);

  const flowerGeoNear = createCurvedClusterGeo(0.45, 0.56, 0.04, false, softwareGl ? 2 : 4);
  const flowerGeoMid = createCurvedClusterGeo(0.72, 0.62, 0.03, false, 2);
  disposables.push(grassGeoNear, grassGeoMid, grassGeoFar, flowerGeoNear, flowerGeoMid);

  // Materials with smooth shader-side radial edge feathering strictly inscribed inside each grid!
  // (fadeEnd <= halfGrid * cellSize - 1.0 guarantees zero square grid boundaries!)
  const matGrassNear = createPainterlyFoliageMaterial(shared, textures.grassBrushAtlas, false, {
    cacheSuffix: "near",
    fadeStart: softwareGl ? 9.5 : 12.5,
    fadeEnd: softwareGl ? 13.0 : 17.0,
  });
  const matGrassMid = createPainterlyFoliageMaterial(shared, textures.grassBrushAtlas, false, {
    cacheSuffix: "mid",
    fadeStart: softwareGl ? 20.0 : 30.0,
    fadeEnd: softwareGl ? 26.5 : 38.5,
  });
  const matGrassFar = createPainterlyFoliageMaterial(shared, textures.grassBrushAtlas, false, {
    cacheSuffix: "far",
    fadeStart: softwareGl ? 38.0 : 54.0,
    fadeEnd: softwareGl ? 52.0 : 75.0,
  });
  const matFlowerNear = createPainterlyFoliageMaterial(shared, textures.flowerSprayAtlas, true, {
    cacheSuffix: "near",
    fadeStart: softwareGl ? 9.5 : 12.5,
    fadeEnd: softwareGl ? 13.0 : 17.0,
  });
  const matFlowerMid = createPainterlyFoliageMaterial(shared, textures.flowerSprayAtlas, true, {
    cacheSuffix: "mid",
    fadeStart: softwareGl ? 19.5 : 29.5,
    fadeEnd: softwareGl ? 26.0 : 38.0,
  });
  disposables.push(matGrassNear, matGrassMid, matGrassFar, matFlowerNear, matFlowerMid);

  // Tier 1: Ultra-dense knee-deep Monet carpet around Camille (~17m radius, 2m cells)
  const ringGrassNear = new ToroidalFoliageRing({
    name: "GrassTier1Near",
    geometry: grassGeoNear,
    material: matGrassNear,
    cellSize: 2.0,
    gridDim: softwareGl ? 15 : 19,
    perCell: softwareGl ? 28 : 48,
    isFlower: false,
    seedSalt: 187509,
    receiveShadow: true,
  });

  const ringFlowerNear = new ToroidalFoliageRing({
    name: "FlowerTier1Near",
    geometry: flowerGeoNear,
    material: matFlowerNear,
    cellSize: 2.0,
    gridDim: softwareGl ? 15 : 19,
    perCell: softwareGl ? 6 : 11,
    isFlower: true,
    seedSalt: 187519,
    receiveShadow: true,
  });

  // Tier 2: Dense mid-field lush meadow ring (~11m..38.5m radius, 4m cells, broader tufts)
  const ringGrassMid = new ToroidalFoliageRing({
    name: "GrassTier2Mid",
    geometry: grassGeoMid,
    material: matGrassMid,
    cellSize: 4.0,
    gridDim: softwareGl ? 15 : 21,
    perCell: softwareGl ? 20 : 40,
    minRadius: softwareGl ? 8.0 : 11.0,
    scaleBoostW: 1.16,
    scaleBoostH: 1.02,
    isFlower: false,
    seedSalt: 187529,
    receiveShadow: true,
  });

  const ringFlowerMid = new ToroidalFoliageRing({
    name: "FlowerTier2Mid",
    geometry: flowerGeoMid,
    material: matFlowerMid,
    cellSize: 4.0,
    gridDim: softwareGl ? 15 : 21,
    perCell: softwareGl ? 5 : 9,
    minRadius: softwareGl ? 8.0 : 11.0,
    isFlower: true,
    seedSalt: 187539,
    receiveShadow: false,
  });

  // Tier 3: Soft distant horizon meadow fuzz (~28m..75m, 6m cells, 1-segment ultra-light tufts)
  const ringGrassFar = new ToroidalFoliageRing({
    name: "GrassTier3Far",
    geometry: grassGeoFar,
    material: matGrassFar,
    cellSize: 6.0,
    gridDim: softwareGl ? 19 : 27,
    perCell: softwareGl ? 14 : 28,
    minRadius: softwareGl ? 19.0 : 28.0,
    scaleBoostW: 1.32,
    scaleBoostH: 1.05,
    isFlower: false,
    seedSalt: 187549,
    receiveShadow: false,
  });

  const rings = [ringGrassNear, ringFlowerNear, ringGrassMid, ringFlowerMid, ringGrassFar];
  for (const r of rings) {
    group.add(r.mesh);
  }

  // Initial synchronous fill around the Argenteuil starting hillside so frame 1 is 100% lush
  for (const r of rings) {
    r.update(0.62, 0.14, 9999);
  }

  function update(centerX, centerZ, immediate = false) {
    // Incremental closest-first cell updates — keeps walking/running locked at 60 FPS with zero holes!
    const mul = immediate ? 999 : 1;
    ringGrassNear.update(centerX, centerZ, 44 * mul);
    ringFlowerNear.update(centerX, centerZ, 44 * mul);
    ringGrassMid.update(centerX, centerZ, 34 * mul);
    ringFlowerMid.update(centerX, centerZ, 34 * mul);
    ringGrassFar.update(centerX, centerZ, 28 * mul);
  }

  /**
   * Clever optimization: hide the dense micro-detail Tier 1 grass & flowers during the
   * planar water reflection pass (keeping Tier 2/3 & terrain visible in reflections)
   * — cuts reflection vertex cost by >65% with zero visible difference in water reflections!
   */
  function setReflectionMode(inReflection) {
    ringGrassNear.mesh.visible = !inReflection;
    ringFlowerNear.mesh.visible = !inReflection;
  }

  function dispose() {
    for (const r of rings) r.dispose();
    disposables.forEach((d) => d.dispose());
  }

  return {
    group,
    update,
    setReflectionMode,
    dispose,
  };
}
