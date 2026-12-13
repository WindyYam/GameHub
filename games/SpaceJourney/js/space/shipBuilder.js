import * as THREE from "three";
import { FINISH_PALETTES, computeShipSpecs } from "./orbitalMechanics.js";
import { createEnginePlumeMaterial, createEntryPlasmaMaterial } from "./shaders.js";

// ExtrudeGeometry emits UVs in model units; match the panel pitch to the box-mapped parts.
function scalePanelUVs(geometry) {
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 7, uv.getY(i) / 7);
}

// Subtle backlit cabin interior glow texture for exterior panoramic observation glass so the
// outside of every bridge, skylight, flank, and floor window hints at the lit interior within.
let _windowGlowTex = null;
function getWindowGlowTexture() {
  if (_windowGlowTex) return _windowGlowTex;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const c = canvas.getContext("2d");
  const bg = c.createLinearGradient(0, 0, 0, 128);
  bg.addColorStop(0, "#344a5e");
  bg.addColorStop(0.28, "#7ab8d8");
  bg.addColorStop(0.55, "#1f3446");
  bg.addColorStop(0.82, "#4689a8");
  bg.addColorStop(1, "#16222d");
  c.fillStyle = bg;
  c.fillRect(0, 0, 256, 128);
  // Subtle warm ceiling light coffer reflection band & soft cyan holo telemetry pool
  const warm = c.createRadialGradient(128, 22, 6, 128, 22, 118);
  warm.addColorStop(0, "rgba(255,232,196,0.75)");
  warm.addColorStop(0.5, "rgba(210,224,240,0.22)");
  warm.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = warm;
  c.fillRect(0, 0, 256, 80);
  const holo = c.createRadialGradient(128, 96, 4, 128, 96, 86);
  holo.addColorStop(0, "rgba(92,226,255,0.68)");
  holo.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = holo;
  c.fillRect(0, 48, 256, 80);
  // Subtle interior rib depth stripes
  c.fillStyle = "rgba(8,14,22,0.34)";
  for (let x = 32; x < 256; x += 64) {
    c.fillRect(x - 3, 0, 6, 128);
  }
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  _windowGlowTex = t;
  return t;
}

function buildBellGeometry() {
  // Radius, axial position and finish, from the mounting flange around the lip to the liner.
  const profile = [
    [0.46, 0, 0x535960], [0.46, 0.52, 0x66686a], [0.36, 0.57, 0x262931],
    [0.54, 0.93, 0x674735], [0.63, 1.13, 0x968779], [0.66, 1.14, 0xb2a997],
    [0.68, 1.22, 0x473c34], [0.65, 1.23, 0x352f30], [0.76, 1.56, 0x897c73],
    [0.79, 1.58, 0xc5bcb1], [0.81, 1.64, 0x504036], [0.78, 1.65, 0x484043],
    [0.86, 2.08, 0x776b66], [0.88, 2.09, 0xc7beb4], [0.88, 2.15, 0xada7a0],
    [0.82, 2.15, 0x524943], [0.80, 2.10, 0x1d1d20], [0.69, 1.58, 0x574538],
    [0.56, 1.16, 0x43352b], [0.54, 1.14, 0x907864], [0.52, 1.09, 0x252123],
    [0.32, 0.54, 0x0c0b0b]
  ];
  const geometry = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), 32);
  const colors = new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 3), 3);
  const palette = profile.map(([, , color]) => new THREE.Color(color));
  for (let i = 0; i < colors.count; i++) {
    const color = palette[i % profile.length];
    colors.setXYZ(i, color.r, color.g, color.b);
  }
  geometry.setAttribute("color", colors);
  return geometry.rotateX(Math.PI / 2);
}

// Reusable armored exterior observation window assembly (recessed frame, brushed titanium trim,
// structural mullions, and reflective backlit multi-layer optical glass).
function createWindowBay({
  width,
  height,
  depth = 0.14,
  frameW = 0.12,
  mullionsX = 0,
  mullionsY = 0,
  frameMat,
  trimMat,
  glassMat
}) {
  const g = new THREE.Group();
  // Dark structural perimeter frame (4 sides)
  const top = new THREE.Mesh(new THREE.BoxGeometry(width + frameW * 2, frameW, depth), frameMat);
  top.position.set(0, height * 0.5 + frameW * 0.5, 0);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(width + frameW * 2, frameW, depth), frameMat);
  bot.position.set(0, -height * 0.5 - frameW * 0.5, 0);
  const left = new THREE.Mesh(new THREE.BoxGeometry(frameW, height, depth), frameMat);
  left.position.set(-width * 0.5 - frameW * 0.5, 0, 0);
  const right = new THREE.Mesh(new THREE.BoxGeometry(frameW, height, depth), frameMat);
  right.position.set(width * 0.5 + frameW * 0.5, 0, 0);
  g.add(top, bot, left, right);

  // Machined brushed-titanium outer bevel rim
  const trimD = depth * 0.4;
  const trimZ = depth * 0.34;
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(width + frameW * 1.4, frameW * 0.42, trimD), trimMat);
  tTop.position.set(0, height * 0.5 + frameW * 0.28, trimZ);
  const tBot = new THREE.Mesh(new THREE.BoxGeometry(width + frameW * 1.4, frameW * 0.42, trimD), trimMat);
  tBot.position.set(0, -height * 0.5 - frameW * 0.28, trimZ);
  const tLeft = new THREE.Mesh(new THREE.BoxGeometry(frameW * 0.42, height + frameW * 0.4, trimD), trimMat);
  tLeft.position.set(-width * 0.5 - frameW * 0.28, 0, trimZ);
  const tRight = new THREE.Mesh(new THREE.BoxGeometry(frameW * 0.42, height + frameW * 0.4, trimD), trimMat);
  tRight.position.set(width * 0.5 + frameW * 0.28, 0, trimZ);
  g.add(tTop, tBot, tLeft, tRight);

  // Recessed armored optical glass pane
  const pane = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth * 0.42), glassMat);
  pane.position.z = -depth * 0.08;
  g.add(pane);

  // Structural vertical & horizontal mullions (matching interior window mullions & cross-ribs)
  const mullW = Math.max(0.055, frameW * 0.62);
  for (let i = 1; i <= mullionsX; i++) {
    const mx = -width * 0.5 + (width * i) / (mullionsX + 1);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(mullW, height + frameW * 0.3, depth * 0.92), frameMat);
    bar.position.set(mx, 0, depth * 0.08);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(mullW * 0.48, height, trimD * 0.9), trimMat);
    cap.position.set(mx, 0, trimZ);
    g.add(bar, cap);
  }
  for (let j = 1; j <= mullionsY; j++) {
    const my = -height * 0.5 + (height * j) / (mullionsY + 1);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(width + frameW * 0.3, mullW, depth * 0.92), frameMat);
    bar.position.set(0, my, depth * 0.08);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(width, mullW * 0.48, trimD * 0.9), trimMat);
    cap.position.set(0, my, trimZ);
    g.add(bar, cap);
  }
  return g;
}

function buildCustomShip(config, textures) {
  const root = new THREE.Group();
  // Hulls are modelled in "units"; scaling them up makes room for a walkable interior.
  const hullScale = { vanguard: 2.45, meridian: 2.25, atlas: 2.05 }[config.hull] ?? 2.3;
  const shipScaleKm = 1e-3 * hullScale;
  root.scale.setScalar(shipScaleKm);
  const finish = FINISH_PALETTES[config.finish];
  const specs = computeShipSpecs(config);
  const solar = config.utility === "solar_wings";
  const panelY = config.wings === "swept" ? 1.18 : 0.28;
  const fittings = [];
  const steel = 0x929799;
  const graphite = 0x292e35;
  const aluminum = 0xcac6bb;
  function fitting(color, x, y, z, width, height, depth, tilt = 0) {
    const matrix = new THREE.Matrix4().makeRotationZ(tilt);
    matrix.scale(new THREE.Vector3(width, height, depth)).setPosition(x, y, z);
    fittings.push({ matrix, color });
  }
  const primaryColor = new THREE.Color(finish.primaryHex);
  if (primaryColor.r > 0.75 && primaryColor.g > 0.75 && primaryColor.b > 0.75) {
    primaryColor.multiplyScalar(0.84);
  }
  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    map: config.finish === "gold_foil" ? null : textures.hullPanelMap,
    metalness: finish.metalness,
    roughness: Math.max(0.24, finish.roughness),
    clearcoat: finish.clearcoat * 0.75,
    clearcoatRoughness: 0.24,
    normalMap: config.finish === "gold_foil" ? null : textures.hullPanelNormal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    bumpMap: config.finish === "gold_foil" ? textures.goldFoilBump : null,
    bumpScale: config.finish === "gold_foil" ? 0.06 : 0,
    roughnessMap: textures.hullPanelRoughness,
    envMapIntensity: 0.65
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(finish.secondaryHex).multiplyScalar(0.85),
    map: textures.hullPanelMap,
    normalMap: textures.hullPanelNormal,
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughnessMap: textures.hullPanelRoughness,
    metalness: 0.68,
    roughness: 0.54,
    envMapIntensity: 0.75
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(finish.accentHex),
    metalness: 0.28,
    roughness: 0.38,
    envMapIntensity: 0.65
  });
  const heatshieldMat = new THREE.MeshStandardMaterial({
    color: 16777215,
    map: textures.heatshieldMap,
    bumpMap: textures.heatshieldBump,
    bumpScale: 0.06,
    metalness: 0.06,
    roughness: 0.88,
    envMapIntensity: 0.3
  });
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: steel,
    metalness: 0.72,
    roughness: 0.31,
    envMapIntensity: 1.3
  });
  const bellMat = titaniumMat.clone();
  bellMat.color.setHex(0xffffff);
  bellMat.vertexColors = true;
  bellMat.metalness = 0.58;
  bellMat.envMapIntensity = 1.85;
  const goldFoilMat = new THREE.MeshPhysicalMaterial({
    color: 13933618,
    metalness: 0.92,
    roughness: 0.22,
    bumpMap: textures.goldFoilBump,
    bumpScale: 0.075,
    clearcoat: 0.3,
    envMapIntensity: 1.05
  });
  const windowGlowTex = getWindowGlowTexture();
  const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c1926,
    metalness: 0.25,
    roughness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    reflectivity: 1,
    emissive: new THREE.Color(0x5ac4ec),
    emissiveMap: windowGlowTex,
    emissiveIntensity: 0.48,
    envMapIntensity: 1.75
  });
  const windowFrameMat = new THREE.MeshStandardMaterial({
    color: 0x202730,
    metalness: 0.62,
    roughness: 0.42,
    envMapIntensity: 0.9
  });
  const solarMat = new THREE.MeshPhysicalMaterial({
    color: 16777215,
    map: textures.solarCellMap,
    metalness: 0.24,
    roughness: 0.36,
    clearcoat: 0.42,
    emissive: 0x151b25,
    emissiveMap: textures.solarCellMap,
    emissiveIntensity: 1.8,
    envMapIntensity: 1.25
  });
  const radiatorMat = new THREE.MeshStandardMaterial({
    color: 3483172,
    metalness: 0.55,
    roughness: 0.44,
    emissive: new THREE.Color(14239766),
    emissiveIntensity: 0.32,
    envMapIntensity: 0.65
  });

  // Helper to place a framed exterior observation window on any hull surface.
  const placeWindow = (opts, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const bay = createWindowBay({
      frameMat: windowFrameMat,
      trimMat: titaniumMat,
      glassMat: cockpitGlassMat,
      ...opts
    });
    bay.position.set(x, y, z);
    bay.rotation.set(rx, ry, rz, "YXZ");
    root.add(bay);
    return bay;
  };

  if (config.hull === "vanguard") {
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.1, -1);
    bodyShape.lineTo(2.1, -1);
    bodyShape.lineTo(1.5, 1.05);
    bodyShape.lineTo(-1.5, 1.05);
    bodyShape.closePath();
    const fuselageGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 10.5,
      bevelEnabled: true,
      bevelThickness: 0.55,
      bevelSize: 0.38,
      bevelSegments: 3
    });
    fuselageGeo.translate(0, 0, -5.25);
    scalePanelUVs(fuselageGeo);
    const fuselage = new THREE.Mesh(fuselageGeo, primaryMat);
    fuselage.castShadow = true;
    fuselage.receiveShadow = true;
    root.add(fuselage);

    // Sculpted lifting-body nose cone with stepped panoramic bridge visor prow
    const nosePts = [
      new THREE.Vector2(0.01, 5.2),
      new THREE.Vector2(0.45, 4.55),
      new THREE.Vector2(1.12, 2.95),
      new THREE.Vector2(1.62, 1.15),
      new THREE.Vector2(1.88, 0)
    ];
    const noseGeo = new THREE.LatheGeometry(nosePts.reverse(), 24);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.12, 0.72, 1);
    const nose = new THREE.Mesh(noseGeo, primaryMat);
    nose.position.set(0, 0.02, -5.65);
    nose.castShadow = true;
    root.add(nose);

    // Sleek sculpted panoramic bridge visor fairing blending fuselage roof smoothly into the nose
    const visorShape = new THREE.Shape();
    visorShape.moveTo(-1.52, 0);
    visorShape.lineTo(1.52, 0);
    visorShape.lineTo(1.18, 1.45);
    visorShape.lineTo(-1.18, 1.45);
    visorShape.closePath();
    const visorRoofGeo = new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2
    });
    visorRoofGeo.rotateX(-Math.PI / 2);
    scalePanelUVs(visorRoofGeo);
    const visorRoof = new THREE.Mesh(visorRoofGeo, primaryMat);
    visorRoof.position.set(0, 1.3, -4.6);
    visorRoof.rotation.x = 0.12;
    root.add(visorRoof);

    // Main forward panoramic 3-pane bridge windshield (2 slim mullions matching interior)
    placeWindow(
      { width: 2.34, height: 0.96, depth: 0.16, frameW: 0.1, mullionsX: 2 },
      0, 1.04, -6.42,
      -0.54, Math.PI, 0
    );
    // Sweeping port & starboard diagonal cheek windows wrapping cleanly around the forward shoulders
    for (const side of [-1, 1]) {
      placeWindow(
        { width: 1.86, height: 0.92, depth: 0.14, frameW: 0.1, mullionsX: 1 },
        side * 1.76, 0.88, -5.52,
        -0.36, side * (Math.PI * 0.5 + 0.36), 0
      );
    }
    const noseStripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 2.3), accentMat);
    noseStripe.position.set(0, 0.52, -7.85);
    noseStripe.rotation.x = 0.26;
    root.add(noseStripe);

    // Large panoramic dorsal skylight flush-recessed behind the bridge (matches interior 4.3m x 4.55m skylight!)
    placeWindow(
      { width: 2.36, height: 2.86, depth: 0.14, frameW: 0.13, mullionsX: 1, mullionsY: 1 },
      0, 1.44, -2.2,
      -Math.PI / 2, 0, 0
    );

    // Huge port & starboard forward observation gallery windows + aft observation windows conforming flush to hull slope
    const flankTilt = 0.285;
    for (const side of [-1, 1]) {
      // Forward panoramic side gallery (flush along sloped flank, clear of wing roots!)
      placeWindow(
        { width: 3.16, height: 1.06, depth: 0.14, frameW: 0.11, mullionsX: 1 },
        side * 2.02, 0.54, -2.05,
        -flankTilt, side * Math.PI * 0.5, 0
      );
      // Aft cabin side observation window (matches interior aft hydroponics/observation bay!)
      placeWindow(
        { width: 1.78, height: 0.94, depth: 0.14, frameW: 0.1, mullionsX: 1 },
        side * 2.02, 0.58, 2.35,
        -flankTilt, side * Math.PI * 0.5, 0
      );
    }

    // Split thermal heatshield belly with recessed central keel + LARGE PORT & STARBOARD FLOOR WINDOWS!
    // Matches the 4 walkable armored floor observation windows inside the cabin.
    const bellyY = -1.34;
    const addShield = (w, d, x, z) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, d), heatshieldMat);
      mesh.position.set(x, bellyY, z);
      root.add(mesh);
    };
    addShield(1.16, 12.1, 0, -0.35);       // Central armored thermal spine keel
    addShield(4.1, 2.75, 0, -5.08);        // Forward nose thermal apron
    addShield(4.1, 1.85, 0, 0.52);         // Mid-ship structural thermal rib
    addShield(4.1, 2.25, 0, 4.48);         // Aft engine-bay thermal apron
    for (const side of [-1, 1]) {
      addShield(0.32, 8.6, side * 1.98, 0.15); // Outer side thermal chine rails
      // Large forward-mid ventral floor observation window (2 transverse titanium ribs matching interior!)
      placeWindow(
        { width: 1.12, height: 3.12, depth: 0.16, frameW: 0.1, mullionsY: 2 },
        side * 1.22, bellyY - 0.04, -2.06,
        Math.PI / 2, 0, 0
      );
      // Aft-side ventral floor observation window (1 transverse titanium rib matching interior!)
      placeWindow(
        { width: 1.02, height: 1.78, depth: 0.16, frameW: 0.09, mullionsY: 1 },
        side * 1.18, bellyY - 0.04, 2.38,
        Math.PI / 2, 0, 0
      );
    }

    // Dorsal equipment spine & docking hatch positioned cleanly AFT of the panoramic skylight
    const spine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.44, 4.8), secondaryMat);
    spine.position.set(0, 1.54, 2.65);
    root.add(spine);
    const dockingRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.09, 8, 32), titaniumMat);
    dockingRing.rotation.x = Math.PI / 2;
    dockingRing.position.set(0, 1.82, 1.85);
    root.add(dockingRing);
    const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.76, 0.3, 24), secondaryMat);
    hatch.position.set(0, 1.68, 1.85);
    root.add(hatch);

    // Aft bulkhead & dorsal hardware fittings (kept cleanly aft of skylight)
    fitting(graphite, 0, 0, 5.81, 3.32, 2.14, 0.12);
    fitting(steel, 0, 1.79, 4.05, 1.08, 0.095, 1.75);
    const socketGeo = new THREE.TorusGeometry(0.23, 0.052, 6, 16);
    for (const side of [-1, 1]) {
      fitting(steel, side * 1.81, 0, 5.86, 0.14, 2.68, 0.16, side * 0.29);
      fitting(aluminum, side * 1.52, 1.15, 5.86, 0.38, 0.12, 0.18);
      fitting(graphite, side * 1.05, 1.47, 2.55, 0.76, 0.12, 4.6);
      fitting(steel, side * 1.47, 1.52, 0.65, 0.08, 0.15, 8.25);
      for (let i = 0; i < 3; i++) {
        fitting(i === 1 ? graphite : steel, side * 1.03, 1.55, i * 1.62 + 0.85, 0.72, 0.08, 1.48);
        fitting(aluminum, side * 0.64, 1.64, i * 1.62 + 0.85, 0.07, 0.11, 1.44);
      }
      for (const z of [3.2, 4.65]) {
        fitting(graphite, side * 0.45, 1.85, z, 0.1, 0.06, 0.15);
        fitting(aluminum, side * 0.45, 1.89, z, 0.055, 0.035, 0.065);
      }
      fitting(steel, side * 0.85, 1.07, 5.93, 1.54, 0.065, 0.18);
      fitting(0x9d7348, side * 1.54, 0.33, 5.92, 0.045, 1.28, 0.09);
      fitting(steel, side * 1.46, 0.33, 5.92, 0.045, 1.28, 0.09);
      const socket = new THREE.Mesh(socketGeo, titaniumMat);
      socket.position.set(side * 1.06, 0.64, 5.99);
      root.add(socket);
      fitting(0x101217, side * 1.06, 0.64, 5.93, 0.42, 0.42, 0.105);
      fitting(aluminum, side * 0.36, 1.88, 1.85, 0.065, 0.085, 0.74);
      fitting(steel, 0, 1.88, 1.85 + side * 0.34, 0.7, 0.085, 0.07);
    }
  } else if (config.hull === "meridian") {
    const habGeo = new THREE.CylinderGeometry(1.85, 2.05, 8.8, 24);
    habGeo.rotateX(Math.PI / 2);
    const hab = new THREE.Mesh(habGeo, primaryMat);
    hab.position.set(0, 0, -1.6);
    hab.castShadow = true;
    root.add(hab);
    const noseGeo = new THREE.CylinderGeometry(0.65, 1.85, 3.6, 24);
    noseGeo.rotateX(-Math.PI / 2);
    const nose = new THREE.Mesh(noseGeo, primaryMat);
    nose.position.set(0, 0, -7.8);
    root.add(nose);
    const aftBay = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 4, 16), goldFoilMat);
    aftBay.rotation.x = Math.PI / 2;
    aftBay.position.set(0, 0, 4.6);
    root.add(aftBay);
    for (const side of [-1, 1]) {
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.78, 5.2, 8, 16), secondaryMat);
      tank.rotation.x = Math.PI / 2;
      tank.position.set(side * 2.55, -0.2, 1.2);
      root.add(tank);
    }

    // Meridian matching panoramic bridge, dorsal skylight, upper-flank galleries, and ventral floor windows
    placeWindow(
      { width: 2.15, height: 0.92, depth: 0.16, frameW: 0.1, mullionsX: 2 },
      0, 1.15, -6.78,
      -0.42, Math.PI, 0
    );
    for (const side of [-1, 1]) {
      placeWindow(
        { width: 1.72, height: 0.88, depth: 0.14, frameW: 0.09, mullionsX: 1 },
        side * 1.38, 1.0, -5.82,
        -0.24, side * (Math.PI * 0.5 + 0.4), 0
      );
      // Large upper-flank observation windows cleanly above saddle tanks
      placeWindow(
        { width: 3.1, height: 1.0, depth: 0.14, frameW: 0.1, mullionsX: 1 },
        side * 1.72, 0.82, -2.9,
        -0.42, side * Math.PI * 0.5, 0
      );
      placeWindow(
        { width: 1.65, height: 0.88, depth: 0.14, frameW: 0.09, mullionsX: 1 },
        side * 1.78, 0.82, 0.85,
        -0.42, side * Math.PI * 0.5, 0
      );
    }
    placeWindow(
      { width: 2.15, height: 2.95, depth: 0.14, frameW: 0.12, mullionsX: 1, mullionsY: 1 },
      0, 1.94, -2.95,
      -Math.PI / 2, 0, 0
    );

    // Split ventral heatshield + matching side floor observation windows
    const addShield = (w, d, x, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, d), heatshieldMat);
      m.position.set(x, -1.94, z);
      root.add(m);
    };
    addShield(0.92, 10.6, 0, -1.0);
    addShield(3.4, 2.0, 0, -5.3);
    addShield(3.4, 1.4, 0, -0.5);
    addShield(3.4, 2.1, 0, 3.25);
    for (const side of [-1, 1]) {
      placeWindow(
        { width: 0.98, height: 2.85, depth: 0.16, frameW: 0.09, mullionsY: 2 },
        side * 1.02, -1.98, -2.85,
        Math.PI / 2, 0, 0
      );
      placeWindow(
        { width: 0.88, height: 1.65, depth: 0.16, frameW: 0.08, mullionsY: 1 },
        side * 0.98, -1.98, 1.15,
        Math.PI / 2, 0, 0
      );
    }
  } else {
    // Atlas Heavy Lander (octagonal hull)
    const coreGeo = new THREE.CylinderGeometry(2.8, 3.25, 9.6, 8);
    coreGeo.rotateX(Math.PI / 2);
    const core = new THREE.Mesh(coreGeo, primaryMat);
    core.castShadow = true;
    root.add(core);
    const brow = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 2.8, 3.2, 8), secondaryMat);
    brow.rotation.x = -Math.PI / 2;
    brow.position.set(0, 0.1, -6.3);
    root.add(brow);
    for (const side of [-1, 1]) {
      const sponson = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 7.6), primaryMat);
      sponson.position.set(side * 3.35, -0.35, 0.6);
      root.add(sponson);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.34, 4.2), accentMat);
      stripe.position.set(side * 3.35, 0.45, 0.2);
      root.add(stripe);
    }

    // Atlas matching panoramic bridge brow, dorsal skylight, upper octagonal side galleries & ventral floor windows
    placeWindow(
      { width: 2.65, height: 1.08, depth: 0.18, frameW: 0.12, mullionsX: 2 },
      0, 1.68, -5.85,
      -0.38, Math.PI, 0
    );
    for (const side of [-1, 1]) {
      placeWindow(
        { width: 1.95, height: 1.0, depth: 0.15, frameW: 0.1, mullionsX: 1 },
        side * 1.72, 1.48, -4.9,
        -0.2, side * (Math.PI * 0.5 + 0.38), 0
      );
      // Large upper-octagonal flank windows cleanly above the heavy sponsons
      placeWindow(
        { width: 3.25, height: 1.18, depth: 0.15, frameW: 0.11, mullionsX: 1 },
        side * 2.1, 1.92, -2.0,
        -0.72, side * Math.PI * 0.5, 0
      );
      placeWindow(
        { width: 1.8, height: 1.02, depth: 0.15, frameW: 0.1, mullionsX: 1 },
        side * 2.22, 1.92, 2.0,
        -0.72, side * Math.PI * 0.5, 0
      );
    }
    // Raised armored dorsal skylight collar clearing the octagonal crown ridge
    const atlasCollar = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.24, 3.38), secondaryMat);
    atlasCollar.position.set(0, 2.94, -1.9);
    root.add(atlasCollar);
    placeWindow(
      { width: 2.45, height: 3.1, depth: 0.15, frameW: 0.13, mullionsX: 1, mullionsY: 1 },
      0, 3.07, -1.9,
      -Math.PI / 2, 0, 0
    );

    // Split ventral heatshield + matching heavy-armored port & starboard floor windows
    const addShield = (w, d, x, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), heatshieldMat);
      m.position.set(x, -2.74, z);
      root.add(m);
    };
    addShield(1.3, 8.8, 0, 0.1);
    addShield(4.8, 1.6, 0, -3.9);
    addShield(4.8, 1.4, 0, 0.55);
    addShield(4.8, 1.8, 0, 3.8);
    for (const side of [-1, 1]) {
      placeWindow(
        { width: 1.28, height: 2.85, depth: 0.18, frameW: 0.11, mullionsY: 2 },
        side * 1.38, -2.82, -1.7,
        Math.PI / 2, 0, 0
      );
      placeWindow(
        { width: 1.15, height: 1.68, depth: 0.18, frameW: 0.1, mullionsY: 1 },
        side * 1.32, -2.82, 2.1,
        Math.PI / 2, 0, 0
      );
    }
  }

  const wingSpanOffset = config.hull === "atlas" ? 3.8 : config.hull === "meridian" ? 2.3 : 2.05;
  const panelStart = wingSpanOffset + (config.hull === "meridian" ? 1.28 : 0.55);
  if (config.wings === "delta") {
    // Solar arrays occupy the outer span; keep the lifting roots and cant the fins inboard.
    const wingSpan = solar ? 0.78 : 5.4;
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, -4.4);
    wingShape.lineTo(wingSpan, 1.8);
    wingShape.lineTo(wingSpan, 3.8);
    wingShape.lineTo(0, 4.1);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2
    });
    wingGeo.rotateX(Math.PI / 2);
    scalePanelUVs(wingGeo);
    for (const side of [-1, 1]) {
      const rootX = side * (wingSpanOffset - 0.35);
      const wing = new THREE.Mesh(wingGeo, primaryMat);
      wing.scale.x = side;
      wing.position.set(rootX, -0.32, 0.35);
      wing.castShadow = true;
      root.add(wing);
      const tipX = solar ? side * (wingSpanOffset - 0.48) : rootX + side * (wingSpan - 0.08);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.15, 2.35), secondaryMat);
      fin.position.set(tipX + side * 0.2, solar ? 1.32 : 0.62, 3.15);
      fin.rotation.z = side * (solar ? -0.42 : -0.22);
      root.add(fin);
      if (solar) {
        fitting(aluminum, tipX + side * 0.64, 2.31, 3.15, 0.21, 0.07, 2.36, fin.rotation.z);
        fitting(steel, fin.position.x, 1.32, 4.35, 0.22, 2.15, 0.08, fin.rotation.z);
        continue;
      }
      const tipTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 2.2), accentMat);
      tipTrim.position.set(tipX + side * 0.36, 1.38, 3.15);
      tipTrim.rotation.z = side * -0.22;
      root.add(tipTrim);
    }
  } else if (config.wings === "swept") {
    const sweptSpan = 6.4;
    const sweptShape = new THREE.Shape();
    sweptShape.moveTo(0, -2);
    sweptShape.lineTo(sweptSpan, 1.6);
    sweptShape.lineTo(sweptSpan - 0.2, 2.9);
    sweptShape.lineTo(0, 1.2);
    sweptShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(sweptShape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2
    });
    wingGeo.rotateX(Math.PI / 2);
    scalePanelUVs(wingGeo);
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(wingGeo, primaryMat);
      wing.scale.x = side;
      wing.position.set(side * (wingSpanOffset - 0.25), -0.24, 0.6);
      root.add(wing);
      const canard = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.9), accentMat);
      canard.position.set(side * (wingSpanOffset + 0.5), -0.1, -4.1);
      canard.rotation.y = side * -0.35;
      root.add(canard);
    }
    for (const side of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.8, 2.4), secondaryMat);
      tail.position.set(side * 1.45, 1.65, 3.8);
      tail.rotation.z = side * -0.45;
      root.add(tail);
    }
  } else {
    for (const side of [-1, 1]) {
      const strake = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.42, 7.2), secondaryMat);
      strake.position.set(side * (wingSpanOffset + 0.35), -0.5, 1);
      root.add(strake);
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 4.4, 12), accentMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(side * (wingSpanOffset + 0.95), -0.5, 1.4);
      root.add(pod);
    }
  }
  const plumeMaterials = [];
  const throatMaterials = [];
  const bellGeo = buildBellGeometry();
  const engineAftZ = config.hull === "meridian" ? 6.4 : config.hull === "atlas" ? 4.7 : 5.65;
  const nozzleOffsets = config.engine === "methalox" ? [
    [0, 0.52, engineAftZ],
    [-1.25, -0.45, engineAftZ],
    [1.25, -0.45, engineAftZ]
  ] : config.engine === "nerva" ? [[0, 0, engineAftZ]] : [
    [-1.35, 0, engineAftZ],
    [1.35, 0, engineAftZ]
  ];
  const scale = config.engine === "nerva" ? 1.45 : config.engine === "vasimr" ? 1.05 : 0.92;
  const bellExit = 2.15 * scale;
  const plumeGeo = new THREE.BoxGeometry(1, 1, 1);
  plumeGeo.translate(0, 0, 0.5);
  for (const [nx, ny, nz] of nozzleOffsets) {
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(nx, ny, nz);
    const bell = new THREE.Mesh(bellGeo, bellMat);
    bell.scale.setScalar(scale);
    bell.castShadow = true;
    bell.receiveShadow = true;
    nozzleGroup.add(bell);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.54 * scale, 0.046, 6, 24), titaniumMat);
    collar.position.z = 0.94 * scale;
    nozzleGroup.add(collar);
    const throatMat = new THREE.MeshStandardMaterial({
      color: 1053464,
      roughness: 0.92,
      metalness: 0.25,
      emissive: new THREE.Color(specs.plumeColorCore),
      emissiveIntensity: 0
    });
    throatMaterials.push(throatMat);
    const throat = new THREE.Mesh(new THREE.CircleGeometry(0.46 * scale, 16), throatMat);
    throat.position.z = 0.55 * scale;
    nozzleGroup.add(throat);
    const pMat = createEnginePlumeMaterial(specs.plumeColorCore, specs.plumeColorOuter, plumeMaterials.length);
    plumeMaterials.push(pMat);
    const plume = new THREE.Mesh(plumeGeo, pMat);
    plume.position.z = bellExit;
    plume.scale.setScalar(scale);
    plume.frustumCulled = false;
    plume.renderOrder = 800;
    nozzleGroup.add(plume);
    root.add(nozzleGroup);
  }
  const engineLight = new THREE.PointLight(new THREE.Color(specs.plumeColorOuter), 0, 0.036 * hullScale, 0);
  engineLight.position.set(0, -0.4, engineAftZ + 6.5);
  root.add(engineLight);
  if (solar) {
    const panelGeo = new THREE.BoxGeometry(5.35, 0.068, 2.35);
    for (const side of [-1, 1]) {
      fitting(graphite, side * (panelStart - 0.2), panelY, 1.52, 0.16, 0.18, 3.72);
      for (const z of [-0.12, 3.16]) {
        fitting(steel, side * (panelStart - 0.8), panelY, z, 1.8, 0.14, 0.14);
        fitting(graphite, side * (panelStart - 0.42), panelY, z, 0.25, 0.3, 0.37);
        const panel = new THREE.Mesh(panelGeo, solarMat);
        panel.position.set(side * (panelStart + 2.675), panelY, z);
        panel.rotation.z = z > 0 ? -side * 0.064 : 0;
        if (z > 0) panel.position.y -= 0.17;
        root.add(panel);
      }
    }
  } else if (config.utility === "deep_dish") {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.8, 10), titaniumMat);
    mast.position.set(0, 2.15, 2.6);
    root.add(mast);
    const dishPts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.5, 0.1),
      new THREE.Vector2(1.15, 0.35),
      new THREE.Vector2(1.65, 0.78)
    ];
    const dishGeo = new THREE.LatheGeometry(dishPts, 24);
    const dish = new THREE.Mesh(dishGeo, goldFoilMat);
    dish.position.set(0, 2.85, 2.6);
    dish.rotation.x = -0.55;
    root.add(dish);
  } else if (config.utility === "radiators") {
    for (const side of [-1, 1]) {
      const rad = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 4.6), radiatorMat);
      rad.position.set(side * (wingSpanOffset + 1.4), 1.35, 2.6);
      rad.rotation.z = side * 0.42;
      root.add(rad);
    }
  } else if (config.utility === "aux_tanks") {
    for (const side of [-1, 1]) {
      const dropTank = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 4.6, 8, 16), goldFoilMat);
      dropTank.rotation.x = Math.PI / 2;
      dropTank.position.set(side * (wingSpanOffset + 0.55), 0.65, 1.8);
      root.add(dropTank);
    }
  }
  if (fittings.length) {
    const hardware = new THREE.InstancedMesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({
      map: textures.hullPanelMap, metalness: 0.48, roughness: 0.4, envMapIntensity: 1.25
    }), fittings.length);
    fittings.forEach(({ matrix, color }, i) => {
      hardware.setMatrixAt(i, matrix);
      hardware.setColorAt(i, new THREE.Color(color));
    });
    root.add(hardware);
  }
  const gearPivots = [];
  const gearPositions = [
    [-2.2, -1.2, -3.4],
    [2.2, -1.2, -3.4],
    [-2.6, -1.2, 3.2],
    [2.6, -1.2, 3.2]
  ];
  const legLen = config.gear === "crater_legs" ? 3.4 : config.gear === "hydraulic_skids" ? 2.6 : 2.9;
  for (const [gx, gy, gz] of gearPositions) {
    const pivot = new THREE.Group();
    pivot.position.set(gx, gy, gz);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, legLen, 10), titaniumMat);
    strut.position.y = -legLen * 0.5;
    pivot.add(strut);
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, legLen * 0.45, 10), secondaryMat);
    piston.position.y = -legLen * 0.25;
    pivot.add(piston);
    if (config.gear === "hydraulic_skids") {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 2.2), secondaryMat);
      skid.position.y = -legLen;
      pivot.add(skid);
    } else {
      const padRadius = config.gear === "crater_legs" ? 0.72 : 0.48;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(padRadius * 0.65, padRadius, 0.22, 12), secondaryMat);
      pad.position.y = -legLen;
      pivot.add(pad);
    }
    root.add(pivot);
    const sideDir = new THREE.Vector3(Math.sign(gx), 0, Math.sign(gz) * 0.3).normalize();
    gearPivots.push({ group: pivot, side: sideDir, baseAngle: Math.sign(gx) * 0.34 });
  }
  const navGeo = new THREE.SphereGeometry(0.14, 8, 8);
  const portLight = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: 16726832, toneMapped: false }));
  if (solar) portLight.position.set(-panelStart - 0.14, panelY, -1.26);
  else portLight.position.set(-(wingSpanOffset + 1.2), 0.2, -1.2);
  root.add(portLight);
  const stbdLight = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: 3458905, toneMapped: false }));
  stbdLight.position.copy(portLight.position);
  stbdLight.position.x *= -1;
  root.add(stbdLight);
  const rcsCones = [];
  const rcsMat = new THREE.MeshBasicMaterial({
    color: 14216447,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  });
  const rcsGeo = new THREE.ConeGeometry(0.24, 1.8, 8, 1, true);
  rcsGeo.translate(0, 0.9, 0);
  const rcsDefs = [
    { pos: [0, 1.2, -5.2], rot: [0, 0, 0], axis: "pitch-" },
    { pos: [0, -1.2, -5.2], rot: [Math.PI, 0, 0], axis: "pitch+" },
    { pos: [1.6, 0, -5], rot: [0, 0, -Math.PI / 2], axis: "yaw+" },
    { pos: [-1.6, 0, -5], rot: [0, 0, Math.PI / 2], axis: "yaw-" },
    { pos: [wingSpanOffset + 1.5, 0.4, 1], rot: [0, 0, 0], axis: "roll-" },
    { pos: [-(wingSpanOffset + 1.5), 0.4, 1], rot: [0, 0, 0], axis: "roll+" }
  ];
  for (const r of rcsDefs) {
    const m = new THREE.Mesh(rcsGeo, rcsMat);
    m.position.set(...r.pos);
    m.rotation.set(...r.rot);
    m.visible = false;
    root.add(m);
    rcsCones.push({ mesh: m, axis: r.axis });
  }
  const entryPlasmaMaterial = createEntryPlasmaMaterial();
  const plasmaGeo = new THREE.SphereGeometry(4.8, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.62);
  plasmaGeo.rotateX(-Math.PI / 2);
  plasmaGeo.scale(1.38, 0.62, 1.78);
  const plasmaMesh = new THREE.Mesh(plasmaGeo, entryPlasmaMaterial);
  plasmaMesh.position.set(0, -0.15, -1.2);
  plasmaMesh.renderOrder = 801;
  root.add(plasmaMesh);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext("2d");
  const grad = sctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, "rgba(0,0,0,0.68)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.32)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const contactShadow = new THREE.Mesh(
    new THREE.CircleGeometry(7.5, 24),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = -4.2;
  root.add(contactShadow);
  root.traverse((obj) => {
    const m = obj;
    if (m.isMesh && !m.material.transparent) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  const gearFootOffsetKm = (1.2 + legLen) * shipScaleKm;
  return {
    root,
    plumeMaterials,
    engineAftZ,
    nozzleOffsets: nozzleOffsets.map(([x, y, z]) => [x, y, z + bellExit]),
    throatMaterials,
    entryPlasmaMaterial,
    gearPivots,
    rcsCones,
    engineLight,
    contactShadow,
    shipScaleKm,
    hullScale,
    gearFootOffsetKm,
    dispose: () => {
      shadowTex.dispose();
      root.traverse((obj) => {
        if (obj.isInstancedMesh) obj.dispose();
        if (obj.geometry) obj.geometry.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
    }
  };
}
export {
  buildCustomShip
};
