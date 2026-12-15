// ===========================================================================
// OFFICE ENTRANCE (FLOOR 88: Sky-Lift Arrival, Aquarium, Vending Cannon, Laser Gate)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    officeEntranceEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeCanvasTex, floorAOTex, windowGlassTex, woodMat, buildPlant
  } = DB;

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- 1. Sleek Corporate Charcoal-Blue Carpet + Tile Walkway ----
  const entFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#3c526b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2d3f54';
    ctx.fillRect(0, h * 0.34, w, h * 0.32);
    ctx.strokeStyle = 'rgba(180, 210, 240, 0.22)';
    ctx.lineWidth = 4;
    for (let i = 0; i <= w; i += 128) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
    }
  });
  entFloorTex.wrapS = THREE.RepeatWrapping;
  entFloorTex.wrapT = THREE.RepeatWrapping;
  entFloorTex.repeat.set(14, 1);

  const entFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(66, 12.6),
    new THREE.MeshLambertMaterial({ color: 0xeef5fc, map: entFloorTex })
  );
  entFloor.rotation.x = -Math.PI / 2;
  entFloor.position.set(28, 0, 0.4);
  entFloor.receiveShadow = true;
  officeEntranceEnvGroup.add(entFloor);

  if (floorAOTex) {
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(66, 12.0),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.50, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.set(28, 0.006, 0.4);
    officeEntranceEnvGroup.add(ao);
  }

  // ---- 2. Back Reception Wall & Ceiling ----
  const wallMat = createStylizedMat(0xcbd7e4, { shadowTint: 0x7b8ea4, envAO: 0.5 });
  const goldMat = createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.85 });
  const chromeMat = createStylizedMat(0xcbd5e1, { shadowTint: 0x64748b, specStrength: 0.7 });
  officeEntranceEnvGroup.add(
    boxAt(66, 5.8, 0.5, 28, 2.9, -4.5, wallMat),
    boxAt(66, 0.4, 12.6, 28, 6.0, 0.4, createStylizedMat(0xa5b4c6), false)
  );

  // ---- 3. Left Sky-Lift Arrival Doors ("88F") ----
  const sign88Tex = makeCanvasTex(192, 64, (ctx, w, h) => {
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 34px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('88F SKY LIFT', w * 0.5, 44);
  });
  officeEntranceEnvGroup.add(
    boxAt(2.2, 5.8, 3.6, -1.2, 2.9, -0.4, createStylizedMat(0x1e293b)),
    boxAt(0.25, 0.72, 2.4, -0.05, 4.4, -0.4, createStylizedMat(0xffffff, { map: sign88Tex }))
  );
  const entranceLiftDoorL = boxAt(0.14, 3.8, 1.35, 0.02, 1.9, -0.4 - 0.68, goldMat);
  const entranceLiftDoorR = boxAt(0.14, 3.8, 1.35, 0.02, 1.9, -0.4 + 0.68, goldMat);
  officeEntranceEnvGroup.add(entranceLiftDoorL, entranceLiftDoorR);

  // ---- 4. Reception Desk, Neon Corporate Sign & Blue Aquarium Tank ----
  const corpTex = makeCanvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 34px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('APEX CORP — FLOOR 88', w * 0.5, 54);
    ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 20px "Chakra Petch", sans-serif';
    ctx.fillText('SYNERGY & DOWNSIZING DIVISION', w * 0.5, 96);
  });
  officeEntranceEnvGroup.add(
    boxAt(5.6, 1.25, 0.18, 11.5, 4.3, -4.18, createStylizedMat(0xffffff, { map: corpTex })),
    boxAt(4.8, 1.15, 1.1, 11.5, 0.575, -3.1, woodMat || createStylizedMat(0x7c4a24)),
    boxAt(5.0, 0.12, 1.3, 11.5, 1.18, -3.1, createStylizedMat(0xf8fafc))
  );

  // Giant Glowing Aquarium Tank
  const tankGlass = createStylizedMat(0x38bdf8, { shadowTint: 0x0284c7, transparent: true, alpha: 0.45, specStrength: 0.9 });
  officeEntranceEnvGroup.add(
    boxAt(4.2, 0.9, 1.1, 17.8, 0.45, -3.75, createStylizedMat(0x1e293b)),
    boxAt(4.0, 2.2, 0.9, 17.8, 2.0, -3.75, tankGlass)
  );
  const entranceFishGroup = new THREE.Group();
  entranceFishGroup.position.set(17.8, 2.0, -3.75);
  const fishColors = [0xff7043, 0xfacc15, 0x22d3ee, 0xf472b6, 0xa3e635];
  for (let i = 0; i < 6; i++) {
    const fg = new THREE.Group();
    const fBody = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), createStylizedMat(fishColors[i % fishColors.length]));
    fBody.scale.set(1.5, 0.9, 0.6);
    fg.add(fBody);
    fg.position.set(-1.2 + i * 0.48, -0.45 + (i % 3) * 0.42, (i % 2 === 0 ? 0.14 : -0.14));
    fg.userData = { baseX: fg.position.x, baseY: fg.position.y, phase: i * 1.1 };
    entranceFishGroup.add(fg);
  }
  officeEntranceEnvGroup.add(entranceFishGroup);

  // ---- 5. Hall of Fame ("EMPLOYEE OF THE MONTH: VICTOR VANCE") ----
  const ceoPicTex = makeCanvasTex(192, 240, (ctx, w, h) => {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#f1bd94'; ctx.beginPath(); ctx.arc(w * 0.5, 92, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(62, 48, 68, 22);
    ctx.fillStyle = '#141926'; ctx.fillRect(66, 82, 24, 12); ctx.fillRect(102, 82, 24, 12);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(86, 126, 20, 48);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 16px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('VICTOR VANCE', w * 0.5, 198);
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 12px "Chakra Petch", sans-serif';
    ctx.fillText('EMP OF MONTH x48', w * 0.5, 220);
  });
  [23.0, 27.5].forEach((px) => {
    officeEntranceEnvGroup.add(
      boxAt(1.6, 2.0, 0.14, px, 3.3, -4.18, createStylizedMat(0xffffff, { map: ceoPicTex }))
    );
    if (buildPlant) buildPlant(px + 2.0, -3.5, 1.15);
  });

  // ---- 6. Interactive Red Soda Vending Machine (x = 34.5, z = -2.6) ----
  const vendTex = makeCanvasTex(192, 320, (ctx, w, h) => {
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#18181b'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#bae6fd'; ctx.fillRect(20, 24, w - 70, 168);
    ctx.fillStyle = '#facc15'; ctx.font = 'bold 26px "Bangers", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FIZZ-O', 76, 82);
    ctx.fillStyle = '#ef4444'; ctx.fillText('COLA!', 76, 120);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(24, 214, w - 48, 72);
  });
  const vendGroup = new THREE.Group();
  vendGroup.position.set(34.5, 0, -2.65);
  const vendBox = boxAt(1.5, 2.55, 1.1, 0, 1.275, 0, createStylizedMat(0xffffff, { map: vendTex }));
  vendGroup.add(vendBox);
  officeEntranceEnvGroup.add(vendGroup);
  const entranceVending = { x: 34.5, z: -2.65, group: vendGroup, shakeTimer: 0, foodDropped: false };

  // ---- 7. Biometric Laser Security Gate (x = 45.5) ----
  const gateX = 45.5;
  officeEntranceEnvGroup.add(
    boxAt(0.45, 3.3, 0.45, gateX, 1.65, -2.35, chromeMat),
    boxAt(0.45, 3.3, 0.45, gateX, 1.65, 4.15, chromeMat),
    boxAt(0.6, 0.4, 7.0, gateX, 3.4, 0.9, createStylizedMat(0x1e293b))
  );
  const entranceLaserBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 6.4, 10),
    new THREE.MeshBasicMaterial({ color: 0xff1744, transparent: true, opacity: 0.90 })
  );
  entranceLaserBeam.rotation.x = Math.PI / 2;
  entranceLaserBeam.position.set(gateX, 0.45, 0.9);
  const entranceLaserFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, 6.2),
    new THREE.MeshBasicMaterial({ color: 0xff1744, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  entranceLaserFloor.rotation.x = -Math.PI / 2;
  entranceLaserFloor.position.set(gateX, 0.015, 0.9);
  officeEntranceEnvGroup.add(entranceLaserBeam, entranceLaserFloor);

  // ---- 8. Right Double Glass Doors ("CUBICLE FLOOR ->") ----
  const exitSignTex = makeCanvasTex(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 24px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('CUBICLE FLOOR →', w * 0.5, 42);
  });
  const doorGlassMat = createStylizedMat(0xbfe8ff, {
    map: windowGlassTex, transparent: true, alpha: 0.58, specStrength: 0.85
  });
  officeEntranceEnvGroup.add(
    boxAt(2.4, 5.8, 3.8, 57.6, 2.9, -0.4, createStylizedMat(0x1e293b)),
    boxAt(0.25, 0.72, 2.8, 56.3, 4.4, -0.4, createStylizedMat(0xffffff, { map: exitSignTex }))
  );
  const entranceExitDoorL = boxAt(0.14, 3.8, 1.35, 56.3, 1.9, -0.4 - 0.68, doorGlassMat);
  const entranceExitDoorR = boxAt(0.14, 3.8, 1.35, 56.3, 1.9, -0.4 + 0.68, doorGlassMat);
  officeEntranceEnvGroup.add(entranceExitDoorL, entranceExitDoorR);

  Object.assign(DB, {
    entranceLiftDoorL,
    entranceLiftDoorR,
    entranceFishGroup,
    entranceVending,
    entranceLaserBeam,
    entranceLaserFloor,
    entranceExitDoorL,
    entranceExitDoorR,
  });
})(window.DailyBrawl);
