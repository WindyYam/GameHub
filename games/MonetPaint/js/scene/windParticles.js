import * as THREE from "three";
import { groundHeightAt, WATER_LEVEL } from "../world/worldGen.js";

function createWindVisualsSystem() {
  const group = new THREE.Group();
  group.name = "WindVisuals";
  const disposables = [];

  // 1. Windborne Impressionist pollen & wildflower petals (player-centered volume)
  const pollenCount = 240;
  const petalGeo = new THREE.CircleGeometry(0.032, 9);
  petalGeo.scale(1, 0.44, 1);
  const petalMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
  });
  disposables.push(petalGeo, petalMat);
  const pollenMesh = new THREE.InstancedMesh(petalGeo, petalMat, pollenCount);
  pollenMesh.frustumCulled = false;
  group.add(pollenMesh);

  const pollenPalette = [
    new THREE.Color("#f6e58d"),
    new THREE.Color("#faf3de"),
    new THREE.Color("#dbe8f0"),
    new THREE.Color("#c8d97c"),
    new THREE.Color("#f2d06b"),
  ];
  const particles = [];
  for (let i = 0; i < pollenCount; i++) {
    const x = (Math.random() - 0.5) * 22;
    const z = (Math.random() - 0.5) * 22;
    const groundY = Math.max(groundHeightAt(x, z), WATER_LEVEL);
    particles.push({
      x,
      y: groundY + 0.35 + Math.random() * 4.8,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 4.5,
      scale: 0.55 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    });
    pollenMesh.setColorAt(i, pollenPalette[Math.floor(Math.random() * pollenPalette.length)]);
  }
  if (pollenMesh.instanceColor) pollenMesh.instanceColor.needsUpdate = true;

  // 2. Painterly wind ribbon streamlines (flowing dynamically around Camille)
  const streamCount = 12;
  const trailPts = 14;
  const streamlines = [];
  const streamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#fbf7ec"),
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  disposables.push(streamMat);

  for (let s = 0; s < streamCount; s++) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(trailPts * 2 * 3);
    const indices = [];
    for (let i = 0; i < trailPts - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setIndex(indices);
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, streamMat);
    mesh.frustumCulled = false;
    group.add(mesh);

    const startX = (Math.random() - 0.5) * 14;
    const startZ = (Math.random() - 0.5) * 14;
    const startY = Math.max(groundHeightAt(startX, startZ), WATER_LEVEL) + 0.9 + Math.random() * 3.1;
    const history = Array.from({ length: trailPts }, () => new THREE.Vector3(startX, startY, startZ));
    streamlines.push({
      mesh,
      geometry: geo,
      history,
      head: new THREE.Vector3(startX, startY, startZ),
      age: Math.random() * 2.2,
      maxAge: 1.8 + Math.random() * 1.4,
      active: true,
    });
  }

  // 3. Footstep / Jump / Landing Puff Particles (meadow petals & water splash droplets)
  const puffCount = 48;
  const puffGeo = new THREE.CircleGeometry(0.055, 8);
  const puffMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  disposables.push(puffGeo, puffMat);
  const puffMesh = new THREE.InstancedMesh(puffGeo, puffMat, puffCount);
  puffMesh.frustumCulled = false;
  group.add(puffMesh);

  const puffs = Array.from({ length: puffCount }, () => ({
    active: false,
    x: 0,
    y: -99,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    age: 0,
    maxAge: 0.6,
    scale: 1,
  }));
  let puffCursor = 0;

  const colWaterDrop = new THREE.Color("#e4f4fb");
  const colMeadowDust = new THREE.Color("#f3e8be");
  const colBridgeDust = new THREE.Color("#dfd4bc");

  const spawnBurst = (x, y, z, surfaceType = "meadow", count = 6, power = 1.0) => {
    const col =
      surfaceType === "water" ? colWaterDrop : surfaceType === "bridge" ? colBridgeDust : colMeadowDust;
    for (let k = 0; k < count; k++) {
      const p = puffs[puffCursor];
      puffCursor = (puffCursor + 1) % puffCount;
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.7 + Math.random() * 1.45) * power;
      p.active = true;
      p.x = x + (Math.random() - 0.5) * 0.25;
      p.y = y + 0.08;
      p.z = z + (Math.random() - 0.5) * 0.25;
      p.vx = Math.cos(ang) * spd;
      p.vy = (1.1 + Math.random() * 1.55) * power;
      p.vz = Math.sin(ang) * spd;
      p.age = 0;
      p.maxAge = 0.42 + Math.random() * 0.32;
      p.scale = (0.65 + Math.random() * 0.75) * (surfaceType === "water" ? 1.15 : 0.9);
      puffMesh.setColorAt(puffCursor === 0 ? puffCount - 1 : puffCursor - 1, col);
    }
    if (puffMesh.instanceColor) puffMesh.instanceColor.needsUpdate = true;
  };

  // 4. Sunlit Inspiration Petals (floating golden Impressionist collectibles in Promenade mode)
  const collectibleCount = 7;
  const collectibles = [];
  const coreGeo = new THREE.OctahedronGeometry(0.14, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#fce570"),
    transparent: true,
    opacity: 0.94,
  });
  const haloGeo = new THREE.TorusGeometry(0.28, 0.024, 8, 24);
  const haloMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#fff9e2"),
    transparent: true,
    opacity: 0.72,
  });
  const orbitPetalGeo = new THREE.CircleGeometry(0.065, 10);
  orbitPetalGeo.scale(1, 0.55, 1);
  const orbitPetalMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#f7d552"),
    side: THREE.DoubleSide,
  });
  disposables.push(coreGeo, coreMat, haloGeo, haloMat, orbitPetalGeo, orbitPetalMat);

  for (let i = 0; i < collectibleCount; i++) {
    const cGroup = new THREE.Group();
    const core = new THREE.Mesh(coreGeo, coreMat);
    const halo = new THREE.Mesh(haloGeo, haloMat);
    cGroup.add(core, halo);
    for (let p = 0; p < 4; p++) {
      const ang = (p / 4) * Math.PI * 2;
      const pet = new THREE.Mesh(orbitPetalGeo, orbitPetalMat);
      pet.position.set(Math.cos(ang) * 0.25, Math.sin(ang) * 0.25, 0);
      pet.rotation.z = ang;
      cGroup.add(pet);
    }
    cGroup.visible = false;
    group.add(cGroup);
    collectibles.push({
      active: false,
      mesh: cGroup,
      x: 0,
      y: 2.5,
      z: 0,
      age: 0,
      maxAge: 18,
      bobPhase: i * 1.15,
      capturedAnim: 0,
    });
  }

  const _dummy = new THREE.Object3D();
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _dir2 = new THREE.Vector2();
  const _ribbonSide = new THREE.Vector3();
  const _tangent = new THREE.Vector3();
  const _worldUp = new THREE.Vector3(0, 1, 0);
  let spawnTimer = 0.8;

  const spawnCollectible = (wind, slot, centerPos) => {
    const ang = Math.random() * Math.PI * 2;
    const dist = 5.5 + Math.random() * 14.0;
    slot.x = centerPos.x + Math.cos(ang) * dist;
    slot.z = centerPos.z + Math.sin(ang) * dist;
    const baseY = Math.max(groundHeightAt(slot.x, slot.z), WATER_LEVEL);
    // Some float at walking height, some invite a joyful jump or parasol glide!
    slot.y = baseY + 1.35 + Math.random() * 1.75;
    slot.age = 0;
    slot.maxAge = 24;
    slot.capturedAnim = 0;
    slot.active = true;
    slot.mesh.visible = true;
    slot.mesh.scale.setScalar(1);
    slot.mesh.position.set(slot.x, slot.y, slot.z);
  };

  const spawnStreamlineAt = (x, y, z) => {
    let target = streamlines[0];
    for (let i = 1; i < streamlines.length; i++) {
      if (streamlines[i].age > target.age) target = streamlines[i];
    }
    target.head.set(x, y, z);
    for (let i = 0; i < trailPts; i++) {
      target.history[i].set(x, y, z);
    }
    target.age = 0;
    target.maxAge = 1.65;
    target.active = true;
  };

  const resetCollectibles = () => {
    spawnTimer = 0.5;
    for (const c of collectibles) {
      c.active = false;
      c.capturedAnim = 0;
      c.mesh.visible = false;
    }
  };

  const update = (
    wind,
    dt,
    playMode,
    parasolWorldCenter,
    parasolScoopFactor,
    onCollectPetal,
    playerPos = null
  ) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;
    const cx = playerPos ? playerPos.x : 0.5;
    const cz = playerPos ? playerPos.z : 0.2;
    wind.getPrevailingVector(_dir2);

    // 1. Pollen & Petals around Camille
    for (let i = 0; i < pollenCount; i++) {
      const p = particles[i];
      wind.sampleWind(p.x, p.y, p.z, _sample);
      const speedFactor = 0.26;
      p.vx = THREE.MathUtils.damp(p.vx, _sample.vx * speedFactor, 4, clampedDt);
      p.vy = THREE.MathUtils.damp(
        p.vy,
        _sample.vy * 0.3 + Math.sin(t * 2.1 + p.phase) * 0.22 - 0.06,
        3.5,
        clampedDt
      );
      p.vz = THREE.MathUtils.damp(p.vz, _sample.vz * speedFactor, 4, clampedDt);
      p.x += p.vx * clampedDt;
      p.y += p.vy * clampedDt;
      p.z += p.vz * clampedDt;
      p.rot += (p.rotSpeed + _sample.speed * 0.22) * clampedDt;

      const gY = Math.max(groundHeightAt(p.x, p.z), WATER_LEVEL);
      if (
        Math.abs(p.x - cx) > 13.5 ||
        Math.abs(p.z - cz) > 13.5 ||
        p.y < gY + 0.12 ||
        p.y > gY + 7.2
      ) {
        const spawnSide = (Math.random() - 0.5) * 20;
        p.x = cx - _dir2.x * (7.5 + Math.random() * 4.5) - _dir2.y * spawnSide;
        p.z = cz - _dir2.y * (7.5 + Math.random() * 4.5) + _dir2.x * spawnSide;
        p.y = Math.max(groundHeightAt(p.x, p.z), WATER_LEVEL) + 0.4 + Math.random() * 4.8;
        p.vx = _dir2.x * wind.currentSpeed * 0.22;
        p.vz = _dir2.y * wind.currentSpeed * 0.22;
      }
      _dummy.position.set(p.x, p.y, p.z);
      _dummy.rotation.set(p.rot * 0.7, p.rot, Math.sin(t * 2 + p.phase) * 0.8);
      _dummy.scale.setScalar(p.scale);
      _dummy.updateMatrix();
      pollenMesh.setMatrixAt(i, _dummy.matrix);
    }
    pollenMesh.instanceMatrix.needsUpdate = true;

    // 2. Wind Streamlines around Camille
    const visOpacity = THREE.MathUtils.clamp((wind.currentSpeed - 2) / 14, 0.08, 0.42);
    streamMat.opacity = visOpacity * 0.34;
    for (let s = 0; s < streamCount; s++) {
      const st = streamlines[s];
      st.age += clampedDt;
      if (st.age >= st.maxAge || Math.hypot(st.head.x - cx, st.head.z - cz) > 20) {
        const lateral = (Math.random() - 0.5) * 14.5;
        st.head.set(
          cx - _dir2.x * (6.5 + Math.random() * 4.0) - _dir2.y * lateral,
          0,
          cz - _dir2.y * (6.5 + Math.random() * 4.0) + _dir2.x * lateral
        );
        st.head.y = Math.max(groundHeightAt(st.head.x, st.head.z), WATER_LEVEL) + 0.85 + Math.random() * 3.6;
        for (let i = 0; i < trailPts; i++) {
          st.history[i].copy(st.head);
        }
        st.age = 0;
        st.maxAge = 1.6 + Math.random() * 1.4;
      }
      wind.sampleWind(st.head.x, st.head.y, st.head.z, _sample);
      const adv = 0.42;
      st.head.x += _sample.vx * adv * clampedDt;
      st.head.y += (_sample.vy * 0.35 + Math.sin(t * 3 + s) * 0.16) * clampedDt;
      st.head.z += _sample.vz * adv * clampedDt;
      for (let i = trailPts - 1; i > 0; i--) {
        st.history[i].lerp(st.history[i - 1], Math.min(1, clampedDt * 24));
      }
      st.history[0].copy(st.head);
      const posAttr = st.geometry.attributes.position;
      const lifeEnv = Math.sin(THREE.MathUtils.clamp(st.age / st.maxAge, 0, 1) * Math.PI);
      for (let i = 0; i < trailPts; i++) {
        const cur = st.history[i];
        const next = st.history[Math.min(trailPts - 1, i + 1)];
        _tangent.subVectors(cur, next);
        if (_tangent.lengthSq() < 1e-5) _tangent.set(_dir2.x, 0, _dir2.y);
        _tangent.normalize();
        _ribbonSide.crossVectors(_tangent, _worldUp).normalize();
        const taper = Math.sin((i / (trailPts - 1)) * Math.PI) * 0.029 * lifeEnv;
        posAttr.setXYZ(i * 2, cur.x - _ribbonSide.x * taper, cur.y - taper * 0.35, cur.z - _ribbonSide.z * taper);
        posAttr.setXYZ(i * 2 + 1, cur.x + _ribbonSide.x * taper, cur.y + taper * 0.35, cur.z + _ribbonSide.z * taper);
      }
      posAttr.needsUpdate = true;
    }

    // 3. Footstep / Jump / Splash Burst Particles
    for (let i = 0; i < puffCount; i++) {
      const p = puffs[i];
      if (!p.active) {
        _dummy.position.set(0, -999, 0);
        _dummy.scale.setScalar(0.001);
        _dummy.updateMatrix();
        puffMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      p.age += clampedDt;
      if (p.age >= p.maxAge) {
        p.active = false;
        _dummy.position.set(0, -999, 0);
        _dummy.scale.setScalar(0.001);
        _dummy.updateMatrix();
        puffMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      p.vy -= 5.8 * clampedDt;
      p.x += p.vx * clampedDt;
      p.y += p.vy * clampedDt;
      p.z += p.vz * clampedDt;
      const fade = 1 - p.age / p.maxAge;
      _dummy.position.set(p.x, p.y, p.z);
      _dummy.rotation.set(p.age * 4, p.age * 6, 0);
      _dummy.scale.setScalar(Math.max(0.01, p.scale * fade));
      _dummy.updateMatrix();
      puffMesh.setMatrixAt(i, _dummy.matrix);
    }
    puffMesh.instanceMatrix.needsUpdate = true;

    // 4. Sunlit Collectible Petals during Promenade gameplay
    if (!playMode) {
      for (const c of collectibles) {
        if (c.mesh.visible) c.mesh.visible = false;
      }
      return;
    }

    spawnTimer -= clampedDt;
    if (spawnTimer <= 0) {
      const inactive = collectibles.find((c) => !c.active);
      if (inactive) {
        spawnCollectible(wind, inactive, playerPos || parasolWorldCenter);
        spawnTimer = 1.6 + Math.random() * 1.1;
      } else {
        spawnTimer = 0.6;
      }
    }

    const captureRadius = 1.45 + parasolScoopFactor * 0.35;
    for (const c of collectibles) {
      if (!c.active) continue;
      if (c.capturedAnim > 0) {
        c.capturedAnim += clampedDt * 3.4;
        const sc = 1 + c.capturedAnim * 1.4;
        c.mesh.scale.setScalar(sc);
        c.mesh.rotation.y += clampedDt * 8;
        c.mesh.position.y += clampedDt * 1.1;
        if (c.capturedAnim >= 1) {
          c.active = false;
          c.mesh.visible = false;
        }
        continue;
      }
      c.age += clampedDt;
      wind.sampleWind(c.x, c.y, c.z, _sample);
      // Gentle lazy drift with the breeze
      c.x += _sample.vx * 0.08 * clampedDt;
      c.z += _sample.vz * 0.08 * clampedDt;
      const bobY = c.y + Math.sin(t * 2.2 + c.bobPhase) * 0.25;
      c.mesh.position.set(c.x, bobY, c.z);
      c.mesh.rotation.y = t * 1.9 + c.bobPhase;
      c.mesh.rotation.x = Math.sin(t * 1.4 + c.bobPhase) * 0.35;
      const fadeScale = Math.min(1, c.age * 2.5) * Math.min(1, (c.maxAge - c.age) * 1.8);
      c.mesh.scale.setScalar(Math.max(0.01, fadeScale));

      // Can be collected either by Camille's body OR her raised parasol!
      const px = playerPos ? playerPos.x : parasolWorldCenter.x;
      const py = playerPos ? playerPos.y + 1.25 : parasolWorldCenter.y;
      const pz = playerPos ? playerPos.z : parasolWorldCenter.z;

      const distBody = Math.hypot(c.x - px, (bobY - py) * 0.85, c.z - pz);
      const distPara = Math.hypot(
        c.x - parasolWorldCenter.x,
        (bobY - parasolWorldCenter.y) * 0.85,
        c.z - parasolWorldCenter.z
      );

      if (Math.min(distBody, distPara) < captureRadius) {
        c.capturedAnim = 0.01;
        onCollectPetal();
      } else if (c.age >= c.maxAge || Math.hypot(c.x - cx, c.z - cz) > 36) {
        c.active = false;
        c.mesh.visible = false;
      }
    }
  };

  return {
    group,
    update,
    spawnStreamlineAt,
    spawnBurst,
    resetCollectibles,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}

export { createWindVisualsSystem };
