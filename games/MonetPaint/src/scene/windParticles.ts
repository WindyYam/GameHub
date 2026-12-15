import * as THREE from 'three';
import { WindEngine, WindSample } from '../engine/windEngine';
import { groundHeightAt } from './hillsideTerrain';

interface PollenParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rot: number;
  rotSpeed: number;
  scale: number;
  phase: number;
}

export interface BreezeCollectible {
  active: boolean;
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  age: number;
  maxAge: number;
  bobPhase: number;
  capturedAnim: number; // 0 = flying, >0 = celebratory burst fade
}

export interface WindStreamline {
  mesh: THREE.Mesh;
  geometry: THREE.BufferGeometry;
  history: THREE.Vector3[];
  head: THREE.Vector3;
  age: number;
  maxAge: number;
  active: boolean;
}

export interface WindVisualsSystem {
  group: THREE.Group;
  update: (
    wind: WindEngine,
    dt: number,
    playMode: boolean,
    parasolWorldCenter: THREE.Vector3,
    parasolScoopFactor: number,
    onCollectPetal: () => void
  ) => void;
  spawnStreamlineAt: (x: number, y: number, z: number) => void;
  resetCollectibles: () => void;
  dispose: () => void;
}

/**
 * Manages wind-advected painterly pollen/petals, delicate visual wind-brush streamlines,
 * and Play-mode golden sunlit blossom collectibles that drift along the live wind field.
 */
export function createWindVisualsSystem(): WindVisualsSystem {
  const group = new THREE.Group();
  group.name = 'WindVisuals';
  const disposables: Array<{ dispose: () => void }> = [];

  // 1. 220 Floating Painterly Petals & Pollen Motes (InstancedMesh)
  const pollenCount = 220;
  const petalGeo = new THREE.CircleGeometry(0.031, 9);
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
    new THREE.Color('#f6e58d'), // golden buttercup petal
    new THREE.Color('#faf3de'), // sunlit ivory daisy
    new THREE.Color('#dbe8f0'), // airy dandelion wisp
    new THREE.Color('#c8d97c'), // backlit lime leaf speck
    new THREE.Color('#f2d06b'), // warm ochre gold
  ];

  const particles: PollenParticle[] = [];
  for (let i = 0; i < pollenCount; i++) {
    const x = (Math.random() - 0.5) * 16;
    const z = -5 + Math.random() * 12;
    const groundY = groundHeightAt(x, z);
    particles.push({
      x,
      y: groundY + 0.35 + Math.random() * 4.4,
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

  // 2. Delicate Impressionist Brush-Stroke Wind Streamlines (10 ribbon trails)
  const streamCount = 10;
  const trailPts = 14;
  const streamlines: WindStreamline[] = [];
  const streamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#fbf7ec'),
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  disposables.push(streamMat);

  for (let s = 0; s < streamCount; s++) {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(trailPts * 2 * 3);
    const indices: number[] = [];
    for (let i = 0; i < trailPts - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setIndex(indices);
    disposables.push(geo);

    const mesh = new THREE.Mesh(geo, streamMat);
    mesh.frustumCulled = false;
    group.add(mesh);

    const startX = -7 + Math.random() * 12;
    const startZ = -3 + Math.random() * 7;
    const startY = groundHeightAt(startX, startZ) + 0.9 + Math.random() * 3.1;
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

  // 3. Play Mode Collectible Sunlit Blossom Currents (6 painterly golden-ivory blossom rings)
  const collectibleCount = 6;
  const collectibles: BreezeCollectible[] = [];

  const coreGeo = new THREE.OctahedronGeometry(0.14, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#fce570'),
    transparent: true,
    opacity: 0.95,
  });
  const haloGeo = new THREE.TorusGeometry(0.28, 0.024, 8, 24);
  const haloMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#fff9e2'),
    transparent: true,
    opacity: 0.72,
  });
  const orbitPetalGeo = new THREE.CircleGeometry(0.065, 10);
  orbitPetalGeo.scale(1, 0.55, 1);
  const orbitPetalMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#f7d552'),
    side: THREE.DoubleSide,
  });
  disposables.push(coreGeo, coreMat, haloGeo, haloMat, orbitPetalGeo, orbitPetalMat);

  for (let i = 0; i < collectibleCount; i++) {
    const cGroup = new THREE.Group();
    const core = new THREE.Mesh(coreGeo, coreMat);
    const halo = new THREE.Mesh(haloGeo, haloMat);
    cGroup.add(core, halo);

    // 4 tiny floating petals orbiting the sunlit core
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
      maxAge: 7.5,
      bobPhase: i * 1.15,
      capturedAnim: 0,
    });
  }

  // Reusable scratch objects (zero GC in loop)
  const _dummy = new THREE.Object3D();
  const _sample: WindSample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _dir2 = new THREE.Vector2();
  const _ribbonSide = new THREE.Vector3();
  const _tangent = new THREE.Vector3();
  const _worldUp = new THREE.Vector3(0, 1, 0);
  let spawnTimer = 0.7;

  const spawnCollectible = (wind: WindEngine, slot: BreezeCollectible) => {
    wind.getPrevailingVector(_dir2);
    // Spawn upwind of Camille's parasol so it drifts gracefully right across her reach zone!
    const distUpwind = 4.6 + Math.random() * 2.2;
    const lateralOffset = (Math.random() - 0.5) * 1.9;
    const targetX = 0.42;
    const targetZ = 0.28;

    slot.x = targetX - _dir2.x * distUpwind - _dir2.y * lateralOffset;
    slot.z = targetZ - _dir2.y * distUpwind + _dir2.x * lateralOffset;
    slot.y = groundHeightAt(slot.x, slot.z) + 2.05 + (Math.random() - 0.5) * 0.75;
    slot.age = 0;
    slot.maxAge = 7.5;
    slot.capturedAnim = 0;
    slot.active = true;
    slot.mesh.visible = true;
    slot.mesh.scale.setScalar(1);
    slot.mesh.position.set(slot.x, slot.y, slot.z);
  };

  const spawnStreamlineAt = (x: number, y: number, z: number) => {
    // Pick oldest streamline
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
    spawnTimer = 0.4;
    for (const c of collectibles) {
      c.active = false;
      c.capturedAnim = 0;
      c.mesh.visible = false;
    }
  };

  const update = (
    wind: WindEngine,
    dt: number,
    playMode: boolean,
    parasolWorldCenter: THREE.Vector3,
    parasolScoopFactor: number,
    onCollectPetal: () => void
  ) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;
    wind.getPrevailingVector(_dir2);

    // 1. Update airborne petals & pollen
    for (let i = 0; i < pollenCount; i++) {
      const p = particles[i];
      wind.sampleWind(p.x, p.y, p.z, _sample);

      const speedFactor = 0.26;
      p.vx = THREE.MathUtils.damp(p.vx, _sample.vx * speedFactor, 4.0, clampedDt);
      p.vy = THREE.MathUtils.damp(
        p.vy,
        _sample.vy * 0.3 + Math.sin(t * 2.1 + p.phase) * 0.22 - 0.06,
        3.5,
        clampedDt
      );
      p.vz = THREE.MathUtils.damp(p.vz, _sample.vz * speedFactor, 4.0, clampedDt);

      p.x += p.vx * clampedDt;
      p.y += p.vy * clampedDt;
      p.z += p.vz * clampedDt;
      p.rot += (p.rotSpeed + _sample.speed * 0.22) * clampedDt;

      // Wrap around the hillside volume smoothly
      const gY = groundHeightAt(p.x, p.z);
      if (p.x > 9.5 || p.x < -9.5 || p.z > 8.0 || p.z < -7.5 || p.y < gY + 0.15 || p.y > 6.6) {
        const spawnSide = (Math.random() - 0.5) * 14.0;
        p.x = -_dir2.x * (6.5 + Math.random() * 2.5) - _dir2.y * spawnSide;
        p.z = -_dir2.y * (6.5 + Math.random() * 2.5) + _dir2.x * spawnSide;
        p.y = groundHeightAt(p.x, p.z) + 0.4 + Math.random() * 4.2;
        p.vx = _dir2.x * wind.currentSpeed * 0.22;
        p.vz = _dir2.y * wind.currentSpeed * 0.22;
      }

      _dummy.position.set(p.x, p.y, p.z);
      _dummy.rotation.set(p.rot * 0.7, p.rot, Math.sin(t * 2.0 + p.phase) * 0.8);
      _dummy.scale.setScalar(p.scale);
      _dummy.updateMatrix();
      pollenMesh.setMatrixAt(i, _dummy.matrix);
    }
    pollenMesh.instanceMatrix.needsUpdate = true;

    // 2. Update painterly wind streamlines
    const visOpacity = THREE.MathUtils.clamp((wind.currentSpeed - 2.0) / 14.0, 0.08, 0.42);
    streamMat.opacity = visOpacity * 0.32;

    for (let s = 0; s < streamCount; s++) {
      const st = streamlines[s];
      st.age += clampedDt;
      if (st.age >= st.maxAge) {
        // Respawn upwind across the hillside
        const lateral = (Math.random() - 0.5) * 10.5;
        st.head.set(
          -_dir2.x * (5.5 + Math.random() * 2.5) - _dir2.y * lateral,
          0,
          -_dir2.y * (5.5 + Math.random() * 2.5) + _dir2.x * lateral
        );
        st.head.y = groundHeightAt(st.head.x, st.head.z) + 0.8 + Math.random() * 3.4;
        for (let i = 0; i < trailPts; i++) {
          st.history[i].copy(st.head);
        }
        st.age = 0;
        st.maxAge = 1.6 + Math.random() * 1.4;
      }

      wind.sampleWind(st.head.x, st.head.y, st.head.z, _sample);
      const adv = 0.42;
      st.head.x += _sample.vx * adv * clampedDt;
      st.head.y += (_sample.vy * 0.35 + Math.sin(t * 3.0 + s) * 0.16) * clampedDt;
      st.head.z += _sample.vz * adv * clampedDt;

      // Shift trail points smoothly
      for (let i = trailPts - 1; i > 0; i--) {
        st.history[i].lerp(st.history[i - 1], Math.min(1, clampedDt * 24));
      }
      st.history[0].copy(st.head);

      // Build tapered brushstroke ribbon geometry
      const posAttr = st.geometry.attributes.position as THREE.BufferAttribute;
      const lifeEnv = Math.sin(THREE.MathUtils.clamp(st.age / st.maxAge, 0, 1) * Math.PI);
      for (let i = 0; i < trailPts; i++) {
        const cur = st.history[i];
        const next = st.history[Math.min(trailPts - 1, i + 1)];
        _tangent.subVectors(cur, next);
        if (_tangent.lengthSq() < 0.00001) _tangent.set(_dir2.x, 0, _dir2.y);
        _tangent.normalize();
        _ribbonSide.crossVectors(_tangent, _worldUp).normalize();

        const taper = Math.sin((i / (trailPts - 1)) * Math.PI) * 0.029 * lifeEnv;
        posAttr.setXYZ(i * 2, cur.x - _ribbonSide.x * taper, cur.y - taper * 0.35, cur.z - _ribbonSide.z * taper);
        posAttr.setXYZ(i * 2 + 1, cur.x + _ribbonSide.x * taper, cur.y + taper * 0.35, cur.z + _ribbonSide.z * taper);
      }
      posAttr.needsUpdate = true;
    }

    // 3. Play Mode Collectible Sunlit Blossom Streams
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
        spawnCollectible(wind, inactive);
        spawnTimer = 1.45 + Math.random() * 0.9;
      } else {
        spawnTimer = 0.5;
      }
    }

    // Capture radius widens pleasantly when the parasol is angled to scoop the breeze!
    const captureRadius = 1.08 + parasolScoopFactor * 0.42;

    for (const c of collectibles) {
      if (!c.active) continue;

      if (c.capturedAnim > 0) {
        c.capturedAnim += clampedDt * 3.4;
        const sc = 1.0 + c.capturedAnim * 1.4;
        c.mesh.scale.setScalar(sc);
        c.mesh.rotation.y += clampedDt * 8.0;
        c.mesh.position.y += clampedDt * 1.1;
        if (c.capturedAnim >= 1.0) {
          c.active = false;
          c.mesh.visible = false;
        }
        continue;
      }

      c.age += clampedDt;
      wind.sampleWind(c.x, c.y, c.z, _sample);
      const driftSpeed = Math.max(2.6, Math.min(7.5, _sample.speed * 0.36));
      const lenXZ = Math.hypot(_sample.vx, _sample.vz) || 1;

      c.x += (_sample.vx / lenXZ) * driftSpeed * clampedDt;
      c.z += (_sample.vz / lenXZ) * driftSpeed * clampedDt;

      // Gently guide toward parasol height band as it crosses the hilltop
      const desiredY = parasolWorldCenter.y + Math.sin(t * 2.2 + c.bobPhase) * 0.42;
      c.y = THREE.MathUtils.damp(c.y, desiredY, 1.4, clampedDt);

      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = t * 1.9 + c.bobPhase;
      c.mesh.rotation.x = Math.sin(t * 1.4 + c.bobPhase) * 0.35;

      const fadeScale = Math.min(1, c.age * 2.5) * Math.min(1, (c.maxAge - c.age) * 1.8);
      c.mesh.scale.setScalar(Math.max(0.01, fadeScale));

      // Check capture proximity to Camille's parasol canopy!
      const distToParasol = Math.hypot(
        c.x - parasolWorldCenter.x,
        (c.y - parasolWorldCenter.y) * 0.85,
        c.z - parasolWorldCenter.z
      );

      if (distToParasol < captureRadius) {
        c.capturedAnim = 0.01;
        onCollectPetal();
      } else if (c.age >= c.maxAge) {
        c.active = false;
        c.mesh.visible = false;
      }
    }
  };

  return {
    group,
    update,
    spawnStreamlineAt,
    resetCollectibles,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
