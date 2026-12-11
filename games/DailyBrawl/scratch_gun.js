  if (type === 'pistol' || type === 'smg') {
    // Detailed firearm models: barrel along +Y, grip/magazine hang toward +Z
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
      // slide + serrations + sights + ejection port
      box(0.076, 0.36, 0.078, 0, 0.22, -0.006, steel, true);
      box(0.082, 0.05, 0.03, 0, 0.30, -0.026, steel);
      for (let i = 0; i < 5; i++) box(0.084, 0.010, 0.06, 0, 0.06 + i * 0.022, -0.006, dark);
      box(0.040, 0.075, 0.010, 0.0, 0.26, 0.036, dark);            // ejection port
      box(0.016, 0.020, 0.020, 0, 0.395, -0.050, steel);           // front sight
      box(0.050, 0.018, 0.018, 0, 0.055, -0.050, steel);           // rear sight
      cyl(0.018, 0.06, 0, 0.43, -0.004, dark, false);              // muzzle
      // frame (lighter) + rail
      box(0.066, 0.30, 0.050, 0, 0.17, 0.046, frameMat, true);
      box(0.050, 0.04, 0.040, 0, 0.30, 0.048, frameMat);
      box(0.070, 0.012, 0.050, 0, 0.35, 0.040, dark);
      // trigger guard + trigger
      guard(0, 0.105, 0.088, 0.045, frameMat);
      box(0.014, 0.040, 0.010, 0, 0.115, 0.070, dark, false, 0.4);
      // hammer
      box(0.020, 0.030, 0.014, 0, 0.040, 0.010, dark);
      // grip (angled, textured) + panels + magazine floorplate
      const grip = box(0.074, 0.20, 0.080, 0, 0.005, 0.088, polymer, true, -0.26);
      box(0.078, 0.150, 0.014, 0, 0.012, 0.115, gripMat, false, -0.26);
      for (let i = 0; i < 4; i++) box(0.080, 0.008, 0.016, 0, -0.035 + i * 0.03, 0.118 - i * 0.008, dark, false, -0.26);
      box(0.084, 0.022, 0.092, 0, -0.092, 0.060, frameMat, false, -0.26);
      // gold accent bands
      box(0.080, 0.008, 0.082, 0, 0.385, -0.006, brass);
    } else {
      // receiver
      box(0.092, 0.34, 0.098, 0, 0.10, 0, steel, true);
      box(0.100, 0.12, 0.060, 0, 0.17, -0.012, frameMat, true);       // upper receiver block
      box(0.070, 0.30, 0.016, 0, 0.14, -0.060, steel);                  // top rail base
      for (let i = 0; i < 6; i++) box(0.074, 0.012, 0.020, 0, 0.0 + i * 0.05, -0.066, dark); // picatinny slots
      box(0.060, 0.080, 0.012, 0.0, 0.20, 0.050, dark);               // ejection port
      cyl(0.012, 0.050, 0.060, 0.17, 0.020, brass, false, 0, Math.PI / 2); // charging handle
      // barrel shroud with vent holes
      cyl(0.052, 0.30, 0, 0.42, 0, steel, true);
      for (let i = 0; i < 5; i++) {
        box(0.054, 0.020, 0.014, 0.0, 0.31 + i * 0.055, 0.048, dark);
        box(0.014, 0.020, 0.054, 0.048, 0.31 + i * 0.055, 0.0, dark);
        box(0.014, 0.020, 0.054, -0.048, 0.31 + i * 0.055, 0.0, dark);
      }
      // suppressor / muzzle brake
      cyl(0.036, 0.20, 0, 0.67, 0, dark, true);
      cyl(0.040, 0.020, 0, 0.77, 0, frameMat);
      for (let i = 0; i < 3; i++) cyl(0.041, 0.010, 0, 0.60 + i * 0.05, 0, steel);
      // sights
      box(0.016, 0.040, 0.030, 0, 0.30, -0.086, steel);
      box(0.050, 0.030, 0.030, 0, -0.01, -0.086, steel);
      box(0.014, 0.014, 0.010, 0, -0.01, -0.104, brass);
      // front vertical grip
      box(0.050, 0.12, 0.052, 0, 0.34, 0.100, polymer, true);
      for (let i = 0; i < 3; i++) box(0.054, 0.008, 0.056, 0, 0.31 + i * 0.03, 0.100, gripMat);
      // pistol grip + trigger guard + trigger
      box(0.070, 0.19, 0.076, 0, -0.02, 0.095, polymer, true, -0.30);
      box(0.074, 0.14, 0.012, 0, -0.01, 0.123, gripMat, false, -0.30);
      guard(0, 0.075, 0.098, 0.050, frameMat);
      box(0.014, 0.044, 0.010, 0, 0.090, 0.078, dark, false, 0.4);
      // curved extended magazine (two angled sections)
      box(0.062, 0.14, 0.050, 0, 0.14, 0.130, polymer, true, 0.05);
      box(0.062, 0.14, 0.050, 0, 0.08, 0.172, polymer, true, 0.26);
      box(0.066, 0.020, 0.054, 0, 0.012, 0.200, frameMat, false, 0.26);
      box(0.050, 0.010, 0.010, 0, 0.14, 0.158, brass);               // ammo window
      // folding stock (wire frame + buttpad)
      cyl(0.011, 0.26, 0.030, -0.15, -0.030, frameMat, false);
      cyl(0.011, 0.26, -0.030, -0.15, -0.030, frameMat, false);
      box(0.100, 0.020, 0.070, 0, -0.29, -0.030, polymer, true);
      box(0.080, 0.050, 0.060, 0, -0.035, -0.030, frameMat);
    }
    return gun;
  }
