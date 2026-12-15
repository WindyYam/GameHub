import * as THREE from 'three';
import { PainterlyTextureSet } from './painterlyTextures';
import { applyImpressionistShading, SharedPainterlyUniforms } from './painterlyShaders';
import { WindEngine, WindSample } from '../engine/windEngine';
import { groundHeightAt, jeanPosition } from './hillsideTerrain';

export interface VeilRibbonRig {
  mesh: THREE.Mesh;
  geometry: THREE.PlaneGeometry;
  basePositions: Float32Array;
  length: number;
  phaseOffset: number;
  droopBias: number;
}

export interface CamilleMonetRig {
  root: THREE.Group;
  upperBody: THREE.Group;
  parasolPivot: THREE.Group;
  parasolCanopyGroup: THREE.Group;
  parasolTipLocal: THREE.Vector3;
  veils: VeilRibbonRig[];
  updateKinematics: (
    wind: WindEngine,
    dt: number,
    targetPitch: number,
    targetRoll: number,
    flutterAmp: number
  ) => void;
  getParasolWorldFrame: (centerOut: THREE.Vector3, axisOut: THREE.Vector3) => void;
  dispose: () => void;
}

export interface JeanMonetRig {
  root: THREE.Group;
  hatGroup: THREE.Group;
  update: (wind: WindEngine, dt: number) => void;
  dispose: () => void;
}

function createDetailPainter(geometry: THREE.SphereGeometry) {
  return (parent: THREE.Object3D, material: THREE.Material, x: number, y: number, z: number,
    rx: number, ry: number, rz: number, tilt = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(rx, ry, rz);
    mesh.rotation.z = tilt;
    parent.add(mesh);
    return mesh;
  };
}

/**
 * Sculpts an anatomical human head mesh (cranium, tapered jaw/chin, subtle brow ridge,
 * recessed eye sockets, cheekbone fullness, delicate nose bridge, soft mouth contour).
 * Textured with an Impressionist oil portrait CanvasTexture so there are ZERO bead eyes or cone noses!
 */
function createSculptedHeadGeometry(isChild = false): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(isChild ? 0.137 : 0.144, 72, 56);
  // Rotate so UV seam is cleanly at the back of the head (-Z) and u=0.5 faces directly +Z!
  geo.rotateY(-Math.PI * 0.5);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const r = Math.hypot(x, y, z) || 0.001;
    const nx = x / r;
    const ny = y / r;
    const nz = z / r;

    // Natural head proportions: narrower temples, slightly elongated oval cranium
    x *= isChild ? 0.92 : 0.81;
    y *= isChild ? 1.03 : 1.12;
    z *= isChild ? 0.96 : 0.98;

    // Jaw & chin taper below midline (gentle for child, graceful oval for adult Camille)
    if (ny < 0.0) {
      const jawT = Math.min(1, -ny / 0.85);
      const taper = 1.0 - jawT * (isChild ? 0.12 : 0.2);
      x *= taper;
      // Subtle forward chin contour
      if (nz > 0.25 && ny < -0.45 && ny > -0.92) {
        z += Math.exp(-Math.pow((ny + 0.72) / 0.21, 2)) * Math.exp(-nx * nx * 6.0) * (isChild ? 0.013 : 0.023);
      }
    }

    // Back cranium fullness
    if (nz < -0.15) {
      z -= Math.exp(-Math.pow((ny - 0.15) / 0.5, 2)) * 0.012;
    }

    // Facial anatomy on front hemisphere (nz > 0.2)
    if (nz > 0.2) {
      // Gentle eye socket recess
      const leftEyeDist = Math.hypot(nx + 0.30, ny - 0.06);
      const rightEyeDist = Math.hypot(nx - 0.30, ny - 0.06);
      const socket = Math.exp(-leftEyeDist * leftEyeDist * 26.0) + Math.exp(-rightEyeDist * rightEyeDist * 26.0);
      z -= socket * (isChild ? 0.004 : 0.006);

      // Soft brow ridge above sockets
      const brow = Math.exp(-Math.pow((ny - 0.22) / 0.09, 2)) * Math.exp(-nx * nx * 2.8);
      z += brow * 0.007;

      // Delicate sculpted nose bridge & tip (organic, integrated into mesh—never a stuck-on cone!)
      const noseX = Math.exp(-nx * nx * 42.0);
      const noseProfile =
        Math.exp(-Math.pow((ny + 0.08) / 0.18, 2)) * 0.016 +
        Math.exp(-Math.pow((ny + 0.19) / 0.075, 2)) * (isChild ? 0.008 : 0.014);
      z += noseX * noseProfile;

      // Soft cheekbones
      const cheekL = Math.exp(-Math.pow((nx + 0.42) / 0.22, 2) - Math.pow((ny + 0.14) / 0.18, 2));
      const cheekR = Math.exp(-Math.pow((nx - 0.42) / 0.22, 2) - Math.pow((ny + 0.14) / 0.18, 2));
      z += (cheekL + cheekR) * (isChild ? 0.011 : 0.008);

      // Subtle lip projection
      const lips = Math.exp(-nx * nx * 16.0) * Math.exp(-Math.pow((ny + 0.38) / 0.08, 2));
      z += lips * 0.009;
    }

    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts Camille's iconic 1875 Victorian bustle gown skirt with organic S-curve diagonal folds,
 * sweeping forward-left billowing train, and gathered lower flounce ruffle.
 */
function createVictorianSkirtGeometry(layer: 'skirt' | 'apron' | 'flounce'): THREE.BufferGeometry {
  const apron = layer === 'apron';
  const flounce = layer === 'flounce';
  const segR = 192;
  const segH = flounce ? 24 : 72;
  const height = 1.44;

  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const linen = new THREE.Color('#fffdf7');
  const foldBlue = new THREE.Color('#6782af');
  const shade = new THREE.Color();

  for (let iy = 0; iy <= segH; iy++) {
    const t = iy / segH;
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Both layers follow the same folds, with a gathered apron lifting at the bustle.
      const rearDir = Math.max(0, cosT * 0.84 - sinT * 0.54);
      const apronEdge = 0.535 + cosT * 0.19 + Math.sin(theta * 3.0) * 0.045;
      const flounceTop = 0.205 + 0.035 * Math.sin(theta * 2 - 0.4);
      const skirtStart = flounceTop - 0.044;
      const v = flounce ? t * flounceTop : THREE.MathUtils.lerp(apron ? apronEdge : skirtStart, 1, t);
      const y = v * height;
      const waistToHem = Math.pow(1 - v, 0.84);
      const baseR = THREE.MathUtils.lerp(0.172, 0.65, waistToHem);
      const bustleSwelling = Math.exp(-Math.pow((v - 0.7) / 0.24, 2)) * rearDir * 0.215;

      // Dramatic Monet diagonal skirt sweep forward-left (-x, +z) toward the viewer!
      const frontLeftDir = Math.max(0, -cosT * 0.82 + sinT * 0.56);
      const trainSweep = Math.pow(1.0 - v, 1.45) * Math.pow(frontLeftDir, 1.15) * 0.32;

      // Sculpted organic diagonal fabric folds (real 3D drapery ridges & valleys)
      const diagPhase = theta - waistToHem * 0.86 + 0.11 * Math.sin(3 * theta + v * 5);
      const pleat = Math.sin(diagPhase * 8 + 0.4 * Math.sin(theta * 5));
      const crease = Math.pow(0.5 - pleat * 0.5, 4);
      const fine = Math.sin(diagPhase * 19 - 2.7 * v);
      const primaryFolds = (0.034 * pleat - 0.029 * crease + 0.014 * fine
        + Math.cos(diagPhase * 12 - v * 2.5) * 0.023) * (0.18 + waistToHem * 0.9);

      // Organic scalloped hem undulation resting in the grass
      const hemWave = (1.0 - v) * (1.0 - v) * Math.sin(theta * 6.0 + 0.7) * 0.04;

      // The apron gathers in deep diagonal swags, then fans into narrow knife pleats below.
      const swag = Math.sin(19 * t + 1.6 * cosT + 0.72 * Math.sin(3 * theta - 4 * t));
      const flute = Math.sin(theta * 38 + Math.sin(7 * theta) + 1.6 * t);
      let overlay = 0;
      let shadeWeight = (1 - pleat) * 0.13 + crease * 0.36 + (1 - fine) * 0.055;
      if (apron) {
        overlay = 0.029 + (1 - t) * (0.059 + swag * 0.045 + flute * 0.006);
        shadeWeight = 0.17 * (1 - swag) + 0.38 * (1 - t) * Math.pow((1 - swag) / 2, 4) + crease * 0.16;
      } else if (flounce) {
        overlay = 0.027 + (1 - t) * 0.047 + flute * 0.024 + 0.01 * Math.sin(17 * t);
        shadeWeight += 0.14 * (1 - flute) + t * 0.18;
      } else {
        shadeWeight += 0.44 * Math.exp(-Math.abs(v - apronEdge) * 18)
          + 0.33 * Math.exp(-Math.abs(v - flounceTop) * 29);
      }
      const piping = t < 0.15 ? Math.sin(t * Math.PI * 40) * 0.006 : 0;
      const r = baseR + overlay + bustleSwelling + trainSweep + primaryFolds + piping;
      const shiftX = (1.0 - v) * -0.14 + bustleSwelling * 0.14;
      const shiftZ = (1.0 - v) * 0.10 - bustleSwelling * 0.08;

      const scallop = (flounce || apron) ? Math.cos(38 * theta) * 0.008 * (1 - t) ** 4 : 0;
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts an anatomical Victorian tailored bodice & peplum jacket (natural bust,
 * slender corseted waist, sloped shoulders, and standing collar).
 */
function createTailoredBodiceGeometry(): THREE.BufferGeometry {
  const segR = 36;
  const segH = 24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segH; iy++) {
    const v = iy / segH; // 0 = peplum hip edge (-0.10), 1 = collar top (+0.62)
    const y = THREE.MathUtils.lerp(-0.10, 0.62, v);

    // Natural anatomical silhouette radius profile
    let rx: number;
    let rz: number;
    if (v < 0.22) {
      // Peplum jacket flare over hips
      const t = v / 0.22;
      rx = THREE.MathUtils.lerp(0.24, 0.155, t);
      rz = THREE.MathUtils.lerp(0.22, 0.135, t);
    } else if (v < 0.68) {
      // Slender waist rising to natural sculpted bust & ribcage
      const t = (v - 0.22) / 0.46;
      rx = THREE.MathUtils.lerp(0.155, 0.215, Math.sin(t * Math.PI * 0.55));
      rz = THREE.MathUtils.lerp(0.135, 0.185, Math.sin(t * Math.PI * 0.62));
    } else if (v < 0.88) {
      // Natural shoulder slope narrowing to collar base
      const t = (v - 0.68) / 0.20;
      rx = THREE.MathUtils.lerp(0.215, 0.088, t * t);
      rz = THREE.MathUtils.lerp(0.17, 0.085, t);
    } else {
      // Delicate standing Victorian neckline collar
      const t = (v - 0.88) / 0.12;
      rx = THREE.MathUtils.lerp(0.088, 0.072, t);
      rz = THREE.MathUtils.lerp(0.085, 0.072, t);
    }

    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Subtle anatomical front bust fullness (+z) & spine hollow (-z)
      const bustBump =
        sinT > 0.1 ? Math.exp(-Math.pow((v - 0.54) / 0.16, 2)) * Math.pow(sinT, 1.4) * 0.045 : 0;
      const backHollow =
        sinT < -0.2 ? Math.exp(-Math.pow((v - 0.28) / 0.18, 2)) * Math.pow(-sinT, 1.5) * -0.022 : 0;
      const clothSeam = Math.sin(theta * 6.0 + v * 2.0) * 0.006;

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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Lofts a natural variable-radius Victorian sleeve & forearm along a 3D spline curve
 * (puffed shoulder cap -> sculpted elbow crease -> slim tailored wrist cuff).
 */
function createTaperedSleeveGeometry(
  curve: THREE.CatmullRomCurve3,
  radiusProfile: (t: number) => number,
  tubularSegs = 22,
  radialSegs = 14
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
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
      const fold = 1.0 + Math.sin(ang * 4.0 + t * 8.0) * 0.06;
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a museum-grade 10-rib scalloped Victorian parasol canopy with authentic
 * circumferential catenary fabric sag between ribs and crisp scalloped trim.
 */
function createCatenaryParasolGeometry(radius = 1.06, domeHeight = 0.34, ribs = 10): THREE.BufferGeometry {
  const segsPerPanel = 5;
  const radialSegs = ribs * segsPerPanel;
  const ringSegs = 12;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  positions.push(0, domeHeight, 0);
  uvs.push(0.5, 0.5);

  for (let r = 1; r <= ringSegs; r++) {
    const t = r / ringSegs;
    for (let s = 0; s <= radialSegs; s++) {
      const ang = (s / radialSegs) * Math.PI * 2;
      const panelFrac = (s % segsPerPanel) / segsPerPanel; // 0 at rib, 0.5 midway between ribs
      const betweenRibs = Math.sin(panelFrac * Math.PI);

      // Authentic scalloped inward curve along outer rim between ribs
      const edgeScallop = Math.pow(t, 2.2);
      const curR = radius * t * (1.0 - betweenRibs * 0.068 * edgeScallop);

      // Smooth parabolic dome + subtle catenary fabric tension lift between stretched ribs
      const domeY = domeHeight * (1.0 - Math.pow(t, 1.78));
      const catenaryLift = betweenRibs * (0.018 * t * (1.0 - t * 0.35) + 0.042 * edgeScallop);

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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts young Jean Monet's loose pleated French linen smock with natural shoulders & fabric folds.
 */
function createChildSmockGeometry(): THREE.BufferGeometry {
  const segR = 36;
  const segH = 22;
  const height = 0.65;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= segH; iy++) {
    const v = iy / segH;
    const y = 0.33 + v * height;

    let rx: number;
    let rz: number;
    if (v < 0.78) {
      const t = v / 0.78;
      rx = THREE.MathUtils.lerp(0.243, 0.183, t);
      rz = THREE.MathUtils.lerp(0.196, 0.131, t);
    } else {
      // Natural sloped child shoulders to collar
      const t = (v - 0.78) / 0.22;
      rx = THREE.MathUtils.lerp(0.183, 0.082, t * t);
      rz = THREE.MathUtils.lerp(0.131, 0.082, t);
    }

    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const theta = u * Math.PI * 2;
      const folds = Math.sin(theta * 8.0 + v * 1.4) * 0.018 * (1.0 - v * 0.65);
      positions.push(Math.cos(theta) * (rx + folds), y, Math.sin(theta) * (rz + folds));
      uvs.push(u, 1.0 - v);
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpts an organic woven straw sun hat with natural hand-bent brim undulation.
 */
function createWovenStrawHatGeometry(): THREE.BufferGeometry {
  const segR = 36;
  const segT = 16;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let it = 0; it <= segT; it++) {
    const t = it / segT; // 0 = crown center, 0.45 = crown base, 1.0 = outer wavy brim edge
    let r: number;
    let y: number;

    if (t < 0.48) {
      const k = t / 0.48;
      r = Math.sin(k * Math.PI * 0.5) * 0.155;
      y = 0.06 + Math.cos(k * Math.PI * 0.5) * 0.135;
    } else {
      const k = (t - 0.48) / 0.52;
      r = 0.155 + k * 0.155;
      // Gently downturned then softly upturned bohemian straw brim
      y = 0.06 - k * 0.09 + Math.pow(k, 2.4) * 0.032;
    }

    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const ang = u * Math.PI * 2;
      const brimMask = THREE.MathUtils.smoothstep(t, 0.48, 1.0);
      const wave = (Math.sin(ang * 2.0 + 0.6) * 0.022 + Math.cos(ang * 3.0) * 0.011) * brimMask;
      positions.push(Math.cos(ang) * r, y + wave, Math.sin(ang) * r);
      uvs.push(u * 2.0, t);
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a soft painterly brushstroke-alpha veil or wind-blown hair ribbon.
 */
function createPainterlyVeilRibbon(
  length: number,
  width: number,
  material: THREE.Material,
  phaseOffset: number,
  droopBias = 0.28
): VeilRibbonRig {
  const segX = 16;
  const segY = 3;
  const geo = new THREE.PlaneGeometry(length, width, segX, segY);
  geo.translate(length * 0.5, 0, 0);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp(x / length, 0, 1);
    const flare = 0.85 + Math.sin(t * Math.PI) * 0.35 - t * 0.25;
    pos.setY(i, y * flare);
  }
  pos.needsUpdate = true;

  const basePositions = new Float32Array(pos.array.length);
  basePositions.set(pos.array as Float32Array);

  const mesh = new THREE.Mesh(geo, material);
  return {
    mesh,
    geometry: geo,
    basePositions,
    length,
    phaseOffset,
    droopBias,
  };
}

/**
 * Constructs Camille Monet with museum-grade anatomical sculpting, multi-layered
 * Victorian bustle drapery, oil-painted portrait features, painterly wind-blown veils,
 * and a dual-sided catenary 10-rib translucent emerald parasol.
 */
export function buildCamilleMonet(
  textures: PainterlyTextureSet,
  shared: SharedPainterlyUniforms
): CamilleMonetRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  root.name = 'CamilleMonet';
  const detail = createDetailPainter(track(new THREE.SphereGeometry(1, 18, 14)));
  const camilleX = 0.62;
  const camilleZ = 0.14;
  root.position.set(camilleX, groundHeightAt(camilleX, camilleZ) - 0.03, camilleZ);
  // Subtle monumental three-quarter turn matching Monet's composition
  root.rotation.y = -0.38;

  // --- Materials ---
  const dressSkirtMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.dressAlbedo,
        bumpMap: textures.dressFoldBump,
        vertexColors: true,
        bumpScale: 0.032,
        roughness: 0.84,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: 'camille_skirt_v2',
        windCloth: true,
        clothPinY: 1.44,
        clothAmplitude: 0.19,
        shadowChroma: 0.72,
        rimLight: 0.19,
      }
    )
  );

  const bodiceMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.dressAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.008,
        color: new THREE.Color('#f7f2e3'),
        roughness: 0.78,
        metalness: 0.0,
      }),
      shared,
      {
        cacheKey: 'camille_bodice_v2',
        shadowChroma: 0.58,
        rimLight: 0.18,
      }
    )
  );

  const portraitMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.camillePortraitAlbedo,
        emissiveMap: textures.camillePortraitAlbedo,
        emissive: 0xffdfbf,
        emissiveIntensity: 0.17,
        roughness: 0.86,
        metalness: 0.0,
      }),
      shared,
      {
        cacheKey: 'camille_portrait_v2',
        shadowChroma: 0.32,
        rimLight: 0.058,
      }
    )
  );

  const skinHandMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#d6a88c'),
        roughness: 0.66,
        metalness: 0.0,
      }),
      shared,
      { cacheKey: 'camille_hands_v2', shadowChroma: 0.38 }
    )
  );

  const hairMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#3c2f29'),
        bumpMap: textures.impastoBump,
        bumpScale: 0.04,
        roughness: 0.88,
        metalness: 0.0,
      }),
      shared,
      { cacheKey: 'camille_hair_v2', shadowChroma: 0.35 }
    )
  );

  const hairWispMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#47372f'),
      alphaMap: textures.veilBrushAlpha,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      roughness: 0.85,
      side: THREE.DoubleSide,
    })
  );

  const scarfMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#344c5f'),
        alphaMap: textures.veilBrushAlpha,
        transparent: true,
        opacity: 0.92,
        roughness: 0.74,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      shared,
      { cacheKey: 'camille_scarf_v2', shadowChroma: 0.45 }
    )
  );

  const veilMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#f7f2e4'),
        alphaMap: textures.veilBrushAlpha,
        transparent: true,
        opacity: 0.63,
        depthWrite: false,
        roughness: 0.56,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: 'camille_veil_v2',
        translucency: 0.17,
        translucencyColor: new THREE.Color('#fff7de'),
        shadowChroma: 0.5,
      }
    )
  );

  // Dual-sided Parasol Materials: Luminous backlit emerald underside + sunlit cream-sage outer dome
  const parasolUnderMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.parasolUnderAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.032,
        roughness: 0.62,
        metalness: 0.0,
        side: THREE.BackSide,
      }),
      shared,
      {
        cacheKey: 'parasol_under_v2',
        translucency: 0.39,
        translucencyColor: new THREE.Color('#6d9d37'),
        shadowChroma: 0.25,
        rimLight: 0.11,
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
        metalness: 0.0,
        side: THREE.FrontSide,
      }),
      shared,
      {
        cacheKey: 'parasol_outer_v2',
        translucency: 0.22,
        translucencyColor: new THREE.Color('#9ec768'),
        shadowChroma: 0.48,
        rimLight: 0.35,
      }
    )
  );

  const woodShaftMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5a3f28'),
      roughness: 0.44,
      metalness: 0.06,
    })
  );

  const brassMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cca75a'),
      roughness: 0.24,
      metalness: 0.84,
    })
  );

  const ribWoodMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#203821'),
      roughness: 0.46,
      metalness: 0.28,
    })
  );

  const skirtDepth = track(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
  skirtDepth.onBeforeCompile = dressSkirtMat.onBeforeCompile;
  for (const layer of ['skirt', 'apron', 'flounce'] as const) {
    const mesh = new THREE.Mesh(track(createVictorianSkirtGeometry(layer)), dressSkirtMat);
    mesh.name = layer;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.customDepthMaterial = skirtDepth;
    root.add(mesh);
  }

  // --- Upper Body Group ---
  const upperBody = new THREE.Group();
  upperBody.position.set(0, 1.42, 0);
  root.add(upperBody);

  // 3. Tailored Anatomical Bodice & Peplum Waist
  const bodiceGeo = track(createTailoredBodiceGeometry());
  const bodiceMesh = new THREE.Mesh(bodiceGeo, bodiceMat);
  bodiceMesh.castShadow = true;
  bodiceMesh.receiveShadow = true;
  upperBody.add(bodiceMesh);

  const laceMat = track(new THREE.MeshStandardMaterial({ color: '#fff5df', roughness: 0.89 }));
  const sashMat = track(new THREE.MeshStandardMaterial({ color: '#7897ac', roughness: 0.64 }));
  detail(upperBody, sashMat, 0, 0.04, 0, 0.204, 0.066, 0.194);
  detail(upperBody, laceMat, 0, 0.083, 0, 0.176, 0.009, 0.153);
  for (let i = 0; i < 5; i++) {
    const y = 0.17 + 0.069 * i;
    detail(upperBody, brassMat, 0, y, 0.215 - 1.72 * (y - 0.309) ** 2, 0.012, 0.012, 0.01);
  }

  // The near elbow drops to waist level; both wrists converge at the steering pivot.
  const grip = new THREE.Vector3(-0.213, 0.208, 0.34);
  const rightArmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.145, 0.454, 0),
    new THREE.Vector3(0.211, 0.392, 0.049),
    new THREE.Vector3(0.214, 0.241, 0.131),
    new THREE.Vector3(0.169, 0.128, 0.212),
    new THREE.Vector3(0.029, 0.137, 0.286),
    new THREE.Vector3(-0.157, 0.164, 0.345),
  ]);
  const rightArmGeo = track(
    createTaperedSleeveGeometry(rightArmCurve, (t) => {
      return 0.084 - t * 0.041 + 0.012 * Math.sin(t * Math.PI * 2) ** 2;
    })
  );
  const rightArmMesh = new THREE.Mesh(rightArmGeo, bodiceMat);
  rightArmMesh.castShadow = true;
  upperBody.add(rightArmMesh);

  const leftArmCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.15, 0.45, 0),
    new THREE.Vector3(-0.217, 0.345, 0.055),
    new THREE.Vector3(-0.256, 0.125, 0.098),
    new THREE.Vector3(-0.253, 0.17, 0.238),
    new THREE.Vector3(-0.231, 0.243, 0.304),
  ]);
  const leftArmGeo = track(
    createTaperedSleeveGeometry(leftArmCurve, (t) =>
      THREE.MathUtils.lerp(0.078, 0.044, t)
    )
  );
  const leftArmMesh = new THREE.Mesh(leftArmGeo, bodiceMat);
  leftArmMesh.castShadow = true;
  upperBody.add(leftArmMesh);

  for (const side of [-1, 1]) {
    detail(upperBody, bodiceMat, side * 0.167, 0.438, 0.012, 0.105, 0.098, 0.113);
  }
  for (const curve of [rightArmCurve, leftArmCurve]) {
    const wrist = curve.getPointAt(0.977);
    const cuff = detail(upperBody, laceMat, wrist.x, wrist.y, wrist.z, 0.055, 0.038, 0.055);
    cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangentAt(0.977));
  }
  const gloveMat = track(new THREE.MeshStandardMaterial({ color: '#ebcfac', roughness: 0.82 }));
  detail(upperBody, gloveMat, -0.18, 0.168, 0.342, 0.066, 0.037, 0.043);
  detail(upperBody, gloveMat, -0.23, 0.246, 0.325, 0.043, 0.043, 0.055);

  // 6. Sculpted Neck & Dark Cerulean Scarf Collar
  const neckGeo = track(new THREE.CylinderGeometry(0.056, 0.068, 0.14, 16));
  const neckMesh = new THREE.Mesh(neckGeo, skinHandMat);
  neckMesh.position.set(0.0, 0.65, 0.02);
  upperBody.add(neckMesh);

  const collarGeo = track(new THREE.TorusGeometry(0.078, 0.026, 10, 22));
  const collarMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#344c5f'),
        roughness: 0.78,
      }),
      shared,
      { cacheKey: 'camille_collar_v2' }
    )
  );
  const collarMesh = new THREE.Mesh(collarGeo, collarMat);
  collarMesh.rotation.x = Math.PI * 0.46;
  collarMesh.position.set(0.0, 0.574, 0.016);
  upperBody.add(collarMesh);
  detail(upperBody, laceMat, 0, 0.608, 0.014, 0.091, 0.023, 0.087);
  for (const side of [-1, 1]) {
    detail(upperBody, collarMat, side * 0.049, 0.544, 0.106, 0.061, 0.028, 0.029, side * 0.32);
    detail(upperBody, collarMat, side * 0.026, 0.504, 0.133, 0.022, 0.055, 0.018, side * 0.45);
  }
  detail(upperBody, brassMat, 0, 0.542, 0.139, 0.023, 0.026, 0.012);
  detail(upperBody, laceMat, 0, 0.542, 0.148, 0.015, 0.018, 0.009);

  // 7. Sculpted Anatomical Head with Oil-Painted Impressionist Portrait
  const headGroup = new THREE.Group();
  headGroup.position.set(-0.018, 0.778, 0.046);
  // Camille looks gently back and slightly downward toward the viewer
  headGroup.rotation.set(0.28, 0.06, 0.065);
  upperBody.add(headGroup);

  const headGeo = track(createSculptedHeadGeometry(false));
  const headMesh = new THREE.Mesh(headGeo, portraitMat);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Sculpted Tousled Rear Chignon Hair Mass
  const chignonGeo = track(new THREE.SphereGeometry(0.095, 16, 14));
  chignonGeo.scale(1.15, 0.86, 1.05);
  const chignonMesh = new THREE.Mesh(chignonGeo, hairMat);
  chignonMesh.position.set(0.03, 0.02, -0.115);
  headGroup.add(chignonMesh);
  const chestnutMat = track(new THREE.MeshStandardMaterial({ color: '#664331', roughness: 0.9 }));
  for (const side of [-1, 1]) {
    detail(headGroup, skinHandMat, side * 0.111, -0.014, 0.005, 0.018, 0.036, 0.023);
    detail(headGroup, laceMat, side * 0.119, -0.054, 0.012, 0.009, 0.014, 0.009);
    for (let i = 0; i < 6; i++) {
      const a = 0.32 + i * 0.32;
      detail(headGroup, i === 2 ? chestnutMat : hairMat, side * Math.sin(a) * 0.095,
        0.112 - (i / 5) ** 1.6 * 0.108, Math.cos(a) * 0.089, 0.032, 0.058, 0.054,
        side * (1.36 - i * 0.19));
    }
  }

  // Softly Sculpted Straw/Linen Bonnet Crown & Swept Rim
  const bonnetGeo = track(createWovenStrawHatGeometry());
  bonnetGeo.scale(0.76, 0.57, 0.72);
  const bonnetMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#dbd4c3'),
        bumpMap: textures.impastoBump,
        bumpScale: 0.03,
        roughness: 0.80,
        side: THREE.DoubleSide,
      }),
      shared,
      { cacheKey: 'camille_bonnet_v2', shadowChroma: 0.52 }
    )
  );
  const bonnetMesh = new THREE.Mesh(bonnetGeo, bonnetMat);
  bonnetMesh.position.set(0.009, 0.123, -0.006);
  bonnetMesh.rotation.set(-0.09, 0.1, -0.09);
  bonnetMesh.castShadow = true;
  headGroup.add(bonnetMesh);
  detail(bonnetMesh, collarMat, 0, 0.049, 0, 0.123, 0.026, 0.116);
  for (let i = 0; i < 5; i++) {
    detail(bonnetMesh, i % 2 ? laceMat : sashMat, 0.096 + Math.sin(i * 2.5) * 0.031,
      0.064 + i * 0.006, -0.054 + Math.cos(i * 2.5) * 0.035, 0.026, 0.018, 0.033, i);
  }

  // 8. Layered Painterly Flowing Silk Veils, Scarf Tails & Wind-Blown Hair Strokes
  const veils: VeilRibbonRig[] = [];

  const mainVeil = createPainterlyVeilRibbon(0.81, 0.225, veilMat, 0.0, 0.24);
  mainVeil.mesh.position.set(0.07, 0.84, -0.02);
  upperBody.add(mainVeil.mesh);
  disposables.push(mainVeil.geometry);
  veils.push(mainVeil);

  const upperVeil = createPainterlyVeilRibbon(0.66, 0.135, veilMat, 1.7, 0.16);
  upperVeil.mesh.position.set(0.06, 0.90, -0.05);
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

  // 9. Museum-Grade Articulated Iconic Green-Lined Parasol
  const parasolPivot = new THREE.Group();
  parasolPivot.name = 'ParasolPivot';
  parasolPivot.position.copy(grip);
  const basePitch = -0.235;
  const baseRoll = 0.35;
  parasolPivot.rotation.set(basePitch, 0.38, baseRoll);
  upperBody.add(parasolPivot);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      detail(parasolPivot, gloveMat, 0, side * 0.044 + (i - 1.5) * 0.016, 0.014,
        0.037 - i * 0.0015, 0.01, 0.017, 0.08);
    }
    detail(parasolPivot, gloveMat, side * 0.024, side * 0.037, 0.02, 0.014, 0.033, 0.015, -0.56);
  }

  // Slender turned wooden bamboo shaft
  const shaftGeo = track(new THREE.CylinderGeometry(0.008, 0.011, 1.48, 12));
  const shaftMesh = new THREE.Mesh(shaftGeo, woodShaftMat);
  shaftMesh.position.y = 0.54;
  shaftMesh.castShadow = true;
  parasolPivot.add(shaftMesh);

  // Carved J-hook wooden handle below Camille's clasped hands
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.18, 0),
    new THREE.Vector3(0, -0.28, 0.015),
    new THREE.Vector3(0.048, -0.32, 0.03),
    new THREE.Vector3(0.088, -0.27, 0.025),
  ]);
  const handleGeo = track(new THREE.TubeGeometry(handleCurve, 14, 0.011, 10, false));
  parasolPivot.add(new THREE.Mesh(handleGeo, woodShaftMat));

  // Brushed brass ferrule finial & sliding runner collar
  const ferruleGeo = track(new THREE.ConeGeometry(0.014, 0.095, 12));
  const ferruleMesh = new THREE.Mesh(ferruleGeo, brassMat);
  ferruleMesh.position.y = 1.31;
  parasolPivot.add(ferruleMesh);

  const runnerGeo = track(new THREE.CylinderGeometry(0.024, 0.024, 0.068, 14));
  const runnerMesh = new THREE.Mesh(runnerGeo, brassMat);
  runnerMesh.position.y = 0.92;
  parasolPivot.add(runnerMesh);

  // Dual-sided Catenary Scalloped Canopy Group
  const parasolCanopyGroup = new THREE.Group();
  parasolCanopyGroup.position.y = 0.99;
  parasolPivot.add(parasolCanopyGroup);

  const canopyRadius = 0.788;
  const domeHeight = 0.28;
  const canopyGeo = track(createCatenaryParasolGeometry(canopyRadius, domeHeight, 10));
  const canopyOuter = new THREE.Mesh(canopyGeo, parasolOuterMat);
  canopyOuter.castShadow = true;
  canopyOuter.receiveShadow = true;
  const canopyUnder = new THREE.Mesh(canopyGeo, parasolUnderMat);
  parasolCanopyGroup.add(canopyOuter, canopyUnder);

  // Trace the underside profile so the silk stays attached to each rib as the canopy flexes.
  const ribPath = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return new THREE.Vector3(canopyRadius * t, domeHeight * (1 - t ** 1.78) - 0.005, 0);
  }));
  const ribGeo = track(new THREE.TubeGeometry(ribPath, 18, 0.005, 6));
  const strutGeo = track(new THREE.TubeGeometry(new THREE.LineCurve3(
    new THREE.Vector3(0, -0.07, 0), ribPath.getPoint(0.51)
  ), 1, 0.0033, 6));
  const rim = canopyGeo.attributes.position;
  const edging = Array.from({ length: 50 }, (_, i) => new THREE.Vector3().fromBufferAttribute(rim, rim.count - 51 + i));
  const piping = track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edging, true), 150, 0.006, 6, true));
  parasolCanopyGroup.add(new THREE.Mesh(piping, ribWoodMat));
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, ribWoodMat);
    rib.rotation.y = -ang;
    parasolCanopyGroup.add(rib);
    detail(rib, brassMat, canopyRadius, -0.006, 0, 0.011, 0.018, 0.011);

    const strut = new THREE.Mesh(strutGeo, brassMat);
    strut.rotation.y = -ang;
    parasolCanopyGroup.add(strut);
  }

  // Spring/damper kinematics state
  let curPitch = basePitch;
  let curRoll = baseRoll;
  let curBodySwayX = 0;
  let curBodySwayZ = 0;
  const _sample: WindSample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _localWind = new THREE.Vector3();
  const _invQuat = new THREE.Quaternion();
  const _worldQuat = new THREE.Quaternion();
  const _upAxis = new THREE.Vector3();
  const parasolTipLocal = new THREE.Vector3(0, 1.15, 0);

  const updateKinematics = (
    wind: WindEngine,
    dt: number,
    targetPitch: number,
    targetRoll: number,
    flutterAmp: number
  ) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;

    wind.sampleWind(root.position.x, root.position.y + 2.1, root.position.z, _sample);

    const trembleX = Math.sin(t * 17.5) * 0.017 * flutterAmp + Math.cos(t * 24.0) * 0.009 * flutterAmp;
    const trembleZ = Math.cos(t * 15.2) * 0.020 * flutterAmp;

    curPitch = THREE.MathUtils.damp(curPitch, basePitch + targetPitch, 9.0, clampedDt);
    curRoll = THREE.MathUtils.damp(curRoll, baseRoll + targetRoll, 9.0, clampedDt);
    parasolPivot.rotation.set(curPitch + trembleX, 0.38, curRoll + trembleZ);

    const breathe = 1.0 + Math.sin(t * 11.2) * 0.011 * flutterAmp;
    parasolCanopyGroup.scale.set(breathe, 1.0 + flutterAmp * 0.022, breathe);

    // Subtle organic torso sway into the breeze
    const leanTargetZ = THREE.MathUtils.clamp(-_sample.vx * 0.0048, -0.08, 0.08);
    const leanTargetX = THREE.MathUtils.clamp(_sample.vz * 0.0044, -0.07, 0.07);
    curBodySwayX = THREE.MathUtils.damp(curBodySwayX, leanTargetX, 4.5, clampedDt);
    curBodySwayZ = THREE.MathUtils.damp(curBodySwayZ, leanTargetZ, 4.5, clampedDt);
    upperBody.rotation.set(curBodySwayX, Math.sin(t * 0.65) * 0.022, curBodySwayZ);

    // Transform live 3D wind vector into upperBody local space for authentic silk veil streaming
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
      const posAttr = vRig.geometry.attributes.position as THREE.BufferAttribute;
      const base = vRig.basePositions;

      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const frac = THREE.MathUtils.clamp(bx / vRig.length, 0, 1);
        const flex = Math.pow(frac, 1.25);

        const droop = -vRig.droopBias * frac * frac * (1.0 - Math.min(0.9, windStrength * 0.68));
        const waveA = Math.sin(frac * 5.8 - wavePhase + vRig.phaseOffset) * 0.11 * flex * windStrength;
        const waveB = Math.cos(frac * 10.2 - wavePhase * 1.42 + vRig.phaseOffset * 1.6) * 0.045 * flex * windStrength;

        const px = dirX * bx + (-dirZ) * waveA;
        const twist = Math.sin(frac * 6 - wavePhase + vRig.phaseOffset) * frac;
        const py = by * Math.cos(twist) + dirY * bx * 0.42 + droop + waveB * 1.1;
        const pz = dirZ * bx + dirX * waveA + by * Math.sin(twist);

        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;
      vRig.geometry.computeVertexNormals();
    }
  };

  const getParasolWorldFrame = (centerOut: THREE.Vector3, axisOut: THREE.Vector3) => {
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
    },
  };
}

/**
 * Constructs young Jean Monet with anatomical child proportions, oil-painted portrait face,
 * pleated cerulean linen smock, and organic woven straw sun hat—nestled naturally in the meadow.
 */
export function buildJeanMonet(
  textures: PainterlyTextureSet,
  shared: SharedPainterlyUniforms
): JeanMonetRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  root.name = 'JeanMonet';
  const { x: jeanX, z: jeanZ } = jeanPosition;
  const detail = createDetailPainter(track(new THREE.SphereGeometry(1, 16, 12)));
  root.position.set(jeanX, groundHeightAt(jeanX, jeanZ) - 0.04, jeanZ);
  root.rotation.y = 0.08;

  const smockMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.smockAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.009,
        roughness: 0.86,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: 'jean_smock_v2',
        windCloth: true,
        clothPinY: 0.98,
        clothAmplitude: 0.09,
        shadowChroma: 0.58,
        rimLight: 0.22,
      }
    )
  );

  const portraitMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.jeanPortraitAlbedo,
        emissiveMap: textures.jeanPortraitAlbedo,
        emissive: 0xffdfbf,
        emissiveIntensity: 0.16,
        roughness: 0.86,
        metalness: 0.0,
      }),
      shared,
      { cacheKey: 'jean_portrait_v2', shadowChroma: 0.30, rimLight: 0.06 }
    )
  );

  const hatMat = track(
    applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.strawHatAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.042,
        roughness: 0.84,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      shared,
      { cacheKey: 'jean_hat_v2', shadowChroma: 0.42, rimLight: 0.24 }
    )
  );

  const ribbonMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3b4e5a'),
      roughness: 0.72,
      metalness: 0.0,
    })
  );

  // 1. Pleated Cerulean Linen Smock
  const smockGeo = track(createChildSmockGeometry());
  const smockMesh = new THREE.Mesh(smockGeo, smockMat);
  smockMesh.castShadow = true;
  smockMesh.receiveShadow = true;
  root.add(smockMesh);

  // 2. Sculpted Tapered Child Sleeves
  const leftSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.139, 0.862, 0.01),
    new THREE.Vector3(-0.209, 0.708, 0.024),
    new THREE.Vector3(-0.224, 0.514, 0.114),
  ]);
  const rightSleeveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.139, 0.862, 0.01),
    new THREE.Vector3(0.215, 0.69, 0.028),
    new THREE.Vector3(0.224, 0.514, 0.114),
  ]);
  const lSleeveGeo = track(createTaperedSleeveGeometry(leftSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));
  const rSleeveGeo = track(createTaperedSleeveGeometry(rightSleeveCurve, (t) => THREE.MathUtils.lerp(0.072, 0.052, t), 14, 12));
  const lSleeve = new THREE.Mesh(lSleeveGeo, smockMat);
  const rSleeve = new THREE.Mesh(rSleeveGeo, smockMat);
  lSleeve.castShadow = true;
  rSleeve.castShadow = true;
  root.add(lSleeve, rSleeve);

  const linen = track(new THREE.MeshStandardMaterial({ color: '#fff5de' }));
  const skin = track(new THREE.MeshStandardMaterial({ color: '#d89973' }));
  const leather = track(new THREE.MeshStandardMaterial({ color: '#563d33' }));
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
    detail(root, linen, 0, 0.69 - i * 0.076, 0.154 + i * 0.009, 0.012, 0.012, 0.012);
  }

  // 3. Soft Neck Collar & Sculpted Child Portrait Head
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

  // 4. Organic Woven Straw Hat with Ribbon Band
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

  const _sample: WindSample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };

  const update = (wind: WindEngine, dt: number) => {
    const clampedDt = Math.min(dt, 0.05);
    wind.sampleWind(root.position.x, root.position.y + 1.2, root.position.z, _sample);
    const swayZ = THREE.MathUtils.clamp(-_sample.vx * 0.0055, -0.065, 0.065);
    const swayX = THREE.MathUtils.clamp(_sample.vz * 0.0048, -0.055, 0.055);
    root.rotation.z = THREE.MathUtils.damp(root.rotation.z, swayZ, 4.0, clampedDt);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, swayX, 4.0, clampedDt);

    const hatFlutter = Math.sin(wind.elapsedTime * 7.0) * 0.025 * THREE.MathUtils.clamp(_sample.speed / 12, 0, 1.2);
    hatGroup.rotation.z = THREE.MathUtils.damp(hatGroup.rotation.z, -0.04 - swayZ * 1.3 + hatFlutter, 6.0, clampedDt);
  };

  return {
    root,
    hatGroup,
    update,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
