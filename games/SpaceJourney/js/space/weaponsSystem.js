import * as THREE from "three";
import { computeSurfaceNormalAndSlope, getSurfaceRadiusKm, vecLen, vecNorm, vecSub } from "./orbitalMechanics.js";
import { rotateBodyLocalToWorld, worldToBodyLocal } from "./solarSystem.js";
import {
  CONVERGENCE_DIST_KM,
  LASER_COOLDOWN_S,
  LASER_LIFETIME_S,
  LASER_SPEED_KMS,
  PISTOL_PLASMA_COOLDOWN_S,
  PISTOL_PLASMA_LIFETIME_S,
  PISTOL_PLASMA_SPEED_KMS,
  PLASMA_COOLDOWN_S,
  PLASMA_LIFETIME_S,
  PLASMA_SPEED_KMS,
  advanceProjectilePosition,
  computeConvergentAimDirection,
  computeProjectileVelocity,
  findSweptTerrainHit,
  rotateProjectileWithBody
} from "./projectilePhysics.js";

export {
  CONVERGENCE_DIST_KM,
  LASER_SPEED_KMS,
  PLASMA_SPEED_KMS,
  advanceProjectilePosition,
  computeConvergentAimDirection,
  computeProjectileVelocity,
  findSweptTerrainHit,
  rotateProjectileWithBody
};

const LASER_POOL_SIZE = 72;
const PLASMA_POOL_SIZE = 28;
const MUZZLE_POOL_SIZE = 16;
const IMPACT_POOL_SIZE = 16;

const _vForward = new THREE.Vector3();
const _vMuzzleWorld = new THREE.Vector3();
const _vAimDir = new THREE.Vector3();
const _vNegZ = new THREE.Vector3(0, 0, -1);
const _vUp = new THREE.Vector3(0, 1, 0);
const _vTmp = new THREE.Vector3();
const _qTmp = new THREE.Quaternion();

function createStarFlareTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const c = canvas.getContext("2d");
  const cx = size * 0.5;
  const cy = size * 0.5;

  // Soft radial bloom core
  const rad = c.createRadialGradient(cx, cy, 1, cx, cy, cx);
  rad.addColorStop(0, "rgba(255,255,255,1)");
  rad.addColorStop(0.18, "rgba(255,255,255,0.92)");
  rad.addColorStop(0.45, "rgba(255,255,255,0.28)");
  rad.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = rad;
  c.fillRect(0, 0, size, size);

  // Crisp 4-point cinematic anamorphic flare spikes
  const drawSpike = (rx, ry, alpha) => {
    c.save();
    c.translate(cx, cy);
    c.scale(rx / cx, ry / cy);
    const g = c.createRadialGradient(0, 0, 1, 0, 0, cx);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.5, `rgba(255,255,255,${alpha * 0.3})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, cx, 0, Math.PI * 2);
    c.fill();
    c.restore();
  };
  drawSpike(cx * 0.98, cy * 0.14, 0.9);
  drawSpike(cx * 0.14, cy * 0.98, 0.72);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createLaserBoltMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color(4.8, 3.9, 3.6) },
      uGlowColor: { value: new THREE.Color(3.9, 0.15, 0.1) }
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uGlowColor;
      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y runs along the bolt length (0 = tail, 1 = nose tip), vUv.x across width
        float crossDist = abs(vUv.x - 0.5) * 2.0;
        float axial = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float core = exp(-crossDist * crossDist * 22.0) * axial;
        float sheath = exp(-crossDist * crossDist * 4.2) * axial;
        float pulse = 0.92 + 0.08 * sin(uTime * 68.0 + vUv.y * 18.0);
        vec3 col = (uGlowColor * sheath * 1.15 + uCoreColor * core * 1.35) * pulse;
        float alpha = clamp((sheath * 0.92 + core) * axial, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}

function createPlasmaCoreMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color(3.9, 4.8, 5.4) },
      uMidColor: { value: new THREE.Color(0.2, 2.6, 4.8) },
      uEdgeColor: { value: new THREE.Color(0.55, 0.25, 3.8) }
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vNormalV = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uMidColor;
      uniform vec3 uEdgeColor;
      void main() {
        #include <logdepthbuf_fragment>
        float ndotv = clamp(abs(dot(normalize(vNormalV), normalize(vViewPos))), 0.0, 1.0);
        float swirl = sin(vLocalPos.x * 1600.0 + uTime * 28.0)
                    * cos(vLocalPos.y * 1600.0 - uTime * 22.0)
                    + 0.5 * sin(vLocalPos.z * 900.0 + uTime * 36.0);
        float turb = 0.8 + 0.24 * swirl;
        float hot = pow(ndotv, 1.8);
        float rim = pow(1.0 - ndotv, 1.4);
        vec3 col = mix(uEdgeColor, uMidColor, ndotv) * (0.9 + 0.45 * rim) + uCoreColor * hot * 1.25;
        col *= turb;
        gl_FragColor = vec4(col, clamp(0.45 + 0.55 * ndotv, 0.0, 1.0));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}

function createPlasmaTailMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHeadColor: { value: new THREE.Color(1.4, 3.4, 5.0) },
      uTailColor: { value: new THREE.Color(0.35, 0.22, 2.8) }
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uHeadColor;
      uniform vec3 uTailColor;
      void main() {
        #include <logdepthbuf_fragment>
        float across = abs(vUv.x - 0.5) * 2.0;
        float fade = pow(clamp(vUv.y, 0.0, 1.0), 1.65) * smoothstep(1.0, 0.88, vUv.y);
        float crackle = 0.65 + 0.35 * sin(vUv.y * 28.0 - uTime * 54.0 + across * 8.0);
        float radial = exp(-across * across * 6.5);
        vec3 col = mix(uTailColor, uHeadColor, vUv.y) * radial * fade * crackle * 1.35;
        float alpha = clamp(radial * fade * crackle, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}

export class StarWarsWeaponsSystem {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.frustumCulled = false;
    scene.add(this.group);

    this.flareTex = createStarFlareTexture();
    this.laserMat = createLaserBoltMaterial();
    this.plasmaCoreMat = createPlasmaCoreMaterial();
    this.plasmaTailMat = createPlasmaTailMaterial();

    // Dynamic muzzle flash PointLight that lights the fighter hull or astronaut when firing
    this.muzzleLight = new THREE.PointLight(0xff2820, 0, 0.095, 0);
    scene.add(this.muzzleLight);
    this.muzzleLightEnergy = 0;
    this.muzzleLightColor = new THREE.Color(0xff2820);
    this.muzzleLightShipAnchored = true;
    this.muzzleLightScenePos = new THREE.Vector3();
    this._pistolRaycaster = new THREE.Raycaster();
    this._pistolRaycaster.firstHitOnly = true;

    // Weapon state
    this.laserCooldown = 0;
    this.plasmaCooldown = 0;
    this.pistolCooldown = 0;
    this.laserPairToggle = 0;
    this.selectedWeapon = "laser";
    this.laserRecoil = [];
    this.plasmaRecoil = [];

    // Shared geometries
    const laserPlaneA = new THREE.PlaneGeometry(0.0072, 0.042);
    laserPlaneA.rotateX(-Math.PI / 2); // length along -Z (uv.y=1 at front nose, uv.y=0 at tail)
    laserPlaneA.translate(0, 0, -0.021); // tail starts at muzzle (z=0), extends forward along -Z
    const laserPlaneB = laserPlaneA.clone().rotateZ(Math.PI / 2);
    const laserCoreCyl = new THREE.CylinderGeometry(0.00095, 0.00095, 0.038, 6, 1);
    laserCoreCyl.rotateX(Math.PI / 2);
    laserCoreCyl.translate(0, 0, -0.019);
    const laserCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(4.4, 3.4, 3.2),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    });

    this.lasers = [];
    for (let i = 0; i < LASER_POOL_SIZE; i++) {
      const mesh = new THREE.Group();
      const pA = new THREE.Mesh(laserPlaneA, this.laserMat);
      const pB = new THREE.Mesh(laserPlaneB, this.laserMat);
      const core = new THREE.Mesh(laserCoreCyl, laserCoreMat);
      pA.frustumCulled = pB.frustumCulled = core.frustumCulled = false;
      pA.renderOrder = pB.renderOrder = core.renderOrder = 820;
      mesh.add(pA, pB, core);
      mesh.visible = false;
      this.group.add(mesh);
      this.lasers.push({
        active: false,
        mesh,
        posKm: [0, 0, 0],
        velKmS: [0, 0, 0],
        ageS: 0,
        maxAgeS: LASER_LIFETIME_S
      });
    }

    // Plasma bolt pool (volatile cyan-violet plasma orb + crossed energy tail + halo sprite)
    const plasmaSphereGeo = new THREE.SphereGeometry(0.0034, 14, 10);
    plasmaSphereGeo.scale(1.0, 1.0, 2.05);
    const plasmaTailA = new THREE.PlaneGeometry(0.0086, 0.036);
    plasmaTailA.rotateX(-Math.PI / 2); // uv.y=1 at z=-0.018 (head), uv.y=0 at z=+0.018 (tail)
    plasmaTailA.translate(0, 0, 0.018); // trails behind (+Z relative to forward -Z), head at z=0
    const plasmaTailB = plasmaTailA.clone().rotateZ(Math.PI / 2);
    const plasmaSpriteMat = new THREE.SpriteMaterial({
      map: this.flareTex,
      color: new THREE.Color(0.55, 2.4, 4.0),
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    });

    this.plasmas = [];
    for (let i = 0; i < PLASMA_POOL_SIZE; i++) {
      const mesh = new THREE.Group();
      const head = new THREE.Mesh(plasmaSphereGeo, this.plasmaCoreMat);
      const tA = new THREE.Mesh(plasmaTailA, this.plasmaTailMat);
      const tB = new THREE.Mesh(plasmaTailB, this.plasmaTailMat);
      const halo = new THREE.Sprite(plasmaSpriteMat);
      halo.scale.setScalar(0.021);
      head.frustumCulled = tA.frustumCulled = tB.frustumCulled = halo.frustumCulled = false;
      head.renderOrder = tA.renderOrder = tB.renderOrder = halo.renderOrder = 822;
      mesh.add(head, tA, tB, halo);
      mesh.visible = false;
      this.group.add(mesh);
      this.plasmas.push({
        active: false,
        isPistol: false,
        mesh,
        halo,
        posKm: [0, 0, 0],
        velKmS: [0, 0, 0],
        ageS: 0,
        maxAgeS: PLASMA_LIFETIME_S
      });
    }

    // Ship-anchored muzzle flash pool
    this.muzzleFlashes = [];
    for (let i = 0; i < MUZZLE_POOL_SIZE; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.flareTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.renderOrder = 825;
      sprite.frustumCulled = false;
      this.group.add(sprite);
      this.muzzleFlashes.push({
        active: false,
        anchoredToShip: true,
        justSpawned: false,
        sprite,
        localOffset: new THREE.Vector3(),
        posKm: [0, 0, 0],
        ageS: 0,
        durationS: 0.1,
        maxScale: 0.012
      });
    }

    // World-space planetary/asteroid impact explosions pool
    const impactCoreGeo = new THREE.SphereGeometry(1, 14, 10);
    const impactRingGeo = new THREE.RingGeometry(0.68, 1.0, 24);
    this.impacts = [];
    for (let i = 0; i < IMPACT_POOL_SIZE; i++) {
      const grp = new THREE.Group();
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const core = new THREE.Mesh(impactCoreGeo, coreMat);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const ring = new THREE.Mesh(impactRingGeo, ringMat);
      const glowMat = new THREE.SpriteMaterial({
        map: this.flareTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const glow = new THREE.Sprite(glowMat);
      core.renderOrder = ring.renderOrder = glow.renderOrder = 826;
      core.frustumCulled = ring.frustumCulled = glow.frustumCulled = false;
      grp.add(core, ring, glow);
      grp.visible = false;
      this.group.add(grp);
      this.impacts.push({
        active: false,
        group: grp,
        core,
        coreMat,
        ring,
        ringMat,
        glow,
        glowMat,
        posKm: [0, 0, 0],
        ageS: 0,
        durationS: 0.6,
        maxRadiusKm: 0.018,
        justSpawned: false
      });
    }

    this._disposables = [
      laserPlaneA,
      laserPlaneB,
      laserCoreCyl,
      laserCoreMat,
      plasmaSphereGeo,
      plasmaTailA,
      plasmaTailB,
      plasmaSpriteMat,
      impactCoreGeo,
      impactRingGeo
    ];
  }

  setSelectedWeapon(kind) {
    this.selectedWeapon = kind === "plasma" ? "plasma" : "laser";
  }

  clearAll() {
    for (const b of this.lasers) {
      b.active = false;
      b.mesh.visible = false;
    }
    for (const p of this.plasmas) {
      p.active = false;
      p.mesh.visible = false;
    }
    for (const m of this.muzzleFlashes) {
      m.active = false;
      m.sprite.visible = false;
    }
    for (const imp of this.impacts) {
      imp.active = false;
      imp.group.visible = false;
    }
    this.muzzleLightEnergy = 0;
    this.muzzleLight.intensity = 0;
  }

  _spawnMuzzleFlash(localPos, isPlasma, shipScaleKm) {
    const slot = this.muzzleFlashes.find((m) => !m.active) || this.muzzleFlashes[0];
    slot.active = true;
    slot.anchoredToShip = true;
    slot.justSpawned = false;
    slot.ageS = 0;
    slot.durationS = isPlasma ? 0.17 : 0.085;
    slot.maxScale = (isPlasma ? 8.2 : 4.8) * shipScaleKm;
    slot.localOffset.copy(localPos).multiplyScalar(shipScaleKm);
    slot.sprite.material.color.setRGB(
      isPlasma ? 0.55 : 3.8,
      isPlasma ? 2.6 : 0.55,
      isPlasma ? 4.4 : 0.35
    );
    slot.sprite.material.opacity = 1;
    slot.sprite.visible = true;
  }

  _spawnPistolMuzzleFlash(shipPos, muzzleScenePos) {
    const slot = this.muzzleFlashes.find((m) => !m.active) || this.muzzleFlashes[0];
    slot.active = true;
    slot.anchoredToShip = false;
    slot.justSpawned = true;
    slot.ageS = 0;
    slot.durationS = 0.09;
    slot.maxScale = 0.00065;
    slot.posKm[0] = shipPos[0] + muzzleScenePos.x;
    slot.posKm[1] = shipPos[1] + muzzleScenePos.y;
    slot.posKm[2] = shipPos[2] + muzzleScenePos.z;
    slot.sprite.position.copy(muzzleScenePos);
    slot.sprite.scale.setScalar(slot.maxScale * 0.6);
    slot.sprite.material.color.setRGB(0.65, 2.8, 4.6);
    slot.sprite.material.opacity = 1;
    slot.sprite.visible = true;
  }

  _spawnImpact(worldPosKm, normalVec, isPlasma, isPistol = false) {
    const slot = this.impacts.find((imp) => !imp.active) || this.impacts[0];
    slot.active = true;
    slot.justSpawned = true;
    slot.ageS = 0;
    slot.durationS = isPistol ? 0.34 : isPlasma ? 0.92 : 0.52;
    slot.maxRadiusKm = isPistol ? 0.00055 : isPlasma ? 0.036 : 0.017;
    const liftKm = isPistol ? 0.00008 : 0.0004;
    if (normalVec) {
      _vTmp.set(normalVec[0], normalVec[1], normalVec[2]).normalize();
      slot.posKm[0] = worldPosKm[0] + _vTmp.x * liftKm;
      slot.posKm[1] = worldPosKm[1] + _vTmp.y * liftKm;
      slot.posKm[2] = worldPosKm[2] + _vTmp.z * liftKm;
      _qTmp.setFromUnitVectors(_vUp, _vTmp);
      slot.ring.quaternion.copy(_qTmp);
      slot.ring.rotateX(Math.PI / 2);
    } else {
      slot.posKm[0] = worldPosKm[0];
      slot.posKm[1] = worldPosKm[1];
      slot.posKm[2] = worldPosKm[2];
    }
    if (isPlasma) {
      slot.coreMat.color.setRGB(0.65, 2.8, 4.6);
      slot.ringMat.color.setRGB(0.35, 2.0, 4.4);
      slot.glowMat.color.setRGB(0.6, 2.6, 4.8);
    } else {
      slot.coreMat.color.setRGB(4.4, 1.35, 0.45);
      slot.ringMat.color.setRGB(3.8, 0.35, 0.18);
      slot.glowMat.color.setRGB(4.0, 0.75, 0.3);
    }
    slot.group.visible = true;
  }

  /**
   * Fires rapid Star Wars laser bolts from alternating paired cannons.
   * Returns true if a salvo was fired.
   */
  fireLaser({ shipPos, shipVel, shipQuat, builtShip }) {
    if (this.laserCooldown > 0) return false;
    const mounts = builtShip?.weaponMounts;
    if (!mounts || mounts.laserMuzzles.length === 0) return false;

    this.laserCooldown = LASER_COOLDOWN_S;
    const muzzles = mounts.laserMuzzles;
    const pairCount = Math.max(1, Math.floor(muzzles.length / 2));
    const pairIdx = this.laserPairToggle % pairCount;
    this.laserPairToggle = (this.laserPairToggle + 1) % pairCount;

    const indices =
      muzzles.length >= 4
        ? [pairIdx * 2, pairIdx * 2 + 1]
        : muzzles.map((_, i) => i);

    _vForward.set(0, 0, -1).applyQuaternion(shipQuat).normalize();
    const fwdArr = [_vForward.x, _vForward.y, _vForward.z];
    let firedAny = false;

    for (const idx of indices) {
      const slot = this.lasers.find((b) => !b.active);
      if (!slot) break;
      const localMuzzle = muzzles[idx];
      _vMuzzleWorld.copy(localMuzzle).multiplyScalar(builtShip.shipScaleKm).applyQuaternion(shipQuat);
      const aim = computeConvergentAimDirection(
        [_vMuzzleWorld.x, _vMuzzleWorld.y, _vMuzzleWorld.z],
        fwdArr,
        CONVERGENCE_DIST_KM
      );

      slot.active = true;
      slot.ageS = 0;
      slot.maxAgeS = LASER_LIFETIME_S;
      slot.posKm[0] = shipPos[0] + _vMuzzleWorld.x;
      slot.posKm[1] = shipPos[1] + _vMuzzleWorld.y;
      slot.posKm[2] = shipPos[2] + _vMuzzleWorld.z;
      const vel = computeProjectileVelocity(shipVel, aim, LASER_SPEED_KMS);
      slot.velKmS[0] = vel[0];
      slot.velKmS[1] = vel[1];
      slot.velKmS[2] = vel[2];

      _vAimDir.set(aim[0], aim[1], aim[2]).normalize();
      slot.mesh.quaternion.setFromUnitVectors(_vNegZ, _vAimDir);
      slot.mesh.position.copy(_vMuzzleWorld);
      slot.mesh.visible = true;

      this._spawnMuzzleFlash(localMuzzle, false, builtShip.shipScaleKm);
      this.laserRecoil[idx] = 0.34;
      firedAny = true;
    }

    if (firedAny) {
      this.muzzleLightShipAnchored = true;
      this.muzzleLightColor.setHex(0xff241c);
      this.muzzleLightEnergy = Math.max(this.muzzleLightEnergy, 2.8);
    }
    return firedAny;
  }

  /**
   * Fires heavy supercharged Star Wars cyan-blue plasma bolts from twin wing-knuckle accelerators.
   * Returns true if a salvo was fired.
   */
  firePlasma({ shipPos, shipVel, shipQuat, builtShip }) {
    if (this.plasmaCooldown > 0) return false;
    const mounts = builtShip?.weaponMounts;
    if (!mounts || mounts.plasmaMuzzles.length === 0) return false;

    this.plasmaCooldown = PLASMA_COOLDOWN_S;
    const muzzles = mounts.plasmaMuzzles;
    _vForward.set(0, 0, -1).applyQuaternion(shipQuat).normalize();
    const fwdArr = [_vForward.x, _vForward.y, _vForward.z];
    let firedAny = false;

    for (let idx = 0; idx < muzzles.length; idx++) {
      const slot = this.plasmas.find((p) => !p.active);
      if (!slot) break;
      const localMuzzle = muzzles[idx];
      _vMuzzleWorld.copy(localMuzzle).multiplyScalar(builtShip.shipScaleKm).applyQuaternion(shipQuat);
      const aim = computeConvergentAimDirection(
        [_vMuzzleWorld.x, _vMuzzleWorld.y, _vMuzzleWorld.z],
        fwdArr,
        CONVERGENCE_DIST_KM
      );

      slot.active = true;
      slot.isPistol = false;
      slot.mesh.scale.setScalar(1);
      slot.ageS = 0;
      slot.maxAgeS = PLASMA_LIFETIME_S;
      slot.posKm[0] = shipPos[0] + _vMuzzleWorld.x;
      slot.posKm[1] = shipPos[1] + _vMuzzleWorld.y;
      slot.posKm[2] = shipPos[2] + _vMuzzleWorld.z;
      const vel = computeProjectileVelocity(shipVel, aim, PLASMA_SPEED_KMS);
      slot.velKmS[0] = vel[0];
      slot.velKmS[1] = vel[1];
      slot.velKmS[2] = vel[2];

      _vAimDir.set(aim[0], aim[1], aim[2]).normalize();
      slot.mesh.quaternion.setFromUnitVectors(_vNegZ, _vAimDir);
      slot.mesh.position.copy(_vMuzzleWorld);
      slot.mesh.visible = true;

      this._spawnMuzzleFlash(localMuzzle, true, builtShip.shipScaleKm);
      this.plasmaRecoil[idx] = 0.52;
      firedAny = true;
    }

    if (firedAny) {
      this.muzzleLightShipAnchored = true;
      this.muzzleLightColor.setHex(0x28d6ff);
      this.muzzleLightEnergy = Math.max(this.muzzleLightEnergy, 4.4);
    }
    return firedAny;
  }

  /**
   * Fires a handheld plasma pistol bolt from the astronaut's weapon toward the crosshair target.
   */
  firePistolPlasma({ shipPos, muzzleScenePos, aimDir }) {
    if (this.pistolCooldown > 0) return false;
    const slot = this.plasmas.find((p) => !p.active) || this.plasmas[0];
    this.pistolCooldown = PISTOL_PLASMA_COOLDOWN_S;

    _vAimDir.copy(aimDir).normalize();
    slot.active = true;
    slot.isPistol = true;
    slot.mesh.scale.setScalar(0.052);
    slot.ageS = 0;
    slot.maxAgeS = PISTOL_PLASMA_LIFETIME_S;
    slot.posKm[0] = shipPos[0] + muzzleScenePos.x;
    slot.posKm[1] = shipPos[1] + muzzleScenePos.y;
    slot.posKm[2] = shipPos[2] + muzzleScenePos.z;
    slot.velKmS[0] = _vAimDir.x * PISTOL_PLASMA_SPEED_KMS;
    slot.velKmS[1] = _vAimDir.y * PISTOL_PLASMA_SPEED_KMS;
    slot.velKmS[2] = _vAimDir.z * PISTOL_PLASMA_SPEED_KMS;
    slot.mesh.quaternion.setFromUnitVectors(_vNegZ, _vAimDir);
    slot.mesh.position.copy(muzzleScenePos);
    slot.mesh.visible = true;

    this._spawnPistolMuzzleFlash(shipPos, muzzleScenePos);
    this.muzzleLightShipAnchored = false;
    this.muzzleLightScenePos.copy(muzzleScenePos);
    this.muzzleLightColor.setHex(0x28d6ff);
    this.muzzleLightEnergy = Math.max(this.muzzleLightEnergy, 1.8);
    return true;
  }

  /**
   * Advances all active laser bolts, plasma bolts, muzzle flashes, barrel recoils,
   * dynamic weapon lighting, and planetary impact detections.
   */
  update({
    dt,
    simDt = dt,
    elapsedS,
    shipPos,
    shipQuat,
    builtShip,
    frameShiftKm,
    coRotQuat = null,
    coRotCenterKm = null,
    dominantBody,
    dominantBodyPos,
    dominantBodyVisual = null,
    simTimeS,
    interiorActive,
    visible,
    onImpact
  }) {
    this.laserCooldown = Math.max(0, this.laserCooldown - dt);
    this.plasmaCooldown = Math.max(0, this.plasmaCooldown - dt);
    this.pistolCooldown = Math.max(0, this.pistolCooldown - dt);

    this.laserMat.uniforms.uTime.value = elapsedS;
    this.plasmaCoreMat.uniforms.uTime.value = elapsedS;
    this.plasmaTailMat.uniforms.uTime.value = elapsedS;

    this.group.visible = visible;

    // Smooth barrel recoil recovery
    const mounts = builtShip?.weaponMounts;
    if (mounts) {
      for (let i = 0; i < mounts.laserBarrels.length; i++) {
        const r = this.laserRecoil[i] || 0;
        const next = r > 1e-4 ? r * Math.exp(-18 * dt) : 0;
        this.laserRecoil[i] = next;
        mounts.laserBarrels[i].mesh.position.z = mounts.laserBarrels[i].restZ + next;
      }
      for (let i = 0; i < mounts.plasmaBarrels.length; i++) {
        const r = this.plasmaRecoil[i] || 0;
        const next = r > 1e-4 ? r * Math.exp(-10 * dt) : 0;
        this.plasmaRecoil[i] = next;
        mounts.plasmaBarrels[i].mesh.position.z = mounts.plasmaBarrels[i].restZ + next;
      }
    }

    // Dynamic weapon muzzle light illuminating the starfighter hull or astronaut
    this.muzzleLightEnergy = this.muzzleLightEnergy > 1e-3 ? this.muzzleLightEnergy * Math.exp(-16 * dt) : 0;
    if (this.muzzleLightEnergy > 0.01 && visible && !interiorActive) {
      if (this.muzzleLightShipAnchored) {
        _vForward.set(0, 0, -1).applyQuaternion(shipQuat);
        const offsetKm = (builtShip?.shipScaleKm ?? 0.00245) * 6.8;
        this.muzzleLight.position.copy(_vForward).multiplyScalar(offsetKm);
        this.muzzleLight.distance = 0.095;
      } else {
        this.muzzleLight.position.copy(this.muzzleLightScenePos);
        this.muzzleLight.distance = 0.014;
      }
      this.muzzleLight.color.copy(this.muzzleLightColor);
      this.muzzleLight.intensity = this.muzzleLightEnergy;
    } else {
      this.muzzleLight.intensity = 0;
    }

    const coRotQuatArr = coRotQuat && coRotCenterKm
      ? [coRotQuat.x, coRotQuat.y, coRotQuat.z, coRotQuat.w]
      : null;

    // Update muzzle flashes (ship-anchored or world-anchored pistol flash)
    for (const m of this.muzzleFlashes) {
      if (!m.active) continue;
      if (m.justSpawned) {
        m.justSpawned = false;
      } else {
        m.ageS += dt;
        if (m.ageS >= m.durationS) {
          m.active = false;
          m.sprite.visible = false;
          continue;
        }
        if (!m.anchoredToShip) {
          m.posKm[0] += frameShiftKm[0];
          m.posKm[1] += frameShiftKm[1];
          m.posKm[2] += frameShiftKm[2];
          if (coRotQuatArr) {
            rotateProjectileWithBody(m.posKm, null, coRotCenterKm, coRotQuatArr);
          }
        }
      }
      const t = m.ageS / m.durationS;
      const env = (1 - t) * (1 - t);
      if (m.anchoredToShip) {
        _vTmp.copy(m.localOffset).applyQuaternion(shipQuat);
        m.sprite.position.copy(_vTmp);
      } else {
        m.sprite.position.set(
          m.posKm[0] - shipPos[0],
          m.posKm[1] - shipPos[1],
          m.posKm[2] - shipPos[2]
        );
      }
      m.sprite.scale.setScalar(m.maxScale * (0.55 + 0.65 * Math.sin(t * Math.PI)));
      m.sprite.material.opacity = env;
      m.sprite.visible = visible && !interiorActive;
    }

    // Precompute rough planet collision bound for fast culling
    const checkBody = dominantBody && dominantBodyPos && dominantBody.landable;
    const maxBodyR = checkBody ? dominantBody.radius + (dominantBody.terrain?.maxElevation ?? 0) + 1.5 : 0;

    const sampleBodySurfaceRadiusKm = (worldDir) => {
      const localDir = worldToBodyLocal(dominantBody, simTimeS, worldDir);
      if (dominantBodyVisual) {
        _vTmp.set(localDir[0], localDir[1], localDir[2]);
        const meshR = dominantBodyVisual.surfaceRadiusAt(_vTmp);
        if (meshR !== null) return meshR;
      }
      return getSurfaceRadiusKm(dominantBody, localDir, 7);
    };

    const stepPool = (pool, isPlasma) => {
      for (const b of pool) {
        if (!b.active) continue;
        b.ageS += simDt;
        if (b.ageS >= b.maxAgeS) {
          b.active = false;
          b.mesh.visible = false;
          continue;
        }
        const startPos = [
          b.posKm[0] + frameShiftKm[0],
          b.posKm[1] + frameShiftKm[1],
          b.posKm[2] + frameShiftKm[2]
        ];
        advanceProjectilePosition(b.posKm, b.velKmS, frameShiftKm, simDt);
        if (coRotQuatArr) {
          rotateProjectileWithBody(startPos, null, coRotCenterKm, coRotQuatArr);
          rotateProjectileWithBody(b.posKm, b.velKmS, coRotCenterKm, coRotQuatArr);
          b.mesh.quaternion.premultiply(coRotQuat).normalize();
        }
        b.mesh.position.set(
          b.posKm[0] - shipPos[0],
          b.posKm[1] - shipPos[1],
          b.posKm[2] - shipPos[2]
        );
        if (isPlasma && b.halo) {
          const pulse = 0.9 + 0.18 * Math.sin(elapsedS * 44 + b.ageS * 20);
          b.halo.scale.setScalar(0.021 * pulse);
        }

        // Check swept ship hull hit for handheld pistol bolts near the landed ship
        if (b.isPistol && !interiorActive && builtShip?.root?.visible) {
          const sx = startPos[0] - shipPos[0];
          const sy = startPos[1] - shipPos[1];
          const sz = startPos[2] - shipPos[2];
          if (sx * sx + sy * sy + sz * sz < 0.004) {
            _vMuzzleWorld.set(sx, sy, sz);
            _vAimDir.set(b.posKm[0] - startPos[0], b.posKm[1] - startPos[1], b.posKm[2] - startPos[2]);
            const segLen = _vAimDir.length();
            if (segLen > 1e-6) {
              _vAimDir.divideScalar(segLen);
              this._pistolRaycaster.set(_vMuzzleWorld, _vAimDir);
              this._pistolRaycaster.near = 0;
              this._pistolRaycaster.far = segLen;
              const hits = this._pistolRaycaster.intersectObject(builtShip.root, true);
              const hit = hits.find((h) => h.object.visible && !h.object.material?.transparent && h.object !== builtShip.contactShadow);
              if (hit) {
                b.active = false;
                b.mesh.visible = false;
                const hitWorld = [shipPos[0] + hit.point.x, shipPos[1] + hit.point.y, shipPos[2] + hit.point.z];
                let hitNormal = [0, 1, 0];
                if (hit.face) {
                  _vTmp.copy(hit.face.normal).transformDirection(hit.object.matrixWorld).normalize();
                  hitNormal = [_vTmp.x, _vTmp.y, _vTmp.z];
                }
                this._spawnImpact(hitWorld, hitNormal, true, true);
                onImpact?.("plasma", hit.distance + Math.hypot(sx, sy, sz));
                continue;
              }
            }
          }
        }

        // Check swept surface impact against dominant landable body
        if (checkBody) {
          const segDx = b.posKm[0] - startPos[0];
          const segDy = b.posKm[1] - startPos[1];
          const segDz = b.posKm[2] - startPos[2];
          const fx = startPos[0] - dominantBodyPos[0];
          const fy = startPos[1] - dominantBodyPos[1];
          const fz = startPos[2] - dominantBodyPos[2];
          const segLenSq = segDx * segDx + segDy * segDy + segDz * segDz;
          const tClosest = segLenSq > 1e-12
            ? Math.max(0, Math.min(1, -(fx * segDx + fy * segDy + fz * segDz) / segLenSq))
            : 0;
          const minDist = Math.hypot(fx + segDx * tClosest, fy + segDy * tClosest, fz + segDz * tClosest);
          if (minDist < maxBodyR) {
            const steps = Math.max(4, Math.min(16, Math.ceil(Math.sqrt(segLenSq) / (b.isPistol ? 0.002 : 0.02))));
            const hit = findSweptTerrainHit(startPos, b.posKm, dominantBodyPos, sampleBodySurfaceRadiusKm, steps);
            if (hit) {
              const hitLocalDir = worldToBodyLocal(dominantBody, simTimeS, hit.dir);
              let hitNormal = hit.dir;
              if (dominantBodyVisual) {
                _vTmp.set(hitLocalDir[0], hitLocalDir[1], hitLocalDir[2]);
                if (dominantBodyVisual.surfaceRadiusAt(_vTmp, _vAimDir) !== null) {
                  hitNormal = rotateBodyLocalToWorld(dominantBody, simTimeS, [_vAimDir.x, _vAimDir.y, _vAimDir.z]);
                } else {
                  const { normal: localNorm } = computeSurfaceNormalAndSlope(dominantBody, hitLocalDir);
                  hitNormal = rotateBodyLocalToWorld(dominantBody, simTimeS, localNorm);
                }
              } else {
                const { normal: localNorm } = computeSurfaceNormalAndSlope(dominantBody, hitLocalDir);
                hitNormal = rotateBodyLocalToWorld(dominantBody, simTimeS, localNorm);
              }
              b.active = false;
              b.mesh.visible = false;
              this._spawnImpact(hit.hitPos, hitNormal, isPlasma, !!b.isPistol);
              const distFromShipKm = Math.hypot(
                hit.hitPos[0] - shipPos[0],
                hit.hitPos[1] - shipPos[1],
                hit.hitPos[2] - shipPos[2]
              );
              onImpact?.(isPlasma ? "plasma" : "laser", distFromShipKm);
            }
          }
        }
      }
    };

    stepPool(this.lasers, false);
    stepPool(this.plasmas, true);

    // Update world-anchored impact explosions
    for (const imp of this.impacts) {
      if (!imp.active) continue;
      if (imp.justSpawned) {
        imp.justSpawned = false;
      } else {
        imp.ageS += dt;
        if (imp.ageS >= imp.durationS) {
          imp.active = false;
          imp.group.visible = false;
          continue;
        }
        imp.posKm[0] += frameShiftKm[0];
        imp.posKm[1] += frameShiftKm[1];
        imp.posKm[2] += frameShiftKm[2];
        if (coRotQuatArr) {
          rotateProjectileWithBody(imp.posKm, null, coRotCenterKm, coRotQuatArr);
          imp.ring.quaternion.premultiply(coRotQuat).normalize();
        }
      }
      imp.group.position.set(
        imp.posKm[0] - shipPos[0],
        imp.posKm[1] - shipPos[1],
        imp.posKm[2] - shipPos[2]
      );
      const t = imp.ageS / imp.durationS;
      const expand = 1 - Math.pow(1 - t, 3);
      const fade = Math.pow(1 - t, 1.8);
      imp.core.scale.setScalar(imp.maxRadiusKm * (0.25 + 0.85 * expand));
      imp.coreMat.opacity = fade * 0.95;
      imp.ring.scale.setScalar(imp.maxRadiusKm * (0.4 + 2.4 * expand));
      imp.ringMat.opacity = fade * 0.85;
      imp.glow.scale.setScalar(imp.maxRadiusKm * (1.6 + 2.2 * Math.sin(t * Math.PI)));
      imp.glowMat.opacity = fade;
    }
  }

  getActiveCount() {
    let lasers = 0;
    let plasmas = 0;
    for (const b of this.lasers) if (b.active) lasers++;
    for (const p of this.plasmas) if (p.active) plasmas++;
    return { lasers, plasmas, total: lasers + plasmas };
  }

  dispose() {
    this.scene.remove(this.group);
    this.scene.remove(this.muzzleLight);
    this.flareTex.dispose();
    this.laserMat.dispose();
    this.plasmaCoreMat.dispose();
    this.plasmaTailMat.dispose();
    for (const d of this._disposables) d.dispose();
    for (const m of this.muzzleFlashes) m.sprite.material.dispose();
    for (const imp of this.impacts) {
      imp.coreMat.dispose();
      imp.ringMat.dispose();
      imp.glowMat.dispose();
    }
  }
}
