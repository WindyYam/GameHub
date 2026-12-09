// ===========================================================================
// INTERACTIVE PROPS, PICKUPS, COMIC STARBURST VFX & 3-PASS RENDERER
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;
  const {
    scene, comicTextScene, comicTextGroup, camera, renderer, skyBgColor,
    dirLight, envGroup, entitiesGroup,
    createStylizedMat, addHullOutline, addComicEdges, makeEnvBox, makeLathePart, makeCanvasTex,
    props, pickups, vfxList, shadowDiscGeo, shadowDiscMat,
  } = DB;

// Classic silver/steel Office Stapler (matching the screenshot!)
function buildStaplerMesh() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.18), createStylizedMat(0x3a4654, { specStrength: 0.45 }));
  addHullOutline(base, true);
  const mid = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.14), createStylizedMat(0x9fb0c0, { specStrength: 0.65, specPower: 36 }));
  mid.position.set(0.02, 0.08, 0);
  addHullOutline(mid, true);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.11, 0.17), createStylizedMat(0xbac6d2, { specStrength: 0.68, specPower: 36 }));
  top.position.set(0.02, 0.15, 0); top.rotation.z = -0.15;
  addHullOutline(top, true);
  g.add(base, mid, top);
  return g;
}

const newspaperTex = makeCanvasTex(128, 128, (ctx, w, h) => {
  ctx.fillStyle = '#ebeef2'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#202634'; ctx.fillRect(10, 12, w - 20, 20);
  ctx.fillStyle = '#707e90';
  for (let y = 44; y < h - 10; y += 14) ctx.fillRect(10, y, w - 20, 6);
});

// Stylized Electric Delivery Bike Mesh (local +Z = front, +Y = up; stands on y = 0!)
function buildElectricBikeMesh() {
  const g = new THREE.Group();
  const mFrame = createStylizedMat(0x283240, { shadowTint: 0x10161e, specStrength: 0.45 });
  const mRed = createStylizedMat(0xdc342c, { shadowTint: 0x7c1614, specStrength: 0.35 });
  const mAccent = createStylizedMat(0x29b6f6, { shadowTint: 0x0c5b80, specStrength: 0.5 });
  const mTire = createStylizedMat(0x181c22, { shadowTint: 0x0a0c10, specStrength: 0.25 });
  const mRim = createStylizedMat(0x9fb0c2, { specStrength: 0.55 });

  const makeWheel = (wz) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.068, 8, 16), mTire);
    tire.rotation.y = Math.PI / 2;
    addHullOutline(tire, true);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.09, 10), mRim);
    hub.rotation.z = Math.PI / 2;
    wg.add(tire, hub);
    wg.position.set(0, 0.28, wz);
    return wg;
  };
  const wheelF = makeWheel(0.52);
  const wheelR = makeWheel(-0.52);
  g.userData.wheelF = wheelF;
  g.userData.wheelR = wheelR;

  const deck = makeEnvBox(0.22, 0.12, 0.72, 0x283240); deck.position.set(0, 0.28, 0.0);
  const battery = makeEnvBox(0.18, 0.16, 0.38, 0x29b6f6); battery.position.set(0, 0.36, -0.04);
  const forkF = makeEnvBox(0.12, 0.68, 0.10, 0x3b4858); forkF.position.set(0, 0.58, 0.42); forkF.rotation.x = -0.22;
  const stem = makeEnvBox(0.08, 0.46, 0.08, 0x9fb0c2); stem.position.set(0, 0.92, 0.30); stem.rotation.x = -0.18;
  const handlebar = makeEnvBox(0.56, 0.05, 0.06, 0x202630); handlebar.position.set(0, 1.12, 0.24);
  const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff176 }));
  headlight.position.set(0, 0.92, 0.40);
  const seatPost = makeEnvBox(0.08, 0.38, 0.08, 0x3b4858); seatPost.position.set(0, 0.58, -0.22);
  const seat = makeEnvBox(0.24, 0.10, 0.34, 0x1a1e26); seat.position.set(0, 0.78, -0.24);
  // Iconic red delivery cargo box mounted on the rear rack!
  const cargoBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.40, 0.44), mRed);
  cargoBox.position.set(0, 0.74, -0.58); addComicEdges(cargoBox, 20);
  const cargoLid = makeEnvBox(0.48, 0.06, 0.46, 0xffab40); cargoLid.position.set(0, 0.95, -0.58);

  g.add(wheelF, wheelR, deck, battery, forkF, stem, handlebar, headlight, seatPost, seat, cargoBox, cargoLid);
  return g;
}

// Shared Weapon Mesh Factory (held in hand along +Y OR dropped onto ground!)
function buildWeaponMesh(type) {
  if (type === 'stapler') return buildStaplerMesh();
  if (type === 'ebike') {
    const bike = buildElectricBikeMesh();
    return bike;
  }
  const g = new THREE.Group();
  const mWood = createStylizedMat(0x8e5932, { shadowTint: 0x4f2e16, specStrength: 0.18 });
  const mDark = createStylizedMat(0x202633, { shadowTint: 0x10141c, specStrength: 0.42 });

  if (type === 'broom') {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.96, 8), mWood);
    stick.position.y = 0.28; addHullOutline(stick, true);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.08), createStylizedMat(0xc44836));
    cap.position.y = 0.78; addHullOutline(cap, true);
    const bristles = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.09), createStylizedMat(0xdfb86c, { shadowTint: 0x9c7838 }));
    bristles.position.y = 0.90; addHullOutline(bristles, true);
    g.add(stick, cap, bristles);
  } else if (type === 'mop') {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 1.02, 8), mWood);
    stick.position.y = 0.30; addHullOutline(stick, true);
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.08), createStylizedMat(0x2980b9));
    clamp.position.y = 0.84; addHullOutline(clamp, true);
    const mopHead = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.24, 10), createStylizedMat(0xf5e296, { shadowTint: 0xb59c48 }));
    mopHead.position.y = 0.96; addHullOutline(mopHead, true);
    g.add(stick, clamp, mopHead);
  } else if (type === 'newspaper') {
    const roll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.044, 0.56, 10),
      createStylizedMat(0xffffff, { map: newspaperTex, shadowTint: 0x8e9aab, specStrength: 0.08 })
    );
    roll.position.y = 0.22; addHullOutline(roll, true);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.04, 10), createStylizedMat(0xd64038));
    band.position.y = 0.04;
    g.add(roll, band);
  } else if (type === 'plunger') {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.68, 8), mWood);
    stick.position.y = 0.24; addHullOutline(stick, true);
    const cup = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
      createStylizedMat(0xd84638, { shadowTint: 0x7c1d18, specStrength: 0.35 })
    );
    cup.position.y = 0.56; addHullOutline(cup, true);
    g.add(stick, cup);
  } else if (type === 'spatula') {
    // Hotdog seller's giant stainless steel grill spatula / sausage turner!
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.34, 8), mWood);
    handle.position.y = 0.08; addHullOutline(handle, true);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 8), createStylizedMat(0xbcc8d4, { specStrength: 0.6 }));
    stem.position.y = 0.44; addHullOutline(stem, true);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.30, 0.028), createStylizedMat(0xdce6f0, { specStrength: 0.72 }));
    blade.position.y = 0.76; addHullOutline(blade, true);
    const sausage = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 8), createStylizedMat(0xc6462e));
    sausage.rotation.z = Math.PI / 2; sausage.position.set(0, 0.76, 0.045); addHullOutline(sausage, true);
    g.add(handle, stem, blade, sausage);
  } else if (type === 'skewer') {
    // Skewer seller's giant BBQ meat & veggie kabob skewer!
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 1.06, 8), createStylizedMat(0xc8d4e0, { specStrength: 0.65 }));
    rod.position.y = 0.38; addHullOutline(rod, true);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.20, 8), mWood);
    grip.position.y = -0.04; addHullOutline(grip, true);
    const cols = [0xb83c1e, 0xff9800, 0x7cb342, 0xc6462e, 0xffca28];
    for (let k = 0; k < 5; k++) {
      const chunk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.14), createStylizedMat(cols[k]));
      chunk.position.y = 0.28 + k * 0.12;
      chunk.rotation.y = k * 0.5;
      addHullOutline(chunk, true);
      g.add(chunk);
    }
    g.add(rod, grip);
  } else if (type === 'policerod') {
    // Classic side-handle police tonfa / nightstick rod!
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.78, 10), mDark);
    shaft.position.y = 0.25; addHullOutline(shaft, true);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 10), createStylizedMat(0x161a22));
    grip.position.y = -0.02; addHullOutline(grip, true);
    const sideHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.17, 8), mDark);
    sideHandle.rotation.z = Math.PI / 2;
    sideHandle.position.set(0.08, 0.08, 0); addHullOutline(sideHandle, true);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.07, 10), createStylizedMat(0xcfd8e3, { specStrength: 0.6 }));
    tip.position.y = 0.62; addHullOutline(tip, true);
    g.add(shaft, grip, sideHandle, tip);
  } else {
    const isShock = type === 'shockbaton';
    const shaftMat = isShock
      ? createStylizedMat(0x263238, { rimColor: 0x00e5ff, rimStrength: 0.72, specStrength: 0.6 })
      : mDark;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.72, 10), shaftMat);
    shaft.position.y = 0.24; addHullOutline(shaft, true);
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.032, 10), mDark);
    hilt.position.y = -0.02; addHullOutline(hilt, true);
    g.add(shaft, hilt);
    if (isShock) {
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.22, 10), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
      tip.position.y = 0.48;
      g.add(tip);
    }
  }
  return g;
}

// Iconic Donut Box ("FOOD") with open lid, pink frosted donut & coffee cup!
const foodBoxTex = makeCanvasTex(128, 64, (ctx) => {
  ctx.fillStyle = '#fff5e4'; ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = '#c45e32'; ctx.lineWidth = 4; ctx.strokeRect(4, 4, 120, 56);
  ctx.fillStyle = '#c62828';
  ctx.font = 'bold 34px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FOOD', 64, 44);
});

function buildFoodMesh() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.24, 0.50),
    [
      createStylizedMat(0xfaf0dc), createStylizedMat(0xfaf0dc),
      createStylizedMat(0xe8d4b4), createStylizedMat(0xe0caa6),
      createStylizedMat(0xffffff, { map: foodBoxTex }), createStylizedMat(0xfaf0dc)
    ]
  );
  addComicEdges(box, 20);
  // Open angled cardboard lid!
  const lid = makeEnvBox(0.68, 0.04, 0.46, 0xfaf0dc);
  lid.position.set(0, 0.28, -0.34);
  lid.rotation.x = -0.92;
  // Pink frosted donut with colorful comic sprinkles!
  const donutTex = makeCanvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f48fb1'; ctx.fillRect(0, 0, w, h);
    const cols = ['#fff59d', '#ffffff', '#64d8ff', '#ff7043', '#aed581'];
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.save();
      ctx.translate((i * 37) % w, (i * 53) % h);
      ctx.rotate(i * 0.7);
      ctx.fillRect(-5, -2, 10, 4);
      ctx.restore();
    }
  });
  const donut = new THREE.Mesh(
    new THREE.TorusGeometry(0.155, 0.070, 12, 18),
    createStylizedMat(0xffffff, { map: donutTex, shadowTint: 0xa64e6f, specStrength: 0.42 })
  );
  donut.rotation.x = Math.PI / 2; donut.position.set(-0.08, 0.16, 0.04);
  addHullOutline(donut, true);
  // Coffee cup with sleeve & lid
  const cup = makeLathePart([[0.075, 0.0], [0.105, 0.34]], 12, createStylizedMat(0xfcfcf8), true);
  cup.position.set(0.24, 0.08, -0.02);
  const sleeve = makeLathePart([[0.088, 0.10], [0.098, 0.23]], 12, createStylizedMat(0xb68152), true);
  sleeve.position.set(0.24, 0.08, -0.02);
  const cupLid = makeLathePart([[0.112, 0.33], [0.112, 0.37], [0.095, 0.39]], 12, createStylizedMat(0xf0f4f8), true);
  cupLid.position.set(0.24, 0.08, -0.02);

  g.add(box, lid, donut, cup, sleeve, cupLid);
  return g;
}

// Street Hotdog "FOOD" Takeout Box Pickup (matching the comic street screenshot!)
function buildHotdogMesh() {
  const g = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.22, 0.48),
    [
      createStylizedMat(0xfaf0dc), createStylizedMat(0xfaf0dc),
      createStylizedMat(0xe8d4b4), createStylizedMat(0xe0caa6),
      createStylizedMat(0xffffff, { map: foodBoxTex }), createStylizedMat(0xfaf0dc)
    ]
  );
  addComicEdges(box, 20);
  const lid = makeEnvBox(0.72, 0.04, 0.44, 0xfaf0dc);
  lid.position.set(0, 0.26, -0.32); lid.rotation.x = -0.92;
  const bun = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.13, 0.24), createStylizedMat(0xe6a856, { shadowTint: 0x9c6424 }));
  bun.position.set(0, 0.14, 0.02); addHullOutline(bun, true);
  const sausage = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.56, 10), createStylizedMat(0xc6462e, { shadowTint: 0x761e12, specStrength: 0.35 }));
  sausage.rotation.z = Math.PI / 2; sausage.position.set(0, 0.20, 0.02); addHullOutline(sausage, true);
  const mustard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.045), createStylizedMat(0xffd54f));
  mustard.position.set(0, 0.26, 0.02);
  g.add(box, lid, bun, sausage, mustard);
  return g;
}

// Stylized 3D Comic Police Patrol Cruiser (destructible with explosion!)
const policeDoorTex = makeCanvasTex(256, 128, (ctx, w, h) => {
  ctx.fillStyle = '#f5f8fc'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#141c2c'; ctx.fillRect(0, 0, w, 14); ctx.fillRect(0, h - 16, w, 16);
  ctx.fillStyle = '#182c4e';
  ctx.font = 'bold 42px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('POLICE', w * 0.52, 62);
  // Gold star shield
  ctx.fillStyle = '#ffd54f'; ctx.strokeStyle = '#141822'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(46, 56, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1c3b70'; ctx.fillRect(14, 82, w - 28, 12);
});

function buildPoliceCarMesh() {
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02;
  shadow.scale.set(2.4, 1.45, 1);
  g.add(shadow);

  const mBlack = createStylizedMat(0x1b2333, { shadowTint: 0x0b1018, specStrength: 0.36 });
  const mWhite = createStylizedMat(0xf4f7fc, { shadowTint: 0x9aa8bc, specStrength: 0.28 });
  const mDoor  = createStylizedMat(0xffffff, { map: policeDoorTex, shadowTint: 0x8ea0b8, specStrength: 0.28 });
  const mGlass = createStylizedMat(0x6eb6e8, { shadowTint: 0x2b5a84, specStrength: 0.65 });
  const mBumper = createStylizedMat(0x9fb0c2, { specStrength: 0.55 });
  const mTire = createStylizedMat(0x14171e, { shadowTint: 0x080a0e, specStrength: 0.2 });

  // Lower chassis (black hood & trunk, white center doors)
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.52, 1.48), mBlack);
  hood.position.set(-1.05, 0.50, 0); hood.castShadow = true; addComicEdges(hood, 20);
  const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.54, 1.48), mBlack);
  trunk.position.set(1.12, 0.51, 0); trunk.castShadow = true; addComicEdges(trunk, 20);
  const midBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.30, 0.54, 1.50),
    [mBlack, mBlack, mWhite, mBlack, mDoor, mDoor]
  );
  midBody.position.set(0.06, 0.51, 0); midBody.castShadow = true; addComicEdges(midBody, 20);

  // Upper cabin & windshield/windows
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.44, 1.32),
    [mGlass, mGlass, mWhite, mWhite, mGlass, mGlass]
  );
  cabin.position.set(0.08, 0.98, 0); cabin.castShadow = true; addComicEdges(cabin, 20);

  // Bumpers, grille & headlights (facing -X by default; rotate Y=PI if driving +X)
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.56), mBumper);
  frontBumper.position.set(-1.62, 0.30, 0); addComicEdges(frontBumper, 20);
  const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.56), mBumper);
  rearBumper.position.set(1.58, 0.30, 0); addComicEdges(rearBumper, 20);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.84), mBumper);
  grille.position.set(-1.60, 0.52, 0); addComicEdges(grille, 20);

  [-0.50, 0.50].forEach((hz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.22), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
    hl.position.set(-1.61, 0.56, hz);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.22), new THREE.MeshBasicMaterial({ color: 0xff3d3d }));
    tl.position.set(1.57, 0.58, hz);
    g.add(hl, tl);
  });

  // Roof red & blue flashing siren lightbar
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.96), mBlack);
  barBase.position.set(0.08, 1.23, 0); addComicEdges(barBase, 20);
  const lightR = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, 0.38), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
  lightR.position.set(0.08, 1.30, -0.24);
  const lightB = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, 0.38), new THREE.MeshBasicMaterial({ color: 0x2299ff }));
  lightB.position.set(0.08, 1.30, 0.24);

  // 4 Wheels
  const wheels = [];
  [[-1.02, -0.74], [-1.02, 0.74], [1.02, -0.74], [1.02, 0.74]].forEach(([wx, wz]) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.18, 16), mTire);
    tire.rotation.x = Math.PI / 2; addHullOutline(tire, true);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.20, 12), mBumper);
    rim.rotation.x = Math.PI / 2;
    wg.add(tire, rim);
    wg.position.set(wx, 0.30, wz);
    wheels.push(wg);
    g.add(wg);
  });

  g.add(hood, trunk, midBody, cabin, frontBumper, rearBumper, grille, barBase, lightR, lightB);
  g.userData.wheels = wheels;
  g.userData.lightR = lightR;
  g.userData.lightB = lightB;
  return g;
}

// Glowing Golden Starburst Aura Texture for Pickups!
const pickupAuraTex = makeCanvasTex(256, 256, (ctx) => {
  const cx = 128, cy = 128;
  const rad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 120);
  rad.addColorStop(0, 'rgba(255, 252, 200, 0.95)');
  rad.addColorStop(0.45, 'rgba(255, 224, 90, 0.65)');
  rad.addColorStop(1, 'rgba(255, 200, 40, 0.0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 256, 256);
  // Soft radiant golden rays
  ctx.fillStyle = 'rgba(255, 245, 160, 0.72)';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.07) * 112, cy + Math.sin(a - 0.07) * 112);
    ctx.lineTo(cx + Math.cos(a + 0.07) * 112, cy + Math.sin(a + 0.07) * 112);
    ctx.closePath(); ctx.fill();
  }
});

// Multi-Layered Comic Impact Starburst Sprite Texture (just like the screenshot!)
const hitStarTex = makeCanvasTex(256, 256, (ctx) => {
  const cx = 128, cy = 128;
  // Outer blazing orange-gold jagged comic burst with dark ink stroke
  ctx.beginPath();
  const spikes = 13;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? (92 + (i % 4 === 0 ? 28 : 8)) : 38;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 118);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.35, '#fff59d');
  grad.addColorStop(0.7, '#ff9800');
  grad.addColorStop(1, '#e64a19');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#141822';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Blazing white inner starburst
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 64 : 22;
    const a = (i / 16) * Math.PI * 2 + 0.15;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
});


const coolerFrontTex = makeCanvasTex(256, 384, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#f8fafc'); g.addColorStop(0.75, '#e6edf4'); g.addColorStop(1, '#c8d4e0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Brand blue stripe near top
  ctx.fillStyle = '#4aa8e0'; ctx.fillRect(14, 18, w - 28, 18);
  // Deep shadowed dispenser alcove
  ctx.fillStyle = '#4d6175'; ctx.fillRect(36, 56, w - 72, 126);
  ctx.fillStyle = '#2d3b4a'; ctx.fillRect(36, 56, w - 72, 24);
  ctx.strokeStyle = '#151a24'; ctx.lineWidth = 6; ctx.strokeRect(36, 56, w - 72, 126);
  // Metallic drip tray grate
  ctx.fillStyle = '#2a3644'; ctx.fillRect(42, 162, w - 84, 16);
  ctx.fillStyle = '#9aaec2';
  for (let gx = 52; gx < w - 52; gx += 14) ctx.fillRect(gx, 165, 6, 10);
  // Lower cooling louver grille slats
  for (let vy = 228; vy < 350; vy += 18) {
    ctx.fillStyle = '#5a6c7e'; ctx.fillRect(36, vy, w - 72, 7);
  }
  ctx.strokeStyle = '#151a24'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
});

const jugTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#4bb4e8'); g.addColorStop(0.32, '#8edcff'); g.addColorStop(0.55, '#5cc0f0'); g.addColorStop(1, '#2b82b8');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Molded horizontal jug ribs + water meniscus line!
  ctx.strokeStyle = 'rgba(20, 68, 104, 0.52)'; ctx.lineWidth = 5;
  [64, 118, 172, 214].forEach((y) => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); });
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)'; ctx.lineWidth = 3;
  [60, 114, 168, 210].forEach((y) => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); });
  // Vertical glossy comic reflection highlight streak!
  ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
  ctx.fillRect(58, 10, 22, h - 20);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.fillRect(88, 10, 8, h - 20);
});

const cabinetDrawerTex = makeCanvasTex(256, 128, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#b5c2cf'); g.addColorStop(0.5, '#9eacb9'); g.addColorStop(1, '#7e8d9c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#161b26'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
  // Metallic label holder card + tiny printed lines
  ctx.fillStyle = '#3b4a5a'; ctx.fillRect(86, 18, 84, 34); ctx.strokeRect(86, 18, 84, 34);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(94, 24, 68, 22);
  ctx.fillStyle = '#5a6c7e'; ctx.fillRect(102, 31, 44, 4); ctx.fillRect(102, 38, 32, 3);
  // Recessed chrome pull handle
  ctx.fillStyle = '#2d3946'; ctx.fillRect(92, 74, 72, 22); ctx.strokeRect(92, 74, 72, 22);
  ctx.fillStyle = '#cfd9e3'; ctx.fillRect(98, 79, 60, 8);
});

function spawnProp(type, x, z) {
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.025;
  shadow.scale.setScalar(1.18);
  g.add(shadow);

  if (type === 'cooler') {
    // Ultra-Detailed Office Water Cooler (textured front alcove, drip grate, vents, ribbed glossy blue jug!)
    const sideM = createStylizedMat(0xe6edf4, { shadowTint: 0x62748a, envAO: 0.78 });
    const frontM = createStylizedMat(0xffffff, { map: coolerFrontTex, shadowTint: 0x62748a, envAO: 0.78 });
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.98, 0.62), [sideM, sideM, sideM, sideM, frontM, sideM]);
    stand.position.y = 0.49; stand.castShadow = true; addComicEdges(stand, 20);
    const tapRed = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.08, 0.09), createStylizedMat(0xe52c2c, { specStrength: 0.4 }));
    tapRed.position.set(-0.10, 0.77, 0.34); addHullOutline(tapRed, true);
    const tapBlue = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.08, 0.09), createStylizedMat(0x1e88e5, { specStrength: 0.4 }));
    tapBlue.position.set(0.10, 0.77, 0.34); addHullOutline(tapBlue, true);
    const rim = makeLathePart([[0.275, 0.0], [0.29, 0.065]], 14, createStylizedMat(0xc4d3e0, { specStrength: 0.3 }), true);
    rim.position.y = 0.98;
    // Ribbed Glossy Translucent Blue 5-Gallon Jug!
    const jugMat = new THREE.MeshBasicMaterial({ map: jugTex, transparent: true, opacity: 0.88 });
    const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.66, 16), jugMat);
    jug.position.y = 1.35; addHullOutline(jug, true);
    const jugTop = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.265, 0.15, 16), jugMat);
    jugTop.position.y = 1.75; addHullOutline(jugTop, true);
    g.add(stand, tapRed, tapBlue, rim, jug, jugTop);
  } else if (type === 'plant') {
    const pot = makeLathePart([
      [0.24, 0.0], [0.32, 0.42], [0.36, 0.54], [0.28, 0.54]
    ], 12, createStylizedMat(0xc48b58, { shadowTint: 0x764c28 }), true);
    g.add(pot);
    const leafMat = createStylizedMat(0x4aa854, { shadowTint: 0x266230, rimColor: 0xc2f5c4 });
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.54, 0.03), leafMat);
      leaf.position.set(Math.cos(ang) * 0.12, 0.72, Math.sin(ang) * 0.12);
      leaf.rotation.order = 'YXZ'; leaf.rotation.y = ang; leaf.rotation.x = 0.55;
      addHullOutline(leaf, true);
      g.add(leaf);
    }
  } else if (type === 'bin') {
    const binBody = makeLathePart([
      [0.24, 0.0], [0.29, 0.78], [0.31, 0.84], [0.26, 0.84]
    ], 12, createStylizedMat(0x526478, { shadowTint: 0x2a3644, specStrength: 0.3 }), true);
    const lid = makeLathePart([
      [0.31, 0.82], [0.31, 0.90], [0.10, 0.96]
    ], 12, createStylizedMat(0x3a4858, { specStrength: 0.35 }), true);
    g.add(binBody, lid);
  } else if (type === 'parcel') {
    const b1 = makeEnvBox(0.74, 0.48, 0.56, 0xc89a64, { shadowTint: 0x825e36 }); b1.position.y = 0.24;
    const tape1 = makeEnvBox(0.76, 0.04, 0.10, 0xeee2c4); tape1.position.y = 0.48;
    const b2 = makeEnvBox(0.52, 0.36, 0.44, 0xd4a874, { shadowTint: 0x8e683c }); b2.position.set(0.05, 0.66, -0.04); b2.rotation.y = 0.18;
    g.add(b1, tape1, b2);
  } else if (type === 'crate') {
    const c1 = makeEnvBox(0.76, 0.54, 0.62, 0xc89a64, { shadowTint: 0x825e36 }); c1.position.y = 0.27;
    const t1 = makeEnvBox(0.78, 0.04, 0.12, 0xeee2c4); t1.position.y = 0.54;
    const c2 = makeEnvBox(0.54, 0.40, 0.46, 0xd4a874, { shadowTint: 0x8e683c }); c2.position.set(-0.04, 0.74, 0.04); c2.rotation.y = -0.16;
    g.add(c1, t1, c2);
  } else if (type === 'trashbin') {
    const body = makeLathePart([
      [0.25, 0.0], [0.30, 0.80], [0.32, 0.86], [0.27, 0.86]
    ], 12, createStylizedMat(0x708090, { shadowTint: 0x384452, specStrength: 0.42 }), true);
    const lid = makeLathePart([
      [0.32, 0.84], [0.32, 0.92], [0.10, 0.98]
    ], 12, createStylizedMat(0x526272, { specStrength: 0.45 }), true);
    g.add(body, lid);
  } else if (type === 'marketbox') {
    const wood = makeEnvBox(0.86, 0.44, 0.58, 0xb87e46, { shadowTint: 0x6e441e }); wood.position.y = 0.22;
    const rim = makeEnvBox(0.90, 0.08, 0.62, 0x9c6632); rim.position.y = 0.44;
    for (let i = 0; i < 4; i++) {
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), createStylizedMat(i % 2 === 0 ? 0xe53935 : 0xff9800));
      fruit.position.set(-0.26 + i * 0.17, 0.52, (i % 2 === 0 ? 0.08 : -0.08));
      addHullOutline(fruit, true);
      g.add(fruit);
    }
    g.add(wood, rim);
  } else if (type === 'mopbucket') {
    const tub = makeLathePart([[0.24, 0.0], [0.32, 0.46], [0.34, 0.52], [0.28, 0.52]], 12, createStylizedMat(0xf5c828, { shadowTint: 0xa68010 }), true);
    const wringer = makeEnvBox(0.24, 0.26, 0.24, 0xd4a418); wringer.position.set(0.12, 0.60, 0);
    const handle = makeEnvBox(0.05, 0.42, 0.05, 0x455668); handle.position.set(0.22, 0.78, 0.08);
    g.add(tub, wringer, handle);
  } else {
    // Ultra-Detailed Metal Filing Cabinet with brushed steel drawers, labels, dark cavity & spilling folders!
    const cab = makeEnvBox(0.80, 1.34, 0.72, 0x8998a8, { shadowTint: 0x4b5c6e, specStrength: 0.28, envAO: 0.82 });
    cab.position.y = 0.67;
    g.add(cab);
    const drwFrontM = createStylizedMat(0xffffff, { map: cabinetDrawerTex, shadowTint: 0x55677a, specStrength: 0.26, envAO: 0.75 });
    const drwSideM = createStylizedMat(0x6d7d8e, { shadowTint: 0x3b4958 });
    const drwDarkM = createStylizedMat(0x283340, { rimStrength: 0 });
    [0.24, 0.67, 1.10].forEach((dy, idx) => {
      const isOpen = idx === 0;
      const pulled = isOpen ? 0.28 : 0.03;
      const drw = new THREE.Mesh(
        new THREE.BoxGeometry(0.70, 0.36, isOpen ? 0.56 : 0.06),
        [drwSideM, drwSideM, isOpen ? drwDarkM : drwSideM, drwSideM, drwFrontM, drwSideM]
      );
      drw.position.set(0, dy, 0.36 + pulled - (isOpen ? 0.25 : 0));
      addComicEdges(drw, 20);
      g.add(drw);
      if (isOpen) {
        // Spilling colorful manila folders & printed docs inside open drawer!
        const fCols = [0xf2d998, 0xffffff, 0xe8bc6c, 0xf6f9fc];
        for (let f = 0; f < 4; f++) {
          const fold = makeEnvBox(0.58, 0.28, 0.045, fCols[f]);
          fold.position.set(0, dy + 0.14, 0.24 + f * 0.09);
          fold.rotation.x = 0.18 + f * 0.03;
          g.add(fold);
        }
      }
    });
  }
  g.position.set(x, 0, z);
  entitiesGroup.add(g);
  const dropPool = type === 'cooler' ? 'food'
    : (type === 'plant' || type === 'parcel' || type === 'crate' || type === 'marketbox' ? (Math.random() < 0.5 ? 'hotdog' : 'food')
    : (type === 'trashbin' ? (Math.random() < 0.5 ? 'hotdog' : 'policerod')
    : (type === 'mopbucket' ? 'mop'
    : (type === 'bin' ? 'plunger' : 'stapler'))));
  props.push({ type, x, z, hp: 35, group: g, shakeTimer: 0, drop: dropPool });
}

function spawnPickup(type, x, z, dropPhys = null, expires = Boolean(dropPhys)) {
  const isFood = type === 'food' || type === 'hotdog';
  const mesh = type === 'hotdog' ? buildHotdogMesh() : (type === 'food' ? buildFoodMesh() : buildWeaponMesh(type));
  const category = isFood ? 'food' : (type === 'stapler' ? 'throwable' : 'weapon');
  if (type === 'ebike') {
    mesh.rotation.y = Math.PI * 0.42;
    mesh.position.set(0, 0.04, 0);
  } else if (category === 'weapon') {
    mesh.rotation.z = Math.PI * 0.44;
    mesh.position.set(-0.22, 0.18, 0);
  } else {
    mesh.position.y = 0.30;
  }

  // Glowing golden comic starburst halo behind pickup!
  const auraSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: pickupAuraTex, transparent: true, depthWrite: false
  }));
  auraSprite.scale.set(1.65, 1.65, 1);
  auraSprite.position.y = 0.34;

  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.56, 20),
    new THREE.MeshBasicMaterial({ color: category === 'weapon' ? 0x64d8ff : 0xffe46b, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  glowRing.rotation.x = -Math.PI / 2; glowRing.position.y = 0.035;

  const g = new THREE.Group();
  g.add(glowRing, auraSprite, mesh);
  const startY = dropPhys ? (dropPhys.y || 1.1) : 0;
  g.position.set(x, 0, z);
  mesh.position.y += startY;
  entitiesGroup.add(g);
  pickups.push({
    type,
    category,
    x,
    z,
    y: startY,
    vx: dropPhys ? (dropPhys.vx || 0) : 0,
    vy: dropPhys ? (dropPhys.vy || 0) : 0,
    vz: dropPhys ? (dropPhys.vz || 0) : 0,
    grounded: !dropPhys || startY <= 0.02,
    pickupCooldown: dropPhys ? 0.55 : 0.15,
    expires: Boolean(expires),
    lifeTimer: 0,
    group: g,
    mesh,
    aura: auraSprite,
    glowRing,
    bob: Math.random() * 6
  });
}

function spawnHitSpark(x, y, z, scale = 1.0) {
  // Multi-layered comic starburst sprite right on the shoe-to-chest impact point!
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: hitStarTex, transparent: true, depthTest: false
  }));
  sprite.position.set(x, y, z + 0.35);
  const sz = 1.18 * scale;
  sprite.scale.set(sz, sz, 1);
  sprite.material.rotation = (Math.random() - 0.5) * 0.65;
  entitiesGroup.add(sprite);
  vfxList.push({ type: 'star', mesh: sprite, baseScale: sz, life: 0.22, maxLife: 0.22 });

  // Radiating bright comic spark streaks
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.random() * 0.35;
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(0.045 * scale, 0.38 * scale, 4),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfff59d : 0xff9800 })
    );
    shard.position.set(x + Math.cos(ang) * 0.42, y + Math.sin(ang) * 0.42, z + 0.36);
    shard.rotation.z = ang - Math.PI / 2;
    entitiesGroup.add(shard);
    vfxList.push({
      type: 'shard', mesh: shard,
      vx: Math.cos(ang) * 5.2 * scale, vy: Math.sin(ang) * 5.2 * scale,
      life: 0.18, maxLife: 0.18
    });
  }
}

function spawnSmearArc(x, y, z, facing, color = 0xfff59d) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.085, 6, 16, Math.PI * 0.72),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.88 })
  );
  mesh.position.set(x + facing * 0.48, y, z + 0.25);
  mesh.rotation.y = facing > 0 ? 0 : Math.PI;
  mesh.rotation.z = -0.55;
  entitiesGroup.add(mesh);
  vfxList.push({ type: 'arc', mesh, life: 0.14, maxLife: 0.14 });
}

function spawnDustRing(x, z) {
  const mesh = new THREE.Mesh(
    new THREE.RingGeometry(0.24, 0.52, 16),
    new THREE.MeshBasicMaterial({ color: 0xeef4ff, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.04, z);
  entitiesGroup.add(mesh);
  vfxList.push({ type: 'arc', mesh, life: 0.24, maxLife: 0.24 });
}

function spawnFlyingPapers(x, y, z, count = 5) {
  if (S.currentScene !== 'office') return;
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.38), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    addComicEdges(mesh, 10, true);
    mesh.position.set(x + (Math.random() - 0.5) * 0.55, y + 0.6, z + (Math.random() - 0.5) * 0.4);
    entitiesGroup.add(mesh);
    vfxList.push({
      type: 'paper', mesh,
      vx: (Math.random() - 0.5) * 4.6, vy: 2.8 + Math.random() * 2.5, vz: (Math.random() - 0.5) * 2.0,
      rot: (Math.random() - 0.5) * 12, life: 1.15 + Math.random() * 0.5
    });
  }
}

function spawnGlassShards(x, y, z, count = 16) {
  for (let i = 0; i < count; i++) {
    const w = 0.14 + Math.random() * 0.24;
    const h = 0.12 + Math.random() * 0.22;
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(w * 0.65, h, 3),
      new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffffff : 0xb3e5fc,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide
      })
    );
    shard.position.set(x + (Math.random() - 0.5) * 1.6, y + (Math.random() - 0.5) * 1.1, z + 0.15);
    entitiesGroup.add(shard);
    vfxList.push({
      type: 'debris',
      mesh: shard,
      vx: (Math.random() - 0.5) * 5.2,
      vy: 1.2 + Math.random() * 3.8,
      vz: 2.8 + Math.random() * 4.5,
      rx: (Math.random() - 0.5) * 14,
      ry: (Math.random() - 0.5) * 14,
      rz: (Math.random() - 0.5) * 14,
      life: 0.9 + Math.random() * 0.45,
      maxLife: 1.35
    });
  }
}

function spawnCeilingDust(x, y, z, count = 10) {
  for (let i = 0; i < count; i++) {
    const chunk = makeEnvBox(0.16 + Math.random() * 0.18, 0.05, 0.14 + Math.random() * 0.16, i % 2 === 0 ? 0xe6dfd0 : 0x9aa8b6);
    chunk.position.set(x + (Math.random() - 0.5) * 0.9, y, z + (Math.random() - 0.5) * 0.7);
    entitiesGroup.add(chunk);
    vfxList.push({
      type: 'debris',
      mesh: chunk,
      vx: (Math.random() - 0.5) * 3.8,
      vy: 0.4 + Math.random() * 1.8,
      vz: (Math.random() - 0.5) * 3.2,
      rx: (Math.random() - 0.5) * 10,
      ry: (Math.random() - 0.5) * 10,
      rz: (Math.random() - 0.5) * 10,
      life: 0.75 + Math.random() * 0.35,
      maxLife: 1.1
    });
  }
}

function spawnExplosion(x, y, z) {
  // Expanding bright comic fireballs + smoke clouds + car metal debris!
  const cols = [0xfff59d, 0xffab00, 0xff5722, 0x383e48];
  for (let i = 0; i < 12; i++) {
    const isSmoke = i >= 8;
    const rad = isSmoke ? (0.45 + Math.random() * 0.25) : (0.35 + Math.random() * 0.30);
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(rad, 10, 8),
      new THREE.MeshBasicMaterial({ color: cols[i % cols.length], transparent: true, opacity: 0.95 })
    );
    ball.position.set(x + (Math.random() - 0.5) * 1.6, y + Math.random() * 0.8, z + (Math.random() - 0.5) * 0.9);
    entitiesGroup.add(ball);
    vfxList.push({
      type: 'fireball', mesh: ball,
      vx: (Math.random() - 0.5) * 3.4, vy: 1.2 + Math.random() * 3.2, vz: (Math.random() - 0.5) * 2.2,
      life: isSmoke ? 0.85 : 0.45, maxLife: isSmoke ? 0.85 : 0.45
    });
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 1.15, 22),
    new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.06, z);
  entitiesGroup.add(ring);
  vfxList.push({ type: 'arc', mesh: ring, life: 0.35, maxLife: 0.35 });

  const partCols = [0x1b2333, 0xf4f7fc, 0x9fb0c2, 0xff3d3d, 0x2299ff];
  for (let i = 0; i < 14; i++) {
    const part = makeEnvBox(0.24 + Math.random() * 0.26, 0.14 + Math.random() * 0.16, 0.18, partCols[i % partCols.length]);
    part.position.set(x + (Math.random() - 0.5) * 1.8, y + 0.4 + Math.random() * 0.6, z + (Math.random() - 0.5) * 0.8);
    entitiesGroup.add(part);
    vfxList.push({
      type: 'debris', mesh: part,
      vx: (Math.random() - 0.5) * 10.5, vy: 4.5 + Math.random() * 6.5, vz: (Math.random() - 0.5) * 5.2,
      rx: (Math.random() - 0.5) * 16, ry: (Math.random() - 0.5) * 16, rz: (Math.random() - 0.5) * 16,
      life: 1.1 + Math.random() * 0.4, maxLife: 1.5
    });
  }
  DB.sfx.explosion();
  S.shakeTime = 0.38;
  S.shakeMag = 0.34;
  spawnComicPopup('KABOOM!', x, y + 2.0, z, 'smash');
}

// Crisp Canvas2D Comic Sound Text Plane (drawn in Pass 2 BEHIND all characters so it NEVER blocks gameplay!)
function makeComicTextTex(text, cls = '') {
  const isHeal = cls === 'heal';
  const isSmash = cls === 'smash';
  const isCombo = cls === 'combo';
  return makeCanvasTex(512, 192, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w * 0.5, h * 0.56);
    ctx.rotate(isCombo ? -0.07 : -0.14);
    const fontSize = isSmash ? 116 : (isCombo ? 102 : 94);
    ctx.font = `900 ${fontSize}px "Bangers", "Impact", "Arial Black", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;

    // Bold ink drop shadow
    ctx.fillStyle = '#121620';
    ctx.strokeStyle = '#121620';
    ctx.lineWidth = 24;
    ctx.strokeText(text, 6, 8);
    ctx.fillText(text, 6, 8);

    // Thick comic outline
    ctx.lineWidth = 20;
    ctx.strokeStyle = '#121620';
    ctx.strokeText(text, 0, 0);

    // Vibrant comic gradient fill
    const grad = ctx.createLinearGradient(0, -fontSize * 0.52, 0, fontSize * 0.48);
    if (isHeal) {
      grad.addColorStop(0.0, '#e8fff1');
      grad.addColorStop(0.55, '#69f0ae');
      grad.addColorStop(1.0, '#00c853');
    } else if (isCombo) {
      grad.addColorStop(0.0, '#fff59d');
      grad.addColorStop(0.50, '#ffca28');
      grad.addColorStop(1.0, '#f4511e');
    } else {
      grad.addColorStop(0.0, '#fff59d');
      grad.addColorStop(0.45, '#ffb300');
      grad.addColorStop(1.0, '#e53935');
    }
    ctx.fillStyle = grad;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  });
}


function clearComicTexts() {
  for (let i = vfxList.length - 1; i >= 0; i--) {
    if (vfxList[i].type === 'comicText') {
      comicTextGroup.remove(vfxList[i].mesh);
      if (vfxList[i].mesh.material && vfxList[i].mesh.material.map) vfxList[i].mesh.material.map.dispose();
      if (vfxList[i].mesh.material) vfxList[i].mesh.material.dispose();
      if (vfxList[i].mesh.geometry) vfxList[i].mesh.geometry.dispose();
      vfxList.splice(i, 1);
    }
  }
  if (S.comboTextMesh) S.comboTextMesh.visible = false;
}

function spawnComicPopup(text, wx, wy, wz, cls = '', persistMs = 740) {
  const tex = makeComicTextTex(text, cls);
  const isSmash = cls === 'smash';
  const isHeal = cls === 'heal';
  const baseW = isSmash ? 2.55 : (isHeal ? 1.85 : 2.05);
  const baseH = baseW * (192 / 512);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 1.0,
    depthTest: false,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(baseW, baseH), mat);
  // Place slightly higher and back in the scene plane; rendered in Pass 2 BEHIND all characters!
  mesh.position.set(wx, Math.max(1.85, wy - 0.15), Math.min(wz, 0.2));
  comicTextGroup.add(mesh);

  const dur = persistMs > 0 ? persistMs / 1000 : 9999;
  vfxList.push({
    type: 'comicText',
    mesh,
    life: dur,
    maxLife: dur,
    persist: persistMs === 0,
    vy: persistMs > 0 ? 0.52 : 0
  });
}

function renderFrame() {
  // 1. Update directional shadow map with ALL shadow casters visible (preserving character shadows on floor!)
  envGroup.visible = true;
  DB.skylineGroup.visible = true;
  DB.skyPlane.visible = true;
  entitiesGroup.visible = true;
  scene.updateMatrixWorld();
  renderer.shadowMap.render([dirLight], scene, camera);

  renderer.autoClear = false;
  renderer.clear();

  // 2. Pass 1: Office background + sky + carpet floor (with cast shadows)
  entitiesGroup.visible = false;
  scene.background = skyBgColor;
  renderer.render(scene, camera);

  // 3. Pass 2: Comic sound texts & combo callout BEHIND characters (never clips walls, never blocks fighters!)
  if (S.comboTextMesh && S.comboTextMesh.visible) {
    S.comboTextMesh.position.set(S.camX - 1.55, 2.58, 0.1);
    S.comboTextMesh.quaternion.copy(camera.quaternion);
  }
  for (let i = 0; i < vfxList.length; i++) {
    if (vfxList[i].type === 'comicText') {
      vfxList[i].mesh.quaternion.copy(camera.quaternion);
    }
  }
  renderer.render(comicTextScene, camera);

  // 4. Pass 3: Characters, props, pickups & hit sparks IN FRONT OF sound texts!
  envGroup.visible = false;
  DB.skylineGroup.visible = false;
  DB.skyPlane.visible = false;
  entitiesGroup.visible = true;
  scene.background = null;
  renderer.render(scene, camera);

  // Restore visibility
  envGroup.visible = true;
  DB.skylineGroup.visible = true;
  DB.skyPlane.visible = true;
  scene.background = skyBgColor;
}

  Object.assign(DB, {
    buildStaplerMesh,
    buildWeaponMesh,
    buildElectricBikeMesh,
    buildFoodMesh,
    buildHotdogMesh,
    buildPoliceCarMesh,
    spawnProp,
    spawnPickup,
    spawnHitSpark,
    spawnSmearArc,
    spawnDustRing,
    spawnFlyingPapers,
    spawnGlassShards,
    spawnCeilingDust,
    spawnExplosion,
    makeComicTextTex,
    clearComicTexts,
    spawnComicPopup,
    renderFrame,
  });
})(window.DailyBrawl);
