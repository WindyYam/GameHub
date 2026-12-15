import * as THREE from "three";
import { applyImpressionistShading } from "./painterlyShaders.js";
import { groundHeightAt, jeanPosition } from "./hillsideTerrain.js";
function createDetailPainter(geometry) {
  return (parent, material, x, y, z, rx, ry, rz, tilt = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(rx, ry, rz);
    mesh.rotation.z = tilt;
    parent.add(mesh);
    return mesh;
  };
}
function createSculptedHeadGeometry(isChild = false) {
  const geo = isChild ? new THREE.SphereGeometry(0.137, 72, 56) : new THREE.SphereGeometry(1, 112, 96);
  geo.rotateY(-Math.PI * 0.5);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const r = Math.hypot(x, y, z) || 1e-3;
    const nx = x / r;
    const ny = y / r;
    const nz = z / r;
    if (!isChild) {
      // Carry the chin forward as the jaw narrows, rather than tapering to the neck.
      const jaw = Math.max(0, -ny);
      x = nx * (0.109 - 0.018 * THREE.MathUtils.smoothstep(jaw, 0.12, 0.94));
      const nape = THREE.MathUtils.smoothstep(-nz, 0, 0.78);
      y = ny * 0.149 + 0.024 * jaw ** 3 + 0.046 * jaw * nape;
      z = nz * 0.127 + 0.048 * jaw ** 3;
      if (nz > 0) {
        const front = THREE.MathUtils.smoothstep(nz, 0, 0.45);
        const feature = (cx, cy, width, height) =>
          Math.exp(-(((Math.abs(nx) - cx) / width) ** 2 + ((ny - cy) / height) ** 2));
        const brow = 0.005 * feature(0.36, 0.19, 0.32, 0.095);
        const eyes = -0.006 * feature(0.34, 0.035, 0.23, 0.11);
        const cheek = 0.008 * feature(0.48, -0.16, 0.31, 0.22);
        const nose = 0.011 * feature(0, -0.05, 0.102, 0.24) + 0.014 * feature(0, -0.176, 0.14, 0.093);
        const lips = 0.011 * feature(0, -0.39, 0.28, 0.14);
        const chin = 0.007 * feature(0, -0.76, 0.36, 0.19);
        z += front * (brow + eyes + cheek + nose + lips + chin);
      }
      pos.setXYZ(i, x, y, z);
      continue;
    }
    x *= 0.92;
    y *= 1.03;
    z *= 0.96;
    if (ny < 0) {
      const jawT = Math.min(1, -ny / 0.85);
      const taper = 1 - jawT * 0.12;
      x *= taper;
      if (nz > 0.25 && ny < -0.45 && ny > -0.92) {
        z += Math.exp(-Math.pow((ny + 0.72) / 0.21, 2)) * Math.exp(-nx * nx * 6) * 0.013;
      }
    }
    if (nz < -0.15) {
      z -= Math.exp(-Math.pow((ny - 0.15) / 0.5, 2)) * 0.012;
    }
    if (nz > 0.2) {
      const leftEyeDist = Math.hypot(nx + 0.3, ny - 0.06);
      const rightEyeDist = Math.hypot(nx - 0.3, ny - 0.06);
      const socket = Math.exp(-leftEyeDist * leftEyeDist * 26) + Math.exp(-rightEyeDist * rightEyeDist * 26);
      z -= socket * 4e-3;
      const brow = Math.exp(-Math.pow((ny - 0.22) / 0.09, 2)) * Math.exp(-nx * nx * 2.8);
      z += brow * 7e-3;
      const noseX = Math.exp(-nx * nx * 42);
      const noseProfile = Math.exp(-Math.pow((ny + 0.08) / 0.18, 2)) * 0.016 + Math.exp(-Math.pow((ny + 0.19) / 0.075, 2)) * 8e-3;
      z += noseX * noseProfile;
      const cheekL = Math.exp(-Math.pow((nx + 0.42) / 0.22, 2) - Math.pow((ny + 0.14) / 0.18, 2));
      const cheekR = Math.exp(-Math.pow((nx - 0.42) / 0.22, 2) - Math.pow((ny + 0.14) / 0.18, 2));
      z += (cheekL + cheekR) * 0.011;
      const lips = Math.exp(-nx * nx * 16) * Math.exp(-Math.pow((ny + 0.38) / 0.08, 2));
      z += lips * 9e-3;
    }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}
function createVictorianSkirtGeometry(layer) {
  const apron = layer === "apron";
  const flounce = layer === "flounce";
  const segR = 192;
  const segH = flounce ? 24 : 72;
  const height = 1.44;
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const linen = new THREE.Color("#fffdf7");
  const foldBlue = new THREE.Color("#6782af");
  const shade = new THREE.Color();
  for (let iy = 0; iy <= segH; iy++) {
    const t = iy / segH;
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const rearDir = Math.max(0, cosT * 0.84 - sinT * 0.54);
      const apronEdge = 0.535 + cosT * 0.19 + Math.sin(theta * 3) * 0.045;
      const flounceTop = 0.205 + 0.035 * Math.sin(theta * 2 - 0.4);
      const skirtStart = flounceTop - 0.044;
      const v = flounce ? t * flounceTop : THREE.MathUtils.lerp(apron ? apronEdge : skirtStart, 1, t);
      const y = v * height;
      const waistToHem = Math.pow(1 - v, 0.84);
      const baseR = THREE.MathUtils.lerp(0.172, 0.545, waistToHem);
      const bustleSwelling = Math.exp(-Math.pow((v - 0.7) / 0.24, 2)) * rearDir * 0.135;
      const frontLeftDir = Math.max(0, -cosT * 0.82 + sinT * 0.56);
      const trainSweep = Math.pow(1 - v, 1.45) * Math.pow(frontLeftDir, 1.15) * 0.255;
      const diagPhase = theta - waistToHem * 0.86 + 0.11 * Math.sin(3 * theta + v * 5);
      const pleat = Math.sin(diagPhase * 8 + 0.4 * Math.sin(theta * 5));
      const crease = Math.pow(0.5 - pleat * 0.5, 4);
      const fine = Math.sin(diagPhase * 19 - 2.7 * v);
      const primaryFolds = (0.034 * pleat - 0.029 * crease + 0.014 * fine + Math.cos(diagPhase * 12 - v * 2.5) * 0.023) * (0.18 + waistToHem * 0.9);
      const hemWave = (1 - v) * (1 - v) * Math.sin(theta * 6 + 0.7) * 0.04;
      const swag = Math.sin(19 * t + 1.6 * cosT + 0.72 * Math.sin(3 * theta - 4 * t));
      const flute = Math.sin(theta * 38 + Math.sin(7 * theta) + 1.6 * t);
      let overlay = 0;
      let shadeWeight = (1 - pleat) * 0.13 + crease * 0.36 + (1 - fine) * 0.055;
      if (apron) {
        overlay = 0.029 + (1 - t) * (0.059 + swag * 0.045 + flute * 6e-3);
        shadeWeight = 0.17 * (1 - swag) + 0.38 * (1 - t) * Math.pow((1 - swag) / 2, 4) + crease * 0.16;
      } else if (flounce) {
        overlay = 0.027 + (1 - t) * 0.047 + flute * 0.024 + 0.01 * Math.sin(17 * t);
        shadeWeight += 0.14 * (1 - flute) + t * 0.18;
      } else {
        shadeWeight += 0.44 * Math.exp(-Math.abs(v - apronEdge) * 18) + 0.33 * Math.exp(-Math.abs(v - flounceTop) * 29);
      }
      const piping = t < 0.15 ? Math.sin(t * Math.PI * 40) * 6e-3 : 0;
      const r = baseR + overlay + bustleSwelling + trainSweep + primaryFolds + piping;
      const shiftX = (1 - v) * -0.09 + bustleSwelling * 0.14;
      const shiftZ = (1 - v) * 0.1 - bustleSwelling * 0.08;
      const scallop = flounce || apron ? Math.cos(38 * theta) * 8e-3 * (1 - t) ** 4 : 0;
      positions.push(cosT * r + shiftX, y + hemWave + scallop, sinT * r * 0.85 + shiftZ);
      uvs.push(u, apron || flounce ? t : v);
      shade.copy(linen).lerp(foldBlue, Math.min(0.88, shadeWeight));
      colors.push(shade.r, shade.g, shade.b);
    }
  }
  const stride = segR + 1;
  for (let iy = 0; iy < segH; iy++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = iy * stride + ir;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createTailoredBodiceGeometry() {
  const segR = 36;
  const segH = 24;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iy = 0; iy <= segH; iy++) {
    const v = iy / segH;
    const y = THREE.MathUtils.lerp(-0.1, 0.62, v);
    let rx;
    let rz;
    if (v < 0.22) {
      const t = v / 0.22;
      rx = THREE.MathUtils.lerp(0.29, 0.155, t);
      rz = THREE.MathUtils.lerp(0.285, 0.135, t);
    } else if (v < 0.68) {
      const t = (v - 0.22) / 0.46;
      rx = THREE.MathUtils.lerp(0.155, 0.215, Math.sin(t * Math.PI * 0.55));
      rz = THREE.MathUtils.lerp(0.135, 0.185, Math.sin(t * Math.PI * 0.62));
    } else if (v < 0.88) {
      const t = (v - 0.68) / 0.2;
      rx = THREE.MathUtils.lerp(0.215, 0.088, t * t);
      rz = THREE.MathUtils.lerp(0.17, 0.085, t);
    } else {
      const t = (v - 0.88) / 0.12;
      rx = THREE.MathUtils.lerp(0.088, 0.072, t);
      rz = THREE.MathUtils.lerp(0.085, 0.072, t);
    }
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const bustBump = sinT > 0.1 ? Math.exp(-Math.pow((v - 0.54) / 0.16, 2)) * Math.pow(sinT, 1.4) * 0.045 : 0;
      const backHollow = sinT < -0.2 ? Math.exp(-Math.pow((v - 0.28) / 0.18, 2)) * Math.pow(-sinT, 1.5) * -0.022 : 0;
      const clothSeam = Math.sin(theta * 6 + v * 2) * 6e-3;
      positions.push(cosT * (rx + clothSeam), y, sinT * (rz + clothSeam) + bustBump + backHollow);
      uvs.push(u, 0.56 + v * 0.43);
    }
  }
  const stride = segR + 1;
  for (let iy = 0; iy < segH; iy++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = iy * stride + ir;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createTaperedSleeveGeometry(curve, radiusProfile, tubularSegs = 22, radialSegs = 14) {
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions = [];
  const uvs = [];
  const indices = [];
  const pt = new THREE.Vector3();
  const vPos = new THREE.Vector3();
  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, pt);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const baseR = radiusProfile(t);
    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const ang = u * Math.PI * 2;
      const fold = 1 + Math.sin(ang * 4 + t * 8) * 0.06;
      const r = baseR * fold;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      vPos.set(
        pt.x + r * (cosA * N.x + sinA * B.x),
        pt.y + r * (cosA * N.y + sinA * B.y),
        pt.z + r * (cosA * N.z + sinA * B.z)
      );
      positions.push(vPos.x, vPos.y, vPos.z);
      uvs.push(u, 0.94 - t * 0.38);
    }
  }
  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createCatenaryParasolGeometry(radius = 1.06, domeHeight = 0.34, ribs = 10) {
  const segsPerPanel = 5;
  const radialSegs = ribs * segsPerPanel;
  const ringSegs = 12;
  const positions = [];
  const uvs = [];
  const indices = [];
  positions.push(0, domeHeight, 0);
  uvs.push(0.5, 0.5);
  for (let r = 1; r <= ringSegs; r++) {
    const t = r / ringSegs;
    for (let s = 0; s <= radialSegs; s++) {
      const ang = s / radialSegs * Math.PI * 2;
      const panelFrac = s % segsPerPanel / segsPerPanel;
      const betweenRibs = Math.sin(panelFrac * Math.PI);
      const edgeScallop = Math.pow(t, 2.2);
      const curR = radius * t * (1 - betweenRibs * 0.068 * edgeScallop);
      const domeY = domeHeight * (1 - Math.pow(t, 1.78));
      const catenaryLift = betweenRibs * (0.018 * t * (1 - t * 0.35) + 0.042 * edgeScallop);
      positions.push(Math.cos(ang) * curR, domeY + catenaryLift, Math.sin(ang) * curR);
      uvs.push(0.5 + Math.cos(ang) * t * 0.49, 0.5 + Math.sin(ang) * t * 0.49);
    }
  }
  const stride = radialSegs + 1;
  for (let s = 0; s < radialSegs; s++) {
    indices.push(0, 1 + s + 1, 1 + s);
  }
  for (let r = 1; r < ringSegs; r++) {
    const rowA = 1 + (r - 1) * stride;
    const rowB = 1 + r * stride;
    for (let s = 0; s < radialSegs; s++) {
      indices.push(rowA + s, rowA + s + 1, rowB + s, rowA + s + 1, rowB + s + 1, rowB + s);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createChildSmockGeometry() {
  const segR = 36;
  const segH = 22;
  const height = 0.65;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iy = 0; iy <= segH; iy++) {
    const v = iy / segH;
    const y = 0.33 + v * height;
    let rx;
    let rz;
    if (v < 0.78) {
      const t = v / 0.78;
      rx = THREE.MathUtils.lerp(0.243, 0.183, t);
      rz = THREE.MathUtils.lerp(0.196, 0.131, t);
    } else {
      const t = (v - 0.78) / 0.22;
      rx = THREE.MathUtils.lerp(0.183, 0.082, t * t);
      rz = THREE.MathUtils.lerp(0.131, 0.082, t);
    }
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const folds = Math.sin(theta * 8 + v * 1.4) * 0.018 * (1 - v * 0.65);
      positions.push(Math.cos(theta) * (rx + folds), y, Math.sin(theta) * (rz + folds));
      uvs.push(u, 1 - v);
    }
  }
  const stride = segR + 1;
  for (let iy = 0; iy < segH; iy++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = iy * stride + ir;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createWovenStrawHatGeometry() {
  const segR = 36;
  const segT = 16;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let it = 0; it <= segT; it++) {
    const t = it / segT;
    let r;
    let y;
    if (t < 0.48) {
      const k = t / 0.48;
      r = Math.sin(k * Math.PI * 0.5) * 0.155;
      y = 0.06 + Math.cos(k * Math.PI * 0.5) * 0.135;
    } else {
      const k = (t - 0.48) / 0.52;
      r = 0.155 + k * 0.155;
      y = 0.06 - k * 0.09 + Math.pow(k, 2.4) * 0.032;
    }
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const ang = u * Math.PI * 2;
      const brimMask = THREE.MathUtils.smoothstep(t, 0.48, 1);
      const wave = (Math.sin(ang * 2 + 0.6) * 0.022 + Math.cos(ang * 3) * 0.011) * brimMask;
      positions.push(Math.cos(ang) * r, y + wave, Math.sin(ang) * r);
      uvs.push(u * 2, t);
    }
  }
  const stride = segR + 1;
  for (let it = 0; it < segT; it++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = it * stride + ir;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
function createPainterlyVeilRibbon(length, width, material, phaseOffset, droopBias = 0.28) {
  const segX = 16;
  const segY = 3;
  const geo = new THREE.PlaneGeometry(length, width, segX, segY);
  geo.translate(length * 0.5, 0, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp(x / length, 0, 1);
    const flare = 0.85 + Math.sin(t * Math.PI) * 0.35 - t * 0.25;
    pos.setY(i, y * flare);
  }
  pos.needsUpdate = true;
  const basePositions = new Float32Array(pos.array.length);
  basePositions.set(pos.array);
  const mesh = new THREE.Mesh(geo, material);
  return {
    mesh,
    geometry: geo,
    basePositions,
    length,
    phaseOffset,
    droopBias
  };
}
function buildCamilleMonet(textures, shared) {
  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };
  const root = new THREE.Group();
  root.name = "CamilleMonet";
  const detail = createDetailPainter(track(new THREE.SphereGeometry(1, 18, 14)));
  const camilleX = 0.62;
  const camilleZ = 0.14;
  root.position.set(camilleX, groundHeightAt(camilleX, camilleZ) - 0.03, camilleZ);
  root.rotation.y = -0.38;
  const dressSkirtMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.dressAlbedo,
        bumpMap: textures.dressFoldBump,
        vertexColors: true,
        bumpScale: 0.032,
        roughness: 0.84,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      {
        cacheKey: "camille_skirt_v2",
        windCloth: true,
        clothPinY: 1.44,
        clothAmplitude: 0.19,
        shadowChroma: 0.72,
        rimLight: 0.19
      }
    )
  );
  const bodiceMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.dressAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 8e-3,
        color: new THREE.Color("#f7f2e3"),
        roughness: 0.78,
        metalness: 0
      }),
      shared,
      {
        cacheKey: "camille_bodice_v2",
        shadowChroma: 0.58,
        rimLight: 0.18
      }
    )
  );
  const portraitMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.camillePortraitAlbedo,
        emissiveMap: textures.camillePortraitAlbedo,
        emissive: 16768959,
        emissiveIntensity: 0.17,
        roughness: 0.86,
        metalness: 0
      }),
      shared,
      {
        cacheKey: "camille_portrait_v2",
        shadowChroma: 0.32,
        rimLight: 0.058
      }
    )
  );
  const skinHandMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#d6a88c"),
        roughness: 0.66,
        metalness: 0
      }),
      shared,
      { cacheKey: "camille_hands_v2", shadowChroma: 0.38 }
    )
  );
  const hairMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#3c2f29"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.04,
        roughness: 0.88,
        metalness: 0
      }),
      shared,
      { cacheKey: "camille_hair_v2", shadowChroma: 0.35 }
    )
  );
  const hairWispMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#47372f"),
      alphaMap: textures.veilBrushAlpha,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      roughness: 0.85,
      side: THREE.DoubleSide
    })
  );
  const scarfMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#344c5f"),
        alphaMap: textures.veilBrushAlpha,
        transparent: true,
        opacity: 0.92,
        roughness: 0.74,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      { cacheKey: "camille_scarf_v2", shadowChroma: 0.45 }
    )
  );
  const veilMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f7f2e4"),
        alphaMap: textures.veilBrushAlpha,
        transparent: true,
        opacity: 0.63,
        depthWrite: false,
        roughness: 0.56,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      {
        cacheKey: "camille_veil_v2",
        translucency: 0.17,
        translucencyColor: new THREE.Color("#fff7de"),
        shadowChroma: 0.5
      }
    )
  );
  const parasolUnderMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.parasolUnderAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.032,
        roughness: 0.62,
        metalness: 0,
        side: THREE.BackSide
      }),
      shared,
      {
        cacheKey: "parasol_under_v2",
        translucency: 0.39,
        translucencyColor: new THREE.Color("#6d9d37"),
        shadowChroma: 0.25,
        rimLight: 0.11
      }
    )
  );
  const parasolOuterMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.parasolOuterAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.028,
        roughness: 0.76,
        metalness: 0,
        side: THREE.FrontSide
      }),
      shared,
      {
        cacheKey: "parasol_outer_v2",
        translucency: 0.22,
        translucencyColor: new THREE.Color("#9ec768"),
        shadowChroma: 0.48,
        rimLight: 0.35
      }
    )
  );
  const woodShaftMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#5a3f28"),
      roughness: 0.44,
      metalness: 0.06
    })
  );
  const brassMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#cca75a"),
      roughness: 0.24,
      metalness: 0.84
    })
  );
  const ribWoodMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#203821"),
      roughness: 0.46,
      metalness: 0.28
    })
  );
  const skirtDepth = track(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
  skirtDepth.onBeforeCompile = dressSkirtMat.onBeforeCompile;
  for (const layer of ["skirt", "apron", "flounce"]) {
    const mesh = new THREE.Mesh(track(createVictorianSkirtGeometry(layer)), dressSkirtMat);
    mesh.name = layer;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = skirtDepth;
    root.add(mesh);
  }
  const upperBody = new THREE.Group();
  upperBody.position.set(0, 1.42, 0);
  const torsoTurn = -0.89;
  const backLean = -0.1;
  upperBody.rotation.set(0, torsoTurn, backLean, "XZY");
  root.add(upperBody);
  const bodiceGeo = track(createTailoredBodiceGeometry());
  const bodiceMesh = new THREE.Mesh(bodiceGeo, bodiceMat);
  bodiceMesh.castShadow = true;
  bodiceMesh.receiveShadow = true;
  upperBody.add(bodiceMesh);
  const laceMat = track(new THREE.MeshStandardMaterial({ color: "#fff5df", roughness: 0.89 }));
  const sashMat = track(new THREE.MeshStandardMaterial({ color: "#7897ac", roughness: 0.64 }));
  detail(upperBody, sashMat, 0, 0.04, 0, 0.204, 0.066, 0.194);
  detail(upperBody, laceMat, 0, 0.083, 0, 0.176, 9e-3, 0.153);
  for (let i = 0; i < 5; i++) {
    const y = 0.17 + 0.069 * i;
    detail(upperBody, brassMat, 0, y, 0.215 - 1.72 * (y - 0.309) ** 2, 0.012, 0.012, 0.01);
  }
  const neckGeo = track(new THREE.CylinderGeometry(0.049, 0.06, 0.14, 24));
  const neckMesh = new THREE.Mesh(neckGeo, skinHandMat);
  neckMesh.position.set(0, 0.65, 0.028);
  neckMesh.rotation.x = 0.19;
  upperBody.add(neckMesh);
  const collarGeo = track(new THREE.TorusGeometry(0.078, 0.026, 10, 22));
  const collarMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#344c5f"),
        roughness: 0.78
      }),
      shared,
      { cacheKey: "camille_collar_v2" }
    )
  );
  const collarMesh = new THREE.Mesh(collarGeo, collarMat);
  collarMesh.rotation.x = Math.PI * 0.46;
  collarMesh.position.set(0, 0.574, 0.016);
  upperBody.add(collarMesh);
  detail(upperBody, laceMat, 0, 0.608, 0.014, 0.091, 0.023, 0.087);
  for (const side of [-1, 1]) {
    detail(upperBody, collarMat, side * 0.049, 0.544, 0.106, 0.061, 0.028, 0.029, side * 0.32);
    detail(upperBody, collarMat, side * 0.026, 0.504, 0.133, 0.022, 0.055, 0.018, side * 0.45);
  }
  detail(upperBody, brassMat, 0, 0.542, 0.139, 0.023, 0.026, 0.012);
  detail(upperBody, laceMat, 0, 0.542, 0.148, 0.015, 0.018, 9e-3);
  const headGroup = new THREE.Group();
  headGroup.position.set(-0.008, 0.759, 0.055);
  headGroup.rotation.set(0.19, 0.84, 0.16, "YXZ");
  upperBody.add(headGroup);
  const headGeo = track(createSculptedHeadGeometry(false));
  const headMesh = new THREE.Mesh(headGeo, portraitMat);
  headMesh.castShadow = true;
  headGroup.add(headMesh);
  detail(headGroup, hairMat, 0, 0.029, -0.039, 0.116, 0.129, 0.114);
  detail(headGroup, hairMat, 0, -0.009, -0.135, 0.087, 0.075, 0.069);
  for (const side of [-1, 1]) {
    detail(headGroup, skinHandMat, side * 0.105, -0.014, 0, 0.015, 0.031, 0.018);
    detail(headGroup, laceMat, side * 0.11, -0.048, 0.008, 0.008, 0.012, 0.008);
    const sweep = detail(headGroup, hairMat, side * 0.05 - 0.009, 0.095, 0.066, side > 0 ? 0.088 : 0.073, 0.046, 0.051, -side * 0.34);
    sweep.rotation.y = side * 0.48;
    detail(headGroup, hairMat, side * 0.094, 0.049, 0.022, 0.03, 0.063, 0.056, side * 0.32);
    detail(headGroup, hairMat, side * 0.098, 0.031, 0.057, 0.011, 0.042, 0.014, side * 0.26);
  }
  const bonnetGeo = track(createWovenStrawHatGeometry());
  bonnetGeo.scale(0.76, 0.57, 0.72);
  const bonnetMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#dbd4c3"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.03,
        roughness: 0.8,
        side: THREE.DoubleSide
      }),
      shared,
      { cacheKey: "camille_bonnet_v2", shadowChroma: 0.52 }
    )
  );
  const bonnetMesh = new THREE.Mesh(bonnetGeo, bonnetMat);
  bonnetMesh.position.set(9e-3, 0.113, -6e-3);
  bonnetMesh.rotation.set(-0.09, 0.1, -0.09);
  bonnetMesh.castShadow = true;
  headGroup.add(bonnetMesh);
  detail(bonnetMesh, collarMat, 0, 0.049, 0, 0.123, 0.026, 0.116);
  for (let i = 0; i < 5; i++) {
    detail(
      bonnetMesh,
      i % 2 ? laceMat : sashMat,
      0.096 + Math.sin(i * 2.5) * 0.031,
      0.064 + i * 6e-3,
      -0.054 + Math.cos(i * 2.5) * 0.035,
      0.026,
      0.018,
      0.033,
      i
    );
  }
  const veils = [];
  const mainVeil = createPainterlyVeilRibbon(0.81, 0.225, veilMat, 0, 0.24);
  mainVeil.mesh.position.set(0.07, 0.84, -0.02);
  upperBody.add(mainVeil.mesh);
  disposables.push(mainVeil.geometry);
  veils.push(mainVeil);
  const upperVeil = createPainterlyVeilRibbon(0.66, 0.135, veilMat, 1.7, 0.16);
  upperVeil.mesh.position.set(0.06, 0.9, -0.05);
  upperBody.add(upperVeil.mesh);
  disposables.push(upperVeil.geometry);
  veils.push(upperVeil);
  const lowerVeil = createPainterlyVeilRibbon(0.54, 0.17, veilMat, 3.1, 0.36);
  lowerVeil.mesh.position.set(0.07, 0.78, -0.04);
  upperBody.add(lowerVeil.mesh);
  disposables.push(lowerVeil.geometry);
  veils.push(lowerVeil);
  const hairStream = createPainterlyVeilRibbon(0.46, 0.16, hairWispMat, 0.9, 0.22);
  hairStream.mesh.position.set(0.07, 0.83, -0.03);
  upperBody.add(hairStream.mesh);
  disposables.push(hairStream.geometry);
  veils.push(hairStream);
  const darkScarfTail = createPainterlyVeilRibbon(0.39, 0.078, scarfMat, 4.2, 0.34);
  darkScarfTail.mesh.position.set(0.04, 0.59, -0.02);
  upperBody.add(darkScarfTail.mesh);
  disposables.push(darkScarfTail.geometry);
  veils.push(darkScarfTail);
  const parasolPivot = new THREE.Group();
  parasolPivot.name = "ParasolPivot";
  parasolPivot.position.set(0.084, 0.176, 0.375);
  const basePitch = -0.3;
  const baseRoll = 0.375;
  const gripYaw = -root.rotation.y - torsoTurn;
  parasolPivot.rotation.set(basePitch, gripYaw, baseRoll, "YXZ");
  upperBody.add(parasolPivot);
  const gloveMat = track(new THREE.MeshStandardMaterial({ color: "#ebcfac", roughness: 0.82 }));
  const hands = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (const side of [-1, 1]) {
    // The near arm crosses the waist; the far hand steadies the shaft above it.
    const near = side === 1;
    const hold = new THREE.Vector3(0, -side * 0.074, 0);
    const wrist = near ? new THREE.Vector3(0.072, -0.039, 0.018) : new THREE.Vector3(0.044, -0.03, -0.064);
    wrist.add(hold).applyQuaternion(parasolPivot.quaternion).add(parasolPivot.position);
    const shoulder = new THREE.Vector3(side * 0.17, 0.463, -0.02);
    const curve = new THREE.CatmullRomCurve3(near ? [
      shoulder,
      new THREE.Vector3(0.222, 0.393, -0.016),
      new THREE.Vector3(0.251, 0.234, 0.003),
      new THREE.Vector3(0.253, 0.149, 0.041),
      new THREE.Vector3(0.231, 0.111, 0.133),
      wrist
    ] : [
      shoulder,
      new THREE.Vector3(-0.205, 0.361, 0.009),
      new THREE.Vector3(-0.206, 0.164, 0.061),
      new THREE.Vector3(-0.159, 0.154, 0.16),
      wrist
    ]);
    const sleeveGeo = track(createTaperedSleeveGeometry(curve, (t) => {
      return 0.079 - 0.041 * t + 0.006 * Math.sin(t * Math.PI * 2) ** 2;
    }));
    const sleeve = new THREE.Mesh(sleeveGeo, bodiceMat);
    sleeve.castShadow = true;
    upperBody.add(sleeve);
    detail(upperBody, bodiceMat, shoulder.x, shoulder.y, shoulder.z, 0.092, 0.087, 0.093);
    const cuff = detail(upperBody, laceMat, wrist.x, wrist.y, wrist.z, 0.048, 0.027, 0.048);
    cuff.quaternion.setFromUnitVectors(up, curve.getTangentAt(1));
    const palm = detail(upperBody, gloveMat, 0, 0, 0, 0.033, 1, 0.033);
    hands.push({ wrist, hold, palm });
    for (let i = 0; i < 4; i++) {
      detail(
        parasolPivot,
        gloveMat,
        0,
        hold.y + (i - 1.5) * 0.016,
        side * 0.014,
        0.034 - i * 15e-4,
        0.01,
        0.017,
        0.08
      );
    }
    detail(parasolPivot, gloveMat, 0.006, hold.y + 0.012, -side * 0.018, 0.015, 0.033, 0.015, -0.82);
  }
  const reach = new THREE.Vector3();
  const alignHands = () => {
    for (const { wrist, hold, palm } of hands) {
      reach.copy(hold).applyQuaternion(parasolPivot.quaternion).add(parasolPivot.position).sub(wrist);
      palm.position.copy(wrist).addScaledVector(reach, 0.5);
      palm.scale.y = reach.length() * 0.5 + 0.018;
      palm.quaternion.setFromUnitVectors(up, reach.normalize());
    }
  };
  alignHands();
  const shaftGeo = track(new THREE.CylinderGeometry(8e-3, 0.011, 1.4, 12));
  const shaftMesh = new THREE.Mesh(shaftGeo, woodShaftMat);
  shaftMesh.position.y = 0.58;
  shaftMesh.castShadow = true;
  parasolPivot.add(shaftMesh);
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.115, 0),
    new THREE.Vector3(0, -0.148, 0.008),
    new THREE.Vector3(0.028, -0.17, 0.016),
    new THREE.Vector3(0.054, -0.144, 0.014)
  ]);
  const handleGeo = track(new THREE.TubeGeometry(handleCurve, 14, 0.011, 10, false));
  parasolPivot.add(new THREE.Mesh(handleGeo, woodShaftMat));
  const ferruleGeo = track(new THREE.ConeGeometry(0.014, 0.095, 12));
  const ferruleMesh = new THREE.Mesh(ferruleGeo, brassMat);
  ferruleMesh.position.y = 1.31;
  parasolPivot.add(ferruleMesh);
  const runnerGeo = track(new THREE.CylinderGeometry(0.024, 0.024, 0.068, 14));
  const runnerMesh = new THREE.Mesh(runnerGeo, brassMat);
  runnerMesh.position.y = 0.92;
  parasolPivot.add(runnerMesh);
  const parasolCanopyGroup = new THREE.Group();
  parasolCanopyGroup.position.y = 0.99;
  parasolPivot.add(parasolCanopyGroup);
  const canopyRadius = 0.68;
  const domeHeight = 0.28;
  const canopyGeo = track(createCatenaryParasolGeometry(canopyRadius, domeHeight, 10));
  const canopyOuter = new THREE.Mesh(canopyGeo, parasolOuterMat);
  canopyOuter.castShadow = true;
  canopyOuter.receiveShadow = true;
  const canopyUnder = new THREE.Mesh(canopyGeo, parasolUnderMat);
  parasolCanopyGroup.add(canopyOuter, canopyUnder);
  const ribPath = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return new THREE.Vector3(canopyRadius * t, domeHeight * (1 - t ** 1.78) - 5e-3, 0);
  }));
  const ribGeo = track(new THREE.TubeGeometry(ribPath, 18, 5e-3, 6));
  const strutGeo = track(new THREE.TubeGeometry(new THREE.LineCurve3(
    new THREE.Vector3(0, -0.07, 0),
    ribPath.getPoint(0.51)
  ), 1, 33e-4, 6));
  const rim = canopyGeo.attributes.position;
  const edging = Array.from({ length: 50 }, (_, i) => new THREE.Vector3().fromBufferAttribute(rim, rim.count - 51 + i));
  const piping = track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edging, true), 150, 6e-3, 6, true));
  parasolCanopyGroup.add(new THREE.Mesh(piping, ribWoodMat));
  for (let i = 0; i < 10; i++) {
    const ang = i / 10 * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, ribWoodMat);
    rib.rotation.y = -ang;
    parasolCanopyGroup.add(rib);
    detail(rib, brassMat, canopyRadius, -6e-3, 0, 0.011, 0.018, 0.011);
    const strut = new THREE.Mesh(strutGeo, brassMat);
    strut.rotation.y = -ang;
    parasolCanopyGroup.add(strut);
  }
  let curPitch = basePitch;
  let curRoll = baseRoll;
  let curBodySwayX = 0;
  let curBodySwayZ = 0;
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _localWind = new THREE.Vector3();
  const _invQuat = new THREE.Quaternion();
  const _worldQuat = new THREE.Quaternion();
  const _upAxis = new THREE.Vector3();
  const parasolTipLocal = new THREE.Vector3(0, 1.15, 0);
  const updateKinematics = (wind, dt, targetPitch, targetRoll, flutterAmp) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;
    wind.sampleWind(root.position.x, root.position.y + 2.1, root.position.z, _sample);
    const trembleX = Math.sin(t * 17.5) * 0.017 * flutterAmp + Math.cos(t * 24) * 9e-3 * flutterAmp;
    const trembleZ = Math.cos(t * 15.2) * 0.02 * flutterAmp;
    curPitch = THREE.MathUtils.damp(curPitch, basePitch + targetPitch, 9, clampedDt);
    curRoll = THREE.MathUtils.damp(curRoll, baseRoll + targetRoll, 9, clampedDt);
    parasolPivot.rotation.set(curPitch + trembleX, gripYaw, curRoll + trembleZ);
    alignHands();
    const breathe = 1 + Math.sin(t * 11.2) * 0.011 * flutterAmp;
    parasolCanopyGroup.scale.set(breathe, 1 + flutterAmp * 0.022, breathe);
    const leanTargetZ = THREE.MathUtils.clamp(-_sample.vx * 48e-4, -0.08, 0.08);
    const leanTargetX = THREE.MathUtils.clamp(_sample.vz * 44e-4, -0.07, 0.07);
    curBodySwayX = THREE.MathUtils.damp(curBodySwayX, leanTargetX, 4.5, clampedDt);
    curBodySwayZ = THREE.MathUtils.damp(curBodySwayZ, leanTargetZ, 4.5, clampedDt);
    upperBody.rotation.set(curBodySwayX, torsoTurn + Math.sin(t * 0.65) * 0.022, backLean + curBodySwayZ);
    upperBody.getWorldQuaternion(_worldQuat);
    _invQuat.copy(_worldQuat).invert();
    _localWind.set(_sample.vx, _sample.vy, _sample.vz).applyQuaternion(_invQuat);
    const wSpeed = Math.max(0.4, _localWind.length());
    const dirX = _localWind.x / wSpeed;
    const dirY = _localWind.y / wSpeed;
    const dirZ = _localWind.z / wSpeed;
    const windStrength = THREE.MathUtils.clamp(wSpeed / 8.8, 0.14, 1.45);
    const wavePhase = t * 3.2 + shared.uWindPhase.value * 0.43;
    for (let vIdx = 0; vIdx < veils.length; vIdx++) {
      const vRig = veils[vIdx];
      const posAttr = vRig.geometry.attributes.position;
      const base = vRig.basePositions;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const frac = THREE.MathUtils.clamp(bx / vRig.length, 0, 1);
        const flex = Math.pow(frac, 1.25);
        const droop = -vRig.droopBias * frac * frac * (1 - Math.min(0.9, windStrength * 0.68));
        const waveA = Math.sin(frac * 5.8 - wavePhase + vRig.phaseOffset) * 0.11 * flex * windStrength;
        const waveB = Math.cos(frac * 10.2 - wavePhase * 1.42 + vRig.phaseOffset * 1.6) * 0.045 * flex * windStrength;
        const px = dirX * bx + -dirZ * waveA;
        const twist = Math.sin(frac * 6 - wavePhase + vRig.phaseOffset) * frac;
        const py = by * Math.cos(twist) + dirY * bx * 0.42 + droop + waveB * 1.1;
        const pz = dirZ * bx + dirX * waveA + by * Math.sin(twist);
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;
      vRig.geometry.computeVertexNormals();
    }
  };
  const getParasolWorldFrame = (centerOut, axisOut) => {
    parasolPivot.updateWorldMatrix(true, false);
    centerOut.copy(parasolTipLocal).applyMatrix4(parasolPivot.matrixWorld);
    parasolPivot.getWorldQuaternion(_worldQuat);
    _upAxis.set(0, 1, 0).applyQuaternion(_worldQuat).normalize();
    axisOut.copy(_upAxis);
  };
  return {
    root,
    upperBody,
    parasolPivot,
    parasolCanopyGroup,
    parasolTipLocal,
    veils,
    updateKinematics,
    getParasolWorldFrame,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    }
  };
}
function buildJeanMonet(textures, shared) {
  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };
  const root = new THREE.Group();
  root.name = "JeanMonet";
  const { x: jeanX, z: jeanZ } = jeanPosition;
  const detail = createDetailPainter(track(new THREE.SphereGeometry(1, 16, 12)));
  root.position.set(jeanX, groundHeightAt(jeanX, jeanZ) - 0.04, jeanZ);
  root.rotation.y = 0.08;
  const smockMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.smockAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 9e-3,
        roughness: 0.86,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      {
        cacheKey: "jean_smock_v2",
        windCloth: true,
        clothPinY: 0.98,
        clothAmplitude: 0.09,
        shadowChroma: 0.58,
        rimLight: 0.22
      }
    )
  );
  const portraitMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.jeanPortraitAlbedo,
        emissiveMap: textures.jeanPortraitAlbedo,
        emissive: 16768959,
        emissiveIntensity: 0.16,
        roughness: 0.86,
        metalness: 0
      }),
      shared,
      { cacheKey: "jean_portrait_v2", shadowChroma: 0.3, rimLight: 0.06 }
    )
  );
  const hatMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.strawHatAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.042,
        roughness: 0.84,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      { cacheKey: "jean_hat_v2", shadowChroma: 0.42, rimLight: 0.24 }
    )
  );
  const ribbonMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#3b4e5a"),
      roughness: 0.72,
      metalness: 0
    })
  );
  const smockGeo = track(createChildSmockGeometry());
  const smockMesh = new THREE.Mesh(smockGeo, smockMat);
  smockMesh.castShadow = true;
  smockMesh.receiveShadow = true;
  root.add(smockMesh);
  const leftSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.139, 0.862, 0.01),
    new THREE.Vector3(-0.209, 0.708, 0.024),
    new THREE.Vector3(-0.224, 0.514, 0.114)
  ]);
  const rightSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.139, 0.862, 0.01),
    new THREE.Vector3(0.215, 0.69, 0.028),
    new THREE.Vector3(0.224, 0.514, 0.114)
  ]);
  const lSleeveGeo = track(createTaperedSleeveGeometry(leftSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));
  const rSleeveGeo = track(createTaperedSleeveGeometry(rightSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));
  const lSleeve = new THREE.Mesh(lSleeveGeo, smockMat);
  const rSleeve = new THREE.Mesh(rSleeveGeo, smockMat);
  lSleeve.castShadow = true;
  rSleeve.castShadow = true;
  root.add(lSleeve, rSleeve);
  const linen = track(new THREE.MeshStandardMaterial({ color: "#fff5de" }));
  const skin = track(new THREE.MeshStandardMaterial({ color: "#d89973" }));
  const leather = track(new THREE.MeshStandardMaterial({ color: "#563d33" }));
  const trouserGeo = track(new THREE.CylinderGeometry(0.087, 0.054, 0.42, 16));
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(trouserGeo, ribbonMat);
    leg.position.set(side * 0.091, 0.26, 0);
    root.add(leg);
    detail(root, leather, side * 0.091, 0.082, 0.031, 0.069, 0.067, 0.125);
    detail(root, skin, side * 0.227, 0.466, 0.126, 0.036, 0.069, 0.038);
    detail(root, linen, side * 0.224, 0.524, 0.109, 0.055, 0.029, 0.056);
    detail(root, linen, side * 0.064, 0.928, 0.082, 0.085, 0.036, 0.042, side * 0.44);
    detail(root, leather, side * 0.105, 1.14, -0.022, 0.033, 0.084, 0.088);
    detail(root, skin, side * 0.118, 1.128, 0.016, 0.02, 0.032, 0.024);
  }
  detail(root, ribbonMat, 0, 0.893, 0.126, 0.038, 0.04, 0.028);
  detail(root, ribbonMat, 0, 0.812, 0.144, 0.023, 0.079, 0.011, 0.13);
  for (let i = 0; i < 4; i++) {
    detail(root, linen, 0, 0.69 - i * 0.076, 0.154 + i * 9e-3, 0.012, 0.012, 0.012);
  }
  const neckGeo = track(new THREE.CylinderGeometry(0.056, 0.068, 0.11, 14));
  const neckMesh = new THREE.Mesh(neckGeo, skin);
  neckMesh.position.set(0, 1.01, 0.01);
  root.add(neckMesh);
  const headGeo = track(createSculptedHeadGeometry(true));
  const headMesh = new THREE.Mesh(headGeo, portraitMat);
  headMesh.position.set(0, 1.15, 0.02);
  headMesh.rotation.x = 0.09;
  headMesh.castShadow = true;
  root.add(headMesh);
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 1.205, 0.01);
  hatGroup.scale.set(0.82, 0.88, 0.86);
  hatGroup.rotation.set(-0.08, 0, -0.04);
  root.add(hatGroup);
  const hatGeo = track(createWovenStrawHatGeometry());
  const hatMesh = new THREE.Mesh(hatGeo, hatMat);
  hatMesh.castShadow = true;
  hatGroup.add(hatMesh);
  const bandGeo = track(new THREE.CylinderGeometry(0.152, 0.16, 0.045, 32));
  const bandMesh = new THREE.Mesh(bandGeo, ribbonMat);
  bandMesh.position.y = 0.083;
  hatGroup.add(bandMesh);
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const update = (wind, dt) => {
    const clampedDt = Math.min(dt, 0.05);
    wind.sampleWind(root.position.x, root.position.y + 1.2, root.position.z, _sample);
    const swayZ = THREE.MathUtils.clamp(-_sample.vx * 55e-4, -0.065, 0.065);
    const swayX = THREE.MathUtils.clamp(_sample.vz * 48e-4, -0.055, 0.055);
    root.rotation.z = THREE.MathUtils.damp(root.rotation.z, swayZ, 4, clampedDt);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, swayX, 4, clampedDt);
    const hatFlutter = Math.sin(wind.elapsedTime * 7) * 0.025 * THREE.MathUtils.clamp(_sample.speed / 12, 0, 1.2);
    hatGroup.rotation.z = THREE.MathUtils.damp(hatGroup.rotation.z, -0.04 - swayZ * 1.3 + hatFlutter, 6, clampedDt);
  };
  return {
    root,
    hatGroup,
    update,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    }
  };
}
export {
  buildCamilleMonet,
  buildJeanMonet
};
