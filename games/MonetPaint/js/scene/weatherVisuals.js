import * as THREE from "three";
import { WATER_LEVEL, walkableHeightAt } from "../world/worldGen.js";

/**
 * High-detail Impressionist Weather Visuals:
 * 1. Wind-slanted painterly rain streaks in a player-following 3D volume
 * 2. Ground/bridge rain splash rings + parasol rim drip droplets
 * 3. Layered drifting Monet river-valley mist ribbons during fog & rain
 * 4. Sunlit golden atmospheric dust/light motes during golden hour & sunbreaks
 */
export function createWeatherVisualsSystem(textures, softwareGl = false) {
  const group = new THREE.Group();
  group.name = "ImpressionistWeatherVisuals";
  const disposables = [];

  // -------------------------------------------------------------------------
  // 1. Wind-slanted Painterly Rain Streaks
  // -------------------------------------------------------------------------
  const rainCount = softwareGl ? 520 : 1650;
  const dropGeo = new THREE.PlaneGeometry(0.012, 0.78);
  const dropMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#dbe8f2"),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  disposables.push(dropGeo, dropMat);

  const rainMesh = new THREE.InstancedMesh(dropGeo, dropMat, rainCount);
  rainMesh.frustumCulled = false;
  rainMesh.renderOrder = 5;
  rainMesh.visible = false;
  group.add(rainMesh);

  const RAIN_SPAN_XZ = 34;
  const RAIN_HEIGHT = 18;
  const drops = [];
  for (let i = 0; i < rainCount; i++) {
    drops.push({
      x: (Math.random() - 0.5) * RAIN_SPAN_XZ,
      y: Math.random() * RAIN_HEIGHT,
      z: (Math.random() - 0.5) * RAIN_SPAN_XZ,
      speed: 14.5 + Math.random() * 6.5,
      lenScale: 0.72 + Math.random() * 0.68,
      rotY: Math.random() * Math.PI,
    });
  }

  // -------------------------------------------------------------------------
  // 2. Ground Rain Splash Rings + Parasol Drip Droplets
  // -------------------------------------------------------------------------
  const splashCount = softwareGl ? 55 : 150;
  const splashGeo = new THREE.RingGeometry(0.03, 0.085, 10);
  splashGeo.rotateX(-Math.PI / 2);
  const splashMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#e8f2f7"),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  disposables.push(splashGeo, splashMat);

  const splashMesh = new THREE.InstancedMesh(splashGeo, splashMat, splashCount);
  splashMesh.frustumCulled = false;
  splashMesh.renderOrder = 4;
  splashMesh.visible = false;
  group.add(splashMesh);

  const splashes = [];
  for (let i = 0; i < splashCount; i++) {
    splashes.push({
      x: 0,
      y: 0,
      z: 0,
      age: Math.random() * 0.45,
      maxAge: 0.28 + Math.random() * 0.22,
    });
  }

  // Parasol rim drips (falling softly off the edge of Camille's green canopy in rain!)
  const dripCount = 18;
  const dripGeo = new THREE.SphereGeometry(0.012, 6, 5);
  dripGeo.scale(0.75, 2.2, 0.75);
  const dripMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#e4f1f8"),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  disposables.push(dripGeo, dripMat);
  const dripMesh = new THREE.InstancedMesh(dripGeo, dripMat, dripCount);
  dripMesh.frustumCulled = false;
  dripMesh.visible = false;
  group.add(dripMesh);

  const drips = Array.from({ length: dripCount }, (_, i) => ({
    angle: (i / dripCount) * Math.PI * 2 + Math.random() * 0.3,
    x: 0,
    y: 0,
    z: 0,
    vy: 0,
    age: Math.random() * 0.7,
    maxAge: 0.45 + Math.random() * 0.35,
  }));

  // -------------------------------------------------------------------------
  // 3. Layered Drifting Monet Ground-Hugging Mist Ribbons (Uneven & Flowing)
  // -------------------------------------------------------------------------
  const mistCanvas = document.createElement("canvas");
  mistCanvas.width = 256;
  mistCanvas.height = 128;
  const mctx = mistCanvas.getContext("2d");
  // Paint overlapping multi-lobed wispy puffs so each ribbon looks organic & uneven
  const drawMistLobe = (cx, cy, rx, ry, alpha) => {
    mctx.save();
    mctx.translate(cx, cy);
    mctx.scale(1, ry / rx);
    const g = mctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    g.addColorStop(0, `rgba(246, 248, 252, ${alpha})`);
    g.addColorStop(0.42, `rgba(228, 236, 245, ${alpha * 0.52})`);
    g.addColorStop(0.78, `rgba(212, 224, 236, ${alpha * 0.14})`);
    g.addColorStop(1, "rgba(205, 218, 232, 0.0)");
    mctx.fillStyle = g;
    mctx.beginPath();
    mctx.arc(0, 0, rx, 0, Math.PI * 2);
    mctx.fill();
    mctx.restore();
  };
  drawMistLobe(92, 66, 74, 34, 0.48);
  drawMistLobe(158, 60, 78, 36, 0.44);
  drawMistLobe(56, 76, 46, 24, 0.34);
  drawMistLobe(198, 72, 48, 25, 0.32);
  drawMistLobe(126, 78, 64, 26, 0.38);
  const mistTex = new THREE.CanvasTexture(mistCanvas);
  mistTex.colorSpace = THREE.SRGBColorSpace;
  disposables.push(mistTex);

  const mistCount = softwareGl ? 22 : 44;
  // Low, elongated wisps hugging the valley & grass rather than tall vertical walls
  const mistGeo = new THREE.PlaneGeometry(15, 2.2);
  const mistMat = new THREE.MeshBasicMaterial({
    map: mistTex,
    color: new THREE.Color("#dfe7ee"),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  disposables.push(mistGeo, mistMat);

  const mistMesh = new THREE.InstancedMesh(mistGeo, mistMat, mistCount);
  mistMesh.frustumCulled = false;
  mistMesh.renderOrder = 3;
  mistMesh.visible = false;
  group.add(mistMesh);

  const MIST_SPAN = 105;
  const mistBanks = Array.from({ length: mistCount }, () => ({
    x: (Math.random() - 0.5) * MIST_SPAN,
    z: (Math.random() - 0.5) * MIST_SPAN,
    hOffset: 0.22 + Math.random() * 0.72,
    scaleX: 0.75 + Math.random() * 1.25,
    scaleY: 0.7 + Math.random() * 0.75,
    speedMul: 0.75 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
  }));

  // -------------------------------------------------------------------------
  // 4. Clear-Night Impressionist Meadow Fireflies
  // -------------------------------------------------------------------------
  const fireflyCount = softwareGl ? 28 : 78;
  const fireflyGeo = new THREE.SphereGeometry(0.042, 6, 5);
  const fireflyMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#f8f09c"),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  disposables.push(fireflyGeo, fireflyMat);
  const fireflyMesh = new THREE.InstancedMesh(fireflyGeo, fireflyMat, fireflyCount);
  fireflyMesh.frustumCulled = false;
  fireflyMesh.visible = false;
  group.add(fireflyMesh);

  const FIREFLY_SPAN = 36;
  const fireflies = Array.from({ length: fireflyCount }, () => ({
    x: (Math.random() - 0.5) * FIREFLY_SPAN,
    z: (Math.random() - 0.5) * FIREFLY_SPAN,
    h: 0.5 + Math.random() * 2.3,
    phase: Math.random() * Math.PI * 2,
    speed: 0.6 + Math.random() * 0.9,
  }));

  // Scratch transforms
  const _dummy = new THREE.Object3D();
  const _vel = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _quat = new THREE.Quaternion();
  const _windDir2 = new THREE.Vector2();

  function wrapCoord(val, center, span) {
    const half = span * 0.5;
    let d = val - center;
    if (d > half) d -= span * Math.ceil((d - half) / span);
    else if (d < -half) d += span * Math.ceil((-half - d) / span);
    return center + d;
  }

  function update(dt, weather, wind, camera, playerPos, parasolCenter) {
    const clampedDt = Math.min(dt, 0.05);
    const rain = weather.rainIntensity;
    wind.getPrevailingVector(_windDir2);

    // -----------------------------------------------------------------------
    // Update Rain Streaks
    // -----------------------------------------------------------------------
    if (rain > 0.025) {
      rainMesh.visible = true;
      dropMat.opacity = Math.min(0.62, rain * 0.58);
      // Tint rain subtly with atmospheric fog/light
      dropMat.color.copy(weather.fogColor).lerp(new THREE.Color("#f0f5fa"), 0.55);

      const windVx = _windDir2.x * wind.currentSpeed * 0.34;
      const windVz = _windDir2.y * wind.currentSpeed * 0.34;
      const activeCount = Math.floor(rainCount * (0.2 + rain * 0.8));
      rainMesh.count = activeCount;

      const baseFloor = playerPos.y - 2.5;
      for (let i = 0; i < activeCount; i++) {
        const d = drops[i];
        d.x += windVx * clampedDt;
        d.y -= d.speed * clampedDt;
        d.z += windVz * clampedDt;

        if (d.y < baseFloor) {
          d.y = baseFloor + RAIN_HEIGHT + Math.random() * 2.5;
          d.x = playerPos.x + (Math.random() - 0.5) * RAIN_SPAN_XZ;
          d.z = playerPos.z + (Math.random() - 0.5) * RAIN_SPAN_XZ;
        }
        d.x = wrapCoord(d.x, playerPos.x, RAIN_SPAN_XZ);
        d.z = wrapCoord(d.z, playerPos.z, RAIN_SPAN_XZ);

        // Hide drops directly underneath Camille's protective parasol canopy or too close to camera lens
        const dxP = d.x - parasolCenter.x;
        const dzP = d.z - parasolCenter.z;
        const underParasol =
          dxP * dxP + dzP * dzP < 0.54 && d.y < parasolCenter.y + 0.1 && d.y > playerPos.y - 0.2;
        const dCamSq =
          (d.x - camera.position.x) ** 2 +
          (d.y - camera.position.y) ** 2 +
          (d.z - camera.position.z) ** 2;
        const tooCloseToLens = dCamSq < 4.4;

        _vel.set(windVx, -d.speed, windVz).normalize();
        _quat.setFromUnitVectors(_up, _vel);
        _dummy.position.set(d.x, d.y, d.z);
        _dummy.quaternion.copy(_quat);
        _dummy.rotateY(d.rotY);
        if (underParasol || tooCloseToLens) {
          _dummy.scale.setScalar(0.0001);
        } else {
          _dummy.scale.set(1, d.lenScale * (0.75 + rain * 0.55), 1);
        }
        _dummy.updateMatrix();
        rainMesh.setMatrixAt(i, _dummy.matrix);
      }
      rainMesh.instanceMatrix.needsUpdate = true;

      // Ground rain splashes
      splashMesh.visible = true;
      splashMat.opacity = Math.min(0.45, rain * 0.44);
      const activeSplashes = Math.floor(splashCount * (0.25 + rain * 0.75));
      splashMesh.count = activeSplashes;
      for (let i = 0; i < activeSplashes; i++) {
        const sp = splashes[i];
        sp.age += clampedDt;
        if (sp.age >= sp.maxAge) {
          sp.age = 0;
          sp.maxAge = 0.24 + Math.random() * 0.22;
          const ang = Math.random() * Math.PI * 2;
          const rad = 1.2 + Math.random() * 14.5;
          sp.x = playerPos.x + Math.cos(ang) * rad;
          sp.z = playerPos.z + Math.sin(ang) * rad;
          const surf = walkableHeightAt(sp.x, sp.z);
          sp.y = Math.max(surf.y, WATER_LEVEL) + 0.035;
        }
        const prog = sp.age / sp.maxAge;
        const sc = (0.35 + prog * 1.45) * (1 - prog * 0.55);
        _dummy.position.set(sp.x, sp.y, sp.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(sc, 1, sc);
        _dummy.updateMatrix();
        splashMesh.setMatrixAt(i, _dummy.matrix);
      }
      splashMesh.instanceMatrix.needsUpdate = true;

      // Parasol rim drips
      dripMesh.visible = true;
      dripMat.opacity = Math.min(0.75, rain * 0.75);
      for (let i = 0; i < dripCount; i++) {
        const dr = drips[i];
        dr.age += clampedDt;
        if (dr.age >= dr.maxAge) {
          dr.age = 0;
          dr.maxAge = 0.42 + Math.random() * 0.35;
          dr.angle = Math.random() * Math.PI * 2;
          dr.x = parasolCenter.x + Math.cos(dr.angle) * 0.66;
          dr.y = parasolCenter.y - 0.16;
          dr.z = parasolCenter.z + Math.sin(dr.angle) * 0.66;
          dr.vy = -0.35;
        }
        dr.vy -= 11.5 * clampedDt;
        dr.x += windVx * 0.22 * clampedDt;
        dr.y += dr.vy * clampedDt;
        dr.z += windVz * 0.22 * clampedDt;
        const fade = 1 - dr.age / dr.maxAge;
        _dummy.position.set(dr.x, dr.y, dr.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(Math.max(0.01, fade));
        _dummy.updateMatrix();
        dripMesh.setMatrixAt(i, _dummy.matrix);
      }
      dripMesh.instanceMatrix.needsUpdate = true;
    } else {
      rainMesh.visible = false;
      splashMesh.visible = false;
      dripMesh.visible = false;
    }

    // -----------------------------------------------------------------------
    // Update Drifting Monet Ground-Hugging Valley Mist Ribbons
    // -----------------------------------------------------------------------
    const mistStrength = THREE.MathUtils.clamp((weather.fogDensity - 0.012) / 0.017, 0, 1);
    if (mistStrength > 0.03) {
      mistMesh.visible = true;
      mistMat.opacity = mistStrength * 0.40;
      mistMat.color.copy(weather.fogColor).lerp(new THREE.Color("#f6f4ef"), 0.28);

      const baseDriftX = _windDir2.x * Math.max(1.15, wind.currentSpeed * 0.28);
      const baseDriftZ = _windDir2.y * Math.max(1.15, wind.currentSpeed * 0.28);
      const t = wind.elapsedTime;
      const camYaw = Math.atan2(
        camera.position.x - playerPos.x,
        camera.position.z - playerPos.z
      );

      for (let i = 0; i < mistCount; i++) {
        const m = mistBanks[i];
        // Uneven meandering flow velocity per mist ribbon
        const swirl = Math.sin(t * 0.35 + m.phase) * 0.35;
        m.x += (baseDriftX * m.speedMul - _windDir2.y * swirl) * clampedDt;
        m.z += (baseDriftZ * m.speedMul + _windDir2.x * swirl) * clampedDt;
        m.x = wrapCoord(m.x, playerPos.x, MIST_SPAN);
        m.z = wrapCoord(m.z, playerPos.z, MIST_SPAN);

        const groundY = Math.max(walkableHeightAt(m.x, m.z).terrainY, WATER_LEVEL);
        // Keep mist strictly in low ground & valleys; hilltops (> 0.65m) stay completely clear!
        const valleyMask = 1.0 - THREE.MathUtils.smoothstep(groundY, -1.6, 0.65);
        const bob = Math.sin(t * 0.55 + m.phase) * 0.14;
        const dCam = Math.hypot(m.x - camera.position.x, m.z - camera.position.z);
        const camFade = THREE.MathUtils.smoothstep(dCam, 5, 16);
        const visScale = valleyMask * camFade;

        _dummy.position.set(m.x, groundY + m.hOffset + bob, m.z);
        _dummy.rotation.set(-0.38, camYaw, 0, "YXZ");
        _dummy.scale.set(m.scaleX * visScale, m.scaleY * visScale, 1);
        _dummy.updateMatrix();
        mistMesh.setMatrixAt(i, _dummy.matrix);
      }
      mistMesh.instanceMatrix.needsUpdate = true;
    } else {
      mistMesh.visible = false;
    }

    // -----------------------------------------------------------------------
    // Update Clear-Night Impressionist Fireflies
    // -----------------------------------------------------------------------
    const fireflyVis = weather.nightFactor * Math.max(0, 1 - rain * 2.5);
    if (fireflyVis > 0.08) {
      fireflyMesh.visible = true;
      fireflyMat.opacity = Math.min(0.9, fireflyVis * 0.88);
      const t = wind.elapsedTime;
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflies[i];
        f.x += (Math.sin(t * 0.7 + f.phase) * 0.45 + _windDir2.x * 0.15) * clampedDt;
        f.z += (Math.cos(t * 0.6 + f.phase * 1.3) * 0.45 + _windDir2.y * 0.15) * clampedDt;
        f.x = wrapCoord(f.x, playerPos.x, FIREFLY_SPAN);
        f.z = wrapCoord(f.z, playerPos.z, FIREFLY_SPAN);
        const baseY = Math.max(walkableHeightAt(f.x, f.z).terrainY, WATER_LEVEL);
        const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * (2.4 + f.speed) + f.phase), 2.2);
        const bob = Math.sin(t * 1.6 + f.phase) * 0.28;
        _dummy.position.set(f.x, baseY + f.h + bob, f.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(0.35 + pulse * 1.15);
        _dummy.updateMatrix();
        fireflyMesh.setMatrixAt(i, _dummy.matrix);
      }
      fireflyMesh.instanceMatrix.needsUpdate = true;
    } else {
      fireflyMesh.visible = false;
    }
  }

  function dispose() {
    disposables.forEach((d) => d.dispose());
    rainMesh.dispose();
    splashMesh.dispose();
    dripMesh.dispose();
    mistMesh.dispose();
    fireflyMesh.dispose();
  }

  return {
    group,
    update,
    dispose,
  };
}
