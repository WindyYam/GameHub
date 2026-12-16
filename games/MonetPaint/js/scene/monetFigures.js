import * as THREE from "three";
import { applyImpressionistShading } from "./painterlyShaders.js";
import {
  WATER_LEVEL,
  groundHeightAt,
  walkableHeightAt,
  JEAN_POSITION as jeanPosition,
} from "../world/worldGen.js";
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
  const segR = 160;
  const segH = flounce ? 20 : 56;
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
  // Parallel-transport (Bishop) frames prevent Frenet inflection twists across poses
  const tangents = [];
  const normals = [];
  const binormals = [];
  const q = new THREE.Quaternion();
  for (let i = 0; i <= tubularSegs; i++) {
    tangents.push(curve.getTangentAt(i / tubularSegs).normalize());
  }
  const ref = Math.abs(tangents[0].z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
  const n0 = ref.clone().addScaledVector(tangents[0], -ref.dot(tangents[0])).normalize();
  normals.push(n0);
  binormals.push(new THREE.Vector3().crossVectors(tangents[0], n0).normalize());
  for (let i = 1; i <= tubularSegs; i++) {
    q.setFromUnitVectors(tangents[i - 1], tangents[i]);
    const ni = normals[i - 1].clone().applyQuaternion(q);
    ni.addScaledVector(tangents[i], -ni.dot(tangents[i])).normalize();
    normals.push(ni);
    binormals.push(new THREE.Vector3().crossVectors(tangents[i], ni).normalize());
  }
  const positions = [];
  const uvs = [];
  const indices = [];
  const pt = new THREE.Vector3();
  const vPos = new THREE.Vector3();
  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, pt);
    const N = normals[i];
    const B = binormals[i];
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
/**
 * Sheer gauze face veil hanging from the bonnet brim over Camille's face (as in
 * "Woman with a Parasol"). A curved sheet wrapped around the front of the head;
 * u runs from brim (0) to hem (1) so the brush alpha fades it out toward the chin.
 */
let faceVeilAlphaTex = null;
function getFaceVeilAlpha() {
  if (faceVeilAlphaTex) return faceVeilAlphaTex;
  // Soft gauze: dense under the brim, thinning toward the hem, feathered side edges,
  // with faint horizontal brush streaks so it reads as painted tulle, not glass.
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(128, 128);
  for (let py = 0; py < 128; py++) {
    const h = py / 127;
    for (let px = 0; px < 128; px++) {
      const a = px / 127;
      const edge = Math.min(1, Math.min(a, 1 - a) / 0.22);
      const sideFeather = edge * edge * (3 - 2 * edge);
      const hem = 1 - Math.max(0, (h - 0.62) / 0.38) ** 1.4;
      const streak = 0.9 + 0.1 * Math.sin(py * 0.37 + Math.sin(px * 0.071 + py * 0.05) * 3.1) * Math.sin(px * 0.047 + py * 0.11 + 1.3);
      const v = Math.max(0, Math.min(1, (0.55 + 0.45 * (1 - h)) * sideFeather * hem * streak));
      const o = (py * 128 + px) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = Math.round(v * 255);
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  faceVeilAlphaTex = new THREE.CanvasTexture(c);
  return faceVeilAlphaTex;
}
function createFaceVeilGeometry() {
  const segA = 14;
  const segH = 8;
  const arc = Math.PI * 0.82;
  const top = 0.1;
  const drop = 0.27;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let ih = 0; ih <= segH; ih++) {
    const h = ih / segH;
    for (let ia = 0; ia <= segA; ia++) {
      const a = ia / segA;
      const ang = (a - 0.5) * arc;
      // Hugs the brim at the top, then billows clear of nose & chin and flares at the hem.
      const rad = 0.142 + 0.02 * Math.sin(h * Math.PI * 0.85) + 0.022 * h * h;
      const scallop = Math.sin(a * Math.PI * 5) * 0.012 * h;
      positions.push(Math.sin(ang) * rad, top - h * drop + scallop, Math.cos(ang) * rad * 0.94 + 0.012);
      uvs.push(a, 1 - h);
    }
  }
  const stride = segA + 1;
  for (let ih = 0; ih < segH; ih++) {
    for (let ia = 0; ia < segA; ia++) {
      const p = ih * stride + ia;
      indices.push(p, p + stride, p + 1, p + 1, p + stride, p + stride + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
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
        cacheKey: "camille_skirt_v3",
        windCloth: true,
        isPlayerCloth: true,
        clothPinY: 1.44,
        clothAmplitude: 0.27,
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
  const bodyRig = new THREE.Group();
  bodyRig.name = "CamilleBodyRig";
  root.add(bodyRig);

  // Subtle Victorian ankle boots beneath the hem (glimpsed during brisk running & jumping)
  const bootMat = track(new THREE.MeshStandardMaterial({ color: "#3d2d26", roughness: 0.72 }));
  const leftBoot = detail(bodyRig, bootMat, -0.11, 0.09, 0.04, 0.055, 0.068, 0.125);
  const rightBoot = detail(bodyRig, bootMat, 0.11, 0.09, 0.04, 0.055, 0.068, 0.125);

  const skirtDepth = track(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
  skirtDepth.onBeforeCompile = dressSkirtMat.onBeforeCompile;
  for (const layer of ["skirt", "apron", "flounce"]) {
    const mesh = new THREE.Mesh(track(createVictorianSkirtGeometry(layer)), dressSkirtMat);
    mesh.name = layer;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = skirtDepth;
    bodyRig.add(mesh);
  }
  const upperBody = new THREE.Group();
  upperBody.position.set(0, 1.42, 0);
  const torsoTurn = -0.89;
  const backLean = -0.1;
  upperBody.rotation.set(0, torsoTurn, backLean, "XZY");
  bodyRig.add(upperBody);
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
  // Sheer gauze face veil falling from the bonnet brim across her face.
  const faceVeilMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f4f1e6"),
        alphaMap: getFaceVeilAlpha(),
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        roughness: 0.6,
        metalness: 0,
        side: THREE.DoubleSide
      }),
      shared,
      {
        cacheKey: "camille_face_veil_v1",
        translucency: 0.28,
        translucencyColor: new THREE.Color("#fff4d8"),
        shadowChroma: 0.4
      }
    )
  );
  const faceVeilGeo = track(createFaceVeilGeometry());
  const faceVeilBase = new Float32Array(faceVeilGeo.attributes.position.array);
  const faceVeil = new THREE.Mesh(faceVeilGeo, faceVeilMat);
  faceVeil.position.set(0, 0.012, 0);
  faceVeil.renderOrder = 2;
  headGroup.add(faceVeil);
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
  const hairStream = createPainterlyVeilRibbon(0.26, 0.055, hairWispMat, 0.9, 0.22);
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
  const armStates = [];
  const leftGripFingers = new THREE.Group();
  parasolPivot.add(leftGripFingers);
  const up = new THREE.Vector3(0, 1, 0);
  const sleeveRadiusProfile = (t) => 0.079 - 0.041 * t + 0.006 * Math.sin(t * Math.PI * 2) ** 2;
  const glidePivotPos = new THREE.Vector3(0.21, 1.04, 0.14);
  const glidePivotQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(basePitch + 0.28, 0.1, baseRoll - 0.36, "YXZ")
  );
  let leftFreeHand = null;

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
    const glideWrist = near
      ? new THREE.Vector3(0.028, -0.035, -0.018).add(hold).applyQuaternion(glidePivotQuat).add(glidePivotPos)
      : new THREE.Vector3(-0.43, 0.08, 0.09);
    const glideCurve = new THREE.CatmullRomCurve3(near ? [
      shoulder,
      new THREE.Vector3(0.265, 0.57, 0.015),
      new THREE.Vector3(0.275, 0.74, 0.055),
      new THREE.Vector3(0.25, 0.88, 0.10),
      glideWrist
    ] : [
      shoulder,
      new THREE.Vector3(-0.26, 0.37, -0.03),
      new THREE.Vector3(-0.34, 0.25, -0.01),
      new THREE.Vector3(-0.40, 0.15, 0.04),
      glideWrist
    ]);

    const sleeveGeo = track(createTaperedSleeveGeometry(curve, sleeveRadiusProfile));
    const glideSleeveGeo = createTaperedSleeveGeometry(glideCurve, sleeveRadiusProfile);
    const basePos = new Float32Array(sleeveGeo.attributes.position.array);
    const baseNorm = new Float32Array(sleeveGeo.attributes.normal.array);
    const glidePos = new Float32Array(glideSleeveGeo.attributes.position.array);
    const glideNorm = new Float32Array(glideSleeveGeo.attributes.normal.array);
    glideSleeveGeo.dispose();

    const sleeve = new THREE.Mesh(sleeveGeo, bodiceMat);
    sleeve.castShadow = true;
    upperBody.add(sleeve);
    detail(upperBody, bodiceMat, shoulder.x, shoulder.y, shoulder.z, 0.092, 0.087, 0.093);
    const cuff = detail(upperBody, laceMat, wrist.x, wrist.y, wrist.z, 0.048, 0.027, 0.048);
    const baseTan = curve.getTangentAt(1).normalize();
    const glideTan = glideCurve.getTangentAt(1).normalize();
    cuff.quaternion.setFromUnitVectors(up, baseTan);
    const palm = detail(upperBody, gloveMat, 0, 0, 0, 0.033, 1, 0.033);
    const curWrist = wrist.clone();
    hands.push({ side, wrist: curWrist, hold, palm });
    armStates.push({
      side,
      sleeveGeo,
      basePos,
      baseNorm,
      glidePos,
      glideNorm,
      baseWrist: wrist.clone(),
      glideWrist: glideWrist.clone(),
      curWrist,
      baseTan,
      glideTan,
      cuff,
      hold,
      palm,
    });

    const fingerTarget = near ? parasolPivot : leftGripFingers;
    for (let i = 0; i < 4; i++) {
      detail(
        fingerTarget,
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
    detail(fingerTarget, gloveMat, 0.006, hold.y + 0.012, -side * 0.018, 0.015, 0.033, 0.015, -0.82);

    if (!near) {
      leftFreeHand = detail(upperBody, gloveMat, glideWrist.x, glideWrist.y, glideWrist.z, 0.028, 0.045, 0.024);
      leftFreeHand.visible = false;
    }
  }
  let curGlideBlend = 0;
  let prevGlideBlend = -1;
  const reach = new THREE.Vector3();
  const _liveHold = new THREE.Vector3();
  const _wristDelta = new THREE.Vector3();
  const _blendTan = new THREE.Vector3();
  const alignHands = () => {
    for (const { side, wrist, hold, palm } of hands) {
      if (side === -1 && curGlideBlend > 0.25) {
        palm.visible = false;
        continue;
      }
      palm.visible = true;
      reach.copy(hold).applyQuaternion(parasolPivot.quaternion).add(parasolPivot.position).sub(wrist);
      const len = reach.length();
      palm.position.copy(wrist).addScaledVector(reach, 0.5);
      palm.scale.y = len * 0.5 + 0.018;
      if (len > 1e-4) {
        palm.quaternion.setFromUnitVectors(up, reach.multiplyScalar(1 / len));
      }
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
  let curTorsoYaw = torsoTurn;
  let curHeadYaw = 0.84;
  let curHeadPitch = 0.19;
  let curHeadRoll = 0.16;
  let curGripYaw = gripYaw;
  let curParasolLiftY = 0.176;
  let curHipYaw = 0;
  let curHipRoll = 0;
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _localWind = new THREE.Vector3();
  const _invQuat = new THREE.Quaternion();
  const _worldQuat = new THREE.Quaternion();
  const _upAxis = new THREE.Vector3();
  const parasolTipLocal = new THREE.Vector3(0, 1.15, 0);

  // Soft painterly ground contact shadow that follows Camille & softens during jumps
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext("2d");
  const sgrad = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  sgrad.addColorStop(0, "rgba(18, 42, 54, 0.56)");
  sgrad.addColorStop(0.55, "rgba(24, 52, 64, 0.24)");
  sgrad.addColorStop(1, "rgba(24, 52, 64, 0.0)");
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 128, 128);
  const contactTex = track(new THREE.CanvasTexture(shadowCanvas));
  const contactMat = track(
    new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    })
  );
  const contactGeo = track(new THREE.PlaneGeometry(2.35, 2.15));
  contactGeo.rotateX(-Math.PI / 2);
  const contactShadow = new THREE.Mesh(contactGeo, contactMat);
  contactShadow.position.set(camilleX, groundHeightAt(camilleX, camilleZ) + 0.03, camilleZ);
  contactShadow.renderOrder = 1;

  const updateKinematics = (wind, dt, targetPitch, targetRoll, flutterAmp, locomotion = null, rainIntensity = 0) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;
    wind.sampleWind(root.position.x, root.position.y + 2.1, root.position.z, _sample);

    const isPaintingPose = !locomotion || locomotion.isIdleInPaintingPose;
    const speed = locomotion ? locomotion.speed : 0;
    const stridePhase = locomotion ? locomotion.stridePhase : 0;
    const strideAmp = locomotion ? locomotion.strideAmp : 0;
    const isGliding = locomotion ? locomotion.isGliding : false;
    const airborne = locomotion ? locomotion.airborne : 0;
    const forwardLean = locomotion ? locomotion.forwardLean : 0;
    const bankRoll = locomotion ? locomotion.bankRoll : 0;
    const landingSquash = locomotion ? locomotion.landingSquash : 0;

    // 1. Flexible Body Rig: organic hip sway, weight shift, stride bounce, breathing, landing cushion & glide float
    const breath = Math.sin(t * 1.65);
    const breathLift = breath * 0.5 + 0.5;
    const walkPosture = isPaintingPose ? 0 : 1;
    const strideSin = Math.sin(stridePhase) * strideAmp;
    const strideCos = Math.cos(stridePhase) * strideAmp;
    const hipFactor = THREE.MathUtils.clamp(strideAmp / 0.55, 0, 1.35) * (1 - airborne);
    const hipSin = Math.sin(stridePhase) * hipFactor;
    const hipCos = Math.cos(stridePhase) * hipFactor;
    const turnSpin = shared.uClothTurnSpin ? shared.uClothTurnSpin.value : 0;

    curGlideBlend = THREE.MathUtils.damp(curGlideBlend, isGliding ? 1 : 0, 6.5, clampedDt);

    const stepBob = Math.abs(Math.sin(stridePhase)) * (0.028 + strideAmp * 0.022) * strideAmp * (1 - airborne);
    const idleShiftX = Math.sin(t * 0.72) * 0.014 * (1 - strideAmp * 0.7);
    const walkShiftX = hipCos * 0.036;
    const glideFloat = curGlideBlend * Math.sin(t * 3.6) * 0.036;
    const squashY = 1 - landingSquash * 0.15 + breath * 0.004;
    const squashXZ = 1 + landingSquash * 0.075 - breath * 0.002;

    bodyRig.position.set(idleShiftX + walkShiftX, stepBob + glideFloat, 0);
    bodyRig.scale.set(squashXZ, squashY, squashXZ);
    curHipYaw = THREE.MathUtils.damp(curHipYaw, hipSin * 0.105 * walkPosture, 9.0, clampedDt);
    curHipRoll = THREE.MathUtils.damp(curHipRoll, hipCos * 0.052 * walkPosture, 9.0, clampedDt);
    bodyRig.rotation.set(
      forwardLean + curGlideBlend * 0.05,
      curHipYaw,
      bankRoll + curHipRoll
    );

    // Animate Victorian ankle boots stepping beneath the skirt (and dangling gracefully while gliding!)
    const glideKick = curGlideBlend * Math.sin(t * 3.2) * 0.06;
    leftBoot.position.set(
      -0.11,
      0.08 + Math.max(0, strideSin) * 0.12 + airborne * 0.08 + glideKick * 0.5,
      0.03 + strideSin * 0.24 - curGlideBlend * 0.06 + glideKick
    );
    rightBoot.position.set(
      0.11,
      0.08 + Math.max(0, -strideSin) * 0.12 + airborne * 0.05 - glideKick * 0.5,
      0.03 - strideSin * 0.24 - curGlideBlend * 0.04 - glideKick
    );
    leftBoot.rotation.x = -strideCos * 0.38 + curGlideBlend * (0.28 + Math.sin(t * 3.2) * 0.14);
    rightBoot.rotation.x = strideCos * 0.38 + curGlideBlend * (0.24 - Math.sin(t * 3.2) * 0.14);

    // 2. Expressive Flexible Torso & Head: natural counter-rotation, breathing, breeze glance & turn anticipation!
    const idleGlanceYaw = Math.sin(t * 0.46) * 0.085 + Math.sin(t * 0.23 + 1.2) * 0.045;
    const idleHeadTilt = Math.sin(t * 0.58 + 0.7) * 0.045;
    const turnLook = THREE.MathUtils.clamp(-turnSpin * 0.32, -0.34, 0.34) * walkPosture;

    const desiredTorsoYaw = THREE.MathUtils.lerp(
      torsoTurn + Math.sin(t * 0.52) * 0.038,
      -hipSin * 0.125 + Math.sin(t * 0.6) * 0.025,
      walkPosture
    );
    const desiredHeadYaw = THREE.MathUtils.lerp(
      0.84 + idleGlanceYaw,
      strideSin * 0.055 + turnLook + idleGlanceYaw * 0.45,
      walkPosture
    );
    const desiredHeadPitch = THREE.MathUtils.lerp(
      0.19 + Math.sin(t * 0.82) * 0.028,
      0.06 + curGlideBlend * 0.12 - forwardLean * 0.45 + Math.sin(stridePhase * 2) * 0.018 * strideAmp,
      walkPosture
    );
    const desiredHeadRoll = THREE.MathUtils.lerp(
      0.16 + idleHeadTilt,
      idleHeadTilt * 0.55 - bankRoll * 0.55 - strideCos * 0.03,
      walkPosture
    );
    const desiredBackLean = THREE.MathUtils.lerp(backLean, 0.0, walkPosture);
    const desiredGripYaw = THREE.MathUtils.lerp(gripYaw, 0.10, walkPosture);

    curTorsoYaw = THREE.MathUtils.damp(curTorsoYaw, desiredTorsoYaw, 6.2, clampedDt);
    curHeadYaw = THREE.MathUtils.damp(curHeadYaw, desiredHeadYaw, 5.8, clampedDt);
    curHeadPitch = THREE.MathUtils.damp(curHeadPitch, desiredHeadPitch, 5.8, clampedDt);
    curHeadRoll = THREE.MathUtils.damp(curHeadRoll, desiredHeadRoll, 5.8, clampedDt);
    curGripYaw = THREE.MathUtils.damp(curGripYaw, desiredGripYaw, 6.5, clampedDt);
    headGroup.rotation.set(curHeadPitch, curHeadYaw, curHeadRoll);

    // 3. Parasol kinematics: wind flutter + stride bob + rain shielding + high-arm parasol glide reach!
    const trembleX = Math.sin(t * 17.5) * 0.017 * flutterAmp + Math.cos(t * 24) * 9e-3 * flutterAmp;
    const trembleZ = Math.cos(t * 15.2) * 0.02 * flutterAmp;
    const strideParasolPitch = Math.sin(stridePhase * 2) * 0.016 * strideAmp;
    const runTiltPitch = -THREE.MathUtils.clamp(speed / 5.65, 0, 1) * 0.14;
    const glidePitch = curGlideBlend * 0.28; // holds canopy upright overhead to catch air!
    const glideRoll = curGlideBlend * -0.36;
    const rainShieldPitch = rainIntensity * 0.22; // tilts canopy gently forward into rain!

    curParasolLiftY = THREE.MathUtils.damp(curParasolLiftY, 0.176 + airborne * 0.06, 9.5, clampedDt);
    parasolPivot.position.set(
      THREE.MathUtils.lerp(0.084, 0.21, curGlideBlend),
      THREE.MathUtils.lerp(curParasolLiftY, 1.04, curGlideBlend),
      THREE.MathUtils.lerp(0.375, 0.14, curGlideBlend)
    );

    const goalPitch = basePitch + targetPitch + strideParasolPitch + runTiltPitch + glidePitch + rainShieldPitch;
    const goalRoll = baseRoll + targetRoll + glideRoll + (isPaintingPose ? 0 : -0.12 * (1 - curGlideBlend));

    curPitch = THREE.MathUtils.damp(curPitch, goalPitch, 9, clampedDt);
    curRoll = THREE.MathUtils.damp(curRoll, goalRoll, 9, clampedDt);
    parasolPivot.rotation.set(curPitch + trembleX, curGripYaw, curRoll + trembleZ);

    if (curGlideBlend > 0.001 || prevGlideBlend > 0.001) {
      const g = curGlideBlend;
      leftGripFingers.visible = g < 0.25;
      if (leftFreeHand) leftFreeHand.visible = g >= 0.20;
      for (let a = 0; a < armStates.length; a++) {
        const st = armStates[a];
        const posAttr = st.sleeveGeo.attributes.position;
        const normAttr = st.sleeveGeo.attributes.normal;
        const posArr = posAttr.array;
        const normArr = normAttr.array;
        const bP = st.basePos;
        const gP = st.glidePos;
        const bN = st.baseNorm;
        const gN = st.glideNorm;

        st.curWrist.lerpVectors(st.baseWrist, st.glideWrist, g);
        _wristDelta.set(0, 0, 0);
        if (st.side === 1 && g > 0.01) {
          _liveHold
            .set(0.028, -0.035, -0.018)
            .add(st.hold)
            .applyQuaternion(parasolPivot.quaternion)
            .add(parasolPivot.position);
          _wristDelta.subVectors(_liveHold, st.glideWrist);
          st.curWrist.addScaledVector(_wristDelta, g);
        }

        const vCount = posAttr.count;
        const radialStride = 15; // radialSegs (14) + 1
        const tubularSegs = 22;
        for (let i = 0; i < vCount; i++) {
          const i3 = i * 3;
          const tSeg = Math.floor(i / radialStride) / tubularSegs;
          const wFollow = tSeg * tSeg * g;
          posArr[i3] = bP[i3] + (gP[i3] - bP[i3]) * g + _wristDelta.x * wFollow;
          posArr[i3 + 1] = bP[i3 + 1] + (gP[i3 + 1] - bP[i3 + 1]) * g + _wristDelta.y * wFollow;
          posArr[i3 + 2] = bP[i3 + 2] + (gP[i3 + 2] - bP[i3 + 2]) * g + _wristDelta.z * wFollow;
          normArr[i3] = bN[i3] + (gN[i3] - bN[i3]) * g;
          normArr[i3 + 1] = bN[i3 + 1] + (gN[i3 + 1] - bN[i3 + 1]) * g;
          normArr[i3 + 2] = bN[i3 + 2] + (gN[i3 + 2] - bN[i3 + 2]) * g;
        }
        posAttr.needsUpdate = true;
        normAttr.needsUpdate = true;

        st.cuff.position.copy(st.curWrist);
        _blendTan.lerpVectors(st.baseTan, st.glideTan, g).normalize();
        st.cuff.quaternion.setFromUnitVectors(up, _blendTan);
        if (st.side === -1 && leftFreeHand) {
          leftFreeHand.position.copy(st.curWrist).addScaledVector(_blendTan, 0.035);
          leftFreeHand.quaternion.setFromUnitVectors(up, _blendTan);
        }
      }
      prevGlideBlend = g;
    }
    alignHands();

    const breathe = 1 + Math.sin(t * 11.2) * 0.011 * flutterAmp + curGlideBlend * 0.055;
    parasolCanopyGroup.scale.set(breathe, 1 + flutterAmp * 0.022 + curGlideBlend * 0.06, breathe);

    const leanTargetZ = THREE.MathUtils.clamp(-_sample.vx * 52e-4, -0.09, 0.09);
    const leanTargetX = THREE.MathUtils.clamp(_sample.vz * 46e-4, -0.08, 0.08);
    curBodySwayX = THREE.MathUtils.damp(curBodySwayX, leanTargetX, 4.2, clampedDt);
    curBodySwayZ = THREE.MathUtils.damp(curBodySwayZ, leanTargetZ, 4.2, clampedDt);
    upperBody.position.x = -walkShiftX * 0.25;
    upperBody.position.y = 1.42 + breath * 0.005 - landingSquash * 0.035;
    upperBody.rotation.set(
      curBodySwayX - curGlideBlend * 0.06 + landingSquash * 0.08 + breath * 0.010,
      curTorsoYaw + Math.sin(t * 0.65) * 0.022,
      desiredBackLean + curBodySwayZ - curHipRoll * 1.15
    );

    // 4. Veil & scarf streaming in spring-damped RELATIVE airflow + turn swirl + jump billow!
    upperBody.getWorldQuaternion(_worldQuat);
    _invQuat.copy(_worldQuat).invert();
    const lagV = shared.uClothLagVel ? shared.uClothLagVel.value : null;
    const vxCloth = lagV ? lagV.x : (locomotion ? locomotion.vx : 0);
    const vyCloth = lagV ? lagV.y : (locomotion ? locomotion.vy : 0);
    const vzCloth = lagV ? lagV.z : (locomotion ? locomotion.vz : 0);

    const relVx = _sample.vx - vxCloth * 1.65;
    const relVy = _sample.vy - vyCloth * 1.05;
    const relVz = _sample.vz - vzCloth * 1.65;
    _localWind.set(relVx, relVy, relVz).applyQuaternion(_invQuat);

    const wSpeed = Math.max(0.45, _localWind.length());
    const dirX = _localWind.x / wSpeed;
    const dirY = THREE.MathUtils.clamp(_localWind.y / wSpeed, -0.78, 0.78);
    const dirZ = _localWind.z / wSpeed;
    const windStrength = THREE.MathUtils.clamp(wSpeed / 8.5, 0.16, 1.85);
    const moveBoost = THREE.MathUtils.clamp(speed / 5.5, 0, 1.2);
    const wavePhase = t * (3.2 + moveBoost * 3.4) + shared.uWindPhase.value * 0.43 + stridePhase * 0.45;
    for (let vIdx = 0; vIdx < veils.length; vIdx++) {
      const vRig = veils[vIdx];
      const posAttr = vRig.geometry.attributes.position;
      const base = vRig.basePositions;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const frac = THREE.MathUtils.clamp(bx / vRig.length, 0, 1);
        const flex = Math.pow(frac, 1.28);
        const droop = -vRig.droopBias * frac * frac * (1 - Math.min(0.92, windStrength * 0.72));
        const waveA = Math.sin(frac * 6.2 - wavePhase + vRig.phaseOffset) * (0.105 + moveBoost * 0.045) * flex * windStrength;
        const waveB = Math.cos(frac * 10.6 - wavePhase * 1.45 + vRig.phaseOffset * 1.6) * (0.045 + airborne * 0.03) * flex * windStrength;
        const turnWhip = turnSpin * 0.14 * flex;
        const px = dirX * bx + (-dirZ) * (waveA + turnWhip);
        const twist = Math.sin(frac * 6.2 - wavePhase + vRig.phaseOffset) * frac * (0.85 + moveBoost * 0.35);
        const py = by * Math.cos(twist) + dirY * bx * 0.48 + droop + waveB * 1.15;
        const pz = dirZ * bx + dirX * (waveA + turnWhip) + by * Math.sin(twist);
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;
      vRig.geometry.computeVertexNormals();
    }

    // Face veil: brim stays pinned, hem lifts and billows sideways with the breeze.
    const fvPos = faceVeilGeo.attributes.position;
    const sideWind = THREE.MathUtils.clamp(dirX * windStrength, -1.2, 1.2);
    const fwdWind = THREE.MathUtils.clamp(-dirZ * windStrength, -0.8, 1.2);
    for (let i = 0; i < fvPos.count; i++) {
      const bx = faceVeilBase[i * 3];
      const by = faceVeilBase[i * 3 + 1];
      const bz = faceVeilBase[i * 3 + 2];
      const h = THREE.MathUtils.clamp((0.1 - by) / 0.27, 0, 1);
      const flex = h * h;
      const ripple = Math.sin(h * 5.2 - wavePhase * 1.3 + bx * 18) * 0.012 * flex * (0.5 + windStrength);
      fvPos.setXYZ(
        i,
        bx + sideWind * 0.055 * flex + ripple,
        by + Math.abs(sideWind) * 0.02 * flex,
        bz + Math.max(0, fwdWind) * 0.03 * flex + ripple * 0.6
      );
    }
    fvPos.needsUpdate = true;
  };
  const updateContactShadow = (groundY) => {
    const heightAbove = Math.max(0, root.position.y - groundY);
    contactShadow.position.set(root.position.x - 0.05, groundY + 0.03, root.position.z + 0.04);
    const sc = Math.max(0.45, 1 - heightAbove * 0.18);
    contactShadow.scale.setScalar(sc);
    contactMat.opacity = Math.max(0.15, 0.88 - heightAbove * 0.24);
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
    bodyRig,
    upperBody,
    parasolPivot,
    parasolCanopyGroup,
    parasolTipLocal,
    veils,
    contactShadow,
    updateKinematics,
    updateContactShadow,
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
  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const { x: jeanX, z: jeanZ } = jeanPosition;
  const detail = createDetailPainter(track(new THREE.SphereGeometry(1, 16, 12)));
  const startY = walkableHeightAt(jeanX, jeanZ).y;
  root.position.set(jeanX, startY - 0.04, jeanZ);
  root.rotation.y = 0.08;

  // Soft contact shadow under Jean's feet (tracks Jean everywhere he walks)
  const cCanvas = document.createElement("canvas");
  cCanvas.width = 128;
  cCanvas.height = 128;
  const cctx = cCanvas.getContext("2d");
  const cGrad = cctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  cGrad.addColorStop(0, "rgba(14, 42, 46, 0.56)");
  cGrad.addColorStop(0.55, "rgba(20, 52, 54, 0.24)");
  cGrad.addColorStop(1, "rgba(20, 52, 54, 0.0)");
  cctx.fillStyle = cGrad;
  cctx.fillRect(0, 0, 128, 128);
  const contactTex = track(new THREE.CanvasTexture(cCanvas));
  const contactMat = track(new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false }));
  const contactGeo = track(new THREE.PlaneGeometry(1.05, 1.05));
  contactGeo.rotateX(-Math.PI / 2);
  const contactShadow = new THREE.Mesh(contactGeo, contactMat);
  contactShadow.position.set(jeanX, startY + 0.025, jeanZ);
  contactShadow.renderOrder = 1;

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
  bodyRig.add(smockMesh);

  const leftSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.07, -0.154, 0.014),
    new THREE.Vector3(-0.085, -0.348, 0.104)
  ]);
  const rightSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.076, -0.172, 0.018),
    new THREE.Vector3(0.085, -0.348, 0.104)
  ]);
  const lSleeveGeo = track(createTaperedSleeveGeometry(leftSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));
  const rSleeveGeo = track(createTaperedSleeveGeometry(rightSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.139, 0.862, 0.01);
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.139, 0.862, 0.01);
  bodyRig.add(leftArmPivot, rightArmPivot);

  const lSleeve = new THREE.Mesh(lSleeveGeo, smockMat);
  const rSleeve = new THREE.Mesh(rSleeveGeo, smockMat);
  lSleeve.castShadow = true;
  rSleeve.castShadow = true;
  leftArmPivot.add(lSleeve);
  rightArmPivot.add(rSleeve);

  const linen = track(new THREE.MeshStandardMaterial({ color: "#fff5de" }));
  const skin = track(new THREE.MeshStandardMaterial({ color: "#d89973" }));
  const leather = track(new THREE.MeshStandardMaterial({ color: "#563d33" }));
  const trouserGeo = track(new THREE.CylinderGeometry(0.087, 0.054, 0.42, 16));

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.091, 0.46, 0);
  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.091, 0.46, 0);
  bodyRig.add(leftLegPivot, rightLegPivot);

  for (const [side, legPivot, armPivot] of [
    [-1, leftLegPivot, leftArmPivot],
    [1, rightLegPivot, rightArmPivot],
  ]) {
    const leg = new THREE.Mesh(trouserGeo, ribbonMat);
    leg.position.set(0, -0.20, 0);
    legPivot.add(leg);
    detail(legPivot, leather, 0, -0.378, 0.031, 0.069, 0.067, 0.125);

    // Hand & cuff relative to shoulder pivot (side * 0.139, 0.862, 0.01)
    detail(armPivot, skin, side * 0.088, -0.396, 0.116, 0.036, 0.069, 0.038);
    detail(armPivot, linen, side * 0.085, -0.338, 0.099, 0.055, 0.029, 0.056);

    detail(bodyRig, linen, side * 0.064, 0.928, 0.082, 0.085, 0.036, 0.042, side * 0.44);
    detail(bodyRig, leather, side * 0.105, 1.14, -0.022, 0.033, 0.084, 0.088);
    detail(bodyRig, skin, side * 0.118, 1.128, 0.016, 0.02, 0.032, 0.024);
  }
  detail(bodyRig, ribbonMat, 0, 0.893, 0.126, 0.038, 0.04, 0.028);
  detail(bodyRig, ribbonMat, 0, 0.812, 0.144, 0.023, 0.079, 0.011, 0.13);
  for (let i = 0; i < 4; i++) {
    detail(bodyRig, linen, 0, 0.69 - i * 0.076, 0.154 + i * 9e-3, 0.012, 0.012, 0.012);
  }
  const neckGeo = track(new THREE.CylinderGeometry(0.056, 0.068, 0.11, 14));
  const neckMesh = new THREE.Mesh(neckGeo, skin);
  neckMesh.position.set(0, 1.01, 0.01);
  bodyRig.add(neckMesh);
  const headGeo = track(createSculptedHeadGeometry(true));
  const headMesh = new THREE.Mesh(headGeo, portraitMat);
  headMesh.position.set(0, 1.15, 0.02);
  headMesh.rotation.x = 0.09;
  headMesh.castShadow = true;
  bodyRig.add(headMesh);
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 1.205, 0.01);
  hatGroup.scale.set(0.82, 0.88, 0.86);
  hatGroup.rotation.set(-0.08, 0, -0.04);
  bodyRig.add(hatGroup);
  const hatGeo = track(createWovenStrawHatGeometry());
  const hatMesh = new THREE.Mesh(hatGeo, hatMat);
  hatMesh.castShadow = true;
  hatGroup.add(hatMesh);
  const bandGeo = track(new THREE.CylinderGeometry(0.152, 0.16, 0.045, 32));
  const bandMesh = new THREE.Mesh(bandGeo, ribbonMat);
  bandMesh.position.y = 0.083;
  hatGroup.add(bandMesh);

  // Follower state
  const pos = new THREE.Vector3(jeanX, startY, jeanZ);
  const vel = new THREE.Vector3();
  let facingYaw = 0.08;
  let stridePhase = 0;
  let strideAmp = 0;
  let lastStepHalfCycle = 0;
  let wakeCooldown = 0;
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };

  const resetToPaintingPose = () => {
    const hy = walkableHeightAt(jeanX, jeanZ).y;
    pos.set(jeanX, hy, jeanZ);
    vel.set(0, 0, 0);
    facingYaw = 0.08;
    stridePhase = 0;
    strideAmp = 0;
    root.position.set(jeanX, hy - 0.04, jeanZ);
    root.rotation.set(0, facingYaw, 0);
    bodyRig.position.y = 0;
    bodyRig.rotation.set(0, 0, 0);
    leftLegPivot.rotation.x = 0;
    rightLegPivot.rotation.x = 0;
    leftArmPivot.rotation.x = 0;
    rightArmPivot.rotation.x = 0;
    contactShadow.position.set(jeanX, hy + 0.025, jeanZ);
  };

  const update = (wind, dt, camilleState = null, worldColliders = null, onWaterStep = null) => {
    const clampedDt = Math.min(dt, 0.05);

    if (camilleState && !camilleState.isIdleInPaintingPose) {
      const cx = camilleState.position.x;
      const cz = camilleState.position.z;
      const cYaw = camilleState.facingYaw;

      // Trail politely behind & slightly to the left of Camille's skirt
      const trailX = cx - Math.sin(cYaw) * 1.85 - Math.cos(cYaw) * 0.72;
      const trailZ = cz - Math.cos(cYaw) * 1.85 + Math.sin(cYaw) * 0.72;

      const distToCamille = Math.hypot(cx - pos.x, cz - pos.z);
      if (distToCamille > 30) {
        // Safety catch-up if Camille teleported far away
        pos.x = trailX;
        pos.z = trailZ;
        pos.y = walkableHeightAt(pos.x, pos.z).y;
        vel.set(0, 0, 0);
      }

      const dx = trailX - pos.x;
      const dz = trailZ - pos.z;
      const distToTrail = Math.hypot(dx, dz);

      const shouldFollow = distToCamille > 2.25 || distToTrail > 0.65;
      if (shouldFollow && distToTrail > 0.2) {
        const dirX = dx / distToTrail;
        const dirZ = dz / distToTrail;
        // Brisk child trot when catching up, gentle stroll when close
        const desiredSpeed =
          distToCamille > 4.6
            ? Math.min(6.4, 3.2 + (distToCamille - 4.6) * 0.55)
            : THREE.MathUtils.clamp((distToTrail - 0.25) * 1.95, 0.85, 3.3);

        const blend = 1 - Math.exp(-8.5 * clampedDt);
        vel.x += (dirX * desiredSpeed - vel.x) * blend;
        vel.z += (dirZ * desiredSpeed - vel.z) * blend;
      } else {
        const drag = Math.exp(-10.5 * clampedDt);
        vel.x *= drag;
        vel.z *= drag;
        if (Math.hypot(vel.x, vel.z) < 0.04) {
          vel.x = 0;
          vel.z = 0;
        }
      }

      // Keep minimum personal buffer around Camille so Jean doesn't clip her dress
      const bufX = pos.x - cx;
      const bufZ = pos.z - cz;
      const bufDist = Math.hypot(bufX, bufZ);
      if (bufDist < 1.35 && bufDist > 1e-4) {
        const push = (1.35 - bufDist) * Math.min(1, 10 * clampedDt);
        pos.x += (bufX / bufDist) * push;
        pos.z += (bufZ / bufDist) * push;
      }

      pos.x += vel.x * clampedDt;
      pos.z += vel.z * clampedDt;

      if (worldColliders) {
        worldColliders.resolveCollisions(pos, vel, 0.34);
      }

      const surf = walkableHeightAt(pos.x, pos.z);
      const inShallow = !surf.onBridge && surf.waterDepth > 0.08;
      const targetFloorY = inShallow && surf.waterDepth > 0.46 ? Math.max(surf.y, WATER_LEVEL - 0.46) : surf.y;
      pos.y = THREE.MathUtils.damp(pos.y, targetFloorY, 12.0, clampedDt);

      const speedXZ = Math.hypot(vel.x, vel.z);
      if (speedXZ > 0.16) {
        const targetYaw = Math.atan2(vel.x, vel.z);
        const diff = Math.atan2(Math.sin(targetYaw - facingYaw), Math.cos(targetYaw - facingYaw));
        facingYaw += diff * (1 - Math.exp(-8.5 * clampedDt));
      } else {
        // Turn affectionately toward Camille while waiting beside her
        const lookYaw = Math.atan2(cx - pos.x, cz - pos.z);
        const diff = Math.atan2(Math.sin(lookYaw - facingYaw), Math.cos(lookYaw - facingYaw));
        facingYaw += diff * (1 - Math.exp(-4.5 * clampedDt));
      }

      const targetStride = THREE.MathUtils.clamp(speedXZ / 2.3, 0, 1.25);
      strideAmp = THREE.MathUtils.damp(strideAmp, targetStride, 9.5, clampedDt);
      if (speedXZ > 0.16) {
        const freq = 7.4 + Math.min(speedXZ, 6) * 1.1;
        stridePhase += clampedDt * freq;
        const halfCycle = Math.floor(stridePhase / Math.PI);
        if (halfCycle !== lastStepHalfCycle) {
          lastStepHalfCycle = halfCycle;
          if (inShallow && wakeCooldown <= 0) {
            onWaterStep?.(pos.x, pos.z, 0.45);
            wakeCooldown = 0.28;
          }
        }
      }
      wakeCooldown = Math.max(0, wakeCooldown - clampedDt);

      root.position.set(pos.x, pos.y - 0.04, pos.z);
      root.rotation.y = facingYaw;
      contactShadow.position.set(pos.x, Math.max(surf.y, WATER_LEVEL - 0.01) + 0.025, pos.z);
    } else {
      strideAmp = THREE.MathUtils.damp(strideAmp, 0, 8, clampedDt);
    }

    // Articulated leg/arm swing & lively child step bob
    const swing = Math.sin(stridePhase) * strideAmp;
    leftLegPivot.rotation.x = -swing * 0.56;
    rightLegPivot.rotation.x = swing * 0.56;
    leftArmPivot.rotation.x = swing * 0.44;
    rightArmPivot.rotation.x = -swing * 0.44;
    bodyRig.position.y = Math.abs(swing) * 0.042;
    bodyRig.rotation.x = THREE.MathUtils.damp(
      bodyRig.rotation.x,
      THREE.MathUtils.clamp(Math.hypot(vel.x, vel.z) * 0.028, 0, 0.16),
      8,
      clampedDt
    );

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
    contactShadow,
    hatGroup,
    position: pos,
    update,
    resetToPaintingPose,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    }
  };
}
export {
  buildCamilleMonet,
  buildJeanMonet
};
