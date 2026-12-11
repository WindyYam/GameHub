import * as THREE from "three";
import { FINISH_PALETTES, computeShipSpecs } from "./orbitalMechanics.js";
import { createEnginePlumeMaterial, createEntryPlasmaMaterial } from "./shaders.js";
function buildCustomShip(config, textures) {
  const root = new THREE.Group();
  const shipScaleKm = 1e-3;
  root.scale.setScalar(shipScaleKm);
  const finish = FINISH_PALETTES[config.finish];
  const specs = computeShipSpecs(config);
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
  const titaniumNozzleMat = new THREE.MeshPhysicalMaterial({
    color: 3488840,
    metalness: 0.88,
    roughness: 0.32,
    anisotropy: 0.75,
    clearcoat: 0.18,
    clearcoatRoughness: 0.35,
    envMapIntensity: 0.95
  });
  const goldFoilMat = new THREE.MeshPhysicalMaterial({
    color: 13933618,
    metalness: 0.92,
    roughness: 0.22,
    bumpMap: textures.goldFoilBump,
    bumpScale: 0.075,
    clearcoat: 0.3,
    envMapIntensity: 1.05
  });
  const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
    color: 726306,
    metalness: 0.22,
    roughness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    reflectivity: 1,
    emissive: new THREE.Color(596524),
    emissiveIntensity: 0.28,
    envMapIntensity: 1.45
  });
  const solarMat = new THREE.MeshPhysicalMaterial({
    color: 16777215,
    map: textures.solarCellMap,
    metalness: 0.48,
    roughness: 0.16,
    clearcoat: 0.85,
    envMapIntensity: 0.95
  });
  const radiatorMat = new THREE.MeshStandardMaterial({
    color: 3483172,
    metalness: 0.55,
    roughness: 0.44,
    emissive: new THREE.Color(14239766),
    emissiveIntensity: 0.32,
    envMapIntensity: 0.65
  });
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
    const fuselage = new THREE.Mesh(fuselageGeo, primaryMat);
    fuselage.castShadow = true;
    fuselage.receiveShadow = true;
    root.add(fuselage);
    const nosePts = [
      new THREE.Vector2(0.01, 5.2),
      new THREE.Vector2(0.42, 4.6),
      new THREE.Vector2(1.08, 3),
      new THREE.Vector2(1.58, 1.2),
      new THREE.Vector2(1.85, 0)
    ];
    const noseGeo = new THREE.LatheGeometry(nosePts, 20);
    noseGeo.rotateX(-Math.PI / 2);
    noseGeo.scale(1.12, 0.72, 1);
    const nose = new THREE.Mesh(noseGeo, primaryMat);
    nose.position.set(0, 0.02, -5.65);
    nose.castShadow = true;
    root.add(nose);
    const shieldGeo = new THREE.BoxGeometry(4.2, 0.28, 12.2);
    const shield = new THREE.Mesh(shieldGeo, heatshieldMat);
    shield.position.set(0, -1.25, -0.4);
    root.add(shield);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 7.6), secondaryMat);
    spine.position.set(0, 1.52, 0.8);
    root.add(spine);
    const dockingRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.12, 12, 24), titaniumNozzleMat);
    dockingRing.rotation.x = Math.PI / 2;
    dockingRing.position.set(0, 1.82, 0.4);
    root.add(dockingRing);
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
    const shield = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.25, 10.6), heatshieldMat);
    shield.position.set(0, -1.92, -1);
    root.add(shield);
  } else {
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
    const heavyShield = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.45, 0.35, 8), heatshieldMat);
    heavyShield.position.set(0, -2.65, 0.2);
    root.add(heavyShield);
  }
  const canopyGroup = new THREE.Group();
  const canopyZ = config.hull === "vanguard" ? -4.3 : config.hull === "meridian" ? -6.1 : -5.4;
  const canopyY = config.hull === "atlas" ? 1.55 : 1.02;
  canopyGroup.position.set(0, canopyY, canopyZ);
  const canopyGeo = new THREE.SphereGeometry(1.18, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
  canopyGeo.scale(1.05, 0.62, 1.95);
  const canopyMesh = new THREE.Mesh(canopyGeo, cockpitGlassMat);
  canopyGroup.add(canopyMesh);
  const canopyFrame = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.08, 8, 20, Math.PI), secondaryMat);
  canopyFrame.scale.set(1.05, 0.65, 1);
  canopyFrame.position.set(0, 0.02, 0.3);
  canopyGroup.add(canopyFrame);
  const noseStripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 3.2), accentMat);
  noseStripe.position.set(0, -0.18, -2.1);
  canopyGroup.add(noseStripe);
  root.add(canopyGroup);
  const wingSpanOffset = config.hull === "atlas" ? 3.8 : config.hull === "meridian" ? 2.3 : 2.05;
  if (config.wings === "delta") {
    const wingSpan = 5.4;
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
    for (const side of [-1, 1]) {
      const rootX = side * (wingSpanOffset - 0.35);
      const wing = new THREE.Mesh(wingGeo, primaryMat);
      wing.scale.x = side;
      wing.position.set(rootX, -0.32, 0.35);
      wing.castShadow = true;
      root.add(wing);
      const tipX = rootX + side * (wingSpan - 0.08);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.15, 2.35), secondaryMat);
      fin.position.set(tipX + side * 0.2, 0.62, 3.15);
      fin.rotation.z = side * -0.22;
      root.add(fin);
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
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(wingGeo, primaryMat);
      wing.scale.x = side;
      wing.position.set(side * (wingSpanOffset - 0.25), -0.15, 0.6);
      root.add(wing);
      const canard = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.9), accentMat);
      canard.position.set(side * (wingSpanOffset + 0.5), 0.1, -4.1);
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
  const nozzlePoints = [
    new THREE.Vector2(0.34, 0),
    new THREE.Vector2(0.28, 0.35),
    new THREE.Vector2(0.62, 1.15),
    new THREE.Vector2(0.88, 2.15),
    new THREE.Vector2(0.84, 2.15),
    new THREE.Vector2(0.56, 1.15)
  ];
  const bellGeo = new THREE.LatheGeometry(nozzlePoints, 24);
  bellGeo.rotateX(Math.PI / 2);
  const engineAftZ = config.hull === "meridian" ? 6.4 : 5.4;
  const nozzleOffsets = config.engine === "methalox" ? [
    [0, 0.35, engineAftZ],
    [-1.25, -0.45, engineAftZ],
    [1.25, -0.45, engineAftZ]
  ] : config.engine === "nerva" ? [[0, 0, engineAftZ + 0.5]] : [
    [-1.35, 0, engineAftZ],
    [1.35, 0, engineAftZ]
  ];
  const plumeGeo = new THREE.CylinderGeometry(0.42, 1.15, 16, 18, 1, true);
  plumeGeo.translate(0, -8, 0);
  for (const [nx, ny, nz] of nozzleOffsets) {
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(nx, ny, nz);
    const scale = config.engine === "nerva" ? 1.45 : config.engine === "vasimr" ? 1.05 : 0.92;
    const bell = new THREE.Mesh(bellGeo, titaniumNozzleMat);
    bell.scale.setScalar(scale);
    bell.castShadow = true;
    bell.receiveShadow = true;
    nozzleGroup.add(bell);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.68 * scale, 0.09, 8, 20), goldFoilMat);
    collar.position.z = 1 * scale;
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
    const pMat = createEnginePlumeMaterial(specs.plumeColorCore, specs.plumeColorOuter);
    plumeMaterials.push(pMat);
    const plume = new THREE.Mesh(plumeGeo, pMat);
    plume.rotation.x = Math.PI / 2;
    plume.position.z = 1.9 * scale;
    plume.scale.set(scale, scale, scale);
    plume.renderOrder = 800;
    nozzleGroup.add(plume);
    root.add(nozzleGroup);
  }
  const engineLight = new THREE.PointLight(new THREE.Color(specs.plumeColorOuter), 0, 0.036, 0);
  engineLight.position.set(0, -0.4, engineAftZ + 6.5);
  root.add(engineLight);
  if (config.utility === "solar_wings") {
    for (const side of [-1, 1]) {
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8), titaniumNozzleMat);
      boom.rotation.z = Math.PI / 2;
      boom.position.set(side * (wingSpanOffset + 2.4), 0.72, 1.4);
      root.add(boom);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.08, 2.2), solarMat);
      panel.position.set(side * (wingSpanOffset + 2.8), 0.72, 1.4);
      root.add(panel);
    }
  } else if (config.utility === "deep_dish") {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.8, 10), titaniumNozzleMat);
    mast.position.set(0, 2.15, 2.1);
    root.add(mast);
    const dishPts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.5, 0.1),
      new THREE.Vector2(1.15, 0.35),
      new THREE.Vector2(1.65, 0.78)
    ];
    const dishGeo = new THREE.LatheGeometry(dishPts, 24);
    const dish = new THREE.Mesh(dishGeo, goldFoilMat);
    dish.position.set(0, 2.85, 2.1);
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
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, legLen, 10), titaniumNozzleMat);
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
  portLight.position.set(-(wingSpanOffset + 1.2), 0.2, -1.2);
  root.add(portLight);
  const stbdLight = new THREE.Mesh(navGeo, new THREE.MeshBasicMaterial({ color: 3458905, toneMapped: false }));
  stbdLight.position.set(wingSpanOffset + 1.2, 0.2, -1.2);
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
    if (m.isMesh && m !== contactShadow && m !== plasmaMesh && !rcsCones.some((r) => r.mesh === m)) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
  const gearFootOffsetKm = (1.2 + legLen) * shipScaleKm;
  return {
    root,
    plumeMaterials,
    throatMaterials,
    entryPlasmaMaterial,
    gearPivots,
    rcsCones,
    engineLight,
    contactShadow,
    shipScaleKm,
    gearFootOffsetKm,
    dispose: () => {
      shadowTex.dispose();
      root.traverse((obj) => {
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
