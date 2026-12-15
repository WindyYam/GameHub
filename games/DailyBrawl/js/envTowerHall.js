// ===========================================================================
// INTERNATIONAL TOWER HALL (Luxury Atrium, Metal Detector, Golden Globe & Wet Floor)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    towerHallEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeLathePart, makeCanvasTex, floorAOTex, windowGlassTex, buildPlant
  } = DB;

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- 1. Glossy Black & Gold Veined Checkered Marble Floor ----
  const atriumFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    const sz = 128;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const dark = (r + c) % 2 === 0;
        ctx.fillStyle = dark ? '#242b36' : '#f1ebe0';
        ctx.fillRect(c * sz, r * sz, sz, sz);
        ctx.strokeStyle = dark ? 'rgba(212, 175, 55, 0.25)' : 'rgba(140, 125, 105, 0.24)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(c * sz + 12, r * sz + 20);
        ctx.bezierCurveTo(c * sz + 64, r * sz + 40, c * sz + 80, r * sz + 90, c * sz + 114, r * sz + 116);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = '#b48a34'; ctx.lineWidth = 4;
    for (let i = 0; i <= w; i += sz) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  });
  atriumFloorTex.wrapS = THREE.RepeatWrapping;
  atriumFloorTex.wrapT = THREE.RepeatWrapping;
  atriumFloorTex.repeat.set(14, 3);

  const atriumFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 12.6),
    new THREE.MeshPhongMaterial({ color: 0xffffff, map: atriumFloorTex, specular: 0x9aa4b2, shininess: 22 })
  );
  atriumFloor.rotation.x = -Math.PI / 2;
  atriumFloor.position.set(30, 0, 0.4);
  atriumFloor.receiveShadow = true;
  towerHallEnvGroup.add(atriumFloor);

  if (floorAOTex) {
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(72, 12.0),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.48, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.set(30, 0.005, 0.4);
    towerHallEnvGroup.add(ao);
  }

  // Central Brass Medallion
  const medallion = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 2.2, 28),
    createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.9 })
  );
  medallion.rotation.x = -Math.PI / 2;
  medallion.position.set(28.0, 0.012, 0.2);
  towerHallEnvGroup.add(medallion);

  // ---- 2. Soaring Fluted Marble Pillars + Glass Atrium Backdrop ----
  const marbleMat = createStylizedMat(0xf4eee4, { shadowTint: 0xa89f92, specStrength: 0.25 });
  const goldMat = createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.9 });
  const glassMat = createStylizedMat(0xdbf0ff, {
    map: windowGlassTex, shadowTint: 0x7cb8d8, transparent: true, alpha: 0.24, depthWrite: false, side: THREE.DoubleSide
  });

  towerHallEnvGroup.add(
    boxAt(72, 1.4, 0.5, 30, 0.7, -4.6, marbleMat),
    boxAt(72, 1.0, 0.6, 30, 6.2, -4.6, marbleMat),
    boxAt(72, 0.4, 12.6, 30, 6.8, 0.4, createStylizedMat(0xe5dfd4), false)
  );
  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(70, 4.4), glassMat);
  backGlass.position.set(30, 3.6, -4.45);
  towerHallEnvGroup.add(backGlass);

  for (let px = 4; px <= 56; px += 8) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 6.4, 14), marbleMat);
    col.position.set(px, 3.2, -4.1);
    col.castShadow = true;
    addHullOutline(col, true);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.44, 0.36, 14), goldMat);
    cap.position.set(px, 6.1, -4.1);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.38, 1.1), goldMat);
    base.position.set(px, 0.19, -4.1);
    towerHallEnvGroup.add(col, cap, base);
    if (buildPlant && px % 16 === 4) buildPlant(px + 3.2, -3.5, 1.35);
  }

  // ---- 3. Security Metal Detector & Turnstile Gate (x = 16.5) ----
  const archMat = createStylizedMat(0x334155, { shadowTint: 0x1e293b, specStrength: 0.65 });
  const archGroup = new THREE.Group();
  archGroup.position.set(16.5, 0, -1.6);
  archGroup.add(
    boxAt(0.42, 3.2, 0.85, -0.95, 1.6, 0, archMat),
    boxAt(0.42, 3.2, 0.85, 0.95, 1.6, 0, archMat),
    boxAt(2.4, 0.45, 0.90, 0, 3.35, 0, archMat)
  );
  const towerScannerLight = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.22, 0.94),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  towerScannerLight.position.set(0, 3.38, 0.02);
  archGroup.add(towerScannerLight);

  const gatePivot = new THREE.Group();
  gatePivot.position.set(0.95, 1.05, 0.55);
  const bar = boxAt(0.10, 0.12, 2.2, 0, 0, 1.1, createStylizedMat(0xef4444));
  gatePivot.add(bar);
  archGroup.add(gatePivot);
  towerHallEnvGroup.add(archGroup);

  // ---- 4. Giant Rotating Golden Globe Sculpture (x = 28.0) ----
  const globeBase = makeLathePart([[1.1, 0], [0.85, 0.9], [1.0, 1.05]], 18, marbleMat, true);
  globeBase.position.set(28.0, 0, -3.4);
  const towerGlobe = new THREE.Mesh(new THREE.SphereGeometry(1.15, 18, 14), goldMat);
  towerGlobe.position.set(28.0, 2.35, -3.4);
  addHullOutline(towerGlobe, false);
  const towerGlobeRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.08, 8, 28), goldMat);
  towerGlobeRing.position.set(28.0, 2.35, -3.4);
  towerGlobeRing.rotation.x = 0.45;
  towerHallEnvGroup.add(globeBase, towerGlobe, towerGlobeRing);

  // ---- 5. Luxury Espresso Bar (x = 38.0) ----
  const espressoMat = createStylizedMat(0x4a2e1b, { shadowTint: 0x261409 });
  const menuTex = makeCanvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#14261c'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#6ee7b7'; ctx.lineWidth = 4; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 22px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('$18 ARTISANAL LATTE', w * 0.5, 42);
    ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 16px "Chakra Petch", sans-serif';
    ctx.fillText('SYNERGY ROASTERY', w * 0.5, 74);
  });
  towerHallEnvGroup.add(
    boxAt(5.2, 1.18, 1.2, 38.0, 0.59, -3.7, espressoMat),
    boxAt(1.2, 0.85, 0.8, 37.5, 1.60, -3.7, createStylizedMat(0xcbd5e1, { specStrength: 0.85 })),
    boxAt(3.8, 1.1, 0.16, 38.0, 3.6, -4.3, createStylizedMat(0xffffff, { map: menuTex }))
  );

  // ---- 6. Slippery Wet-Floor Caution Zones ----
  const towerWetZones = [
    { minX: 21.8, maxX: 26.2, minZ: -1.4, maxZ: 2.8 },
    { minX: 43.8, maxX: 48.2, minZ: -1.4, maxZ: 2.8 }
  ];
  const wetMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.42, depthWrite: false });
  const coneMat = createStylizedMat(0xfacc15, { shadowTint: 0xa16207 });
  towerWetZones.forEach((wz) => {
    const cx = (wz.minX + wz.maxX) * 0.5;
    const cz = (wz.minZ + wz.maxZ) * 0.5;
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(2.1, 20), wetMat);
    puddle.rotation.x = -Math.PI / 2;
    puddle.scale.set(1.15, 0.85, 1);
    puddle.position.set(cx, 0.014, cz);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 4), coneMat);
    cone.position.set(cx - 1.5, 0.325, -1.65);
    addHullOutline(cone, true);
    towerHallEnvGroup.add(puddle, cone);
  });

  // ---- 7. Right Sky Express Elevator Portal ("1F -> 88F") ----
  const liftTex = makeCanvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 26px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SKY EXPRESS', w * 0.5, 42);
    ctx.fillStyle = '#4ade80'; ctx.font = 'bold 22px "Chakra Petch", sans-serif';
    ctx.fillText('▲ 1F  ➜  88F', w * 0.5, 76);
  });
  towerHallEnvGroup.add(
    boxAt(3.8, 5.8, 2.2, 60.2, 2.9, -0.4, goldMat),
    boxAt(2.8, 0.9, 0.3, 58.3, 4.6, -0.4, createStylizedMat(0xffffff, { map: liftTex }))
  );
  const towerLiftDoorL = boxAt(0.16, 3.8, 1.35, 58.8, 1.9, -0.4 - 0.68, goldMat);
  const towerLiftDoorR = boxAt(0.16, 3.8, 1.35, 58.8, 1.9, -0.4 + 0.68, goldMat);
  towerHallEnvGroup.add(towerLiftDoorL, towerLiftDoorR);

  Object.assign(DB, {
    towerGlobe,
    towerGlobeRing,
    towerScannerLight,
    towerGateArm: gatePivot,
    towerWetZones,
    towerLiftDoorL,
    towerLiftDoorR,
  });
})(window.DailyBrawl);
