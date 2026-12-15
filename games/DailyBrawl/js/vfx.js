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
  if (type === 'pistol' || type === 'smg') {
    const gun = new THREE.Group();
    const steel = createStylizedMat(0x2f3641, { shadowTint: 0x12161c, specStrength: 0.9, rimColor: 0x9fc4ff, rimStrength: 0.35 });
    const frameMat = createStylizedMat(0x59616e, { shadowTint: 0x252a33, specStrength: 0.7 });
    const polymer = createStylizedMat(0x23252b, { shadowTint: 0x0b0c0e, specStrength: 0.25 });
    const gripMat = createStylizedMat(0x4a3322, { shadowTint: 0x1f130b, specStrength: 0.2 });
    const dark = createStylizedMat(0x0a0b0d, { shadowTint: 0x000000, specStrength: 0.1 });
    const brass = createStylizedMat(0xd6a93c, { shadowTint: 0x7a5a14, specStrength: 0.85 });
    const box = (w, h, d, x, y, z, mat, outline = false, rx = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      if (rx) m.rotation.x = rx;
      if (outline) addHullOutline(m, true);
      gun.add(m);
      return m;
    };
    const cyl = (r, len, x, y, z, mat, outline = false, rotX = 0, rotZ = 0) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
      m.position.set(x, y, z);
      m.rotation.set(rotX, 0, rotZ);
      if (outline) addHullOutline(m, true);
      gun.add(m);
      return m;
    };
    const guard = (x, y, z, rad, mat) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.011, 6, 12, Math.PI * 1.4), mat);
      t.position.set(x, y, z);
      t.rotation.y = Math.PI / 2;
      t.rotation.z = Math.PI * 0.8;
      gun.add(t);
    };

    if (type === 'pistol') {
      box(0.076, 0.36, 0.078, 0, 0.22, -0.006, steel, true);
      box(0.082, 0.05, 0.03, 0, 0.30, -0.026, steel);
      for (let i = 0; i < 5; i++) box(0.084, 0.010, 0.06, 0, 0.06 + i * 0.022, -0.006, dark);
      box(0.040, 0.075, 0.010, 0.0, 0.26, 0.036, dark);
      box(0.016, 0.020, 0.020, 0, 0.395, -0.050, steel);
      box(0.050, 0.018, 0.018, 0, 0.055, -0.050, steel);
      cyl(0.018, 0.06, 0, 0.43, -0.004, dark, false);
      box(0.066, 0.30, 0.050, 0, 0.17, 0.046, frameMat, true);
      box(0.050, 0.04, 0.040, 0, 0.30, 0.048, frameMat);
      box(0.070, 0.012, 0.050, 0, 0.35, 0.040, dark);
      guard(0, 0.105, 0.088, 0.045, frameMat);
      box(0.014, 0.040, 0.010, 0, 0.115, 0.070, dark, false, 0.4);
      box(0.020, 0.030, 0.014, 0, 0.040, 0.010, dark);
      box(0.074, 0.20, 0.080, 0, 0.005, 0.088, polymer, true, -0.26);
      box(0.078, 0.150, 0.014, 0, 0.012, 0.115, gripMat, false, -0.26);
      for (let i = 0; i < 4; i++) box(0.080, 0.008, 0.016, 0, -0.035 + i * 0.03, 0.118 - i * 0.008, dark, false, -0.26);
      box(0.084, 0.022, 0.092, 0, -0.092, 0.060, frameMat, false, -0.26);
      box(0.080, 0.008, 0.082, 0, 0.385, -0.006, brass);
    } else {
      box(0.092, 0.34, 0.098, 0, 0.10, 0, steel, true);
      box(0.100, 0.12, 0.060, 0, 0.17, -0.012, frameMat, true);
      box(0.070, 0.30, 0.016, 0, 0.14, -0.060, steel);
      for (let i = 0; i < 6; i++) box(0.074, 0.012, 0.020, 0, 0.0 + i * 0.05, -0.066, dark);
      box(0.060, 0.080, 0.012, 0.0, 0.20, 0.050, dark);
      cyl(0.012, 0.050, 0.060, 0.17, 0.020, brass, false, 0, Math.PI / 2);
      cyl(0.052, 0.30, 0, 0.42, 0, steel, true);
      for (let i = 0; i < 5; i++) {
        box(0.054, 0.020, 0.014, 0.0, 0.31 + i * 0.055, 0.048, dark);
        box(0.014, 0.020, 0.054, 0.048, 0.31 + i * 0.055, 0.0, dark);
        box(0.014, 0.020, 0.054, -0.048, 0.31 + i * 0.055, 0.0, dark);
      }
      cyl(0.036, 0.20, 0, 0.67, 0, dark, true);
      cyl(0.040, 0.020, 0, 0.77, 0, frameMat);
      for (let i = 0; i < 3; i++) cyl(0.041, 0.010, 0, 0.60 + i * 0.05, 0, steel);
      box(0.016, 0.040, 0.030, 0, 0.30, -0.086, steel);
      box(0.050, 0.030, 0.030, 0, -0.01, -0.086, steel);
      box(0.014, 0.014, 0.010, 0, -0.01, -0.104, brass);
      box(0.050, 0.12, 0.052, 0, 0.34, 0.100, polymer, true);
      for (let i = 0; i < 3; i++) box(0.054, 0.008, 0.056, 0, 0.31 + i * 0.03, 0.100, gripMat);
      box(0.070, 0.19, 0.076, 0, -0.02, 0.095, polymer, true, -0.30);
      box(0.074, 0.14, 0.012, 0, -0.01, 0.123, gripMat, false, -0.30);
      guard(0, 0.075, 0.098, 0.050, frameMat);
      box(0.014, 0.044, 0.010, 0, 0.090, 0.078, dark, false, 0.4);
      box(0.062, 0.14, 0.050, 0, 0.14, 0.130, polymer, true, 0.05);
      box(0.062, 0.14, 0.050, 0, 0.08, 0.172, polymer, true, 0.26);
      box(0.066, 0.020, 0.054, 0, 0.012, 0.200, frameMat, false, 0.26);
      box(0.050, 0.010, 0.010, 0, 0.14, 0.158, brass);
      cyl(0.011, 0.26, 0.030, -0.15, -0.030, frameMat, false);
      cyl(0.011, 0.26, -0.030, -0.15, -0.030, frameMat, false);
      box(0.100, 0.020, 0.070, 0, -0.29, -0.030, polymer, true);
      box(0.080, 0.050, 0.060, 0, -0.035, -0.030, frameMat);
    }
    return gun;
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
  } else if (type === 'ladder') {
    const railMat = createStylizedMat(0xf59e0b, { shadowTint: 0x92400e, specStrength: 0.45 });
    const rungMat = createStylizedMat(0xcbd5e1, { shadowTint: 0x64748b, specStrength: 0.7 });
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.042, 1.32, 0.055), railMat);
    railL.position.set(-0.15, 0.42, 0); addHullOutline(railL, true);
    const railR = railL.clone(); railR.position.x = 0.15;
    g.add(railL, railR);
    for (let i = 0; i < 4; i++) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.034, 0.044), rungMat);
      rung.position.set(0, -0.05 + i * 0.30, 0); addHullOutline(rung, true);
      g.add(rung);
    }
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.085), createStylizedMat(0x1e293b));
    topCap.position.set(0, 1.09, 0); addHullOutline(topCap, true);
    g.add(topCap);
  } else if (type === 'drill') {
    const bodyMat = createStylizedMat(0xff7b00, { shadowTint: 0x9a3412, specStrength: 0.55 });
    const darkMat = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a });
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.19, 0.085), darkMat);
    grip.position.set(0, 0.02, 0); addHullOutline(grip, true);
    const batt = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.065, 0.12), darkMat);
    batt.position.set(0, -0.09, 0.01); addHullOutline(batt, true);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.28, 12), bodyMat);
    motor.position.set(0, 0.18, 0.05); addHullOutline(motor, true);
    const chuck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.056, 0.09, 10), darkMat);
    chuck.position.set(0, 0.35, 0.05); addHullOutline(chuck, true);
    const bit = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.28, 10), createStylizedMat(0xe2e8f0, { specStrength: 0.9 }));
    bit.position.set(0, 0.52, 0.05); addHullOutline(bit, true);
    g.add(grip, batt, motor, chuck, bit);
  } else if (type === 'cane') {
    const woodMat = createStylizedMat(0x6b2f14, { shadowTint: 0x3b1506, specStrength: 0.45 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.92, 10), woodMat);
    shaft.position.y = 0.24; addHullOutline(shaft, true);
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.024, 8, 16, Math.PI), woodMat);
    hook.position.set(0, 0.70, 0.068); hook.rotation.y = Math.PI / 2; addHullOutline(hook, true);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.04, 10), createStylizedMat(0xfbbf24, { specStrength: 0.85 }));
    ring.position.y = 0.65;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, 0.05, 8), createStylizedMat(0x1f2937));
    tip.position.y = -0.22;
    g.add(shaft, hook, ring, tip);
  } else if (type === 'umbrella') {
    const canopyMat = createStylizedMat(0xd92662, { shadowTint: 0x7a0c34, specStrength: 0.45 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.014, 0.94, 8), createStylizedMat(0x334155));
    shaft.position.y = 0.30; addHullOutline(shaft, true);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.020, 8, 14, Math.PI), createStylizedMat(0x7c2d12));
    handle.position.set(0, -0.14, 0.055); handle.rotation.set(Math.PI, Math.PI / 2, 0); addHullOutline(handle, true);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.64, 10), canopyMat);
    canopy.position.y = 0.42; addHullOutline(canopy, true);
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.14, 8), createStylizedMat(0xd1d5db, { specStrength: 0.8 }));
    spike.position.y = 0.80;
    g.add(shaft, handle, canopy, spike);
  } else if (type === 'briefcase') {
    const leatherMat = createStylizedMat(0x52321e, { shadowTint: 0x261409, specStrength: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.12), leatherMat);
    body.position.set(0, 0.22, 0); addHullOutline(body, true);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 6, 12, Math.PI), createStylizedMat(0x1f242c));
    handle.position.set(0, 0.04, 0); handle.rotation.z = Math.PI;
    const claspL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.14), createStylizedMat(0xfbbf24, { specStrength: 0.85 }));
    claspL.position.set(-0.12, 0.10, 0);
    const claspR = claspL.clone(); claspR.position.x = 0.12;
    g.add(body, handle, claspL, claspR);
  } else if (type === 'manhole') {
    const ironMat = createStylizedMat(0x596573, { shadowTint: 0x252c35, specStrength: 0.68 });
    const grooveMat = createStylizedMat(0x252d37, { shadowTint: 0x11161d, specStrength: 0.32 });
    const cover = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.63, 0.075, 20), ironMat);
    cover.rotation.x = Math.PI / 2;
    cover.position.y = 0.24;
    addHullOutline(cover, true);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.035, 7, 20), grooveMat);
    rim.position.set(0, 0.24, 0.045);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.055), grooveMat);
    grip.position.set(0, 0.29, 0.045);
    g.add(cover, rim, grip);
  } else if (type === 'trainwrench') {
    const steelMat = createStylizedMat(0xcbd5e1, { shadowTint: 0x475569, specStrength: 0.85 });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.78, 0.045), steelMat);
    shaft.position.y = 0.25; addHullOutline(shaft, true);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.06), steelMat);
    jaw.position.y = 0.62; addHullOutline(jaw, true);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.055), createStylizedMat(0xd92626));
    grip.position.y = -0.02; addHullOutline(grip, true);
    g.add(shaft, jaw, grip);
  } else if (type === 'giantMug') {
    const mugMat = createStylizedMat(0xff6f00, { shadowTint: 0x993d00, specStrength: 0.45 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.34, 12), mugMat);
    cup.position.y = 0.22; addHullOutline(cup, true);
    const foam = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), createStylizedMat(0xfff8eb));
    foam.scale.set(1, 0.45, 1); foam.position.y = 0.39; addHullOutline(foam, true);
    const hnd = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.024, 8, 12, Math.PI), mugMat);
    hnd.position.set(0.14, 0.22, 0); hnd.rotation.z = -Math.PI / 2;
    g.add(cup, foam, hnd);
  } else if (type === 'tray') {
    const trayMat = createStylizedMat(0xcbd5e1, { shadowTint: 0x64748b, specStrength: 0.75 });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.28, 0.035, 16), trayMat);
    plate.position.set(0, 0.34, 0); plate.rotation.x = Math.PI * 0.45; addHullOutline(plate, true);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.14, 10), createStylizedMat(0x147a4b));
    cup.position.set(0, 0.36, 0.08);
    g.add(plate, cup);
  } else if (type === 'clipboard') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.032), createStylizedMat(0x9c6234, { shadowTint: 0x523014 }));
    board.position.y = 0.26; addHullOutline(board, true);
    const paper = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.36, 0.038), createStylizedMat(0xfefcf6));
    paper.position.y = 0.25;
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.05), createStylizedMat(0xcbd5e1, { specStrength: 0.85 }));
    clip.position.y = 0.45;
    g.add(board, paper, clip);
  } else if (type === 'keyboard') {
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.045), createStylizedMat(0xe2e8f0, { shadowTint: 0x64748b }));
    kb.position.y = 0.32; addHullOutline(kb, true);
    const keysMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.052), createStylizedMat(0x283240));
    keysMesh.position.y = 0.32;
    g.add(kb, keysMesh);
  } else if (type === 'golfclub') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.014, 0.98, 8), createStylizedMat(0xe2e8f0, { specStrength: 0.85 }));
    shaft.position.y = 0.32; addHullOutline(shaft, true);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.24, 8), createStylizedMat(0x1e2430));
    grip.position.y = -0.08;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.10), createStylizedMat(0xffd54f, { shadowTint: 0x9c6e0e, specStrength: 0.9 }));
    head.position.set(0.06, 0.82, 0); addHullOutline(head, true);
    g.add(shaft, grip, head);
  } else if (type === 'bell') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.06, 14), createStylizedMat(0x1f242c));
    base.position.y = 0.22; addHullOutline(base, true);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), createStylizedMat(0xffd54f, { shadowTint: 0x9c6e0e, specStrength: 0.9 }));
    dome.position.y = 0.25; addHullOutline(dome, true);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), createStylizedMat(0xfff59d));
    knob.position.y = 0.42;
    g.add(base, dome, knob);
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

// Shared sculpted car helpers (ExtrudeGeometry with curved profiles, wheel arches & bevels)
function makeCarExtrude(shape, width, bevelSize = 0.06, bevelThick = 0.08) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: bevelThick,
    bevelSize: bevelSize,
    bevelSegments: 3,
    curveSegments: 10
  });
  geo.translate(0, 0, -width * 0.5);
  geo.rotateY(-Math.PI / 2); // local +X length -> +Z front, local Z depth -> X width
  geo.computeVertexNormals();
  return geo;
}

function makeCarWheel(mTire, mRim, mDark, axisZ = false) {
  const wg = new THREE.Group();
  const rotAxis = axisZ ? 'x' : 'z';
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.17, 18), mTire);
  tire.rotation[rotAxis] = Math.PI / 2;
  addHullOutline(tire, true);
  const tread = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 18), mTire);
  if (!axisZ) tread.rotation.y = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.19, 14), mRim);
  rim.rotation[rotAxis] = Math.PI / 2;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.21, 10), mDark);
  cap.rotation[rotAxis] = Math.PI / 2;
  wg.add(tire, tread, rim, cap);
  return wg;
}

function buildSedanLowerShape() {
  const s = new THREE.Shape();
  s.moveTo(-1.58, 0.30);
  s.lineTo(-1.36, 0.30);
  s.absarc(-1.00, 0.30, 0.36, Math.PI, 0, true);
  s.lineTo(0.66, 0.30);
  s.absarc(1.02, 0.30, 0.36, Math.PI, 0, true);
  s.lineTo(1.56, 0.30);
  s.quadraticCurveTo(1.68, 0.42, 1.62, 0.62);
  s.quadraticCurveTo(1.42, 0.78, 0.86, 0.82);
  s.lineTo(-0.98, 0.84);
  s.quadraticCurveTo(-1.46, 0.83, -1.60, 0.66);
  s.quadraticCurveTo(-1.66, 0.48, -1.58, 0.30);
  return s;
}

function buildSedanCabinShape() {
  const s = new THREE.Shape();
  s.moveTo(-1.02, 0.78);
  s.quadraticCurveTo(-0.74, 1.24, -0.44, 1.27);
  s.quadraticCurveTo(0.02, 1.33, 0.38, 1.26);
  s.quadraticCurveTo(0.66, 1.02, 0.88, 0.78);
  s.closePath();
  return s;
}

function buildVanBodyShape() {
  const s = new THREE.Shape();
  s.moveTo(-1.62, 0.30);
  s.lineTo(-1.42, 0.30);
  s.absarc(-1.06, 0.30, 0.36, Math.PI, 0, true);
  s.lineTo(0.68, 0.30);
  s.absarc(1.04, 0.30, 0.36, Math.PI, 0, true);
  s.lineTo(1.58, 0.30);
  s.quadraticCurveTo(1.70, 0.48, 1.66, 0.76);
  s.quadraticCurveTo(1.56, 1.18, 1.18, 1.46);
  s.quadraticCurveTo(0.92, 1.54, -0.20, 1.54);
  s.quadraticCurveTo(-1.42, 1.54, -1.56, 1.40);
  s.quadraticCurveTo(-1.68, 0.96, -1.62, 0.30);
  return s;
}

// Stylized 3D Comic Police Patrol Cruiser (destructible with explosion!)
const policeDoorTex = makeCanvasTex(256, 128, (ctx, w, h) => {
  ctx.fillStyle = '#f5f8fc'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#141c2c'; ctx.fillRect(0, 0, w, 14); ctx.fillRect(0, h - 14, w, 14);
  ctx.fillStyle = '#182c4e';
  ctx.font = 'bold 40px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('POLICE', w * 0.56, 62);
  ctx.fillStyle = '#ffd54f'; ctx.strokeStyle = '#141822'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(46, 56, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1c3b70'; ctx.fillRect(14, 84, w - 28, 10);
});

function buildPoliceCarMesh() {
  const g = new THREE.Group();
  const shadow = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02;
  shadow.scale.set(2.45, 1.45, 1);
  g.add(shadow);

  const mBlack  = createStylizedMat(0x1b2333, { shadowTint: 0x0b1018, specStrength: 0.40 });
  const mWhite  = createStylizedMat(0xf4f7fc, { shadowTint: 0x9aa8bc, specStrength: 0.30 });
  const mDoor   = createStylizedMat(0xffffff, { map: policeDoorTex, shadowTint: 0x8ea0b8, specStrength: 0.28 });
  const mGlass  = createStylizedMat(0x6eb6e8, { shadowTint: 0x2b5a84, specStrength: 0.68 });
  const mBumper = createStylizedMat(0xb2c2d2, { shadowTint: 0x5c6b7a, specStrength: 0.60 });
  const mDark   = createStylizedMat(0x262f3e, { shadowTint: 0x10141c, specStrength: 0.35 });
  const mTire   = createStylizedMat(0x14171e, { shadowTint: 0x080a0e, specStrength: 0.20 });

  // Inner sculpted body built along +Z, then rotated -PI/2 so front faces -X
  const bodyRoot = new THREE.Group();
  bodyRoot.rotation.y = -Math.PI / 2;

  const lowerMesh = new THREE.Mesh(makeCarExtrude(buildSedanLowerShape(), 1.38, 0.06, 0.08), mBlack);
  lowerMesh.castShadow = true; addComicEdges(lowerMesh, 28);
  bodyRoot.add(lowerMesh);

  // White police door wrap + decals (total lower body width = 1.38 + 2*0.08 = 1.54)
  const whiteDoors = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.44, 1.24),
    [mDoor, mDoor, mWhite, mBlack, mBlack, mBlack]
  );
  whiteDoors.position.set(0, 0.57, -0.02); addComicEdges(whiteDoors, 24);
  bodyRoot.add(whiteDoors);

  // Sculpted white cabin (total cabin width = 1.12 + 2*0.07 = 1.26) + flush sloped windshields & side windows
  const cabinMesh = new THREE.Mesh(makeCarExtrude(buildSedanCabinShape(), 1.12, 0.05, 0.07), mWhite);
  cabinMesh.castShadow = true; addComicEdges(cabinMesh, 28);
  bodyRoot.add(cabinMesh);

  const windF = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, 0.06), mGlass);
  windF.position.set(0, 1.07, 0.69); windF.rotation.x = -0.84; addComicEdges(windF, 24);
  const windR = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, 0.06), mGlass);
  windR.position.set(0, 1.09, -0.83); windR.rotation.x = 0.82; addComicEdges(windR, 24);
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.29, 0.34, 1.06), mGlass);
  sideWin.position.set(0, 1.06, -0.05); addComicEdges(sideWin, 24);
  bodyRoot.add(windF, windR, sideWin);

  // Side mirrors
  [-0.84, 0.84].forEach((mx) => {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.14), mBlack);
    mir.position.set(mx, 0.90, 0.56); addComicEdges(mir, 20);
    bodyRoot.add(mir);
  });

  // Contoured chrome bumpers, grille & police steel bull-bar!
  const fBump = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 1.54, 10), mBumper);
  fBump.rotation.z = Math.PI / 2; fBump.position.set(0, 0.33, 1.71); addComicEdges(fBump, 26);
  const rBump = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 1.54, 10), mBumper);
  rBump.rotation.z = Math.PI / 2; rBump.position.set(0, 0.33, -1.68); addComicEdges(rBump, 26);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.08), mDark);
  grille.position.set(0, 0.53, 1.70); addComicEdges(grille, 20);

  // Police front push-bar (bull-bar)
  [-0.36, 0.36].forEach((bx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.10), mDark);
    post.position.set(bx, 0.52, 1.78); addComicEdges(post, 20);
    bodyRoot.add(post);
  });
  const pushTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 0.08), mDark);
  pushTop.position.set(0, 0.68, 1.78);
  const pushMid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.08), mDark);
  pushMid.position.set(0, 0.50, 1.78);
  bodyRoot.add(fBump, rBump, grille, pushTop, pushMid);

  // Headlights & taillights (clear of the 0.06 bevel!)
  [-0.50, 0.50].forEach((hx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.13, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
    hl.position.set(hx, 0.55, 1.69); addComicEdges(hl, 20);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.08), new THREE.MeshBasicMaterial({ color: 0xff3d3d }));
    tl.position.set(hx, 0.59, -1.66); addComicEdges(tl, 20);
    bodyRoot.add(hl, tl);
  });

  // Aerodynamic roof lightbar (red & blue flashing beacons + white center housing)
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.22), mDark);
  barBase.position.set(0, 1.36, -0.04); addComicEdges(barBase, 20);
  const lightR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.36, 10), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
  lightR.rotation.z = Math.PI / 2; lightR.position.set(-0.26, 1.43, -0.04);
  const lightB = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.36, 10), new THREE.MeshBasicMaterial({ color: 0x2299ff }));
  lightB.rotation.z = Math.PI / 2; lightB.position.set(0.26, 1.43, -0.04);
  const lightMid = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.20), mWhite);
  lightMid.position.set(0, 1.43, -0.04);
  bodyRoot.add(barBase, lightR, lightB, lightMid);
  g.add(bodyRoot);

  // 4 Wheels directly on g (axle along Z so updateStreetCars rotates w.rotation.z cleanly)
  const wheels = [];
  [[-1.02, -0.72], [-1.02, 0.72], [1.00, -0.72], [1.00, 0.72]].forEach(([wx, wz]) => {
    const wg = makeCarWheel(mTire, mBumper, mDark, true);
    wg.position.set(wx, 0.30, wz);
    wheels.push(wg);
    g.add(wg);
  });

  g.userData.wheels = wheels;
  g.userData.lightR = lightR;
  g.userData.lightB = lightB;
  return g;
}

// Stylized 3D Comic Crossroad Traffic Cars (local +Z = front, -Z = rear)
const taxiSideTex = makeCanvasTex(256, 96, (ctx, w, h) => {
  ctx.fillStyle = '#fbc02d'; ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = (x / 16) % 2 === 0 ? '#181c24' : '#ffffff';
    ctx.fillRect(x, 38, 16, 12);
    ctx.fillStyle = (x / 16) % 2 === 1 ? '#181c24' : '#ffffff';
    ctx.fillRect(x, 50, 16, 12);
  }
  ctx.strokeStyle = '#161a24'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
});

function buildTrafficCarMesh(variant = 'taxi') {
  const g = new THREE.Group();
  const isIceCream = variant === 'icecream';
  const isVan = variant === 'van' || isIceCream;
  const isTaxi = variant === 'taxi';

  const shadow = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02;
  shadow.scale.set(1.45, isVan ? 2.55 : 2.40, 1);
  g.add(shadow);

  const bodyCol = isIceCream ? 0xf9a8d4 : (isTaxi ? 0xfbc02d : (isVan ? 0x2b8cbe : 0xd8342c));
  const bodyShadow = isIceCream ? 0xbe185d : (isTaxi ? 0xa67810 : (isVan ? 0x165272 : 0x7c1614));
  const roofCol = isIceCream ? 0xa7f3d0 : (isTaxi ? 0xfdd835 : (isVan ? 0xf4f7fc : 0xc62828));

  const mBody   = createStylizedMat(bodyCol, { shadowTint: bodyShadow, specStrength: 0.38 });
  const mRoof   = createStylizedMat(roofCol, { shadowTint: bodyShadow, specStrength: 0.34 });
  const mGlass  = createStylizedMat(0x6eb6e8, { shadowTint: 0x2b5a84, specStrength: 0.68 });
  const mBumper = createStylizedMat(0xb2c2d2, { shadowTint: 0x5c6b7a, specStrength: 0.58 });
  const mDark   = createStylizedMat(0x262f3e, { shadowTint: 0x10141c, specStrength: 0.35 });
  const mTire   = createStylizedMat(0x14171e, { shadowTint: 0x080a0e, specStrength: 0.20 });

  if (isVan) {
    // Total van width = 1.44 + 2*0.09 = 1.62; bevel expands X/Y by 0.07
    const vanMesh = new THREE.Mesh(makeCarExtrude(buildVanBodyShape(), 1.44, 0.07, 0.09), mBody);
    vanMesh.castShadow = true; addComicEdges(vanMesh, 28);
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 2.30), mRoof);
    roofCap.position.set(0, 1.56, -0.18); addComicEdges(roofCap, 24);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.14, 2.95), mRoof);
    stripe.position.set(0, 0.72, -0.02);
    const windF = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.50, 0.08), mGlass);
    windF.position.set(0, 1.24, 1.49); windF.rotation.x = -0.68; addComicEdges(windF, 24);
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.42, 2.25), mGlass);
    sideWin.position.set(0, 1.20, -0.22); addComicEdges(sideWin, 24);
    const windR = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.44, 0.08), mGlass);
    windR.position.set(0, 1.20, -1.68); windR.rotation.x = 0.20; addComicEdges(windR, 24);
    g.add(vanMesh, roofCap, stripe, windF, sideWin, windR);
  } else {
    const lowerMesh = new THREE.Mesh(makeCarExtrude(buildSedanLowerShape(), 1.38, 0.06, 0.08), mBody);
    lowerMesh.castShadow = true; addComicEdges(lowerMesh, 28);
    const cabinMesh = new THREE.Mesh(makeCarExtrude(buildSedanCabinShape(), 1.12, 0.05, 0.07), mRoof);
    cabinMesh.castShadow = true; addComicEdges(cabinMesh, 28);
    g.add(lowerMesh, cabinMesh);

    if (isTaxi) {
      const checkerMat = createStylizedMat(0xffffff, { map: taxiSideTex, shadowTint: 0xb08820, specStrength: 0.30 });
      const sideDecal = new THREE.Mesh(
        new THREE.BoxGeometry(1.56, 0.34, 1.24),
        [checkerMat, checkerMat, mBody, mBody, mBody, mBody]
      );
      sideDecal.position.set(0, 0.56, -0.02);
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.22), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
      sign.position.set(0, 1.43, -0.02); addComicEdges(sign, 20);
      g.add(sideDecal, sign);
    } else {
      // Sporty sedan: flush twin white racing stripes & sleek rear lip spoiler
      [-0.18, 0.18].forEach((sx) => {
        const stHood = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.02, 0.72), mBumper);
        stHood.position.set(sx, 0.87, 1.18); stHood.rotation.x = 0.08;
        const stRoof = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.015, 0.72), mBumper);
        stRoof.position.set(sx, 1.365, -0.04);
        g.add(stHood, stRoof);
      });
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.06, 0.22), mDark);
      spoiler.position.set(0, 0.96, -1.48); spoiler.rotation.x = 0.14; addComicEdges(spoiler, 20);
      g.add(spoiler);
    }

    const windF = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, 0.06), mGlass);
    windF.position.set(0, 1.07, 0.69); windF.rotation.x = -0.84; addComicEdges(windF, 24);
    const windR = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, 0.06), mGlass);
    windR.position.set(0, 1.09, -0.83); windR.rotation.x = 0.82; addComicEdges(windR, 24);
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(1.29, 0.34, 1.06), mGlass);
    sideWin.position.set(0, 1.06, -0.05); addComicEdges(sideWin, 24);
    g.add(windF, windR, sideWin);
  }

  // Side mirrors
  [-0.86, 0.86].forEach((mx) => {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.14), isVan ? mDark : mBody);
    mir.position.set(mx, isVan ? 1.06 : 0.90, isVan ? 1.08 : 0.56); addComicEdges(mir, 20);
    g.add(mir);
  });

  // Contoured rounded bumpers, grille & headlights/taillights (clear of bevels!)
  const frontZ = isVan ? 1.74 : 1.71;
  const rearZ = isVan ? -1.71 : -1.68;
  const fBump = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 1.54, 10), mBumper);
  fBump.rotation.z = Math.PI / 2; fBump.position.set(0, 0.33, frontZ); addComicEdges(fBump, 26);
  const rBump = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 1.54, 10), mBumper);
  rBump.rotation.z = Math.PI / 2; rBump.position.set(0, 0.33, rearZ); addComicEdges(rBump, 26);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.08), mDark);
  grille.position.set(0, 0.53, frontZ - 0.01); addComicEdges(grille, 20);
  g.add(fBump, rBump, grille);

  [-0.50, 0.50].forEach((hx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.13, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff8b8 }));
    hl.position.set(hx, 0.55, frontZ - 0.02); addComicEdges(hl, 20);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.08), new THREE.MeshBasicMaterial({ color: 0xff3d3d }));
    tl.position.set(hx, 0.59, rearZ + 0.02); addComicEdges(tl, 20);
    g.add(hl, tl);
  });

  const wheels = [];
  const wzF = isVan ? 1.04 : 1.02;
  const wzR = isVan ? -1.06 : -1.00;
  [[-0.72, wzF], [0.72, wzF], [-0.72, wzR], [0.72, wzR]].forEach(([wx, wz]) => {
    const wg = makeCarWheel(mTire, mBumper, mDark, false);
    wg.position.set(wx, 0.30, wz);
    wheels.push(wg);
    g.add(wg);
  });
  g.userData.wheels = wheels;
  if (isIceCream) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 10), createStylizedMat(0xd97706));
    cone.rotation.x = Math.PI; cone.position.set(0, 1.98, 0); addHullOutline(cone, true);
    const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), createStylizedMat(0xf472b6));
    scoop.position.set(0, 2.38, 0); addHullOutline(scoop, true);
    g.add(cone, scoop);
  }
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
  } else if (type === 'toolbox') {
    const base = makeEnvBox(0.76, 0.34, 0.42, 0x5c6978, { shadowTint: 0x2e3742, specStrength: 0.38 }); base.position.y = 0.17;
    const redLid = makeEnvBox(0.78, 0.08, 0.36, 0xd63632, { shadowTint: 0x7c1816 }); redLid.position.set(0, 0.46, -0.18); redLid.rotation.x = -0.95;
    const handle = makeEnvBox(0.22, 0.05, 0.04, 0xcbd5e1); handle.position.set(0, 0.60, -0.26);
    const tray = makeEnvBox(0.64, 0.06, 0.30, 0x3b4654); tray.position.set(0, 0.36, 0);
    const wrench = makeEnvBox(0.32, 0.04, 0.06, 0xd4dde8); wrench.position.set(-0.08, 0.41, 0.03); wrench.rotation.y = 0.28;
    const driver = makeEnvBox(0.05, 0.05, 0.24, 0xff9800); driver.position.set(0.18, 0.41, 0.02); driver.rotation.y = -0.35;
    g.add(base, redLid, handle, tray, wrench, driver);
  } else if (type === 'trophycase') {
    const ped = makeEnvBox(0.76, 0.92, 0.62, 0x3b2416, { shadowTint: 0x1e1008 }); ped.position.y = 0.46;
    const goldCup = makeLathePart([[0.09, 0], [0.05, 0.12], [0.16, 0.34], [0.18, 0.38]], 12, createStylizedMat(0xffd54f, { specStrength: 0.9 }), true);
    goldCup.position.y = 0.94;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.56, 0.56), new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.32 }));
    glass.position.y = 1.20; addComicEdges(glass, 20);
    g.add(ped, goldCup, glass);
  } else if (type === 'coffeecart') {
    const cart = makeEnvBox(0.84, 0.72, 0.56, 0x6d4526, { shadowTint: 0x3d220e }); cart.position.y = 0.42;
    const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.44, 12), createStylizedMat(0xcbd5e1, { specStrength: 0.85 }));
    urn.position.set(-0.14, 1.00, 0); addHullOutline(urn, true);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.18, 10), createStylizedMat(0x147a4b));
    mug.position.set(0.20, 0.87, 0.05); addHullOutline(mug, true);
    g.add(cart, urn, mug);
  } else if (type === 'piggybank') {
    const ped = makeEnvBox(0.68, 0.62, 0.58, 0x263242); ped.position.y = 0.31;
    const pigMat = createStylizedMat(0xffd54f, { shadowTint: 0xa67610, specStrength: 0.88 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), pigMat);
    body.scale.set(1.25, 0.95, 0.95); body.position.y = 0.92; addHullOutline(body, true);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.10, 10), pigMat);
    snout.rotation.z = Math.PI / 2; snout.position.set(0.33, 0.90, 0);
    g.add(ped, body, snout);
  } else if (type === 'luggage') {
    const c1 = makeEnvBox(0.78, 0.52, 0.44, 0x991b2e, { shadowTint: 0x4c0c16 }); c1.position.y = 0.26;
    const c2 = makeEnvBox(0.56, 0.38, 0.36, 0x1e3a5f, { shadowTint: 0x0f1e34 }); c2.position.set(0.04, 0.71, 0); c2.rotation.y = 0.14;
    const strap = makeEnvBox(0.80, 0.06, 0.46, 0xd4a644); strap.position.y = 0.26;
    g.add(c1, c2, strap);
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
  const boxRoll = Math.random();
  const boxDrop = boxRoll < 0.14 ? 'pistol' : (boxRoll < 0.24 ? 'smg' : (Math.random() < 0.5 ? 'hotdog' : 'food'));
  const dropPool = type === 'cooler' || type === 'coffeecart' ? 'food'
    : (type === 'piggybank' ? (Math.random() < 0.5 ? 'hotdog' : 'golfclub')
    : (type === 'trophycase' ? (Math.random() < 0.5 ? 'golfclub' : 'food')
    : (type === 'luggage' ? (Math.random() < 0.5 ? 'hotdog' : 'briefcase')
    : (type === 'crate' || type === 'marketbox' || type === 'parcel' ? boxDrop
    : (type === 'plant' ? (Math.random() < 0.5 ? 'hotdog' : 'food')
    : (type === 'trashbin' ? (Math.random() < 0.5 ? 'hotdog' : 'policerod')
    : (type === 'mopbucket' ? 'mop'
    : (type === 'bin' ? 'plunger' : 'stapler'))))))));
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

function spawnWaterSplash(x, y, z) {
  const cols = [0xe0f7ff, 0x64d8ff, 0x29b6f6, 0xffffff];
  for (let i = 0; i < 12; i++) {
    const drop = new THREE.Mesh(
      new THREE.SphereGeometry(0.11 + Math.random() * 0.09, 8, 6),
      new THREE.MeshBasicMaterial({ color: cols[i % cols.length], transparent: true, opacity: 0.9 })
    );
    drop.position.set(x + (Math.random() - 0.5) * 0.4, y + 0.2, z + (Math.random() - 0.5) * 0.4);
    entitiesGroup.add(drop);
    vfxList.push({
      type: 'fireball', mesh: drop,
      vx: (Math.random() - 0.5) * 3.8, vy: 3.5 + Math.random() * 4.5, vz: (Math.random() - 0.5) * 2.8,
      life: 0.52, maxLife: 0.52
    });
  }
}

function spawnMoneyRain(x, y, z, count = 18) {
  const billMat = new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide });
  for (let i = 0; i < count; i++) {
    const bill = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.16), billMat);
    bill.position.set(x + (Math.random() - 0.5) * 8.0, y + 2.5 + Math.random() * 2.2, z + (Math.random() - 0.5) * 4.0);
    entitiesGroup.add(bill);
    vfxList.push({
      type: 'paper', mesh: bill,
      vx: (Math.random() - 0.5) * 3.5, vy: 1.5 + Math.random() * 2.5, vz: (Math.random() - 0.5) * 2.2,
      rot: (Math.random() - 0.5) * 10, life: 2.2, maxLife: 2.2
    });
  }
}

function spawnElectricZap(x, y, z) {
  spawnHitSpark(x, y, z, 1.35);
  for (let i = 0; i < 6; i++) {
    const bolt = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.36, 0.08),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x00e5ff : 0xfff59d })
    );
    bolt.position.set(x + (Math.random() - 0.5) * 0.6, y + Math.random() * 0.7, z + (Math.random() - 0.5) * 0.5);
    bolt.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
    entitiesGroup.add(bolt);
    vfxList.push({
      type: 'shard', mesh: bolt,
      vx: (Math.random() - 0.5) * 4.5, vy: 1.5 + Math.random() * 3.2,
      life: 0.28, maxLife: 0.28
    });
  }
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

function buildTrainProjectileMesh() {
  const g = new THREE.Group();
  const steelMat = createStylizedMat(0xe2e8f0, { shadowTint: 0x475569, specStrength: 0.9, rimColor: 0xffaa33, rimStrength: 0.65 });
  const redMat = createStylizedMat(0xef4444, { shadowTint: 0x7f1d1d });
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.08), steelMat);
  addHullOutline(shaft, true);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.24, 0.10), steelMat);
  head.position.x = 0.24; addHullOutline(head, true);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.095), redMat);
  band.position.x = -0.14;
  g.add(shaft, head, band);
  return g;
}

function buildFruitProjectileMesh() {
  const g = new THREE.Group();
  const fruits = [
    { color: 0xe53935, shadow: 0x8e1b19 },
    { color: 0xffa726, shadow: 0xa95a16 },
    { color: 0x7cb342, shadow: 0x456b26 }
  ];
  const fruit = fruits[Math.floor(Math.random() * fruits.length)];
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 10),
    createStylizedMat(fruit.color, { shadowTint: fruit.shadow, specStrength: 0.28 })
  );
  body.scale.set(1, 1.08, 0.92);
  addHullOutline(body, true);
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.025, 0.09, 6),
    createStylizedMat(0x5d4037, { shadowTint: 0x34211c })
  );
  stem.position.y = 0.18;
  const leaf = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 8, 6),
    createStylizedMat(0x43a047, { shadowTint: 0x245b2b })
  );
  leaf.position.set(0.055, 0.18, 0);
  leaf.scale.set(1, 0.3, 0.55);
  g.add(body, stem, leaf);
  return g;
}

function buildDentureMesh() {
  const g = new THREE.Group();
  const gumMat = createStylizedMat(0xf06292, { shadowTint: 0x9c2c5a, specStrength: 0.3 });
  const toothMat = createStylizedMat(0xfffff0, { shadowTint: 0xb8b8a0, specStrength: 0.5 });
  [0.09, -0.09].forEach((y) => {
    const gum = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.12), gumMat);
    gum.position.y = y;
    addHullOutline(gum, true);
    g.add(gum);
    for (let i = 0; i < 6; i++) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.05), toothMat);
      t.position.set(-0.14 + i * 0.056, y * 0.5, 0.03);
      g.add(t);
    }
  });
  return g;
}

function buildHighHeelMesh() {
  const g = new THREE.Group();
  const redMat = createStylizedMat(0xe11d48, { shadowTint: 0x7f1030, specStrength: 0.7, rimColor: 0xffb3c6, rimStrength: 0.5 });
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.05, 0.12), redMat);
  addHullOutline(sole, true);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), redMat);
  toe.position.set(0.20, 0.04, 0); toe.scale.set(1.1, 0.8, 0.9);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.11), redMat);
  upper.position.set(-0.12, 0.09, 0);
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.035), createStylizedMat(0x1f1f24, { shadowTint: 0x000000 }));
  heel.position.set(-0.18, -0.12, 0);
  g.add(sole, toe, upper, heel);
  return g;
}

function buildBulletMesh() {
  const b = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.05, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xffe066 })
  );
  const g = new THREE.Group();
  g.add(b);
  return g;
}

function buildLatteMesh() {
  const g = new THREE.Group();
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.26, 10), createStylizedMat(0xf8fafc, { shadowTint: 0x94a3b8 }));
  addHullOutline(cup, true);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.11, 10), createStylizedMat(0x147a4b));
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.04, 10), createStylizedMat(0x202630));
  lid.position.y = 0.14;
  g.add(cup, sleeve, lid);
  return g;
}

function buildMemoMesh() {
  const g = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.42), createStylizedMat(0xfffef8));
  addHullOutline(sheet, true);
  const stamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.032, 0.10), createStylizedMat(0xe5242e));
  g.add(sheet, stamp);
  return g;
}

function buildSuitcaseMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.38, 0.18), createStylizedMat(0x991b2e, { shadowTint: 0x4c0c16 }));
  addHullOutline(body, true);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.20), createStylizedMat(0xffd54f));
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.06), createStylizedMat(0x1f242c));
  handle.position.y = 0.22;
  g.add(body, trim, handle);
  return g;
}

function buildGolfBallMesh() {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), createStylizedMat(0xfffde7, { rimColor: 0xffd54f, rimStrength: 0.7, specStrength: 0.9 }));
  addHullOutline(ball, true);
  const trail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.36, 8), new THREE.MeshBasicMaterial({ color: 0xffeb3b, transparent: true, opacity: 0.75 }));
  trail.rotation.z = Math.PI / 2;
  g.add(ball, trail);
  return g;
}

function buildPinkSlipMesh() {
  const g = new THREE.Group();
  const slip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.24), createStylizedMat(0xff80ab, { shadowTint: 0xc2185b, rimColor: 0xffffff, rimStrength: 0.45 }));
  addHullOutline(slip, true);
  g.add(slip);
  return g;
}

function buildSodaCanMesh() {
  const g = new THREE.Group();
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 10), createStylizedMat(0xef4444, { shadowTint: 0x991b1b, specStrength: 0.8 }));
  addHullOutline(can, true);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.03, 10), createStylizedMat(0xe2e8f0));
  top.position.y = 0.12;
  g.add(can, top);
  return g;
}

function buildCoffeeBombMesh() {
  const g = new THREE.Group();
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.34, 12), createStylizedMat(0x283240, { rimColor: 0xff5252, rimStrength: 0.7 }));
  addHullOutline(cup, true);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.145, 0.12, 12), createStylizedMat(0xff5252));
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 12), createStylizedMat(0xf8fafc));
  lid.position.y = 0.18;
  g.add(cup, band, lid);
  return g;
}

function buildCityBusMesh() {
  const g = new THREE.Group();
  const mRed = createStylizedMat(0xdc2626, { shadowTint: 0x7f1d1d, specStrength: 0.35 });
  const mYellow = createStylizedMat(0xfacc15, { shadowTint: 0xa16207 });
  const mGlass = createStylizedMat(0x64b5f6, { shadowTint: 0x1e40af, specStrength: 0.85 });
  const mDark = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a });
  const mRim = createStylizedMat(0xd1d5db, { specStrength: 0.8 });
  const mTire = createStylizedMat(0x161a22);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.25, 4.65), mRed);
  body.position.set(0, 1.48, 0); body.castShadow = true; addComicEdges(body, 20);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.19, 0.24, 4.68), mYellow);
  stripe.position.set(0, 1.35, 0);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 4.45), createStylizedMat(0xf8fafc));
  roof.position.set(0, 2.66, 0); addComicEdges(roof, 20);
  const wind = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.78, 0.08), mGlass);
  wind.position.set(0, 1.88, 2.33);
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.62, 3.6), mGlass);
  sideWin.position.set(0, 1.92, -0.1);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.24, 0.22), mDark);
  bumper.position.set(0, 0.44, 2.36);
  const wheels = [];
  [[-1.02, 1.35], [1.02, 1.35], [-1.02, -1.35], [1.02, -1.35]].forEach(([wx, wz]) => {
    const w = makeCarWheel(mTire, mRim, mDark, false);
    w.position.set(wx, 0.42, wz);
    g.add(w);
    wheels.push(w);
  });
  g.add(body, stripe, roof, wind, sideWin, bumper);
  g.userData.wheels = wheels;
  if (isIceCream) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 10), createStylizedMat(0xd97706));
    cone.rotation.x = Math.PI; cone.position.set(0, 1.98, 0); addHullOutline(cone, true);
    const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), createStylizedMat(0xf472b6));
    scoop.position.set(0, 2.38, 0); addHullOutline(scoop, true);
    g.add(cone, scoop);
  }
  return g;
}

function buildRunawayScooterMesh() {
  const g = new THREE.Group();
  const mFrame = createStylizedMat(0x00e5ff, { shadowTint: 0x007c91, specStrength: 0.65 });
  const mDeck = createStylizedMat(0x1f2937);
  const mBox = createStylizedMat(0xff4081, { shadowTint: 0x9c1646 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.26), mDeck);
  deck.position.y = 0.20; addComicEdges(deck, 20);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.92, 8), mFrame);
  stem.position.set(0.36, 0.66, 0); stem.rotation.z = 0.14;
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.46), mDeck);
  bar.position.set(0.30, 1.12, 0);
  const deliv = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.38), mBox);
  deliv.position.set(-0.22, 0.44, 0); addComicEdges(deliv, 20);
  const w1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12), mDeck);
  w1.rotation.x = Math.PI / 2; w1.position.set(-0.36, 0.14, 0);
  const w2 = w1.clone(); w2.position.set(0.38, 0.14, 0);
  g.add(deck, stem, bar, deliv, w1, w2);
  return g;
}

function buildFloorBufferMesh() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.60, 0.20, 18), createStylizedMat(0xfacc15, { shadowTint: 0xa16207, specStrength: 0.5 }));
  base.position.y = 0.12; addHullOutline(base, true);
  const brush = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 18), createStylizedMat(0xe2e8f0));
  brush.position.y = 0.04;
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.32, 14), createStylizedMat(0x283240, { specStrength: 0.7 }));
  dome.position.y = 0.36; addHullOutline(dome, true);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  beacon.position.y = 0.56;
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), createStylizedMat(0x94a3b8));
  handle.position.set(-0.26, 0.68, 0); handle.rotation.z = 0.35;
  g.add(brush, base, dome, beacon, handle);
  g.userData.beacon = beacon;
  return g;
}

function buildSwivelChairMesh() {
  const g = new THREE.Group();
  const mDark = createStylizedMat(0x1e293b);
  const mSeat = createStylizedMat(0x2563eb, { shadowTint: 0x1e3a8a, specStrength: 0.35 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.08, 5), mDark);
  base.position.y = 0.08;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), createStylizedMat(0xcbd5e1));
  stem.position.y = 0.28;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.54), mSeat);
  seat.position.y = 0.50; addComicEdges(seat, 20);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.62, 0.10), mSeat);
  back.position.set(0, 0.84, -0.22); addComicEdges(back, 20);
  g.add(base, stem, seat, back);
  return g;
}

function buildMailCartMesh() {
  const g = new THREE.Group();
  const frameMat = createStylizedMat(0xdc2626, { shadowTint: 0x7f1d1d });
  const boxMat = createStylizedMat(0xd4a874, { shadowTint: 0x8e683c });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.72), frameMat);
  base.position.y = 0.20; addComicEdges(base, 20);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.25, 0.68), frameMat);
  rail.position.set(-0.46, 0.76, 0); addComicEdges(rail, 20);
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.54), boxMat);
  p1.position.set(0.05, 0.48, 0); addComicEdges(p1, 20);
  const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.48), createStylizedMat(0xfef3c7));
  p2.position.set(0.02, 0.88, 0); p2.rotation.y = 0.22; addComicEdges(p2, 20);
  const p3 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.30, 0.38), boxMat);
  p3.position.set(-0.04, 1.21, 0); p3.rotation.y = -0.18; addComicEdges(p3, 20);
  g.add(base, rail, p1, p2, p3);
  return g;
}

function buildSeagullMesh() {
  const g = new THREE.Group();
  const whiteMat = createStylizedMat(0xf8fafc, { shadowTint: 0xcbd5e1 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), whiteMat);
  body.scale.set(1.4, 0.85, 0.85); addHullOutline(body, true);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 6), createStylizedMat(0xfacc15));
  beak.rotation.z = -Math.PI / 2; beak.position.set(0.36, 0.04, 0);
  const wingL = new THREE.Group();
  const wMeshL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.56), whiteMat);
  wMeshL.position.set(0, 0, -0.28); addComicEdges(wMeshL, 20);
  wingL.add(wMeshL); wingL.position.set(0, 0.08, -0.14);
  const wingR = new THREE.Group();
  const wMeshR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.56), whiteMat);
  wMeshR.position.set(0, 0, 0.28); addComicEdges(wMeshR, 20);
  wingR.add(wMeshR); wingR.position.set(0, 0.08, 0.14);
  g.add(body, beak, wingL, wingR);
  g.userData.wingL = wingL;
  g.userData.wingR = wingR;
  return g;
}

function buildSnackTrolleyMesh() {
  const g = new THREE.Group();
  const chromeMat = createStylizedMat(0xcbd5e1, { shadowTint: 0x64748b, specStrength: 0.85 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.92, 0.68), chromeMat);
  body.position.y = 0.54; addComicEdges(body, 20);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.34, 10), createStylizedMat(0x1e293b));
  pot.position.set(-0.22, 1.16, 0); addHullOutline(pot, true);
  const snack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.40), createStylizedMat(0xef4444));
  snack.position.set(0.22, 1.10, 0); addComicEdges(snack, 20);
  g.add(body, pot, snack);
  return g;
}

function buildFryingPanMesh() {
  const g = new THREE.Group();
  const ironMat = createStylizedMat(0x1f2937, { shadowTint: 0x090d16, specStrength: 0.6 });
  const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.07, 14), ironMat);
  addHullOutline(pan, true);
  const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.06), ironMat);
  hnd.position.set(0.36, 0.02, 0);
  g.add(pan, hnd);
  return g;
}

function buildPaperReamMesh() {
  const g = new THREE.Group();
  const ream = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.32), createStylizedMat(0xf8fafc));
  addComicEdges(ream, 20);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.15, 0.34), createStylizedMat(0x38bdf8));
  g.add(ream, band);
  return g;
}

function buildSoapPuddleMesh() {
  const g = new THREE.Group();
  const suds = new THREE.Mesh(
    new THREE.CircleGeometry(1.45, 20),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.56, depthWrite: false })
  );
  suds.rotation.x = -Math.PI / 2;
  suds.scale.set(1.25, 0.85, 1);
  suds.position.y = 0.014;
  const foam = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.48, 20),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
  );
  foam.rotation.x = -Math.PI / 2;
  foam.scale.set(1.25, 0.85, 1);
  foam.position.y = 0.016;
  g.add(suds, foam);
  return g;
}

  Object.assign(DB, {
    buildBulletMesh,
    buildDentureMesh,
    buildHighHeelMesh,
    buildLatteMesh,
    buildMemoMesh,
    buildSuitcaseMesh,
    buildGolfBallMesh,
    buildPinkSlipMesh,
    buildSodaCanMesh,
    buildCoffeeBombMesh,
    buildCityBusMesh,
    buildRunawayScooterMesh,
    buildFloorBufferMesh,
    buildSwivelChairMesh,
    buildMailCartMesh,
    buildSeagullMesh,
    buildSnackTrolleyMesh,
    buildFryingPanMesh,
    buildPaperReamMesh,
    buildSoapPuddleMesh,
    buildStaplerMesh,
    buildWeaponMesh,
    buildTrainProjectileMesh,
    buildFruitProjectileMesh,
    buildElectricBikeMesh,
    buildFoodMesh,
    buildHotdogMesh,
    buildPoliceCarMesh,
    buildTrafficCarMesh,
    spawnProp,
    spawnPickup,
    spawnHitSpark,
    spawnSmearArc,
    spawnDustRing,
    spawnFlyingPapers,
    spawnGlassShards,
    spawnCeilingDust,
    spawnExplosion,
    spawnWaterSplash,
    spawnMoneyRain,
    spawnElectricZap,
    makeComicTextTex,
    clearComicTexts,
    spawnComicPopup,
    renderFrame,
  });
})(window.DailyBrawl);
