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
import {
  getWorldSeed,
  sampleWorld,
  sampleCaveState,
  findSpawnPosition
} from './world.js';

const ENEMY_CELL_SIZE = 160.0;
const MAX_ACTIVE_RIGS = 14;
const DETECT_RADIUS = 20.0;
const LOSE_AGGRO_RADIUS = 32.0;
const CHASE_SPEED = 4.05;
const PATROL_SPEED = 1.15;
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

  // Shared geometries so all pooled ghost rigs batch with minimal GPU memory
  const headGeo = new THREE.SphereGeometry(0.16, 10, 8);
  const torsoGeo = new THREE.CylinderGeometry(0.21, 0.10, 0.72, 10);
  const shroudGeo = new THREE.CylinderGeometry(0.28, 0.15, 0.86, 10);
  const upperArmGeo = new THREE.CylinderGeometry(0.048, 0.034, 0.40, 7);
  const forearmGeo = new THREE.CylinderGeometry(0.032, 0.022, 0.38, 7);
  const clawGeo = new THREE.ConeGeometry(0.012, 0.14, 5);
  const tendrilGeo = new THREE.BoxGeometry(0.065, 0.58, 0.032);
  const legWispGeo = new THREE.CylinderGeometry(0.045, 0.014, 0.62, 6);
  const cordGeos = Array.from({ length: CORD_SEGS }, (_, k) => {
    const rBot = mix(0.036, 0.012, k / CORD_SEGS);
    const rTop = mix(0.036, 0.012, (k + 1) / CORD_SEGS);
    return new THREE.CylinderGeometry(rTop, rBot, CORD_SEG_LEN + 0.08, 6);
  });

  // Base materials (bodyMat is cloned once per pooled rig for independent hit flashes & death fade)
  const baseBodyMat = new THREE.MeshStandardMaterial({
    color: 0x050508,
    roughness: 0.30,
    metalness: 0.22,
    emissive: 0x08070d,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.98
  });
  const baseShroudMat = new THREE.MeshBasicMaterial({
    color: 0x07080e,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const cordMats = Array.from({ length: CORD_SEGS }, (_, k) => {
    const fade = k >= CORD_SEGS - 3 ? mix(0.75, 0.16, (k - (CORD_SEGS - 4)) / 3) : 0.88;
    return new THREE.MeshBasicMaterial({
      color: 0x06070b,
      transparent: true,
      opacity: fade,
      depthWrite: false
    });
  });

  function createGhostRig() {
    const grp = new THREE.Group();
    grp.rotation.order = 'YXZ';
    grp.visible = false;
    rootGroup.add(grp);

    const bodyMat = baseBodyMat.clone();
    const shroudMat = baseShroudMat.clone();

    const bodyGroup = new THREE.Group();
    grp.add(bodyGroup);

    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.y = 0.04;
    torso.castShadow = true;
    bodyGroup.add(torso);

    const shroud = new THREE.Mesh(shroudGeo, shroudMat);
    shroud.position.y = -0.04;
    bodyGroup.add(shroud);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.44, 0.04);
    bodyGroup.add(headPivot);

    const head = new THREE.Mesh(headGeo, bodyMat);
    head.scale.set(0.92, 1.24, 0.98);
    head.position.y = 0.12;
    head.castShadow = true;
    headPivot.add(head);

    // Floating tar tendrils & withered hovering legs
    const tendrils = [];
    for (let t = 0; t < 6; t++) {
      const ang = (t / 6) * Math.PI * 2;
      const piv = new THREE.Group();
      piv.position.set(Math.cos(ang) * 0.14, -0.22, Math.sin(ang) * 0.12);
      const strip = new THREE.Mesh(tendrilGeo, bodyMat);
      strip.position.y = -0.29;
      piv.add(strip);
      bodyGroup.add(piv);
      tendrils.push(piv);
    }

    const legs = [];
    for (const side of [-1, 1]) {
      const legPiv = new THREE.Group();
      legPiv.position.set(side * 0.10, -0.28, -0.02);
      const legMesh = new THREE.Mesh(legWispGeo, bodyMat);
      legMesh.position.y = -0.31;
      legPiv.add(legMesh);
      bodyGroup.add(legPiv);
      legs.push(legPiv);
    }

    // Articulated arms with elongated claws
    const arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.23, 0.30, 0.02);
      bodyGroup.add(shoulder);

      const uArm = new THREE.Mesh(upperArmGeo, bodyMat);
      uArm.position.y = -0.20;
      uArm.castShadow = true;
      shoulder.add(uArm);

      const elbow = new THREE.Group();
      elbow.position.y = -0.39;
      shoulder.add(elbow);

      const fArm = new THREE.Mesh(forearmGeo, bodyMat);
      fArm.position.y = -0.19;
      fArm.castShadow = true;
      elbow.add(fArm);

      for (const cx of [-0.016, 0, 0.016]) {
        const claw = new THREE.Mesh(clawGeo, bodyMat);
        claw.position.set(cx, -0.43, 0.01);
        claw.rotation.x = Math.PI;
        elbow.add(claw);
      }
      arms.push({ side, shoulder, elbow });
    }

    // Umbilical sky cord anchored at upper back & waving ~32m upward into the sky
    const cordMount = new THREE.Group();
    cordMount.position.set(0, 0.24, -0.12);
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

  const rigPool = Array.from({ length: MAX_ACTIVE_RIGS }, () => createGhostRig());
  const enemyCells = new Map();
  const deadGhostIds = new Set();
  const manualGhosts = [];

  let activeSeedInt = seedFromString(getWorldSeed());
  let lastCellX = 1e9;
  let lastCellZ = 1e9;
  let timeSec = 0.0;
  let enemiesNeutralized = 0;
  let nearestAlertId = null;

  function canSpawnAt(x, z, sp) {
    if (Math.hypot(x - sp.x, z - sp.z) < 34.0) return false;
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

  function createGhostRecord(id, wx, wz, phase) {
    sampleWorld(wx, wz, _sampleTmp);
    const groundY = _sampleTmp.height;
    return {
      id,
      homeX: wx,
      homeZ: wz,
      x: wx,
      y: groundY + 2.15,
      z: wz,
      groundY,
      vx: 0,
      vz: 0,
      yaw: (phase * 1.7) % (Math.PI * 2),
      hp: GHOST_MAX_HP,
      maxHp: GHOST_MAX_HP,
      dead: deadGhostIds.has(id),
      state: deadGhostIds.has(id) ? 'dying' : 'idle',
      aggroed: false,
      phase,
      alertTimer: 0.0,
      windupTimer: 0.0,
      attackCooldown: 0.0,
      hitFlashTimer: 0.0,
      deathTimer: 0.0,
      shelteredStallTimer: 0.0,
      attackCount: 0,
      lastHeadPitch: 0,
      lastArmSpread: 0,
      lastCordSway: 0,
      rig: null
    };
  }

  function buildEnemyCell(cx, cz) {
    const key = `${cx},${cz}`;
    if (enemyCells.has(key)) return;
    const sp = findSpawnPosition();
    const list = [];
    const ox = cx * ENEMY_CELL_SIZE;
    const oz = cz * ENEMY_CELL_SIZE;

    // Guarantee at least one encounterable ghost in the outer approach around origin (46m..92m away)
    if (cx === 0 && cz === 0) {
      for (let k = 0; k < 10; k++) {
        const ang = hash2i(k, 17, activeSeedInt + 911) * Math.PI * 2;
        const dist = 48.0 + hash2i(19, k, activeSeedInt + 919) * 42.0;
        const gx = sp.x + Math.cos(ang) * dist;
        const gz = sp.z + Math.sin(ang) * dist;
        if (canSpawnAt(gx, gz, sp)) {
          const gid = `ghost_origin_${k}`;
          list.push(createGhostRecord(gid, gx, gz, k * 1.37));
          if (list.length >= 2) break;
        }
      }
    }

    const attempts = 6;
    for (let i = 0; i < attempts && list.length < 3; i++) {
      const hx = (hash2i(cx * 73 + i, cz * 41, activeSeedInt + 941) - 0.5) * ENEMY_CELL_SIZE;
      const hz = (hash2i(cx * 59, cz * 83 + i, activeSeedInt + 953) - 0.5) * ENEMY_CELL_SIZE;
      const wx = ox + hx;
      const wz = oz + hz;
      if (!canSpawnAt(wx, wz, sp)) continue;
      let tooClose = false;
      for (const existing of list) {
        if (Math.hypot(existing.homeX - wx, existing.homeZ - wz) < 28.0) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      const gid = `ghost_${cx}_${cz}_${i}`;
      list.push(createGhostRecord(gid, wx, wz, (i + cx * 3 + cz * 5) * 1.13));
    }

    enemyCells.set(key, list);
  }

  function releaseRig(g) {
    if (!g.rig) return;
    g.rig.inUse = false;
    g.rig.ghost = null;
    g.rig.grp.visible = false;
    g.rig = null;
  }

  function disposeEnemyCell(key) {
    const list = enemyCells.get(key);
    if (!list) return;
    for (const g of list) releaseRig(g);
    enemyCells.delete(key);
  }

  function updateStreaming(px, pz) {
    const curSeed = seedFromString(getWorldSeed());
    if (curSeed !== activeSeedInt) {
      clear();
      activeSeedInt = curSeed;
    }
    const ecx = Math.round(px / ENEMY_CELL_SIZE);
    const ecz = Math.round(pz / ENEMY_CELL_SIZE);
    if (ecx === lastCellX && ecz === lastCellZ) return;
    lastCellX = ecx;
    lastCellZ = ecz;

    const keep = new Set();
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const key = `${ecx + dx},${ecz + dz}`;
        keep.add(key);
        buildEnemyCell(ecx + dx, ecz + dz);
      }
    }
    for (const key of Array.from(enemyCells.keys())) {
      if (!keep.has(key)) disposeEnemyCell(key);
    }
  }

  function pushGhostOutsideExclusions(g) {
    _pushTmp.x = g.x;
    _pushTmp.z = g.z;
    if (landmarkSys && landmarkSys.pushOutsideBuildings) {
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

  function animateGhostRig(g, dt) {
    const rig = g.rig;
    if (!rig) return;
    rig.grp.visible = true;
    rig.grp.position.set(g.x, g.y, g.z);
    rig.grp.rotation.y = g.yaw;

    const t = timeSec + g.phase;
    const dying = g.state === 'dying';
    const chasing = g.state === 'chase' || g.state === 'attack';

    if (dying) {
      const u = clamp(1.0 - g.deathTimer / 0.65, 0.0, 1.0);
      rig.bodyMat.opacity = 0.98 * (1.0 - u);
      rig.shroudMat.opacity = 0.44 * (1.0 - u);
      rig.bodyMat.emissive.setHex(0x38e2ff);
      rig.bodyMat.emissiveIntensity = 1.6 * (1.0 - u);
      rig.bodyGroup.scale.setScalar(1.0 + u * 0.35);
      rig.bodyGroup.rotation.x = u * 0.45;
      rig.cordMount.position.y = 0.24 + u * 8.0;
      rig.cordMount.visible = u < 0.72;
      return;
    }

    rig.cordMount.visible = true;
    rig.cordMount.position.y = 0.24;
    rig.bodyGroup.scale.setScalar(1.0);

    if (g.hitFlashTimer > 0) {
      const hf = g.hitFlashTimer / 0.45;
      rig.bodyMat.emissive.setRGB(0.28 * hf, 0.85 * hf, 1.0 * hf);
      rig.bodyMat.emissiveIntensity = 0.4 + hf * 2.4;
      rig.bodyMat.opacity = 0.98;
      rig.shroudMat.opacity = 0.44;
    } else if (g.hp < g.maxHp) {
      rig.bodyMat.emissive.setHex(0x14283a);
      rig.bodyMat.emissiveIntensity = 0.55 + Math.sin(t * 7.0) * 0.2;
      rig.bodyMat.opacity = 0.96;
      rig.shroudMat.opacity = 0.44;
    } else {
      rig.bodyMat.emissive.setHex(0x08070d);
      rig.bodyMat.emissiveIntensity = chasing ? 0.52 : 0.35;
      rig.bodyMat.opacity = 0.98;
      rig.shroudMat.opacity = 0.44;
    }

    const speed = Math.hypot(g.vx, g.vz);
    const leanTarget = dying ? 0 : (g.state === 'attack'
      ? (g.windupTimer > 0.09 ? -0.22 : 0.48)
      : clamp(speed * 0.08, 0, 0.36));
    rig.bodyGroup.rotation.x = mix(rig.bodyGroup.rotation.x, leanTarget, clamp(dt * 9.0, 0, 1));
    rig.bodyGroup.rotation.z = Math.sin(t * 1.9) * 0.055;

    // Head scanning or locking onto player
    const headPitch = chasing ? (-0.12 + Math.sin(t * 6.5) * 0.08) : (0.28 + Math.sin(t * 1.1) * 0.12);
    const headYaw = chasing ? Math.sin(t * 5.2) * 0.08 : Math.sin(t * 0.85) * 0.42;
    rig.headPivot.rotation.x = mix(rig.headPivot.rotation.x, headPitch, clamp(dt * 8.0, 0, 1));
    rig.headPivot.rotation.y = mix(rig.headPivot.rotation.y, headYaw, clamp(dt * 6.0, 0, 1));
    g.lastHeadPitch = rig.headPivot.rotation.x;

    // Articulated arms: limp in idle, outstretched & clawing in chase/attack
    const slashWave = g.state === 'attack'
      ? (g.windupTimer > 0.09 ? -0.95 : 1.15)
      : (chasing ? 0.82 + Math.sin(t * 7.2) * 0.24 : Math.sin(t * 1.55) * 0.14);
    for (const a of rig.arms) {
      const spread = chasing ? (0.34 + Math.sin(t * 5.5 + a.side) * 0.10) : (0.14 + Math.sin(t * 1.2 + a.side) * 0.05);
      a.shoulder.rotation.x = mix(a.shoulder.rotation.x, -slashWave, clamp(dt * 10.0, 0, 1));
      a.shoulder.rotation.z = mix(a.shoulder.rotation.z, a.side * spread, clamp(dt * 8.0, 0, 1));
      a.elbow.rotation.x = mix(a.elbow.rotation.x, chasing ? -0.45 : (-0.22 + Math.sin(t * 1.9 + a.side) * 0.08), clamp(dt * 9.0, 0, 1));
      if (a.side > 0) g.lastArmSpread = a.shoulder.rotation.x;
    }

    // Floating tendrils & withered legs
    for (let i = 0; i < rig.tendrils.length; i++) {
      rig.tendrils[i].rotation.x = Math.sin(t * 2.6 + i * 1.1) * (chasing ? 0.28 : 0.14) - speed * 0.06;
      rig.tendrils[i].rotation.z = Math.cos(t * 2.1 + i * 0.9) * 0.12;
    }
    for (let i = 0; i < rig.legs.length; i++) {
      rig.legs[i].rotation.x = 0.16 + Math.sin(t * 1.8 + i * Math.PI) * 0.14 - speed * 0.05;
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
    gatherAllActiveGhosts(_allGhosts);

    const playerInsideHouse = Boolean(
      (shelterBox && shelterBox.inside) || inTent
    );

    let closestAlert = null;
    let closestAlertD = Infinity;

    for (let i = 0; i < _allGhosts.length; i++) {
      const g = _allGhosts[i];

      if (g.hitFlashTimer > 0) g.hitFlashTimer = Math.max(0, g.hitFlashTimer - safeDt);
      if (g.attackCooldown > 0) g.attackCooldown = Math.max(0, g.attackCooldown - safeDt);
      if (g.alertTimer > 0) g.alertTimer = Math.max(0, g.alertTimer - safeDt);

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
        if (!g.aggroed) {
          if (!playerInsideHouse && distP <= DETECT_RADIUS && dyP < 18.0) {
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
      } else {
        g.aggroed = false;
        g.state = 'idle';
        g.windupTimer = 0;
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
          g.attackCooldown = ATTACK_COOLDOWN_SEC;
          if (!playerDead && !playerInsideHouse && distP <= ATTACK_RANGE + 0.75 && Math.abs((g.y - 0.5) - porterPos.y) <= 3.2) {
            g.attackCount += 1;
            if (audioSys && audioSys.playGhostAttack) audioSys.playGhostAttack();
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
            if (onAttackPlayer) onAttackPlayer(ATTACK_DAMAGE, g);
          }
        }
      } else if (g.state === 'chase' && g.aggroed) {
        hoverBase = 1.82;
        if (distP > 0.01) g.yaw = Math.atan2(dxP, dzP);
        if (!playerInsideHouse && distP <= ATTACK_RANGE && Math.abs((g.y - 0.5) - porterPos.y) <= 3.2 && g.attackCooldown <= 0) {
          g.state = 'attack';
          g.windupTimer = ATTACK_WINDUP_SEC;
        } else if (distP > 1.35 && g.hitFlashTimer <= 0.15) {
          const speed = playerInsideHouse ? CHASE_SPEED * 0.65 : CHASE_SPEED;
          targetVx = (dxP / distP) * speed;
          targetVz = (dzP / distP) * speed;
        }
      } else {
        // Gentle idle drift around tether anchor
        const patrolX = g.homeX + Math.sin(timeSec * 0.38 + g.phase) * 3.8;
        const patrolZ = g.homeZ + Math.cos(timeSec * 0.31 + g.phase * 1.4) * 3.8;
        const dpx = patrolX - g.x;
        const dpz = patrolZ - g.z;
        const dpd = Math.hypot(dpx, dpz);
        if (dpd > 0.25) {
          targetVx = (dpx / dpd) * PATROL_SPEED;
          targetVz = (dpz / dpd) * PATROL_SPEED;
          g.yaw = mix(g.yaw, Math.atan2(dpx, dpz), clamp(safeDt * 2.5, 0, 1));
        }
      }

      // Soft separation between nearby ghosts
      for (let j = i + 1; j < _allGhosts.length; j++) {
        const o = _allGhosts[j];
        if (o.dead) continue;
        const sx = g.x - o.x;
        const sz = g.z - o.z;
        const sd = Math.hypot(sx, sz);
        if (sd > 0.01 && sd < 2.2) {
          const push = ((2.2 - sd) / 2.2) * 2.5;
          targetVx += (sx / sd) * push;
          targetVz += (sz / sd) * push;
        }
      }

      g.vx = mix(g.vx, targetVx, clamp(safeDt * 6.5, 0, 1));
      g.vz = mix(g.vz, targetVz, clamp(safeDt * 6.5, 0, 1));
      g.x += g.vx * safeDt;
      g.z += g.vz * safeDt;

      // Enforce building & tent exclusion every frame so ghosts NEVER enter houses
      pushGhostOutsideExclusions(g);

      const bob = Math.sin(timeSec * 1.55 + g.phase) * 0.22;
      const targetY = g.groundY + hoverBase + bob;
      g.y = mix(g.y, targetY, clamp(safeDt * 5.0, 0, 1));

      if (g.aggroed && distP < closestAlertD) {
        closestAlertD = distP;
        closestAlert = g;
      }
    }

    nearestAlertId = closestAlert ? closestAlert.id : null;

    // Assign pooled Three.js rigs to closest ghosts
    _allGhosts.sort((a, b) => Math.hypot(a.x - porterPos.x, a.z - porterPos.z) - Math.hypot(b.x - porterPos.x, b.z - porterPos.z));
    for (let i = MAX_ACTIVE_RIGS; i < _allGhosts.length; i++) {
      releaseRig(_allGhosts[i]);
    }
    const visibleCount = Math.min(MAX_ACTIVE_RIGS, _allGhosts.length);
    for (let i = 0; i < visibleCount; i++) {
      const g = _allGhosts[i];
      if (!g.rig) {
        const freeRig = rigPool.find((r) => !r.inUse);
        if (freeRig) {
          freeRig.inUse = true;
          freeRig.ghost = g;
          g.rig = freeRig;
        }
      }
      animateGhostRig(g, safeDt);
    }
  }

  function raycastGhost(origin, dir, maxDist = 42.0) {
    gatherAllActiveGhosts(_allGhosts);
    let bestG = null;
    let bestDist = maxDist;
    const hitR2 = 0.95 * 0.95;
    for (const g of _allGhosts) {
      if (g.dead || g.state === 'dying') continue;
      const ocX = g.x - origin.x;
      const ocY = (g.y + 0.08) - origin.y;
      const ocZ = g.z - origin.z;
      const proj = ocX * dir.x + ocY * dir.y + ocZ * dir.z;
      if (proj < 0.8 || proj > bestDist) continue;
      const d2 = (ocX * ocX + ocY * ocY + ocZ * ocZ) - proj * proj;
      if (d2 <= hitR2) {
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
    if (!g.aggroed && g.hp > 0) {
      g.aggroed = true;
      g.state = 'chase';
    }
    if (dirVec) {
      const kLen = Math.hypot(dirVec.x, dirVec.z) || 1.0;
      g.x += (dirVec.x / kLen) * 1.65;
      g.z += (dirVec.z / kLen) * 1.65;
      pushGhostOutsideExclusions(g);
    }

    const killed = g.hp <= 0;
    if (killed) {
      g.state = 'dying';
      g.deathTimer = 0.65;
      g.aggroed = false;
      enemiesNeutralized += 1;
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

    if (audioSys && audioSys.playGhostHit) audioSys.playGhostHit(killed);
    if (onGhostHit) onGhostHit(g, killed);
    return true;
  }

  function spawnGhostAt(x, z) {
    const id = `manual_ghost_${manualGhosts.length}_${Math.round(x)}_${Math.round(z)}`;
    const rec = createGhostRecord(id, x, z, manualGhosts.length * 0.91);
    pushGhostOutsideExclusions(rec);
    manualGhosts.push(rec);
    return rec;
  }

  function clear(resetNeutralized = true) {
    for (const key of Array.from(enemyCells.keys())) disposeEnemyCell(key);
    for (const g of manualGhosts) releaseRig(g);
    manualGhosts.length = 0;
    deadGhostIds.clear();
    lastCellX = 1e9;
    lastCellZ = 1e9;
    nearestAlertId = null;
    if (resetNeutralized) enemiesNeutralized = 0;
  }

  function getEnemiesSummary(px, pz) {
    gatherAllActiveGhosts(_allGhosts);
    return _allGhosts
      .map((g) => ({
        id: g.id,
        x: Number(g.x.toFixed(2)),
        y: Number(g.y.toFixed(2)),
        z: Number(g.z.toFixed(2)),
        groundY: Number(g.groundY.toFixed(2)),
        homeX: Number(g.homeX.toFixed(2)),
        homeZ: Number(g.homeZ.toFixed(2)),
        state: g.state,
        aggroed: g.aggroed,
        hp: g.hp,
        maxHp: g.maxHp,
        attackCount: g.attackCount,
        distToPlayer: Number(Math.hypot(g.x - px, g.z - pz).toFixed(2)),
        hasRig: Boolean(g.rig),
        cordSegs: CORD_SEGS,
        cordHeightM: CORD_SEGS * CORD_SEG_LEN,
        headPitch: Number(g.lastHeadPitch.toFixed(4)),
        armSpread: Number(g.lastArmSpread.toFixed(4)),
        cordSway: Number(g.lastCordSway.toFixed(4))
      }))
      .sort((a, b) => a.distToPlayer - b.distToPlayer);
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
    getEnemiesSummary,
    getNeutralizedCount: () => enemiesNeutralized,
    isAnyAggroed: () => nearestAlertId !== null
  };
}
