// ===========================================================================
// CEO PENTHOUSE BOSS ROOM (Sunset Boardroom, Helicopter, Stock Ticker, Laser & Drone)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    bossRoomEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeCanvasTex, floorAOTex, windowGlassTex, woodMat
  } = DB;

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- 1. Plush Executive Burgundy Carpet with Gold Trim ----
  const bossFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#5c1926';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4a644';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    for (let i = 0; i < 800; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,220,180,0.04)' : 'rgba(20,5,10,0.12)';
      ctx.fillRect((i * 71) % w, (i * 113) % h, 2, 2);
    }
  });
  bossFloorTex.wrapS = THREE.RepeatWrapping;
  bossFloorTex.wrapT = THREE.RepeatWrapping;
  bossFloorTex.repeat.set(4, 2);

  const bossFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 13.0),
    new THREE.MeshLambertMaterial({ color: 0xfff5f5, map: bossFloorTex })
  );
  bossFloor.rotation.x = -Math.PI / 2;
  bossFloor.position.set(13, 0, 0.4);
  bossFloor.receiveShadow = true;
  bossRoomEnvGroup.add(bossFloor);

  if (floorAOTex) {
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 12.6),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.set(13, 0.006, 0.4);
    bossRoomEnvGroup.add(ao);
  }

  // Central Golden "$" Crest on Floor
  const crestTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4a121d';
    ctx.beginPath(); ctx.arc(128, 128, 118, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 130px "Bangers", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('$', 128, 136);
  });
  const crest = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 28),
    new THREE.MeshBasicMaterial({ map: crestTex, transparent: true, opacity: 0.88 })
  );
  crest.rotation.x = -Math.PI / 2;
  crest.position.set(12.5, 0.014, 0.3);
  bossRoomEnvGroup.add(crest);

  // ---- 2. Walnut Wainscoting, Panoramic Sunset Glass & Coffered Ceiling ----
  const walnutMat = woodMat || createStylizedMat(0x5c341b, { shadowTint: 0x2b1508 });
  const goldMat = createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.9 });
  const glassMat = createStylizedMat(0xffd7b3, {
    map: windowGlassTex, shadowTint: 0xb87654, transparent: true, alpha: 0.22, depthWrite: false, side: THREE.DoubleSide
  });

  bossRoomEnvGroup.add(
    boxAt(34, 1.5, 0.5, 13, 0.75, -4.6, walnutMat),
    boxAt(34, 1.1, 0.6, 13, 6.2, -4.6, walnutMat),
    boxAt(34, 0.4, 13.0, 13, 6.8, 0.4, createStylizedMat(0x3a2016), false),
    boxAt(0.6, 6.8, 13.0, -2.5, 3.4, 0.4, walnutMat),
    boxAt(0.6, 6.8, 13.0, 26.8, 3.4, 0.4, walnutMat)
  );
  const backWin = new THREE.Mesh(new THREE.PlaneGeometry(32, 4.4), glassMat);
  backWin.position.set(13, 3.6, -4.45);
  bossRoomEnvGroup.add(backWin);

  for (let mx = 0; mx <= 24; mx += 6) {
    bossRoomEnvGroup.add(boxAt(0.32, 4.4, 0.35, mx, 3.6, -4.45, goldMat));
  }

  // ---- 3. Giant Oil Portrait of CEO Victor Vance (Tilts crooked in Phase 2!) ----
  const bossPortraitGroup = new THREE.Group();
  bossPortraitGroup.position.set(9.0, 3.7, -4.15);
  const portraitTex = makeCanvasTex(256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#3b151e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 14; ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.fillStyle = '#f1bd94'; ctx.beginPath(); ctx.arc(128, 118, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e2e8f0'; ctx.fillRect(80, 62, 96, 26);
    ctx.fillStyle = '#2a1808'; ctx.fillRect(88, 108, 34, 16); ctx.fillRect(134, 108, 34, 16);
    ctx.fillStyle = '#1b1d28'; ctx.fillRect(68, 174, 120, 118);
    ctx.fillStyle = '#dc2626'; ctx.fillRect(116, 174, 24, 72);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 20px "Bangers", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SUPREME CEO', 128, 294);
  });
  const frameMesh = boxAt(2.4, 3.0, 0.16, 0, 0, 0, createStylizedMat(0xffffff, { map: portraitTex }));
  bossPortraitGroup.add(frameMesh);
  bossRoomEnvGroup.add(bossPortraitGroup);

  // ---- 4. Live Wall Stock Ticker ----
  const tickCanvas = document.createElement('canvas');
  tickCanvas.width = 512; tickCanvas.height = 96;
  const tickCtx = tickCanvas.getContext('2d');
  const tickTex = new THREE.CanvasTexture(tickCanvas);
  const tickBoard = boxAt(6.4, 0.92, 0.22, 16.5, 5.15, -4.22, createStylizedMat(0xffffff, { map: tickTex }));
  bossRoomEnvGroup.add(tickBoard);

  function setBossTickerText(msg, colorHex = '#4ade80') {
    tickCtx.fillStyle = '#090d16';
    tickCtx.fillRect(0, 0, 512, 96);
    tickCtx.strokeStyle = '#fbbf24'; tickCtx.lineWidth = 4; tickCtx.strokeRect(3, 3, 506, 90);
    tickCtx.fillStyle = colorHex;
    tickCtx.font = 'bold 30px monospace';
    tickCtx.textAlign = 'center'; tickCtx.textBaseline = 'middle';
    tickCtx.fillText(msg, 256, 48);
    tickTex.needsUpdate = true;
  }
  setBossTickerText('APEX STOCK: $$$ • JACK: $0', '#4ade80');

  // ---- 5. Colossal Executive Desk + Miniature Putting Green ----
  bossRoomEnvGroup.add(
    boxAt(3.8, 1.15, 2.2, 22.8, 0.575, -2.8, walnutMat),
    boxAt(4.1, 0.14, 2.4, 22.8, 1.18, -2.8, goldMat)
  );
  const green = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 1.4),
    createStylizedMat(0x22c55e, { shadowTint: 0x15803d })
  );
  green.rotation.x = -Math.PI / 2;
  green.position.set(19.5, 0.016, -2.6);
  bossRoomEnvGroup.add(green);

  // ---- 6. Swaying Crystal Chandelier ----
  const bossChandelier = new THREE.Group();
  bossChandelier.position.set(12.5, 6.55, -0.3);
  const cStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8), goldMat);
  cStem.position.y = -0.45;
  const cRing = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 8, 22), goldMat);
  cRing.rotation.x = Math.PI / 2; cRing.position.y = -0.90;
  bossChandelier.add(cStem, cRing);
  const bulbMat = createStylizedMat(0xfffbeb, { emissive: 0.95 });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), bulbMat);
    b.position.set(Math.cos(a) * 1.05, -0.82, Math.sin(a) * 1.05);
    bossChandelier.add(b);
  }
  bossRoomEnvGroup.add(bossChandelier);

  // ---- 7. Hovering Corporate Helicopter Outside Sunset Windows ----
  const bossHeliGroup = new THREE.Group();
  bossHeliGroup.position.set(14.0, 4.2, -10.5);
  const heliMat = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a, specStrength: 0.7 });
  const heliBody = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 10), heliMat);
  heliBody.scale.set(1.85, 0.85, 0.85);
  const heliTail = boxAt(2.4, 0.28, 0.24, 2.2, 0.15, 0, heliMat);
  const bossHeliRotor = new THREE.Group();
  bossHeliRotor.position.y = 1.05;
  bossHeliRotor.add(
    boxAt(5.2, 0.05, 0.18, 0, 0, 0, goldMat, false),
    boxAt(0.18, 0.05, 5.2, 0, 0, 0, goldMat, false)
  );
  bossHeliGroup.add(heliBody, heliTail, bossHeliRotor);
  bossRoomEnvGroup.add(bossHeliGroup);

  // ---- 8. Presentation Laser Pillar & Floor Target Reticle ----
  const bossLaserGroup = new THREE.Group();
  bossLaserGroup.visible = false;
  const bossLaserReticle = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 1.15, 24),
    new THREE.MeshBasicMaterial({ color: 0xff1744, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  bossLaserReticle.rotation.x = -Math.PI / 2;
  bossLaserReticle.position.y = 0.03;
  const bossLaserBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.85, 7.2, 16),
    new THREE.MeshBasicMaterial({ color: 0xff3d00, transparent: true, opacity: 0.72 })
  );
  bossLaserBeam.position.y = 3.6;
  bossLaserBeam.visible = false;
  bossLaserGroup.add(bossLaserReticle, bossLaserBeam);
  bossRoomEnvGroup.add(bossLaserGroup);

  // ---- 9. Corporate Delivery Drone ----
  const bossDroneGroup = new THREE.Group();
  bossDroneGroup.visible = false;
  const dBody = boxAt(0.85, 0.24, 0.55, 0, 0, 0, createStylizedMat(0x1e293b));
  const dLed = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  dLed.position.set(0, -0.14, 0.18);
  const rL = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 10), createStylizedMat(0x94a3b8));
  rL.position.set(-0.55, 0.16, 0);
  const rR = rL.clone(); rR.position.x = 0.55;
  bossDroneGroup.add(dBody, dLed, rL, rR);
  bossRoomEnvGroup.add(bossDroneGroup);

  Object.assign(DB, {
    bossHeliGroup,
    bossHeliRotor,
    bossPortraitGroup,
    bossChandelier,
    bossLaserGroup,
    bossLaserReticle,
    bossLaserBeam,
    bossDroneGroup,
    setBossTickerText,
  });
})(window.DailyBrawl);
