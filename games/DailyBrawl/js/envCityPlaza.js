// ===========================================================================
// CITY PLAZA STAGE (Metro Exit -> Fountain & Wrecking Ball -> Crosswalk -> Apex Tower)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    cityPlazaEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeLathePart, makeCanvasTex, floorAOTex
  } = DB;

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- 1. Asphalt Avenue + Cobble Plaza Walkways ----
  const plazaRoadTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#505a68';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(18,22,30,0.12)';
      ctx.fillRect((i * 73) % w, (i * 137) % h, 2, 2);
    }
    ctx.fillStyle = 'rgba(245, 248, 252, 0.80)';
    ctx.fillRect(40, 246, 180, 16);
    ctx.fillRect(290, 246, 180, 16);
  });
  plazaRoadTex.wrapS = THREE.RepeatWrapping;
  plazaRoadTex.wrapT = THREE.RepeatWrapping;
  plazaRoadTex.repeat.set(16, 1);

  const plazaRoad = new THREE.Mesh(
    new THREE.PlaneGeometry(86, 8.6),
    new THREE.MeshPhongMaterial({ color: 0xf4f7fa, map: plazaRoadTex, specular: 0x8894a2, shininess: 6 })
  );
  plazaRoad.rotation.x = -Math.PI / 2;
  plazaRoad.position.set(38, 0, 1.4);
  plazaRoad.receiveShadow = true;
  cityPlazaEnvGroup.add(plazaRoad);

  // Sidewalk Promenade along Back & Front
  const walkTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d8cfc0';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#92887a';
    ctx.lineWidth = 4;
    for (let i = 0; i <= w; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
  });
  walkTex.wrapS = THREE.RepeatWrapping;
  walkTex.wrapT = THREE.RepeatWrapping;
  walkTex.repeat.set(22, 2);
  const walkMat = createStylizedMat(0xffffff, { map: walkTex, shadowTint: 0x8f887d, envAO: 0.45 });

  const backWalk = new THREE.Mesh(new THREE.BoxGeometry(86, 0.16, 5.2), walkMat);
  backWalk.position.set(38, 0.08, -5.2);
  backWalk.receiveShadow = true;
  const frontWalk = new THREE.Mesh(new THREE.BoxGeometry(86, 0.16, 2.8), walkMat);
  frontWalk.position.set(38, 0.08, 6.2);
  frontWalk.receiveShadow = true;
  cityPlazaEnvGroup.add(backWalk, frontWalk);

  if (floorAOTex) {
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(86, 9.2),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.set(38, 0.006, 1.2);
    cityPlazaEnvGroup.add(ao);
  }

  // ---- 2. Left Metro Terminal Exit Arch ("CENTRAL EXPRESS EXIT") ----
  const metroMat = createStylizedMat(0x2d425c, { shadowTint: 0x162232 });
  const signTex = makeCanvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#141e2e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 34px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('CENTRAL EXPRESS EXIT', w * 0.5, 56);
    ctx.fillStyle = '#64d8ff'; ctx.font = 'bold 22px "Chakra Petch", sans-serif';
    ctx.fillText('DOWNTOWN FINANCIAL PLAZA', w * 0.5, 98);
  });
  cityPlazaEnvGroup.add(
    boxAt(4.2, 6.2, 4.8, -1.6, 3.1, -3.4, metroMat),
    boxAt(5.6, 0.8, 3.2, 1.2, 4.4, -3.6, createStylizedMat(0xc83e2b, { shadowTint: 0x6e1a10 })),
    boxAt(4.4, 1.0, 0.2, 1.8, 5.2, -2.9, createStylizedMat(0xffffff, { map: signTex }))
  );

  // ---- 3. Downtown Fountain + Giant Golden Coffee Cup Statue + Pigeons ----
  const stoneMat = createStylizedMat(0xdcd3c4, { shadowTint: 0x8e867a });
  const waterMat = createStylizedMat(0x38bdf8, { shadowTint: 0x0284c7, specStrength: 0.85, transparent: true, alpha: 0.82 });
  const goldMat = createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.90 });

  const ftnGroup = new THREE.Group();
  ftnGroup.position.set(18.5, 0.16, -4.4);
  const basin = makeLathePart([[1.65, 0], [1.85, 0.52], [1.60, 0.54]], 20, stoneMat, true);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.12, 20), waterMat);
  water.position.y = 0.42;
  const ped = makeLathePart([[0.48, 0.4], [0.36, 1.35], [0.56, 1.45]], 16, stoneMat, true);
  const giantCup = makeLathePart([[0.36, 1.45], [0.52, 2.35], [0.46, 2.35]], 16, goldMat, true);
  const cupHandle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 14, Math.PI), goldMat);
  cupHandle.position.set(0.50, 1.95, 0); cupHandle.rotation.z = -Math.PI / 2;
  ftnGroup.add(basin, water, ped, giantCup, cupHandle);
  cityPlazaEnvGroup.add(ftnGroup);

  const cityPigeons = [];
  const pigeonMat = createStylizedMat(0x94a3b8, { shadowTint: 0x475569 });
  [[-1.2, 0.55, 1.0], [1.1, 0.55, 0.9], [0.2, 2.40, 0.2]].forEach(([px, py, pz], idx) => {
    const pg = new THREE.Group();
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), pigeonMat);
    b.scale.set(1.3, 0.9, 0.85);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), pigeonMat);
    h.position.set(0.10, 0.09, 0);
    pg.add(b, h);
    pg.position.set(18.5 + px, 0.16 + py, -4.4 + pz);
    pg.userData = { baseY: 0.16 + py, phase: idx * 2.1 };
    cityPlazaEnvGroup.add(pg);
    cityPigeons.push(pg);
  });

  // ---- 4. Construction Zone + Swinging Wrecking Ball (x = 27.5) ----
  const hazardTex = makeCanvasTex(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#facc15'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#181c24';
    for (let x = -64; x < w + 64; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 24, 0); ctx.lineTo(x - 16, h); ctx.lineTo(x - 40, h); ctx.closePath(); ctx.fill();
    }
  });
  const hazardStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 5.8),
    new THREE.MeshBasicMaterial({ map: hazardTex, transparent: true, opacity: 0.85 })
  );
  hazardStrip.rotation.x = -Math.PI / 2;
  hazardStrip.position.set(27.5, 0.012, 0.6);
  cityPlazaEnvGroup.add(hazardStrip);

  const craneMat = createStylizedMat(0xf59e0b, { shadowTint: 0x92400e });
  const steelMat = createStylizedMat(0x334155, { shadowTint: 0x1e293b, specStrength: 0.65 });
  cityPlazaEnvGroup.add(
    boxAt(0.7, 7.6, 0.7, 27.5, 3.8, -5.8, craneMat),
    boxAt(0.5, 0.5, 8.2, 27.5, 7.4, -2.0, craneMat)
  );
  const cityWreckingBall = new THREE.Group();
  cityWreckingBall.position.set(27.5, 7.2, 0.2);
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 5.5, 8), steelMat);
  chain.position.y = -2.75;
  const wreckSphere = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 14), steelMat);
  wreckSphere.position.y = -5.85;
  wreckSphere.castShadow = true;
  addHullOutline(wreckSphere, false);
  const warnBand = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.06, 8, 20), craneMat);
  warnBand.rotation.x = Math.PI / 2;
  warnBand.position.y = -5.85;
  cityWreckingBall.add(chain, wreckSphere, warnBand);
  cityPlazaEnvGroup.add(cityWreckingBall);

  // ---- 5. Financial Avenue Crosswalk (x = 46.5 .. 55.5) ----
  const crossTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#4a5462'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(w * 0.5 - 8, 0, 5, h);
    ctx.fillRect(w * 0.5 + 3, 0, 5, h);
  });
  crossTex.wrapS = THREE.RepeatWrapping;
  crossTex.wrapT = THREE.RepeatWrapping;
  crossTex.repeat.set(1, 6);
  const crossRoad = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 28.0),
    new THREE.MeshPhongMaterial({ color: 0xf4f7fa, map: crossTex, specular: 0x7a8696, shininess: 6 })
  );
  crossRoad.rotation.x = -Math.PI / 2;
  crossRoad.position.set(51.0, 0.004, -2.5);
  crossRoad.receiveShadow = true;
  cityPlazaEnvGroup.add(crossRoad);

  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
  [45.8, 56.2].forEach((cx) => {
    for (let sz = -1.6; sz <= 3.6; sz += 0.85) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.42), stripeMat);
      st.rotation.x = -Math.PI / 2;
      st.position.set(cx, 0.010, sz);
      cityPlazaEnvGroup.add(st);
    }
  });

  const cityCrossWarnings = [];
  [
    { x: 49.0, z: -2.05, dirZ: 1 },
    { x: 53.0, z: 3.95, dirZ: -1 }
  ].forEach((cfg) => {
    const wMat = new THREE.MeshBasicMaterial({ map: hazardTex, transparent: true, opacity: 0, depthWrite: false });
    const wMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.3), wMat);
    wMesh.rotation.x = -Math.PI / 2;
    wMesh.position.set(cfg.x, 0.015, cfg.z);
    wMesh.visible = false;
    cityPlazaEnvGroup.add(wMesh);
    cityCrossWarnings.push({ mesh: wMesh, mat: wMat, dirZ: cfg.dirZ, x: cfg.x });
  });

  const cityCrossSignals = [];
  const sigPoleMat = createStylizedMat(0x283240);
  [46.1, 55.9].forEach((sx) => {
    const sg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.4, 8), sigPoleMat);
    pole.position.y = 2.2;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.15, 0.36), sigPoleMat);
    box.position.set(sx < 50 ? 1.2 : -1.2, 3.85, 0.04); addComicEdges(box, 20);
    const lRed = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
    lRed.position.set(box.position.x, 4.18, 0.23);
    const lAmber = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0x4a3810 }));
    lAmber.position.set(box.position.x, 3.85, 0.23);
    const lGreen = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0x1a4a24 }));
    lGreen.position.set(box.position.x, 3.52, 0.23);
    sg.add(pole, box, lRed, lAmber, lGreen);
    sg.position.set(sx, 0.16, -2.6);
    cityPlazaEnvGroup.add(sg);
    cityCrossSignals.push({ lRed, lAmber, lGreen });
  });

  // ---- 6. Three Interactive Fire Hydrants (Strike to Erupt Water Geyser!) ----
  const cityHydrants = [];
  const hydRed = createStylizedMat(0xe5242e, { shadowTint: 0x7f1d1d, specStrength: 0.45 });
  const hydCap = createStylizedMat(0xe2e8f0, { specStrength: 0.75 });
  const jetMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.78 });
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.86 });

  [13.5, 36.5, 60.0].forEach((hx) => {
    const hz = -1.55;
    const hg = new THREE.Group();
    hg.position.set(hx, 0, hz);
    const body = makeLathePart([[0.17, 0], [0.15, 0.56], [0.19, 0.62], [0.13, 0.76], [0.02, 0.80]], 12, hydRed, true);
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.44, 8), hydCap);
    noz.rotation.z = Math.PI / 2; noz.position.y = 0.48; addHullOutline(noz, true);

    const jetGroup = new THREE.Group();
    jetGroup.visible = false;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.16, 4.2, 12), jetMat);
    col.position.y = 2.85;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), foamMat);
    crown.scale.set(1.2, 0.65, 1.2);
    crown.position.y = 4.95;
    const baseRing = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.88, 18), foamMat);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = 0.04;
    jetGroup.add(col, crown, baseRing);

    hg.add(body, noz, jetGroup);
    cityPlazaEnvGroup.add(hg);
    cityHydrants.push({ x: hx, z: hz, group: hg, jetGroup, activeTimer: 0, cooldown: 0, shakeTimer: 0 });
  });

  // ---- 7. Background Skyscrapers (Window Grid Texture + Billboards) & APEX INTERNATIONAL TOWER Entrance ----
  const plazaBldgTex = makeCanvasTex(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#475569'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#334155'; ctx.fillRect(w - 28, 0, 28, h);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, 24);
    for (let y = 36; y < h - 20; y += 36) {
      for (let x = 18; x < w - 38; x += 36) {
        ctx.fillStyle = ((x + y) % 5 === 0) ? '#fde68a' : '#7dd3fc';
        ctx.fillRect(x, y, 22, 22);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
        ctx.strokeRect(x, y, 22, 22);
      }
    }
    ctx.strokeStyle = '#141822'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
  });
  const bldgTints = [0xcbd5e1, 0x94a3b8, 0xe2e8f0, 0xbae6fd];
  const billboardTexts = [
    { x: 11.0, title: 'APEX +420%', sub: 'BUY SYNERGY', bg: '#0f172a', fg: '#4ade80' },
    { x: 35.0, title: '$19 OAT LATTE', sub: 'ZERO FOAM', bg: '#14532d', fg: '#fde047' },
    { x: 61.0, title: 'CHAOS PLAZA', sub: 'NO PARKING', bg: '#7f1d1d', fg: '#ffffff' }
  ];
  for (let bx = 8; bx <= 62; bx += 9) {
    if (bx > 43 && bx < 58) continue;
    const h = 9.5 + (bx % 5) * 1.4;
    const bMat = createStylizedMat(bldgTints[Math.floor(bx) % bldgTints.length], { map: plazaBldgTex, shadowTint: 0x1e293b });
    cityPlazaEnvGroup.add(boxAt(7.4, h, 3.2, bx, h * 0.5, -8.8, bMat));
  }
  billboardTexts.forEach((bb) => {
    const bbTex = makeCanvasTex(256, 128, (ctx, w, h) => {
      ctx.fillStyle = bb.bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = bb.fg; ctx.font = 'bold 34px "Bangers", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(bb.title, w * 0.5, 58);
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 20px "Chakra Petch", sans-serif';
      ctx.fillText(bb.sub, w * 0.5, 96);
    });
    cityPlazaEnvGroup.add(boxAt(4.2, 2.0, 0.22, bb.x, 4.4, -7.05, createStylizedMat(0xffffff, { map: bbTex })));
  });

  const towerMat = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a, specStrength: 0.45 });
  const glassFacadeMat = createStylizedMat(0x7dd3fc, { shadowTint: 0x0369a1, specStrength: 0.9, transparent: true, alpha: 0.72 });
  const towerSignTex = makeCanvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 34px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('APEX INTERNATIONAL', w * 0.5, 56);
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 20px "Chakra Petch", sans-serif';
    ctx.fillText('GLOBAL SYNERGY TOWER', w * 0.5, 96);
  });

  cityPlazaEnvGroup.add(
    boxAt(10.5, 11.0, 4.6, 73.5, 5.5, -4.4, towerMat),
    boxAt(2.4, 4.2, 0.4, 68.4, 2.1, -2.2, goldMat),
    boxAt(2.4, 4.2, 0.4, 74.6, 2.1, -2.2, goldMat),
    boxAt(8.8, 1.4, 0.4, 71.5, 4.8, -2.1, createStylizedMat(0xffffff, { map: towerSignTex }))
  );
  // Red VIP carpet leading into Apex Tower
  const redCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 3.4),
    createStylizedMat(0xb91c1c, { shadowTint: 0x7f1d1d })
  );
  redCarpet.rotation.x = -Math.PI / 2;
  redCarpet.position.set(71.5, 0.018, -0.6);
  cityPlazaEnvGroup.add(redCarpet);

  const towerEntryDoorL = boxAt(1.6, 3.8, 0.14, 71.5 - 0.80, 1.9, -2.2, glassFacadeMat);
  const towerEntryDoorR = boxAt(1.6, 3.8, 0.14, 71.5 + 0.80, 1.9, -2.2, glassFacadeMat);
  cityPlazaEnvGroup.add(towerEntryDoorL, towerEntryDoorR);

  Object.assign(DB, {
    cityWreckingBall,
    cityHydrants,
    cityCrossWarnings,
    cityCrossSignals,
    towerEntryDoorL,
    towerEntryDoorR,
    cityPigeons,
  });
})(window.DailyBrawl);
