// ===========================================================================
// CORPORATE OFFICE ENVIRONMENT (ROUNDS 2-5: FLOOR 3 SECURITY & HR)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    scene, officeEnvGroup,
    createStylizedMat, addHullOutline, addComicEdges, makeEnvBox, makeLathePart, makeCanvasTex,
  } = DB;

// ---- HIGH-CONTRAST OFFICE CARPET FLOOR + BAKED AO & FLUORESCENT LIGHT POOLS ----
const carpetTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#566d84';
  ctx.fillRect(0, 0, w, h);
  // Alternating subtle carpet tile grain
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillRect(256, 256, 256, 256);
  ctx.fillStyle = 'rgba(18, 28, 42, 0.045)';
  ctx.fillRect(256, 0, 256, 256);
  ctx.fillRect(0, 256, 256, 256);
  // Crisp fine speckled office carpet weave (stays razor sharp with 16x anisotropy!)
  for (let i = 0; i < 1600; i++) {
    const px = (i * 73 + (i % 13) * 17) % w;
    const py = (i * 131 + (i % 7) * 29) % h;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(215, 232, 248, 0.09)' : 'rgba(18, 26, 40, 0.13)';
    ctx.fillRect(px, py, (i % 2) + 2, 2);
  }
  // Subtle woven horizontal fiber striations
  ctx.fillStyle = 'rgba(20, 30, 46, 0.05)';
  for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 1);
  // Crisp tile grout lines
  ctx.strokeStyle = 'rgba(18, 26, 40, 0.24)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);
});
carpetTex.wrapS = THREE.RepeatWrapping;
carpetTex.wrapT = THREE.RepeatWrapping;
carpetTex.repeat.set(28, 5);

const floorMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 13),
  new THREE.MeshLambertMaterial({ color: 0xeaf2fa, map: carpetTex })
);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.position.set(27, 0, 0.2);
floorMesh.receiveShadow = true;
officeEnvGroup.add(floorMesh);

// Architectural depth AO shadow strip along back cubicles + bottom foreground vignette!
const floorAOTex = makeCanvasTex(64, 512, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0,  'rgba(14, 22, 36, 0.62)'); // Deep shadow under back walls & cubicles
  g.addColorStop(0.24, 'rgba(14, 22, 36, 0.36)');
  g.addColorStop(0.42, 'rgba(14, 22, 36, 0.00)'); // Bright lit center arena
  g.addColorStop(0.76, 'rgba(14, 22, 36, 0.04)');
  g.addColorStop(1.0,  'rgba(12, 18, 30, 0.44)'); // Moody foreground frame shadow
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
const floorAO = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 12.6),
  new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, depthWrite: false })
);
floorAO.rotation.x = -Math.PI / 2;
floorAO.position.set(27, 0.006, 0.35);
officeEnvGroup.add(floorAO);

// Overhead Fluorescent & Window Daylight Floor Pools for rich Light/Dark Contrast!
const lightPoolTex = makeCanvasTex(256, 256, (ctx) => {
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  g.addColorStop(0.0, 'rgba(220, 244, 255, 0.30)');
  g.addColorStop(0.5, 'rgba(195, 228, 250, 0.12)');
  g.addColorStop(1.0, 'rgba(180, 218, 245, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
});
const lightPoolMat = new THREE.MeshBasicMaterial({
  map: lightPoolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
});
for (let x = -1; x <= 56; x += 4.8) {
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.0), lightPoolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(x, 0.010, 0.35);
  officeEnvGroup.add(pool);
}

// ---- SKY BACKDROP + STYLIZED CITY SKYLINE OUTSIDE WINDOWS ----
const skyTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#80b6db');
  g.addColorStop(0.5, '#bdd9ec');
  g.addColorStop(0.85, '#e2eef6');
  g.addColorStop(1, '#f4f8fb');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
const skyPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(110, 18),
  new THREE.MeshBasicMaterial({ map: skyTex })
);
skyPlane.position.set(27, 4.5, -24);
scene.add(skyPlane);

// Multi-layered airy pastel comic city skyline with architectural rooftops & crisp windows
const skylineGroup = new THREE.Group();
function makeBuildingTex(baseHex, sideHex, winHex, litHex) {
  return makeCanvasTex(128, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
    // Shaded right edge strip for 3D comic building depth
    ctx.fillStyle = sideHex; ctx.fillRect(w - 22, 0, 22, h);
    // Top cornice band
    ctx.fillStyle = sideHex; ctx.fillRect(0, 0, w, 12);
    for (let y = 20; y < h - 14; y += 22) {
      for (let x = 10; x < w - 26; x += 20) {
        ctx.fillStyle = ((x + y) % 5 === 0) ? litHex : winHex;
        ctx.fillRect(x, y, 12, 13);
      }
    }
    ctx.strokeStyle = 'rgba(46, 68, 92, 0.32)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}
const bldgMats = [
  new THREE.MeshBasicMaterial({ map: makeBuildingTex('#c3d6e4', '#a4bccf', '#92aec5', '#dfeef8') }),
  new THREE.MeshBasicMaterial({ map: makeBuildingTex('#d2e0ea', '#b2c8d8', '#9eb8cd', '#edf5fa') }),
  new THREE.MeshBasicMaterial({ map: makeBuildingTex('#b5cade', '#93aec6', '#83a0ba', '#d4e6f4') }),
  new THREE.MeshBasicMaterial({ map: makeBuildingTex('#d9e5ee', '#b9cedd', '#a9c1d4', '#f2f8fc') })
];
for (let i = 0; i < 40; i++) {
  const bw = 2.0 + (i % 3) * 0.95;
  const bh = 2.8 + ((i * 5 + 2) % 5) * 0.62;
  const depthLayer = i % 2;
  const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 1.5), bldgMats[i % bldgMats.length]);
  b.position.set(-12 + i * 2.4, bh * 0.5 + 1.0, -16.5 - depthLayer * 4.5);
  addComicEdges(b, 30, true);
  if (i % 3 === 0) {
    const roofUnit = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.42, 0.38, 0.6), bldgMats[(i + 1) % bldgMats.length]);
    roofUnit.position.set(0, bh * 0.5 + 0.19, 0);
    b.add(roofUnit);
  }
  skylineGroup.add(b);
}
scene.add(skylineGroup);

// ---- BACK OFFICE WALL + PANORAMIC MULLIONED WINDOWS + SOLID CORRIDOR WALLS ----
const wallTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#9aaab8'); // Ceiling overhang shadow!
  g.addColorStop(0.22, '#c8d4de');
  g.addColorStop(0.85, '#bcc8d4');
  g.addColorStop(1, '#8c9cab'); // Lower baseboard shadow
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // Fine plaster drywall stipple
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(28,40,56,0.05)';
    ctx.fillRect((i * 53) % w, (i * 97) % h, 2, 2);
  }
  // Subtle vertical drywall seam
  ctx.strokeStyle = 'rgba(54, 70, 88, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(128, 0); ctx.lineTo(128, h); ctx.stroke();
});

const doorTex = makeCanvasTex(256, 512, (ctx, w, h) => {
  ctx.fillStyle = '#9aa7b4'; ctx.fillRect(0, 0, w, h);
  // Outer recessed molding
  ctx.strokeStyle = '#3c4b5c'; ctx.lineWidth = 10; ctx.strokeRect(10, 10, w - 20, h - 20);
  // Upper frosted office window pane with diagonal reflection
  ctx.fillStyle = '#bcd0df'; ctx.fillRect(36, 36, w - 72, 172);
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath(); ctx.moveTo(42, 200); ctx.lineTo(130, 42); ctx.lineTo(164, 42); ctx.lineTo(76, 200); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#283544'; ctx.lineWidth = 6; ctx.strokeRect(36, 36, w - 72, 172);
  // Lower recessed steel panel
  ctx.fillStyle = '#8998a7'; ctx.fillRect(36, 240, w - 72, 210);
  ctx.strokeStyle = '#536476'; ctx.lineWidth = 5; ctx.strokeRect(36, 240, w - 72, 210);
  // Metallic door lever handle & lock
  ctx.fillStyle = '#455464'; ctx.fillRect(w - 58, 250, 24, 56);
  ctx.fillStyle = '#dde5ee'; ctx.fillRect(w - 86, 272, 46, 12);
  ctx.strokeStyle = '#161a24'; ctx.lineWidth = 3; ctx.strokeRect(w - 86, 272, 46, 12);
  // Kickplate at bottom
  ctx.fillStyle = '#627385'; ctx.fillRect(14, h - 48, w - 28, 36);
});

const windowGlassTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  // Crisp diagonal comic glass reflections!
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath(); ctx.moveTo(10, h); ctx.lineTo(105, 0); ctx.lineTo(145, 0); ctx.lineTo(50, h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath(); ctx.moveTo(128, h); ctx.lineTo(222, 0); ctx.lineTo(240, 0); ctx.lineTo(146, h); ctx.closePath(); ctx.fill();
  // Subtle cool inner sill shadow gradient at top of glass
  const g = ctx.createLinearGradient(0, 0, 0, 48);
  g.addColorStop(0, 'rgba(30, 48, 68, 0.26)');
  g.addColorStop(1, 'rgba(30, 48, 68, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, 48);
});

// Lower wall & dark baseboard
const wallLower = makeEnvBox(80, 2.05, 0.45, 0xffffff, { map: wallTex, castShadow: false, envAO: 0.85 });
wallLower.position.set(27, 1.025, -4.5);
officeEnvGroup.add(wallLower);

// Upper header beam above windows (darker shaded soffit)
const wallUpper = makeEnvBox(80, 1.15, 0.45, 0xbfd0de, { map: wallTex, castShadow: false, envAO: 0.4 });
wallUpper.position.set(27, 5.42, -4.5);
officeEnvGroup.add(wallUpper);

// Dark Charcoal-Slate Window Sill & Top Frame Rail (high contrast against bright sky!)
const sill = makeEnvBox(80, 0.16, 0.66, 0x3f5062, { castShadow: false, specStrength: 0.24 });
sill.position.set(27, 2.08, -4.44);
officeEnvGroup.add(sill);

const topRail = makeEnvBox(80, 0.16, 0.66, 0x3f5062, { castShadow: false, specStrength: 0.20 });
topRail.position.set(27, 4.86, -4.44);
officeEnvGroup.add(topRail);

// Alternating Solid Wall Bays (with Detailed Bulletin Boards & Panelled Office Door) & Panoramic Window Bays
const corkTex = makeCanvasTex(384, 288, (ctx) => {
  // Textured corkboard grain
  ctx.fillStyle = '#bc8554'; ctx.fillRect(0, 0, 384, 288);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(92, 54, 24, 0.16)' : 'rgba(235, 195, 145, 0.14)';
    ctx.fillRect((i * 47) % 384, (i * 83) % 288, 3, 2);
  }
  // Bevelled wooden frame with inner shadow!
  ctx.fillStyle = 'rgba(20, 14, 10, 0.26)';
  ctx.fillRect(16, 16, 352, 14); ctx.fillRect(16, 16, 14, 256);
  ctx.strokeStyle = '#6c4424'; ctx.lineWidth = 22; ctx.strokeRect(11, 11, 362, 266);
  ctx.strokeStyle = '#151924'; ctx.lineWidth = 5; ctx.strokeRect(2.5, 2.5, 379, 283);
  ctx.strokeRect(22, 22, 340, 244);

  // Pinned memos, safety notices & sticky notes with cast shadows
  const notes = [
    [36, 36, 86, 104, '#f8fafc', '#e53935'], [142, 32, 64, 62, '#fff59d', '#1e88e5'],
    [226, 40, 102, 118, '#f1f5f9', '#43a047'], [48, 160, 74, 72, '#ffab91', '#e53935'],
    [146, 126, 68, 86, '#e3f2fd', '#fdd835'], [246, 174, 80, 70, '#ffe082', '#e53935']
  ];
  notes.forEach(([x, y, w, h, col, pin]) => {
    ctx.fillStyle = 'rgba(25, 18, 12, 0.34)'; ctx.fillRect(x + 5, y + 6, w, h);
    ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#18202c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = pin; ctx.beginPath(); ctx.arc(x + w * 0.5, y + 9, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4c6078'; ctx.fillRect(x + 10, y + 22, w * 0.6, 5);
    ctx.fillStyle = '#8b99ab';
    for (let ly = y + 34; ly < y + h - 10; ly += 11) ctx.fillRect(x + 10, ly, w - 22, 3.5);
  });
});

const officeDoors = [];
const officeWindows = [];
const officeDepartments = ['SECURITY', 'PERSONNEL', 'RECORDS', 'OPERATIONS'];
const officePlaqueGeo = new THREE.PlaneGeometry(1.48, 0.38);

officeDepartments.forEach((department, index) => {
  const x = -4 + index * 17.5;
  // Left solid office wall section (textured + shadowed!)
  const solidWall = makeEnvBox(7.2, 2.8, 0.48, 0xffffff, { map: wallTex, castShadow: false, envAO: 0.7 });
  solidWall.position.set(x + 3.2, 3.45, -4.48);
  officeEnvGroup.add(solidWall);

  // Framed wooden Bulletin Board on the solid wall
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.32, 0.09),
    [
      createStylizedMat(0x6c4424), createStylizedMat(0x6c4424),
      createStylizedMat(0x6c4424), createStylizedMat(0x4a2d16),
      createStylizedMat(0xffffff, { map: corkTex, rimStrength: 0.05, specStrength: 0.05 }),
      createStylizedMat(0x6c4424)
    ]
  );
  addComicEdges(board, 20);
  board.position.set(x + 1.35, 3.42, -4.19);
  officeEnvGroup.add(board);

  // Detailed Office Door with frosted window, recessed panel, dark backing & hinge pivot!
  const doorFrame = makeEnvBox(1.62, 2.65, 0.16, 0x455668, { castShadow: false });
  doorFrame.position.set(x + 4.3, 2.55, -4.26);
  const doorBack = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.48), new THREE.MeshBasicMaterial({ color: 0x0e141c }));
  doorBack.position.set(x + 4.3, 2.48, -4.24);
  const doorPivot = new THREE.Group();
  doorPivot.position.set(x + 4.3 - 0.68, 0, -4.20);
  const doorLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 2.48, 0.12),
    [
      createStylizedMat(0x7c8b9c), createStylizedMat(0x7c8b9c),
      createStylizedMat(0x7c8b9c), createStylizedMat(0x7c8b9c),
      createStylizedMat(0xffffff, { map: doorTex, rimStrength: 0.06, specStrength: 0.14 }),
      createStylizedMat(0x7c8b9c)
    ]
  );
  addComicEdges(doorLeaf, 20);
  doorLeaf.position.set(0.68, 2.48, 0);
  doorPivot.add(doorLeaf);
  const plaqueTex = makeCanvasTex(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#172b3b'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#a3b7c2'; ctx.lineWidth = 3; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#6faeb3'; ctx.fillRect(12, 12, 43, h - 24);
    ctx.font = 'bold 24px sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillStyle = '#162938'; ctx.fillText(String(index + 1).padStart(2, '0'), 33.5, h / 2);
    ctx.fillStyle = '#edf3f5'; ctx.fillText(department, 152, h / 2, 179);
  });
  const plaque = new THREE.Mesh(officePlaqueGeo, new THREE.MeshBasicMaterial({ map: plaqueTex }));
  plaque.position.set(x + 4.3, 4.15, -4.225);
  officeEnvGroup.add(doorFrame, doorBack, doorPivot, plaque);
  officeDoors.push({ x: x + 4.3, pivot: doorPivot, openTimer: 0 });

  // Wide panoramic dark-mullioned window bay spanning the right side!
  for (let mx = x + 6.9; mx <= x + 17.4; mx += 2.1) {
    const mullion = makeEnvBox(0.20, 2.84, 0.56, 0x3b4c5e, { castShadow: false, specStrength: 0.22 });
    mullion.position.set(mx, 3.47, -4.44);
    officeEnvGroup.add(mullion);
  }
  const transom = makeEnvBox(10.7, 0.14, 0.52, 0x3b4c5e, { castShadow: false });
  transom.position.set(x + 12.15, 4.35, -4.44);
  officeEnvGroup.add(transom);

  // Crisp diagonal glass reflection planes (individually breakable!)
  for (let gx = x + 7.95; gx <= x + 16.4; gx += 2.1) {
    const glassSheen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 2.62),
      new THREE.MeshBasicMaterial({ map: windowGlassTex, transparent: true, depthWrite: false })
    );
    glassSheen.position.set(gx, 3.47, -4.48);
    const brokenGroup = new THREE.Group();
    brokenGroup.position.set(gx, 3.47, -4.42);
    brokenGroup.visible = false;
    [[-0.70, -1.0, 0.30, 0.45, 0.25], [0.70, -1.0, 0.30, 0.45, -0.35], [-0.65, 1.0, 0.28, 0.42, -0.3], [0.65, 1.0, 0.28, 0.42, 0.4]].forEach(([sx, sy, sw, sh, sr]) => {
      const jag = new THREE.Mesh(
        new THREE.ConeGeometry(sw * 0.5, sh, 3),
        new THREE.MeshBasicMaterial({ color: 0xdaf2ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
      );
      jag.position.set(sx, sy, 0);
      jag.rotation.z = sr;
      brokenGroup.add(jag);
    });
    officeEnvGroup.add(glassSheen, brokenGroup);
    officeWindows.push({ x: gx, glass: glassSheen, brokenGroup, broken: false });
  }
});

// ---- SHADED ACOUSTIC CEILING TILE GRID & GLOWING FLUORESCENT FIXTURES ----
const ceilingTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#8091a3';
  ctx.fillRect(0, 0, w, h);
  // Subtle acoustic tile shading gradient & pinhole stipple
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const ox = c * 256, oy = r * 256;
      const tg = ctx.createLinearGradient(ox, oy, ox, oy + 256);
      tg.addColorStop(0, '#8d9eaf');
      tg.addColorStop(1, '#768798');
      ctx.fillStyle = tg;
      ctx.fillRect(ox + 6, oy + 6, 244, 244);
    }
  }
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = 'rgba(32, 44, 58, 0.22)';
    ctx.fillRect((i * 61) % w, (i * 107) % h, 2, 2);
  }
  // Crisp recessed dark T-bar acoustic grid channels
  ctx.strokeStyle = '#3b4a5b';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 0, 256, 256);
  ctx.strokeRect(0, 256, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);
  // Occasional dark louver air vent on one tile
  ctx.fillStyle = '#4e5f72'; ctx.fillRect(68, 80, 120, 96);
  ctx.strokeStyle = '#25313e'; ctx.lineWidth = 4; ctx.strokeRect(68, 80, 120, 96);
  for (let ly = 94; ly < 168; ly += 12) {
    ctx.fillStyle = '#283442'; ctx.fillRect(78, ly, 100, 5);
  }
});
ceilingTex.wrapS = THREE.RepeatWrapping;
ceilingTex.wrapT = THREE.RepeatWrapping;
ceilingTex.repeat.set(22, 4);

const ceiling = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 14),
  new THREE.MeshBasicMaterial({ map: ceilingTex })
);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.set(27, 5.95, 0.5);
officeEnvGroup.add(ceiling);

// Fluorescent Halo Glow Texture (creates real light-source pop against shaded ceiling!)
const lampGlowTex = makeCanvasTex(256, 128, (ctx) => {
  const g = ctx.createRadialGradient(128, 64, 8, 128, 64, 122);
  g.addColorStop(0.0, 'rgba(235, 255, 255, 0.72)');
  g.addColorStop(0.42, 'rgba(185, 238, 255, 0.28)');
  g.addColorStop(1.0, 'rgba(160, 225, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 128);
});
const lampGlowMat = new THREE.MeshBasicMaterial({
  map: lampGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
});

// Suspended Fluorescent Tube Light Fixtures (angled cleanly with bright cyan-white glow!)
for (let x = -2; x <= 58; x += 4.8) {
  const fix = new THREE.Group();
  const housing = makeEnvBox(2.35, 0.16, 0.54, 0x5c6e82, { castShadow: false, specStrength: 0.28, envAO: 0 });
  const endL = makeEnvBox(0.10, 0.20, 0.58, 0x3b4a5a, { castShadow: false, envAO: 0 });
  endL.position.x = -1.16;
  const endR = endL.clone(); endR.position.x = 1.16;
  const tube = new THREE.Mesh(
    new THREE.BoxGeometry(2.14, 0.11, 0.36),
    new THREE.MeshBasicMaterial({ color: 0xf7ffff })
  );
  tube.position.y = -0.10;
  addComicEdges(tube, 25, true);
  // Glowing light aura under lamp + soft bounce on ceiling above!
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.25), lampGlowMat);
  glow.position.set(0, -0.18, 0.15);
  const ceilGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.1), lampGlowMat);
  ceilGlow.rotation.x = Math.PI / 2;
  ceilGlow.position.set(0, 0.76, 0);

  const rodL = makeEnvBox(0.055, 0.85, 0.055, 0x354454, { edges: false, castShadow: false, envAO: 0 });
  rodL.position.set(-0.88, 0.46, 0);
  const rodR = rodL.clone(); rodR.position.x = 0.88;
  fix.add(housing, endL, endR, tube, glow, ceilGlow, rodL, rodR);
  fix.position.set(x, 5.15, -1.35);
  officeEnvGroup.add(fix);
}

// ---- HANGING "FLOOR 3: SECURITY & HR" SIGNS (positioned cleanly BELOW HUD timer!) ----
const signTex = makeCanvasTex(384, 128, (ctx) => {
  ctx.fillStyle = '#53687b'; ctx.fillRect(0, 0, 384, 128);
  ctx.strokeStyle = '#141924'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 374, 118);
  ctx.strokeStyle = '#c8d6e2'; ctx.lineWidth = 5; ctx.strokeRect(16, 16, 352, 96);
  ctx.fillStyle = '#f8fbff';
  ctx.font = 'bold 30px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FLOOR 3:', 192, 56);
  ctx.fillText('SECURITY & HR', 192, 94);
});
[5.2, 20.5, 35.5, 49.5].forEach((sx) => {
  const sg = new THREE.Group();
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(2.7, 0.92, 0.14),
    [
      createStylizedMat(0x455668), createStylizedMat(0x455668), createStylizedMat(0x455668), createStylizedMat(0x455668),
      new THREE.MeshBasicMaterial({ map: signTex }), createStylizedMat(0x455668)
    ]
  );
  addComicEdges(board, 20);
  const rL = makeEnvBox(0.05, 1.5, 0.05, 0x3b4a5a, { edges: false, castShadow: false });
  rL.position.set(-0.9, 1.15, 0);
  const rR = rL.clone(); rR.position.x = 0.9;
  sg.add(board, rL, rR);
  sg.position.set(sx, 4.18, -3.15);
  officeEnvGroup.add(sg);
});

// ---- ULTRA-DETAILED CUBICLE BAYS, PHOTOCOPIERS, OAK WOOD DESKS, PLANTS ----
const cubiclePanelTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  // Woven grey-slate office cubicle fabric texture with subtle gradient
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#9faec0');
  g.addColorStop(0.55, '#8e9daf');
  g.addColorStop(1, '#6f7e90');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Fine heathered woven fabric pattern
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(22,30,44,0.09)';
    ctx.fillRect((i * 67) % w, (i * 113) % h, 4, 2);
  }
  // Metallic dark trim channels at top, mid-rail & kickplate
  ctx.fillStyle = '#556577'; ctx.fillRect(0, 0, w, 24);
  ctx.fillStyle = '#475666'; ctx.fillRect(0, h - 38, w, 38);
  ctx.strokeStyle = '#19202c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(w, 24); ctx.moveTo(0, h - 38); ctx.lineTo(w, h - 38); ctx.stroke();

  // Pinned Detailed Bar-Chart / Memo Poster (with drop shadow!)
  ctx.fillStyle = 'rgba(18,24,36,0.30)'; ctx.fillRect(58, 72, 108, 128);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(52, 66, 108, 128);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 4; ctx.strokeRect(52, 66, 108, 128);
  ctx.fillStyle = '#2d5c94'; ctx.fillRect(62, 76, 88, 16);
  // Mini colorful bar chart inside poster!
  const bars = [[66, 152, 16, 32, '#42a5f5'], [88, 134, 16, 50, '#ef5350'], [110, 144, 16, 40, '#66bb6a'], [132, 120, 16, 64, '#ffa726']];
  bars.forEach(([bx, by, bw, bh, bc]) => { ctx.fillStyle = bc; ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh); });
  ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.arc(106, 72, 6, 0, Math.PI * 2); ctx.fill();

  // Overlapping colorful sticky notes with scribbled lines & pins
  const stickies = [[190, 74, 62, 62, '#fff176', '#e53935'], [264, 92, 58, 56, '#ffab91', '#1e88e5'], [344, 70, 96, 114, '#f1f6fb', '#43a047']];
  stickies.forEach(([sx, sy, sw, sh, sc, pin]) => {
    ctx.fillStyle = 'rgba(18,24,36,0.28)'; ctx.fillRect(sx + 5, sy + 6, sw, sh);
    ctx.fillStyle = sc; ctx.fillRect(sx, sy, sw, sh);
    ctx.strokeStyle = '#18202c'; ctx.lineWidth = 3.5; ctx.strokeRect(sx, sy, sw, sh);
    ctx.fillStyle = pin; ctx.beginPath(); ctx.arc(sx + sw * 0.5, sy + 9, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6f8096';
    for (let ly = sy + 24; ly < sy + sh - 10; ly += 11) ctx.fillRect(sx + 9, ly, sw - 18, 3.5);
  });
});
const cubicleMat = createStylizedMat(0xffffff, { map: cubiclePanelTex, rimStrength: 0.08, specStrength: 0.06, shadowTint: 0x52647d, envAO: 0.78 });

// Rich Warm Oak Wood-Grain Texture for All Office Desks!
const woodTex = makeCanvasTex(512, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#c8925b');
  g.addColorStop(0.5, '#b67f4a');
  g.addColorStop(1, '#9c6a3b');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Crisp comic wood grain waves & knots
  for (let i = 0; i < 38; i++) {
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(84, 46, 16, 0.28)' : 'rgba(245, 206, 158, 0.16)';
    ctx.lineWidth = i % 4 === 0 ? 3 : 1.5;
    const y0 = (i / 38) * h;
    ctx.beginPath(); ctx.moveTo(0, y0);
    ctx.bezierCurveTo(w * 0.33, y0 + Math.sin(i * 1.4) * 9, w * 0.66, y0 - Math.cos(i * 1.1) * 9, w, y0);
    ctx.stroke();
  }
  // Crisp bevel edge highlight along front lip
  ctx.fillStyle = 'rgba(255, 236, 198, 0.25)'; ctx.fillRect(0, 0, w, 8);
  ctx.fillStyle = 'rgba(42, 22, 8, 0.30)'; ctx.fillRect(0, h - 10, w, 10);
});
const woodMat = createStylizedMat(0xffffff, { map: woodTex, shadowTint: 0x6b4728, rimStrength: 0.10, specStrength: 0.16, envAO: 0.65 });

const deskDrawerTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#a87443'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6;
  [14, 94, 174].forEach((dy) => {
    ctx.fillStyle = '#ba8552'; ctx.fillRect(14, dy, w - 28, 68);
    ctx.strokeRect(14, dy, w - 28, 68);
    // Dark metallic drawer pull
    ctx.fillStyle = '#384654'; ctx.fillRect(w * 0.5 - 32, dy + 24, 64, 12);
    ctx.strokeRect(w * 0.5 - 32, dy + 24, 64, 12);
  });
});

const screenTex = makeCanvasTex(256, 192, (ctx, w, h) => {
  // Glowing crisp office monitor screen with spreadsheet UI & bar chart!
  ctx.fillStyle = '#d4ecfc'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#24528a'; ctx.fillRect(0, 0, w, 28);
  ctx.fillStyle = '#ff6b6b'; ctx.beginPath(); ctx.arc(16, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(32, 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#66bb6a'; ctx.beginPath(); ctx.arc(48, 14, 5, 0, Math.PI * 2); ctx.fill();
  // Spreadsheet grid & chart
  ctx.strokeStyle = '#9ec4e0'; ctx.lineWidth = 2;
  for (let y = 46; y < 176; y += 22) { ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(150, y); ctx.stroke(); }
  ctx.fillStyle = '#4e84b8';
  ctx.fillRect(16, 52, 86, 10); ctx.fillRect(16, 74, 118, 10); ctx.fillRect(16, 96, 72, 10); ctx.fillRect(16, 118, 104, 10);
  ctx.fillStyle = '#42a5f5'; ctx.fillRect(166, 96, 18, 72);
  ctx.fillStyle = '#ef5350'; ctx.fillRect(190, 68, 18, 100);
  ctx.fillStyle = '#66bb6a'; ctx.fillRect(214, 114, 18, 54);
  // Subtle diagonal glass glare
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(95, 0); ctx.lineTo(128, 0); ctx.lineTo(32, h); ctx.closePath(); ctx.fill();
});

const deskKbTex = makeCanvasTex(256, 96, (ctx, w, h) => {
  ctx.fillStyle = '#dce3eb'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5; ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
  // Sculpted keycap rows + dark shadows + spacebar + numpad
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 14; c++) {
      if (r === 3 && c >= 3 && c <= 8) continue;
      const kx = 12 + c * 15 + (c > 10 ? 10 : 0);
      const ky = 12 + r * 19;
      ctx.fillStyle = '#5c6b7c'; ctx.fillRect(kx + 1, ky + 2, 11, 13);
      ctx.fillStyle = '#f4f7fa'; ctx.fillRect(kx, ky, 11, 11);
    }
  }
  // Spacebar
  ctx.fillStyle = '#5c6b7c'; ctx.fillRect(58, 71, 84, 13);
  ctx.fillStyle = '#f4f7fa'; ctx.fillRect(57, 69, 84, 11);
});

function buildOfficeChair(x, z, rotY = 0.4) {
  const g = new THREE.Group();
  const seat = makeEnvBox(0.64, 0.12, 0.60, 0x36475c, { shadowTint: 0x202c3a }); seat.position.y = 0.58;
  const back = makeEnvBox(0.60, 0.66, 0.11, 0x36475c, { shadowTint: 0x202c3a }); back.position.set(0, 0.96, -0.26);
  // Armrests
  [-0.31, 0.31].forEach((ax) => {
    const arm = makeEnvBox(0.07, 0.05, 0.42, 0x25303d); arm.position.set(ax, 0.78, -0.04);
    const post = makeEnvBox(0.05, 0.22, 0.05, 0x25303d, { edges: false }); post.position.set(ax, 0.66, -0.04);
    g.add(arm, post);
  });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.48, 8), createStylizedMat(0x242e3b));
  stem.position.y = 0.32; addHullOutline(stem, true);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.065, 5), createStylizedMat(0x242e3b));
  base.position.y = 0.07; addHullOutline(base, true);
  g.add(seat, back, stem, base);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  officeEnvGroup.add(g);
}

function buildCubicleBay(x) {
  const g = new THREE.Group();
  // Back & side textured grey fabric partition walls with dark steel trim cap rails
  const backP = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.08, 0.14), cubicleMat);
  backP.position.set(0, 1.04, -3.55); addComicEdges(backP, 20);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.08, 1.72), cubicleMat);
  sideL.position.set(-1.9, 1.04, -2.72); addComicEdges(sideL, 20);
  const sideR = sideL.clone(); sideR.position.x = 1.9;
  const capB = makeEnvBox(3.96, 0.10, 0.20, 0x4b5c6e); capB.position.set(0, 2.11, -3.55);
  const capL = makeEnvBox(0.18, 0.10, 1.76, 0x4b5c6e); capL.position.set(-1.9, 2.11, -2.72);
  const capR = capL.clone(); capR.position.x = 1.9;

  // Textured Warm Oak Office Desk + Detailed Drawer Pedestal
  const desk = new THREE.Mesh(new THREE.BoxGeometry(3.48, 0.12, 1.14), woodMat);
  desk.position.set(0, 0.94, -2.95); desk.castShadow = true; desk.receiveShadow = true; addComicEdges(desk, 20);
  const pedL = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.88, 0.98),
    [woodMat, woodMat, woodMat, woodMat, createStylizedMat(0xffffff, { map: deskDrawerTex, shadowTint: 0x6b4728, envAO: 0.8 }), woodMat]
  );
  pedL.position.set(-1.32, 0.44, -2.95); addComicEdges(pedL, 20);
  const legR = makeEnvBox(0.14, 0.88, 0.98, 0x495a6b); legR.position.set(1.55, 0.44, -2.95);

  // Detailed Monitor with bezel, power LED, stand, detailed keyboard, mouse, red apple & desk phone
  const monBody = makeEnvBox(0.88, 0.66, 0.28, 0xd8e0e8, { specStrength: 0.22 }); monBody.position.set(-0.15, 1.45, -3.14);
  const monBezel = makeEnvBox(0.76, 0.54, 0.04, 0x3b4856); monBezel.position.set(-0.15, 1.45, -2.99);
  const monStand = makeEnvBox(0.36, 0.16, 0.26, 0xb0bcc8); monStand.position.set(-0.15, 1.07, -3.14);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.70, 0.48), new THREE.MeshBasicMaterial({ map: screenTex }));
  screen.position.set(-0.15, 1.45, -2.965);
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.02), new THREE.MeshBasicMaterial({ color: 0x69f0ae }));
  led.position.set(0.22, 1.17, -2.99);

  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.70, 0.05, 0.26),
    [createStylizedMat(0xcad4de), createStylizedMat(0xcad4de), createStylizedMat(0xffffff, { map: deskKbTex }), createStylizedMat(0x9aa8b6), createStylizedMat(0xcad4de), createStylizedMat(0xcad4de)]
  );
  kb.position.set(-0.15, 1.025, -2.66); addComicEdges(kb, 20);
  const mousepad = makeEnvBox(0.24, 0.015, 0.22, 0x2c4b74); mousepad.position.set(0.36, 1.01, -2.66);
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), createStylizedMat(0xe8eef4));
  mouse.scale.set(0.9, 0.55, 1.35); mouse.position.set(0.36, 1.035, -2.66); addHullOutline(mouse, true);

  const phone = makeEnvBox(0.30, 0.13, 0.24, 0x3d4f60); phone.position.set(1.16, 1.06, -2.94);
  const handset = makeEnvBox(0.32, 0.06, 0.08, 0x263442); handset.position.set(1.16, 1.15, -2.98);
  // Iconic glossy red apple with leaf!
  const apple = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), createStylizedMat(0xe52b2b, { shadowTint: 0x8f1a1a, specStrength: 0.68 }));
  apple.position.set(0.58, 1.08, -2.72); addHullOutline(apple, true);
  const appleLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.02), createStylizedMat(0x43a047));
  appleLeaf.position.set(0.61, 1.17, -2.72); appleLeaf.rotation.z = 0.45;
  // Coffee mug with handle
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.14, 10), createStylizedMat(0xfdfdfa, { specStrength: 0.35 }));
  mug.position.set(-0.88, 1.07, -2.72); addHullOutline(mug, true);
  // Desk paper stack
  const deskStack = makeEnvBox(0.36, 0.06, 0.44, 0xf8fafc); deskStack.position.set(-1.26, 1.03, -2.86); deskStack.rotation.y = 0.16;

  g.add(backP, sideL, sideR, capB, capL, capR, desk, pedL, legR, monBody, monBezel, monStand, screen, led, kb, mousepad, mouse, phone, handset, apple, appleLeaf, mug, deskStack);
  g.position.x = x;
  officeEnvGroup.add(g);

  buildOfficeChair(x + 0.32, -2.26, -0.58);
}

// Ultra-Detailed Multifunction Photocopier Textures (panel seams, tray labels, vents, keypad!)
const copierFrontTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#eef2f6');
  g.addColorStop(0.65, '#dce3eb');
  g.addColorStop(1, '#bcc7d4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Dark recessed paper output cavity near top
  ctx.fillStyle = '#2d3a48'; ctx.fillRect(28, 22, 330, 88);
  ctx.strokeStyle = '#151a24'; ctx.lineWidth = 6; ctx.strokeRect(28, 22, 330, 88);
  // Paper stack sticking out of output bay
  ctx.fillStyle = '#ffffff'; ctx.fillRect(58, 72, 220, 26); ctx.strokeRect(58, 72, 220, 26);
  // Vertical side service door seam & cooling louvers on right side
  ctx.strokeStyle = '#3c4b5c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(380, 14); ctx.lineTo(380, h - 14); ctx.stroke();
  for (let vy = 150; vy < 420; vy += 18) {
    ctx.fillStyle = '#4e5f72'; ctx.fillRect(402, vy, 82, 7);
  }
  // 3 crisp labelled paper drawers (LTR / A4 / LGL) with recessed dark handles!
  const labels = ['LTR', 'A4', 'LGL'];
  [142, 262, 382].forEach((dy, idx) => {
    ctx.fillStyle = '#e4eaf0'; ctx.fillRect(28, dy, 330, 102);
    ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5; ctx.strokeRect(28, dy, 330, 102);
    // Dark recessed grip handle
    ctx.fillStyle = '#435466'; ctx.fillRect(142, dy + 16, 104, 24);
    ctx.strokeRect(142, dy + 16, 104, 24);
    // Size indicator badge
    ctx.fillStyle = '#2c3d50'; ctx.fillRect(46, dy + 22, 54, 26);
    ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 17px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(labels[idx], 73, dy + 41);
  });
});

const copierPanelTex = makeCanvasTex(256, 128, (ctx, w, h) => {
  ctx.fillStyle = '#384654'; ctx.fillRect(0, 0, w, h);
  // Glowing cyan LCD status display
  ctx.fillStyle = '#7de2ff'; ctx.fillRect(16, 18, 118, 56);
  ctx.strokeStyle = '#141924'; ctx.lineWidth = 5; ctx.strokeRect(16, 18, 118, 56);
  ctx.fillStyle = '#1a3c58'; ctx.fillRect(26, 30, 74, 10); ctx.fillRect(26, 48, 52, 8);
  // Numeric keypad buttons
  ctx.fillStyle = '#cbd6e2';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ctx.fillRect(148 + c * 18, 18 + r * 18, 12, 12);
  // Bright Green START button + Red STOP button
  ctx.fillStyle = '#43d160'; ctx.beginPath(); ctx.arc(224, 48, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ef5350'; ctx.fillRect(208, 84, 32, 22); ctx.strokeRect(208, 84, 32, 22);
});

const officeCopiers = [];
function buildPhotocopier(x) {
  const g = new THREE.Group();
  const sideMat = createStylizedMat(0xdce3eb, { shadowTint: 0x5d6e82, envAO: 0.78 });
  const frontMat = createStylizedMat(0xffffff, { map: copierFrontTex, shadowTint: 0x62748a, specStrength: 0.14, envAO: 0.78 });
  // Main copier cabinet with crisp front texture!
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.42, 1.18), [sideMat, sideMat, sideMat, sideMat, frontMat, sideMat]);
  body.position.set(0, 0.71, -2.95); body.castShadow = true; body.receiveShadow = true; addComicEdges(body, 20);
  // Dark under-chassis caster base
  const base = makeEnvBox(1.74, 0.12, 1.10, 0x2f3c4a); base.position.set(0, 0.06, -2.95);
  // Upper scanner deck & document feeder lid
  const deck = makeEnvBox(1.92, 0.22, 1.24, 0xc3ceda, { specStrength: 0.22 }); deck.position.set(0, 1.52, -2.95);
  const feeder = makeEnvBox(1.30, 0.20, 0.94, 0xeef2f6, { specStrength: 0.24 }); feeder.position.set(-0.15, 1.72, -2.98);
  // Detailed LCD Control Panel
  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.36),
    [sideMat, sideMat, createStylizedMat(0xffffff, { map: copierPanelTex, emissive: 0.18 }), sideMat, sideMat, sideMat]
  );
  panel.position.set(0.46, 1.60, -2.36); panel.rotation.x = 0.42; addComicEdges(panel, 20);
  // Side paper output tray + printed stack
  const outTray = makeEnvBox(0.58, 0.06, 0.72, 0x5c6e80); outTray.position.set(-1.10, 1.16, -2.95); outTray.rotation.z = 0.26;
  const pStack = makeEnvBox(0.42, 0.09, 0.50, 0xffffff); pStack.position.set(-1.10, 1.24, -2.95); pStack.rotation.z = 0.26;

  // Crinkled Brown Paper Lunch Bag beside photocopier (exact detail from design screenshot!)
  const bag = makeEnvBox(0.36, 0.48, 0.26, 0xb58656, { shadowTint: 0x6b4a2b });
  bag.position.set(-1.26, 0.24, -2.42); bag.rotation.y = 0.34;
  const bagFold = makeEnvBox(0.34, 0.12, 0.22, 0x9c7044);
  bagFold.position.set(-1.26, 0.50, -2.42); bagFold.rotation.set(0.18, 0.34, -0.14);

  g.add(body, base, deck, feeder, panel, outTray, pStack, bag, bagFold);
  g.position.x = x;
  officeEnvGroup.add(g);
  officeCopiers.push({ x, z: -2.95, group: g, shakeTimer: 0 });
}

// Lush Potted Broadleaf Office Plant with Crisp Painted Leaf Veins & Textured Pot!
const leafTex = makeCanvasTex(128, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#6bc464');
  g.addColorStop(0.5, '#479f4e');
  g.addColorStop(1, '#2d7238');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // Central pale-lime midrib & angled comic leaf veins!
  ctx.strokeStyle = '#9be88d'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(w * 0.5, h); ctx.lineTo(w * 0.5, 16); ctx.stroke();
  ctx.lineWidth = 3;
  for (let y = 48; y < h - 24; y += 34) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5, y); ctx.lineTo(14, y - 24);
    ctx.moveTo(w * 0.5, y); ctx.lineTo(w - 14, y - 24);
    ctx.stroke();
  }
});

function makeLeafGeo() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.19, 0.28, 0.08, 0.72);
  shape.quadraticCurveTo(0, 0.88, -0.02, 0.92);
  shape.quadraticCurveTo(-0.19, 0.56, -0.15, 0.22);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false });
  geo.translate(0, 0, -0.012);
  return geo;
}
const sharedLeafGeo = makeLeafGeo();

function buildPlant(x, z, scale = 1.0, targetGroup = officeEnvGroup, yPos = 0) {
  const g = new THREE.Group();
  const pot = makeLathePart([
    [0.24, 0.0],
    [0.32, 0.42],
    [0.37, 0.44],
    [0.37, 0.55],
    [0.30, 0.55]
  ], 14, createStylizedMat(0xb8663d, { shadowTint: 0x6a351d, specStrength: 0.22, envAO: 0.75 }), true);
  g.add(pot);
  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.29, 10), createStylizedMat(0x3f2a1d, { rimStrength: 0 }));
  soil.rotation.x = -Math.PI / 2; soil.position.y = 0.52;
  g.add(soil);

  const leafMatA = createStylizedMat(0xffffff, { map: leafTex, shadowTint: 0x2b5d34, rimColor: 0xc2f5c4, rimStrength: 0.26, specStrength: 0.16 });
  const leafMatB = createStylizedMat(0xeaffea, { map: leafTex, shadowTint: 0x326c3b, rimColor: 0xd8ffd8, rimStrength: 0.26, specStrength: 0.16 });

  for (let i = 0; i < 12; i++) {
    const ring = i < 6 ? 0 : 1;
    const ang = (i * (ring === 0 ? 1.05 : 1.05)) + ring * 0.52;
    const leaf = new THREE.Mesh(sharedLeafGeo, i % 2 === 0 ? leafMatA : leafMatB);
    leaf.position.set(Math.cos(ang) * 0.06, 0.48 + ring * 0.13, Math.sin(ang) * 0.06);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = ang;
    leaf.rotation.x = ring === 0 ? 0.72 : 0.34;
    leaf.scale.setScalar(ring === 0 ? 1.08 : 0.90);
    addHullOutline(leaf, true);
    g.add(leaf);
  }
  g.scale.setScalar(scale);
  g.position.set(x, yPos, z);
  targetGroup.add(g);
  return g;
}

function buildSpilledCoffee(x, z) {
  const g = new THREE.Group();
  const puddleTex = makeCanvasTex(128, 128, (ctx) => {
    ctx.fillStyle = '#6c3b1e';
    ctx.beginPath();
    ctx.ellipse(64, 64, 54, 42, 0.2, 0, Math.PI * 2);
    ctx.ellipse(94, 52, 24, 16, -0.3, 0, Math.PI * 2);
    ctx.ellipse(34, 78, 20, 14, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#181e28'; ctx.lineWidth = 4; ctx.stroke();
    // Glossy liquid highlight streak!
    ctx.fillStyle = 'rgba(255, 224, 190, 0.45)';
    ctx.beginPath(); ctx.ellipse(54, 52, 18, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  });
  const puddle = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.78),
    new THREE.MeshBasicMaterial({ map: puddleTex, transparent: true, depthWrite: false })
  );
  puddle.rotation.x = -Math.PI / 2;
  puddle.position.y = 0.015;
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.065, 0.23, 10), createStylizedMat(0xf8f6f0, { shadowTint: 0x7b8696 }));
  cup.position.set(-0.34, 0.08, -0.05);
  cup.rotation.z = Math.PI * 0.46;
  cup.rotation.y = 0.4;
  addHullOutline(cup, true);
  g.add(puddle, cup);
  g.position.set(x, 0, z);
  officeEnvGroup.add(g);
}

function buildFloorKeyboard(x, z, rotY = 0.25) {
  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.98, 0.065, 0.38),
    [
      createStylizedMat(0xc8d2dc), createStylizedMat(0xc8d2dc),
      createStylizedMat(0xffffff, { map: deskKbTex, specStrength: 0.20 }), createStylizedMat(0x8e9cab),
      createStylizedMat(0xc8d2dc), createStylizedMat(0xc8d2dc)
    ]
  );
  addComicEdges(kb, 20);
  kb.position.set(x, 0.036, z);
  kb.rotation.y = rotY;
  officeEnvGroup.add(kb);
}

// Populate the full office corridor!
buildCubicleBay(-0.5);
buildPlant(1.8, -2.95, 1.18);
buildPhotocopier(7.8);
buildCubicleBay(11.4);
buildSpilledCoffee(0.8, -0.45);
buildSpilledCoffee(12.2, 0.65);
buildFloorKeyboard(6.9, 1.65, -0.18);

// Remaining rounds (x = 16..56)
for (let x = 16.5; x <= 54; x += 5.4) {
  if (Math.round(x) % 11 === 0) buildPhotocopier(x);
  else buildCubicleBay(x);
  if (Math.round(x) % 10 < 5) buildPlant(x + 2.4, -2.95, 1.08);
  if (Math.round(x) % 13 === 0) buildSpilledCoffee(x + 1.2, 0.8);
  if (Math.round(x) % 17 === 0) buildFloorKeyboard(x + 0.5, 1.4, 0.22);
}

// Detailed Printed Office Papers scattered across carpet & drifting in air (with inked text & headers!)
const paperTex = makeCanvasTex(128, 160, (ctx, w, h) => {
  ctx.fillStyle = '#fcfdff'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5; ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
  // Dark title header + ruled typed lines + mini chart box
  ctx.fillStyle = '#4a607a'; ctx.fillRect(16, 18, 68, 12);
  ctx.fillStyle = '#8b99ab';
  for (let y = 42; y < 142; y += 13) {
    ctx.fillRect(16, y, y % 26 === 0 ? 72 : 92, 4.5);
  }
  ctx.fillStyle = '#cfe2f2'; ctx.fillRect(72, 92, 36, 42);
  ctx.strokeStyle = '#5c728a'; ctx.lineWidth = 2; ctx.strokeRect(72, 92, 36, 42);
});
const paperFloorMat = createStylizedMat(0xffffff, { map: paperTex, shadowTint: 0x8ea0b5, rimStrength: 0 });
const paperAirMat = createStylizedMat(0xffffff, { map: paperTex, side: THREE.DoubleSide, shadowTint: 0x9aaec4, rimStrength: 0.1 });

for (let i = 0; i < 38; i++) {
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.48), paperFloorMat);
  paper.rotation.x = -Math.PI / 2;
  paper.rotation.z = (i * 1.7) % Math.PI;
  paper.position.set(0.2 + i * 1.55 + Math.sin(i * 3.1) * 0.6, 0.018, Math.cos(i * 2.3) * 1.85);
  officeEnvGroup.add(paper);
}

for (let i = 0; i < 12; i++) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.44), paperAirMat);
  const baseX = 1.2 + i * 4.8;
  p.position.set(baseX, 2.5 + (i % 3) * 0.7, -1.8 + (i % 2) * 0.8);
  officeEnvGroup.add(p);
  DB.ambientPapers.push({ mesh: p, baseX, baseY: p.position.y, phase: i * 1.3 });
}

// Detailed Foreground Parallax Framing Desks (wood grain, open corrugated box, vented monitor, printed stacks!)
const cardboardTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#bd8b58'; ctx.fillRect(0, 0, w, h);
  // Corrugated cardboard subtle lines & packing tape strip
  ctx.fillStyle = 'rgba(72, 42, 16, 0.12)';
  for (let y = 0; y < h; y += 12) ctx.fillRect(0, y, w, 3);
  ctx.fillStyle = '#d4aa74'; ctx.fillRect(w * 0.44, 0, 32, h);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
  // Shipping label
  ctx.fillStyle = '#f6f2e8'; ctx.fillRect(26, 36, 82, 54);
  ctx.strokeStyle = '#3c3024'; ctx.lineWidth = 3; ctx.strokeRect(26, 36, 82, 54);
  ctx.fillStyle = '#2a2a2a';
  for (let bx = 34; bx < 98; bx += 7) ctx.fillRect(bx, 68, (bx % 3 === 0 ? 4 : 2), 16);
});
const cardboardMat = createStylizedMat(0xffffff, { map: cardboardTex, shadowTint: 0x6b4726, envAO: 0.65 });

const monitorBackTex = makeCanvasTex(256, 192, (ctx, w, h) => {
  ctx.fillStyle = '#364352'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#141822'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
  // Cooling louver vent slots on back of monitor!
  ctx.fillStyle = '#1c2530';
  for (let vx = 32; vx < w - 32; vx += 14) ctx.fillRect(vx, 28, 7, 36);
  // Recessed rear VESA mount plate
  ctx.fillStyle = '#293440'; ctx.fillRect(72, 82, 112, 74);
  ctx.strokeStyle = '#141822'; ctx.lineWidth = 4; ctx.strokeRect(72, 82, 112, 74);
});

function buildForegroundDesk(x, isRight = false) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.54, 1.18), woodMat);
  top.position.set(0, 0.27, 0); addComicEdges(top, 20);
  g.add(top);

  if (!isRight) {
    buildPlant(x - 1.38, 5.15, 0.98);
    const monMat = createStylizedMat(0xffffff, { map: monitorBackTex, shadowTint: 0x202a36, specStrength: 0.28 });
    const mon = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.68, 0.22), monMat);
    mon.position.set(-0.15, 0.96, -0.08); mon.rotation.y = 0.26; addComicEdges(mon, 20);
    const stand = makeEnvBox(0.32, 0.18, 0.22, 0x26313d);
    stand.position.set(-0.15, 0.62, -0.08);
    // Printed paper stack on desk
    const stack = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.08, 0.48),
      [createStylizedMat(0xdce3ec), createStylizedMat(0xdce3ec), paperFloorMat, createStylizedMat(0xc8d2dc), createStylizedMat(0xdce3ec), createStylizedMat(0xdce3ec)]
    );
    stack.position.set(0.88, 0.58, 0.05); stack.rotation.y = -0.18; addComicEdges(stack, 20);
    g.add(mon, stand, stack);
  } else {
    // Open Cardboard Moving Box with properly aligned folded flaps & crumpled white packing paper!
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.46, 0.66), cardboardMat);
    box.position.set(-0.78, 0.76, 0.14); box.rotation.y = 0.22; addComicEdges(box, 20);
    const flapL = makeEnvBox(0.32, 0.032, 0.64, 0xc4925d);
    flapL.position.set(-0.46, 0.28, 0); flapL.rotation.z = 0.52;
    const flapR = makeEnvBox(0.32, 0.032, 0.64, 0xc4925d);
    flapR.position.set(0.46, 0.28, 0); flapR.rotation.z = -0.52;
    const packPaper = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), createStylizedMat(0xfafcfd));
    packPaper.position.set(0, 0.22, 0); addHullOutline(packPaper, true);
    box.add(flapL, flapR, packPaper);

    const crt = makeEnvBox(0.82, 0.72, 0.66, 0xd8dfe6, { specStrength: 0.22 });
    crt.position.set(0.18, 0.88, -0.10); crt.rotation.y = -0.25;
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.38, 0.54), woodMat);
    tray.position.set(1.08, 0.74, 0.04); addComicEdges(tray, 20);
    for (let f = 0; f < 4; f++) {
      const folder = makeEnvBox(0.055, 0.42, 0.46, f % 2 === 0 ? 0xf2d99e : 0xe4be72);
      folder.position.set(0.88 + f * 0.11, 0.84, 0.04);
      g.add(folder);
    }
    g.add(box, crt, tray);
  }
  g.position.set(x, 0, 5.25);
  officeEnvGroup.add(g);
}
for (let x = 0.5; x <= 56; x += 11.2) {
  buildForegroundDesk(x, false);
  buildForegroundDesk(x + 9.2, true);
}

// Golden Executive Double Doors at right end of Office ("CEO PENTHOUSE ->")
const bossPortalMat = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a });
const bossGoldMat = createStylizedMat(0xfbbf24, { shadowTint: 0x92400e, specStrength: 0.90 });
const bossSignTex = makeCanvasTex(256, 64, (ctx, w, h) => {
  ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4; ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 24px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CEO PENTHOUSE →', w * 0.5, 42);
});
const bossPortalWall = makeEnvBox(2.2, 5.8, 4.2, 0x1e293b);
bossPortalWall.position.set(57.8, 2.9, -0.2);
const bossPortalSign = makeEnvBox(0.24, 0.72, 2.8, 0xffffff, { map: bossSignTex });
bossPortalSign.position.set(56.6, 4.4, -0.2);
const officeBossDoorL = makeEnvBox(0.16, 3.8, 1.35, 0xfbbf24, { specStrength: 0.9 });
officeBossDoorL.position.set(56.6, 1.9, -0.2 - 0.68);
const officeBossDoorR = makeEnvBox(0.16, 3.8, 1.35, 0xfbbf24, { specStrength: 0.9 });
officeBossDoorR.position.set(56.6, 1.9, -0.2 + 0.68);
officeEnvGroup.add(bossPortalWall, bossPortalSign, officeBossDoorL, officeBossDoorR);

  Object.assign(DB, {
    skyPlane,
    skylineGroup,
    floorAOTex,
    windowGlassTex,
    woodMat,
    cardboardMat,
    buildPlant,
    officeDoors,
    officeWindows,
    officeCopiers,
    officeBossDoorL,
    officeBossDoorR,
  });
})(window.DailyBrawl);
