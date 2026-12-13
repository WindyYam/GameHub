import * as THREE from "three";
import { createInteriorTextures, PLAQUE_SLOTS } from "./interiorTextures.js";

// The ship cabin lives in its own metre-scale scene rendered cleanly with the outer space view
// visible through armored viewports and skylight. Ship-local axes: +X starboard, +Y up, -Z forward.
// The cabin scene never moves; SpaceFlightEngine rotates the space camera instead.

export const FLOOR_Y = -1.5;
const CEIL_Y = 1.8;
const EYE_HEIGHT = 1.68;
const PLAYER_RADIUS = 0.34;
const WALK_SPEED = 2.7;
const Z_FRONT = -9;
const Z_REAR = 8;
const Z_SHOULDER = -5.5;
const HALF_W = 3.8;
const FRONT_HALF = 2.6;
const PLAN = [
  [-FRONT_HALF, Z_FRONT],
  [FRONT_HALF, Z_FRONT],
  [HALF_W, Z_SHOULDER],
  [HALF_W, Z_REAR],
  [-HALF_W, Z_REAR],
  [-HALF_W, Z_SHOULDER]
];
const HOLO = { x: 0, z: -3 };
const HOLO_Y = FLOOR_Y + 1.24;
const HELM_EYE = new THREE.Vector3(0, FLOOR_Y + 1.44, -0.52);
const HELM_PITCH = -0.12;
const WALL_T = 0.36;
const WAINSCOT = FLOOR_Y + 1.02;

const LAYER_OPAQUE = 0;
const LAYER_TRANS = 1;

export const BIOME_COLORS = {
  terrestrial: 0x4aa3ff,
  volcanic: 0xff6a3a,
  gas_giant: 0xe8c48a,
  ringed_ice_giant: 0x8fd8ff,
  emerald_jungle: 0x56e08f,
  cryogenic: 0xbfe8ff,
  barren_crater: 0xb8ad9d
};

const COLLIDERS = [
  { type: "circle", x: HOLO.x, z: HOLO.z, r: 1.62 },
  { type: "circle", x: 0, z: -0.35, r: 0.44 },
  { type: "box", x0: -2.55, x1: 2.55, z0: -9, z1: -7.95 },
  { type: "circle", x: -1.45, z: -7.25, r: 0.44 },
  { type: "circle", x: 1.45, z: -7.25, r: 0.44 },
  { type: "circle", x: -3.08, z: 1.0, r: 0.8 },
  { type: "box", x0: -3.8, x1: -2.85, z0: 2.05, z1: 3.55 },
  { type: "box", x0: 2.75, x1: 3.8, z0: -0.45, z1: 2.3 },
  { type: "box", x0: -3.8, x1: -2.62, z0: 4.2, z1: 7.45 },
  { type: "box", x0: 2.6, x1: 3.8, z0: 4.2, z1: 7.45 },
  { type: "box", x0: -3.8, x1: -1.25, z0: 7.35, z1: 8 },
  { type: "box", x0: 1.25, x1: 3.8, z0: 7.35, z1: 8 }
];

const INTERACTABLES = [
  { id: "helm", x: 0, z: -0.9, range: 2.15, label: "Take the helm" },
  { id: "map", x: 2.35, z: 0.9, range: 1.95, label: "Open the star map" },
  { id: "hangar", x: -2.1, z: 2.75, range: 1.85, label: "Ship configuration" },
  { id: "airlock", x: 0, z: 6.7, range: 1.95, label: "Airlock" }
];

// ---------------------------------------------------------------- geometry helpers

function metreUV(geo, cx = 0, cy = 0, cz = 0) {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  if (!pos || !nor || !uv) return geo;
  for (let i = 0; i < pos.count; i++) {
    const ax = Math.abs(nor.getX(i));
    const ay = Math.abs(nor.getY(i));
    const az = Math.abs(nor.getZ(i));
    const x = pos.getX(i) + cx;
    const y = pos.getY(i) + cy;
    const z = pos.getZ(i) + cz;
    if (ax >= ay && ax >= az) uv.setXY(i, z * 0.5, y * 0.5);
    else if (ay >= az) uv.setXY(i, x * 0.5, z * 0.5);
    else uv.setXY(i, x * 0.5, y * 0.5);
  }
  return geo;
}

function planShape(holes = []) {
  const shape = new THREE.Shape();
  PLAN.forEach(([x, z], i) => (i ? shape.lineTo(x, -z) : shape.moveTo(x, -z)));
  for (const [x0, x1, z0, z1] of holes) {
    const hole = new THREE.Path();
    hole.moveTo(x0, -z0);
    hole.lineTo(x0, -z1);
    hole.lineTo(x1, -z1);
    hole.lineTo(x1, -z0);
    hole.closePath();
    shape.holes.push(hole);
  }
  return shape;
}

function slab(holes, depth, y) {
  const geo = new THREE.ExtrudeGeometry(planShape(holes), { depth, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, y, 0);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 0.5);
  return geo;
}

function roundedRectShape(w, h, r) {
  const rr = Math.min(r, w * 0.48, h * 0.48);
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + h - rr);
  s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  s.lineTo(x + rr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

function roundedBox(w, h, d, r, bevel = 0.018) {
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {
    depth: Math.max(0.002, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
    curveSegments: 4
  });
  geo.translate(0, 0, -(d - bevel * 2) / 2);
  return geo;
}

// Curved arched botanical leaf blade geometry (much more organic than stretched spheres).
function buildLeafGeometry() {
  const segs = 5;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const width = Math.sin(t * Math.PI) * 0.055 * (1 - t * 0.25);
    const y = t * 0.34 - t * t * 0.09;
    const z = t * t * 0.22;
    const midLift = Math.sin(t * Math.PI) * 0.012;
    positions.push(-width, y, z, 0, y + midLift, z - 0.006, width, y, z);
    uvs.push(0, t, 0.5, t, 1, t);
    if (i < segs) {
      const a = i * 3;
      const b = a + 3;
      indices.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Plaque quad mapped directly into the shared 2x4 plaque texture atlas.
function plaqueGeometry(w, h, slot) {
  const geo = new THREE.PlaneGeometry(w, h);
  const cols = 2;
  const rows = 4;
  const col = slot % cols;
  const row = Math.floor(slot / cols);
  const u0 = col / cols + 0.004;
  const u1 = (col + 1) / cols - 0.004;
  const v1 = 1 - row / rows - 0.004;
  const v0 = 1 - (row + 1) / rows + 0.004;
  const uv = geo.attributes.uv;
  uv.setXY(0, u0, v1);
  uv.setXY(1, u1, v1);
  uv.setXY(2, u0, v0);
  uv.setXY(3, u1, v0);
  return geo;
}

// ---------------------------------------------------------------- custom shaders

function holoMaterial(color, opacity = 0.6, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity }
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vP = position;
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime; uniform vec3 uColor; uniform float uOpacity;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        #include <logdepthbuf_fragment>
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.9);
        float scan = 0.5 + 0.5 * sin(vP.y * 65.0 - uTime * 2.4);
        float pulse = 0.95 + 0.05 * sin(uTime * 22.0 + vP.x * 7.0);
        vec3 c = uColor * (0.42 + 1.55 * f + 0.28 * scan) * pulse;
        gl_FragColor = vec4(c, uOpacity * (0.3 + f * 0.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    ...extra
  });
}

function coreMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uA: { value: new THREE.Color(0.28, 0.95, 1.45) },
      uB: { value: new THREE.Color(1.4, 0.72, 0.24) }
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vP = position;
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime; uniform vec3 uA; uniform vec3 uB;
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main() {
        #include <logdepthbuf_fragment>
        float band = 0.5 + 0.5 * sin(vP.y * 7.5 - uTime * 2.8);
        float swirl = 0.5 + 0.5 * sin(vP.y * 28.0 + uTime * 4.5 + atan(vP.z, vP.x) * 3.0);
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.4);
        vec3 c = mix(uA, uB, smoothstep(0.58, 1.0, band)) * (0.45 + 0.55 * band + 0.25 * swirl) * (0.45 + f);
        gl_FragColor = vec4(c * 0.42, 0.62);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
}

// ---------------------------------------------------------------- dynamic HUD screens (pre-baked static bg + mipmap-free uploads)

const fmtSpeed = (ms) => (ms >= 1e4 ? `${(ms / 1e3).toFixed(1)} km/s` : `${Math.round(ms)} m/s`);
const fmtDist = (km) =>
  km >= 1e6 ? `${(km / 1e6).toFixed(2)} Mkm` : km >= 1e3 ? `${(km / 1e3).toFixed(1)} Mm` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
const MONO = '"JetBrains Mono", monospace';

function makeScreen(w, h, drawBg, drawDyn) {
  const bgCanvas = document.createElement("canvas");
  bgCanvas.width = w;
  bgCanvas.height = h;
  if (drawBg) drawBg(bgCanvas.getContext("2d"), w, h);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 1;
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: true });
  return {
    material,
    texture,
    w,
    h,
    redraw(st, t) {
      ctx.drawImage(bgCanvas, 0, 0);
      drawDyn(ctx, w, h, st, t);
      texture.needsUpdate = true;
    }
  };
}

function drawTableBg(c, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  c.fillStyle = "#061019";
  c.fillRect(0, 0, w, h);
  const grad = c.createRadialGradient(cx, cy, 18, cx, cy, w * 0.5);
  grad.addColorStop(0, "rgba(38,118,152,0.32)");
  grad.addColorStop(0.65, "rgba(14,42,60,0.22)");
  grad.addColorStop(1, "rgba(4,12,20,0)");
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);

  c.strokeStyle = "rgba(110,210,240,0.48)";
  c.lineWidth = 1.5;
  for (const r of [240, 214, 152, 92]) {
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.stroke();
  }
  c.strokeStyle = "rgba(110,210,240,0.2)";
  c.beginPath();
  c.moveTo(cx - 240, cy);
  c.lineTo(cx + 240, cy);
  c.moveTo(cx, cy - 240);
  c.lineTo(cx, cy + 240);
  c.stroke();

  c.strokeStyle = "rgba(130,220,245,0.6)";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const len = i % 6 === 0 ? 15 : 7;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
    c.lineTo(cx + Math.cos(a) * (240 - len), cy + Math.sin(a) * (240 - len));
    c.stroke();
  }
}

function drawTableDyn(c, w, h, st, t) {
  const cx = w / 2;
  const cy = h / 2;
  const arc = (a0, a1, frac, color, label) => {
    c.lineWidth = 12;
    c.strokeStyle = "rgba(50,90,112,0.4)";
    c.beginPath();
    c.arc(cx, cy, 190, a0, a1);
    c.stroke();
    c.strokeStyle = color;
    c.beginPath();
    c.arc(cx, cy, 190, a0, a0 + (a1 - a0) * Math.max(0.01, Math.min(1, frac)));
    c.stroke();
    const am = (a0 + a1) / 2;
    c.save();
    c.translate(cx + Math.cos(am) * 168, cy + Math.sin(am) * 168);
    c.rotate(am + Math.PI / 2);
    c.fillStyle = color;
    c.font = `600 14px ${MONO}`;
    c.textAlign = "center";
    c.fillText(label, 0, 0);
    c.restore();
  };
  arc(Math.PI * 1.08, Math.PI * 1.42, st.throttle, "#64dcff", "THROTTLE");
  arc(Math.PI * 1.58, Math.PI * 1.92, st.fuelPct / 100, "#7ae59f", "FUEL");
  arc(Math.PI * 0.58, Math.PI * 0.92, Math.min(1, st.hullTempC / 400), "#f2a64d", "HULL TEMP");

  c.textAlign = "center";
  c.fillStyle = "#dcf6ff";
  c.font = `700 28px ${MONO}`;
  c.fillText(fmtSpeed(st.speedMs), cx, h - 106);
  c.font = `500 14px ${MONO}`;
  c.fillStyle = "rgba(160,218,236,0.85)";
  c.fillText(`ALT ${fmtDist(st.altitudeKm)}  ·  ${st.phase}`, cx, h - 82);
  c.fillText(`TGT ${st.targetName}  ${fmtDist(st.targetDistanceKm)}`, cx, h - 62);
  c.fillStyle = st.hyper ? "#66e8ff" : `rgba(242,188,108,${0.65 + 0.35 * Math.sin(t * 2.5)})`;
  c.fillText(st.hyper ? "HYPERDRIVE ENGAGED" : st.gear ? "LANDING GEAR DEPLOYED" : "FLIGHT SYSTEMS NOMINAL", cx, 64);
}

function drawNavBg(c, w, h) {
  c.fillStyle = "#07111a";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(100,196,232,0.08)";
  c.fillRect(0, 0, w, 68);
  c.strokeStyle = "rgba(110,198,230,0.42)";
  c.lineWidth = 2;
  c.strokeRect(8, 8, w - 16, h - 16);
  c.strokeStyle = "rgba(110,198,230,0.22)";
  c.beginPath();
  c.moveTo(20, 78);
  c.lineTo(w - 20, 78);
  c.moveTo(20, h - 46);
  c.lineTo(w - 20, h - 46);
  c.stroke();
  c.fillStyle = "#86dcf7";
  c.font = `700 26px Oxanium, ${MONO}`;
  c.textAlign = "left";
  c.fillText("ASTROMETRICS · SYSTEM CHART", 22, 42);
}

function drawNavDyn(c, w, h, st, t) {
  c.textAlign = "left";
  c.font = `500 14px ${MONO}`;
  c.fillStyle = "rgba(176,222,238,0.82)";
  c.fillText(`${st.systemName}  ·  SPECTRAL CLASS ${st.starClass}`, 22, 64);
  const rows = st.bodies || [];
  rows.slice(0, 6).forEach((b, i) => {
    const y = 108 + i * 32;
    const sel = b.id === st.targetId;
    if (sel) {
      c.fillStyle = "rgba(74,186,224,0.2)";
      c.fillRect(18, y - 20, w - 36, 27);
      c.fillStyle = "#62d8ff";
      c.fillRect(18, y - 20, 4, 27);
    }
    c.fillStyle = `#${b.color.toString(16).padStart(6, "0")}`;
    c.beginPath();
    c.arc(36, y - 6, 6.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = sel ? "#ffffff" : "#b8dfec";
    c.font = `${sel ? 700 : 500} 17px ${MONO}`;
    c.fillText(b.name, 54, y);
    if (sel) {
      c.textAlign = "right";
      c.fillStyle = "#f2b86d";
      c.font = `600 14px ${MONO}`;
      c.fillText("LOCKED TGT", w - 26, y);
      c.textAlign = "left";
    }
  });
  c.fillStyle = `rgba(244,194,116,${0.65 + 0.35 * Math.sin(t * 2.5)})`;
  c.font = `600 15px ${MONO}`;
  c.fillText("PRESS [F]  ·  OPEN INTERACTIVE STAR MAP", 22, h - 20);
}

function drawEngineeringBg(c, w, h) {
  c.fillStyle = "#0b1116";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(235,164,74,0.1)";
  c.fillRect(0, 0, w, 50);
  c.strokeStyle = "rgba(235,164,74,0.45)";
  c.lineWidth = 2;
  c.strokeRect(8, 8, w - 16, h - 16);
  c.fillStyle = "#f2b86d";
  c.font = `700 22px Oxanium, ${MONO}`;
  c.textAlign = "left";
  c.fillText("ENGINEERING · PROPULSION", 22, 36);
}

function drawEngineeringDyn(c, w, h, st, t) {
  const bar = (y, label, frac, color, pctText) => {
    c.textAlign = "left";
    c.font = `500 13px ${MONO}`;
    c.fillStyle = "rgba(220,230,238,0.85)";
    c.fillText(label, 22, y);
    c.textAlign = "right";
    c.fillStyle = color;
    c.fillText(pctText, w - 22, y);
    c.fillStyle = "rgba(255,255,255,0.09)";
    c.fillRect(22, y + 6, w - 44, 12);
    c.fillStyle = color;
    c.fillRect(22, y + 6, (w - 44) * Math.max(0, Math.min(1, frac)), 12);
  };
  const core = 0.85 + 0.04 * Math.sin(t * 1.5) + 0.02 * Math.sin(t * 4.3);
  bar(76, "FUSION REACTOR OUTPUT", core, "#f2b155", `${Math.round(core * 100)}%`);
  bar(118, "PROPELLANT RESERVE", st.fuelPct / 100, "#6de096", `${Math.round(st.fuelPct)}%`);
  bar(160, "THERMAL SHIELD LOAD", Math.min(1, st.hullTempC / 400), "#eb7b5c", `${Math.round(st.hullTempC)}°C`);
  c.textAlign = "left";
  c.fillStyle = "rgba(130,218,244,0.9)";
  c.font = `600 14px ${MONO}`;
  c.fillText("PRESS [F]  ·  OPEN SHIP CONFIGURATION", 22, h - 20);
}

function drawRadarBg(c, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  const rad = h * 0.42;
  c.fillStyle = "#061218";
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(92,216,196,0.34)";
  c.lineWidth = 1.5;
  for (const r of [0.25, 0.5, 0.75, 1.0]) {
    c.beginPath();
    c.arc(cx, cy, r * rad, 0, Math.PI * 2);
    c.stroke();
  }
  c.beginPath();
  c.moveTo(cx - rad, cy);
  c.lineTo(cx + rad, cy);
  c.moveTo(cx, cy - rad);
  c.lineTo(cx, cy + rad);
  c.stroke();
  c.fillStyle = "rgba(120,224,206,0.75)";
  c.font = `600 13px ${MONO}`;
  c.textAlign = "left";
  c.fillText("PROXIMITY LIDAR", 16, 26);
}

function drawRadarDyn(c, w, h, st, t) {
  const cx = w / 2;
  const cy = h / 2;
  const rad = h * 0.42;
  const a = t * 1.4;
  // Fast Canvas2D wedge sweep (avoids expensive createConicGradient stalls)
  for (let i = 0; i < 6; i++) {
    const a0 = a - i * 0.11;
    const a1 = a0 - 0.12;
    c.fillStyle = `rgba(92,235,204,${0.26 * (1 - i / 6)})`;
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, rad, a1, a0);
    c.closePath();
    c.fill();
  }
  c.strokeStyle = "rgba(140,255,228,0.85)";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(cx, cy);
  c.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  c.stroke();

  c.fillStyle = "#c8fff2";
  for (let i = 0; i < 5; i++) {
    const ang = i * 1.37 + 0.4;
    const rr = (0.28 + 0.52 * ((i * 0.37) % 1)) * rad;
    c.beginPath();
    c.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 3, 0, Math.PI * 2);
    c.fill();
  }
}

function drawWaveBg(c, w, h) {
  c.fillStyle = "#071019";
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(100,192,226,0.16)";
  c.lineWidth = 1;
  for (let x = 24; x < w; x += 32) {
    c.beginPath();
    c.moveTo(x, 12);
    c.lineTo(x, h - 60);
    c.stroke();
  }
  for (let y = 24; y < h - 60; y += 28) {
    c.beginPath();
    c.moveTo(12, y);
    c.lineTo(w - 12, y);
    c.stroke();
  }
  c.fillStyle = "rgba(130,214,240,0.75)";
  c.font = `600 13px ${MONO}`;
  c.textAlign = "left";
  c.fillText("ORBITAL TELEMETRY", 16, 24);
}

function drawWaveDyn(c, w, h, st, t) {
  c.strokeStyle = "rgba(242,180,86,0.92)";
  c.lineWidth = 2.2;
  c.beginPath();
  for (let x = 14; x < w - 14; x += 6) {
    const y = h * 0.42 + Math.sin(x * 0.045 + t * 2.2) * 20 + Math.sin(x * 0.14 - t * 4.5) * 7;
    x === 14 ? c.moveTo(x, y) : c.lineTo(x, y);
  }
  c.stroke();

  c.strokeStyle = "rgba(104,218,248,0.92)";
  c.beginPath();
  for (let x = 14; x < w - 14; x += 6) {
    const y = h * 0.42 + Math.sin(x * 0.07 - t * 1.7) * 13 + Math.cos(x * 0.2 + t * 2.8) * 5;
    x === 14 ? c.moveTo(x, y) : c.lineTo(x, y);
  }
  c.stroke();

  c.fillStyle = "#dcf6ff";
  c.font = `700 22px ${MONO}`;
  c.textAlign = "left";
  c.fillText(fmtSpeed(st.speedMs), 16, h - 34);
  c.font = `500 13px ${MONO}`;
  c.fillStyle = "rgba(154,216,236,0.82)";
  c.fillText(`ALT ${fmtDist(st.altitudeKm)}  ·  THR ${Math.round(st.throttle * 100)}%`, 16, h - 14);
}

// ---------------------------------------------------------------- interior

export class ShipInterior {
  constructor(renderer, { shadows = true } = {}) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 80);
    this._camFov = 70;
    this._camAspect = 16 / 9;

    this.visible = false;
    this.time = 0;
    this.pos = new THREE.Vector2(0, 1.2);
    this.vel = new THREE.Vector2();
    this.yaw = 0;
    this.pitch = 0;
    this.bobPhase = 0;
    this.helm = false;
    this.helmT = 0;
    this.speed = 0;
    this.screenClock = 0;
    this.screenCursor = 0;
    this.status = {
      speedMs: 0,
      altitudeKm: 0,
      throttle: 0.5,
      fuelPct: 100,
      hullTempC: 22,
      phase: "ORBIT",
      targetName: "—",
      targetDistanceKm: 0,
      systemName: "—",
      starClass: "G",
      gear: false,
      hyper: false,
      bodies: [],
      targetId: ""
    };

    this.tex = createInteriorTextures(renderer);
    this.flow = this.tex.flowCyan;
    this.staticHoloMats = [];
    this.dynamicHoloMats = [];
    this.spinners = [];
    this.screens = [];
    this.disposables = [];
    this.flowMats = {};
    this.shadows = false; // Crisp directional + local lighting without shadow-pass cost
    this.holoDots = new Map();
    this.holoSystemKey = null;

    this.scene.environment = this.tex.env;
    this.scene.environmentIntensity = 0.72;
    this.scene.fog = new THREE.FogExp2(0x0b1018, 0.008);

    this.buildMaterials();
    this.buildLights();
    this.buildShell();
    this.buildBridge();
    this.buildHoloTable();
    this.buildReactor();
    this.buildNavTerminal();
    this.buildQuarters();
    this.buildGarden();
    this.buildRear();
    this.buildDecor();
    this.mergeStatic();
    this.assignLayers();
    this.freezeStatic();
    this.buildDepthResetPass();

    // Prime every dynamic screen once so the very first frame is sharp
    for (const s of this.screens) s.redraw(this.status, 0);
  }

  // Fullscreen single-triangle pass that resets depth to 1.0 ONLY in window pixels (stencil == 0),
  // preserving opaque cabin wall depth before transparent glass/holograms render over space.
  buildDepthResetPass() {
    this._depthResetScene = new THREE.Scene();
    this._depthResetCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 1, 3, -1, 1, -1, 3, 1], 3));
    const mat = new THREE.ShaderMaterial({
      vertexShader: "void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",
      fragmentShader: "void main(){ gl_FragColor = vec4(0.0); }",
      colorWrite: false,
      depthWrite: true,
      depthTest: true,
      depthFunc: THREE.AlwaysDepth
    });
    const tri = new THREE.Mesh(geo, mat);
    tri.frustumCulled = false;
    this._depthResetScene.add(tri);
    this.disposables.push(geo, mat);
  }

  // Collapse static opaque meshes into one indexed draw call per shared material.
  mergeStatic() {
    this.scene.updateMatrixWorld(true);
    const shared = new Set([
      ...Object.values(this.m),
      ...Object.values(this.flowMats)
    ]);
    shared.delete(this.m.redGlow);
    shared.delete(this.m.greenGlow);
    const live = new Set(this.spinners.map((sp) => sp.obj));
    live.add(this.holo);
    if (this.airlockLamp) live.add(this.airlockLamp);
    const isLive = (o) => {
      for (let p = o; p; p = p.parent) if (live.has(p)) return true;
      return false;
    };

    const groups = new Map();
    this.scene.traverse((o) => {
      if (!o.isMesh || !shared.has(o.material) || o.material.transparent || isLive(o)) return;
      if (!groups.has(o.material)) groups.set(o.material, []);
      groups.get(o.material).push(o);
    });

    for (const [mat, meshes] of groups) {
      if (meshes.length < 2) continue;
      let totalVerts = 0;
      let totalIdx = 0;
      const prepared = [];
      for (const mesh of meshes) {
        const g = mesh.geometry.clone();
        g.applyMatrix4(mesh.matrixWorld);
        const pos = g.attributes.position;
        if (!pos) {
          g.dispose();
          continue;
        }
        if (!g.attributes.normal) g.computeVertexNormals();
        const vCount = pos.count;
        const idxAttr = g.index;
        const iCount = idxAttr ? idxAttr.count : vCount;
        prepared.push({ g, vCount, iCount, idxAttr });
        totalVerts += vCount;
        totalIdx += iCount;
      }

      const posArr = new Float32Array(totalVerts * 3);
      const norArr = new Float32Array(totalVerts * 3);
      const uvArr = new Float32Array(totalVerts * 2);
      const idxArr = totalVerts > 65535 ? new Uint32Array(totalIdx) : new Uint16Array(totalIdx);

      let vOff = 0;
      let iOff = 0;
      for (const { g, vCount, iCount, idxAttr } of prepared) {
        posArr.set(g.attributes.position.array, vOff * 3);
        norArr.set(g.attributes.normal.array, vOff * 3);
        if (g.attributes.uv) uvArr.set(g.attributes.uv.array, vOff * 2);
        if (idxAttr) {
          const src = idxAttr.array;
          for (let k = 0; k < iCount; k++) idxArr[iOff + k] = src[k] + vOff;
        } else {
          for (let k = 0; k < iCount; k++) idxArr[iOff + k] = vOff + k;
        }
        vOff += vCount;
        iOff += iCount;
        g.dispose();
      }

      const merged = new THREE.BufferGeometry();
      merged.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
      merged.setAttribute("normal", new THREE.BufferAttribute(norArr, 3));
      merged.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
      merged.setIndex(new THREE.BufferAttribute(idxArr, 1));
      const mesh = new THREE.Mesh(merged, mat);
      this.scene.add(mesh);
      this.disposables.push(merged);

      for (const m of meshes) {
        // Re-parent any non-merged children (like dynamic screens mounted on bezels) before removing mesh
        if (m.children.length) {
          for (const ch of [...m.children]) {
            this.scene.attach(ch);
          }
        }
        m.parent?.remove(m);
      }
    }
  }

  assignLayers() {
    this.scene.traverse((o) => {
      if (o.isLight) {
        o.layers.enableAll();
        return;
      }
      if (!o.isMesh && !o.isLine) return;
      const mat = o.material;
      const isTrans = !!(mat && (mat.transparent || mat.blending === THREE.AdditiveBlending));
      o.layers.set(isTrans ? LAYER_TRANS : LAYER_OPAQUE);
    });
  }

  // Only animated objects recompute matrices every frame.
  freezeStatic() {
    this.scene.updateMatrixWorld(true);
    const live = new Set(this.spinners.map((sp) => sp.obj));
    live.add(this.holo);
    this.scene.traverse((o) => {
      if (o === this.scene || live.has(o) || o.isLight) return;
      for (let p = o.parent; p; p = p.parent) if (p === this.holo) return;
      o.matrixAutoUpdate = false;
    });
  }

  // ------------------------------------------------------------ materials

  buildMaterials() {
    const t = this.tex;
    const pbr = (set, o) =>
      new THREE.MeshStandardMaterial({
        map: set.map,
        normalMap: set.normal,
        roughnessMap: set.rough,
        normalScale: new THREE.Vector2(0.85, 0.85),
        ...o
      });
    this.m = {
      // Bright, clean aerospace composite upper bulkheads & ceiling coffers
      wallLight: pbr(t.wallLight, { color: 0xdce2ea, metalness: 0.16, roughness: 0.82, envMapIntensity: 0.78 }),
      wallDark: pbr(t.wallDark, { color: 0x9aa6b4, metalness: 0.48, roughness: 0.78, envMapIntensity: 0.92 }),
      ceiling: pbr(t.ceiling, { color: 0xcfd6df, metalness: 0.18, roughness: 0.84, envMapIntensity: 0.72 }),
      floor: pbr(t.floor, {
        color: 0xbec6d0,
        metalness: 0.62,
        roughness: 0.72,
        envMapIntensity: 0.9,
        normalScale: new THREE.Vector2(0.75, 0.75)
      }),
      // Secondary metallic & tactile spacecraft hardware materials
      titanium: new THREE.MeshStandardMaterial({ color: 0xb6c0cb, metalness: 0.86, roughness: 0.28, envMapIntensity: 1.15 }),
      graphite: new THREE.MeshStandardMaterial({ color: 0x2a323d, metalness: 0.56, roughness: 0.44, envMapIntensity: 0.85 }),
      copper: new THREE.MeshStandardMaterial({ color: 0xb68657, metalness: 0.82, roughness: 0.32, envMapIntensity: 1.05 }),
      ceramic: new THREE.MeshStandardMaterial({ color: 0xdce2e8, metalness: 0.08, roughness: 0.34, envMapIntensity: 0.85 }),
      berthPad: new THREE.MeshStandardMaterial({ color: 0xd6d0c4, metalness: 0.0, roughness: 0.88, envMapIntensity: 0.45 }),
      podGlass: new THREE.MeshStandardMaterial({
        color: 0x101c28,
        metalness: 0.35,
        roughness: 0.14,
        transparent: true,
        opacity: 0.36,
        envMapIntensity: 1.2
      }),
      leather: pbr(t.upholstery, {
        color: 0xb8c2ce,
        metalness: 0.06,
        roughness: 0.74,
        envMapIntensity: 0.6,
        normalScale: new THREE.Vector2(0.95, 0.95)
      }),
      // Lean transparent glass (MeshStandardMaterial avoids heavy clearcoat shader under logdepth)
      glass: new THREE.MeshStandardMaterial({
        color: 0xaad2ec,
        metalness: 0.15,
        roughness: 0.08,
        transparent: true,
        opacity: 0.075,
        envMapIntensity: 1.3,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      floorGlass: new THREE.MeshStandardMaterial({
        color: 0x9ccce8,
        metalness: 0.18,
        roughness: 0.07,
        transparent: true,
        opacity: 0.11,
        envMapIntensity: 1.4,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      tubeGlass: new THREE.MeshStandardMaterial({
        color: 0xb4dcf2,
        metalness: 0.12,
        roughness: 0.1,
        transparent: true,
        opacity: 0.14,
        envMapIntensity: 1.1,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      hazardPlate: new THREE.MeshStandardMaterial({
        map: t.hazardPlate,
        metalness: 0.45,
        roughness: 0.58,
        envMapIntensity: 0.7
      }),
      plaque: new THREE.MeshStandardMaterial({
        map: t.plaqueAtlas,
        metalness: 0.42,
        roughness: 0.36,
        emissiveMap: t.plaqueAtlas,
        emissive: new THREE.Color(0x506878),
        emissiveIntensity: 0.32,
        envMapIntensity: 0.85
      }),
      soil: new THREE.MeshStandardMaterial({ color: 0x2b221a, roughness: 0.96, metalness: 0 }),
      // Natural botanical matte greens (zero cartoon neon glow)
      leaf: new THREE.MeshStandardMaterial({ color: 0x3b7a44, roughness: 0.58, metalness: 0.02, side: THREE.DoubleSide }),
      leaf2: new THREE.MeshStandardMaterial({ color: 0x5c9646, roughness: 0.52, metalness: 0.02, side: THREE.DoubleSide }),
      // Architectural lighting diffusers & restrained instrument pips
      warmDiffuser: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.05, 0.95, 0.82) }),
      coolDiffuser: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.86, 0.93, 1.02) }),
      growDiffuser: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.05, 0.82, 0.94) }),
      amberGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.05, 0.65, 0.24) }),
      cyanGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.28, 0.86, 1.05) }),
      greenGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.26, 0.98, 0.48) }),
      redGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 0.2, 0.16) })
    };
    for (const m of Object.values(this.m)) this.disposables.push(m);
  }

  flowMat(key) {
    const tints = {
      cyan: [0.24, 0.78, 0.96],
      amber: [0.95, 0.62, 0.24],
      warm: [0.95, 0.88, 0.76],
      green: [0.3, 0.85, 0.5]
    };
    if (!this.flowMats[key]) {
      this.flowMats[key] = new THREE.MeshBasicMaterial({
        map: this.flow,
        color: new THREE.Color(...tints[key]),
        side: THREE.DoubleSide
      });
      this.disposables.push(this.flowMats[key]);
    }
    return this.flowMats[key];
  }

  // ------------------------------------------------------------ scene helpers

  add(geo, mat, x = 0, y = 0, z = 0, { parent = this.scene, ry = 0, rx = 0, rz = 0, uv = true } = {}) {
    if (uv && geo.attributes.normal && geo.attributes.uv && geo.type === "BoxGeometry") metreUV(geo, x, y, z);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    parent.add(mesh);
    this.disposables.push(geo);
    return mesh;
  }

  box(w, h, d, mat, x, y, z, opts) {
    return this.add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, opts);
  }

  strip(length, width, key, x, y, z, { ry = 0, rx = 0, rz = 0, parent = this.scene, density = 0.35 } = {}) {
    const geo = new THREE.PlaneGeometry(length, width);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * length * density);
    const mesh = this.add(geo, this.flowMat(key), x, y, z, { ry, rx, rz, parent, uv: false });
    mesh.rotation.order = "YXZ";
    return mesh;
  }

  plaque(slot, w, h, x, y, z, { ry = 0, rx = 0, parent = this.scene } = {}) {
    // Sleek recessed metal frame backing + atlas-mapped plaque face
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.set(rx, ry, 0);
    parent.add(g);
    this.box(w + 0.04, h + 0.04, 0.018, this.m.graphite, 0, 0, -0.01, { parent: g, uv: false });
    this.add(plaqueGeometry(w, h, slot), this.m.plaque, 0, 0, 0.002, { parent: g, uv: false });
    return g;
  }

  // ------------------------------------------------------------ real lighting

  buildLights() {
    // Natural vertical cabin bounce: cool-white architectural ceiling vs dark deck floor
    this.scene.add(new THREE.HemisphereLight(0xd4e2f2, 0x262d38, 0.88));

    // Architectural overhead directional key light for crisp normal-map & bevel modeling
    this.overheadKey = new THREE.DirectionalLight(0xf2f6ff, 0.92);
    this.overheadKey.position.set(0.5, 4.8, 1.5);
    this.overheadKey.target.position.set(0, -1.5, -2.0);
    this.scene.add(this.overheadKey, this.overheadKey.target);

    // Dynamic starlight entering through the panoramic viewports (driven by SpaceFlightEngine)
    this.sunLight = new THREE.DirectionalLight(0xfff4e0, 0.0);
    this.sunLight.position.set(0, 2, -10);
    this.scene.add(this.sunLight);

    // 3 tight-radius local practical lights (zero shadow cost, big visual realism)
    const addPt = (color, intensity, distance, x, y, z) => {
      const l = new THREE.PointLight(color, intensity, distance, 1.7);
      l.position.set(x, y, z);
      this.scene.add(l);
      return l;
    };
    this.holoLight = addPt(0x52d4ff, 2.0, 5.6, HOLO.x, HOLO_Y + 0.12, HOLO.z);
    this.reactorLight = addPt(0x7ad8ff, 1.8, 5.2, -2.5, FLOOR_Y + 1.55, 1.0);
    this.aftWarmLight = addPt(0xffe2c4, 3.4, 9.2, 0, CEIL_Y - 0.38, 4.8);
  }

  // ------------------------------------------------------------ architectural shell

  buildShell() {
    const { m } = this;
    // Large walkable armored side floor observation windows (port & starboard forward galleries + aft galleries)
    const floorHoles = [
      [-3.52, -1.94, -5.3, -0.7],
      [1.94, 3.52, -5.3, -0.7],
      [-2.34, -1.04, 3.65, 5.95],
      [1.04, 2.34, 3.65, 5.95]
    ];
    // Structural floor & ceiling slabs with large panoramic floor & skylight cutouts
    this.add(slab(floorHoles, 0.4, FLOOR_Y - 0.4), m.floor, 0, 0, 0, { uv: false });
    this.add(slab([[-2.15, 2.15, -5.35, -0.8]], 0.35, CEIL_Y), m.ceiling, 0, 0, 0, { uv: false });

    // Armored framing, deep hull coaming, structural cross-ribs & walkable deck glass for each floor window
    const buildFloorWindow = (x0, x1, z0, z1, crossCount) => {
      const w = x1 - x0;
      const l = z1 - z0;
      const cx = (x0 + x1) * 0.5;
      const cz = (z0 + z1) * 0.5;
      const coamH = 0.38;
      const coamY = FLOOR_Y - coamH * 0.5;
      // Deep 0.38m armored coaming walls lining the deck cutout
      this.box(w + 0.08, coamH, 0.06, m.graphite, cx, coamY, z0 - 0.02, { uv: false });
      this.box(w + 0.08, coamH, 0.06, m.graphite, cx, coamY, z1 + 0.02, { uv: false });
      this.box(0.06, coamH, l - 0.02, m.graphite, x0 - 0.02, coamY, cz, { uv: false });
      this.box(0.06, coamH, l - 0.02, m.graphite, x1 + 0.02, coamY, cz, { uv: false });
      // Flush brushed-titanium perimeter bezel at deck level
      this.box(w + 0.11, 0.024, 0.07, m.titanium, cx, FLOOR_Y + 0.006, z0 - 0.02, { uv: false });
      this.box(w + 0.11, 0.024, 0.07, m.titanium, cx, FLOOR_Y + 0.006, z1 + 0.02, { uv: false });
      this.box(0.07, 0.024, l - 0.03, m.titanium, x0 - 0.02, FLOOR_Y + 0.006, cz, { uv: false });
      this.box(0.07, 0.024, l - 0.03, m.titanium, x1 + 0.02, FLOOR_Y + 0.006, cz, { uv: false });
      // Structural transverse titanium support ribs directly under the walkable armored glass
      for (let i = 1; i <= crossCount; i++) {
        const rz = z0 + (l * i) / (crossCount + 1);
        this.box(w, 0.065, 0.075, m.graphite, cx, FLOOR_Y - 0.058, rz, { uv: false });
        this.box(w, 0.022, 0.042, m.titanium, cx, FLOOR_Y - 0.022, rz, { uv: false });
      }
      // Subtle recessed inner lip accent for night-flight deck edge visibility
      this.box(w - 0.04, 0.012, 0.016, m.warmDiffuser, cx, FLOOR_Y - 0.04, z0 + 0.02, { uv: false });
      this.box(w - 0.04, 0.012, 0.016, m.warmDiffuser, cx, FLOOR_Y - 0.04, z1 - 0.02, { uv: false });
      // Walkable armored deck glass pane
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, l), m.floorGlass);
      pane.rotation.x = -Math.PI / 2;
      pane.position.set(cx, FLOOR_Y - 0.008, cz);
      this.scene.add(pane);
      this.disposables.push(pane.geometry);
    };
    buildFloorWindow(-3.52, -1.94, -5.3, -0.7, 2);
    buildFloorWindow(1.94, 3.52, -5.3, -0.7, 2);
    buildFloorWindow(-2.34, -1.04, 3.65, 5.95, 1);
    buildFloorWindow(1.04, 2.34, 3.65, 5.95, 1);

    // Central raised spine walkway with brushed titanium guide rails (replaces harsh floor neon)
    this.box(1.48, 0.014, 8.2, m.graphite, 0, FLOOR_Y + 0.007, 3.25);
    for (const sx of [-1, 1]) {
      this.box(0.06, 0.022, 8.2, m.titanium, sx * 0.76, FLOOR_Y + 0.011, 3.25);
      // Subtle recessed warm-white deck guide strip tucked beside the rail
      this.strip(8.0, 0.018, "warm", sx * 0.71, FLOOR_Y + 0.016, 3.25, { rx: -Math.PI / 2, ry: Math.PI / 2 });
    }
    // Tactile transverse deck ribs along the central walkway
    for (let z = -0.3; z <= 6.9; z += 0.9) {
      this.box(1.36, 0.008, 0.06, m.wallDark, 0, FLOOR_Y + 0.016, z);
    }

    // Expanded panoramic skylight coffer (4.3m x 4.55m) with chamfered titanium frame & sleek cross-mullions
    const skyW = 4.3;
    const skyL = 4.55;
    const skyZ = -3.075;
    // Inset coffer inner walls slightly proud of the slab cutout and butt corners cleanly to avoid z-fighting
    this.box(skyW + 0.24, 0.242, 0.14, m.graphite, 0, CEIL_Y + 0.119, -5.4, { uv: false });
    this.box(skyW + 0.24, 0.242, 0.14, m.graphite, 0, CEIL_Y + 0.119, -0.75, { uv: false });
    this.box(0.14, 0.242, skyL - 0.04, m.graphite, -2.2, CEIL_Y + 0.119, skyZ, { uv: false });
    this.box(0.14, 0.242, skyL - 0.04, m.graphite, 2.2, CEIL_Y + 0.119, skyZ, { uv: false });
    // Inner brushed-titanium skylight surround trim (non-overlapping corners, stepped cleanly below coffer)
    this.box(skyW + 0.12, 0.047, 0.06, m.titanium, 0, CEIL_Y - 0.0215, -5.35, { uv: false });
    this.box(skyW + 0.12, 0.047, 0.06, m.titanium, 0, CEIL_Y - 0.0215, -0.8, { uv: false });
    this.box(0.06, 0.047, skyL - 0.06, m.titanium, -2.15, CEIL_Y - 0.0215, skyZ, { uv: false });
    this.box(0.06, 0.047, skyL - 0.06, m.titanium, 2.15, CEIL_Y - 0.0215, skyZ, { uv: false });
    // Slim structural skylight cross-ribs (stepped thicknesses avoid coplanar cross-intersection z-fighting)
    this.box(skyW - 0.04, 0.07, 0.075, m.graphite, 0, CEIL_Y + 0.12, skyZ, { uv: false });
    this.box(skyW - 0.04, 0.026, 0.04, m.titanium, 0, CEIL_Y + 0.078, skyZ, { uv: false });
    this.box(0.075, 0.064, skyL - 0.04, m.graphite, 0, CEIL_Y + 0.12, skyZ, { uv: false });
    this.box(0.04, 0.022, skyL - 0.04, m.titanium, 0, CEIL_Y + 0.078, skyZ, { uv: false });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(skyW, skyL), m.glass);
    sky.rotation.x = Math.PI / 2;
    sky.position.set(0, CEIL_Y + 0.18, skyZ);
    this.scene.add(sky);
    this.disposables.push(sky.geometry);

    // Hull walls with expanded panoramic floor-to-ceiling observation viewports
    const [p0, p1, p2, p3, p4, p5] = PLAN;
    // Port forward diagonal cheek: massive panoramic glass down near the deck
    this.wallSegment(p5, p0, [{ s0: 0.18, s1: 3.52, y0: FLOOR_Y + 0.28, y1: CEIL_Y - 0.16, mull: 1 }], []);
    // Forward bridge panoramic windshield
    this.wallSegment(p0, p1, [{ s0: 0.14, s1: 5.06, y0: FLOOR_Y + 0.88, y1: CEIL_Y - 0.14, mull: 2 }], []);
    // Starboard forward diagonal cheek: massive panoramic glass down near the deck
    this.wallSegment(p1, p2, [{ s0: 0.18, s1: 3.52, y0: FLOOR_Y + 0.28, y1: CEIL_Y - 0.16, mull: 1 }], []);
    // Starboard: huge floor-to-ceiling forward observation gallery + expanded aft hydroponics viewport
    this.wallSegment(
      p2,
      p3,
      [
        { s0: 0.22, s1: 4.65, y0: FLOOR_Y + 0.22, y1: CEIL_Y - 0.28, mull: 1 },
        { s0: 9.0, s1: 12.85, y0: FLOOR_Y + 0.45, y1: CEIL_Y - 0.28, mull: 1 }
      ],
      [0.12, 4.82, 8.85, 13.02]
    );
    // Aft pressure bulkhead
    this.wallSegment(p3, p4, [], [0.28, 7.32]);
    // Port: huge floor-to-ceiling forward observation gallery, solid engineering & crew berthing bulkheads
    this.wallSegment(
      p4,
      p5,
      [{ s0: 8.85, s1: 13.28, y0: FLOOR_Y + 0.22, y1: CEIL_Y - 0.28, mull: 1 }],
      [0.48, 4.5, 8.68, 13.38]
    );

    // 45-degree chamfered upper hull soffits & angled baseboard kickplates along straight hull sections
    // Gives the cabin a pressurized octagonal spacecraft cross-section instead of a flat shoebox!
    for (const sx of [-1, 1]) {
      // Upper chamfered soffit beam
      this.box(0.46, 0.42, 13.5, m.wallLight, sx * (HALF_W - 0.14), CEIL_Y - 0.14, 1.25, { rz: sx * Math.PI * 0.25 });
      this.box(0.06, 0.05, 13.5, m.titanium, sx * (HALF_W - 0.36), CEIL_Y - 0.03, 1.25);
      // Overhead conduit duct tucked under soffit
      this.add(new THREE.CylinderGeometry(0.036, 0.036, 13.4, 12), m.titanium, sx * (HALF_W - 0.28), CEIL_Y - 0.28, 1.25, { rx: Math.PI / 2 });
      // Canted lower hull kickplate along floor junction (low profile so it merges cleanly with side glass)
      this.box(0.18, 0.18, 13.5, m.graphite, sx * (HALF_W - 0.04), FLOOR_Y + 0.04, 1.25, { rz: -sx * Math.PI * 0.25 });
    }

    // Structural C-frame bulkhead arch ribs across the ceiling & walls (positioned cleanly clear of enlarged skylight)
    for (const z of [-6.95, -5.52, -0.62, 0.55, 3.1, 5.95]) {
      const span = z < -5.55 ? 6.1 : 7.52;
      this.box(span, 0.2, 0.3, m.wallDark, 0, CEIL_Y - 0.1, z);
      this.box(span - 0.2, 0.04, 0.14, m.titanium, 0, CEIL_Y - 0.21, z);
      // Sleek flush rib corner knees aligned cleanly with the 45-degree chamfered soffit
      if (z >= -5.55) {
        for (const sx of [-1, 1]) {
          this.box(0.46, 0.13, 0.32, m.wallDark, sx * (HALF_W - 0.2), CEIL_Y - 0.2, z, { rz: sx * Math.PI * 0.25 });
          this.box(0.44, 0.032, 0.14, m.titanium, sx * (HALF_W - 0.24), CEIL_Y - 0.24, z, { rz: sx * Math.PI * 0.25 });
        }
      }
    }

    // Architectural recessed warm-white overhead light coffers with titanium cross-louvres
    const buildCoffer = (z, width, len, mat) => {
      this.box(width + 0.2, 0.055, len + 0.2, m.graphite, 0, CEIL_Y - 0.025, z);
      this.box(width, 0.018, len, mat, 0, CEIL_Y - 0.058, z, { uv: false });
      const slats = Math.max(2, Math.round(len / 0.42));
      for (let i = 1; i < slats; i++) {
        const sz = z - len / 2 + (len * i) / slats;
        this.box(width + 0.04, 0.028, 0.026, m.titanium, 0, CEIL_Y - 0.072, sz, { uv: false });
      }
    };
    buildCoffer(-6.24, 2.0, 0.88, m.coolDiffuser);
    buildCoffer(1.82, 2.6, 1.75, m.warmDiffuser);
    buildCoffer(4.52, 2.6, 1.85, m.warmDiffuser);
    buildCoffer(6.92, 2.2, 1.05, m.warmDiffuser);

    // Subtle circular deck halo frame around the holo command table
    this.add(new THREE.TorusGeometry(1.86, 0.035, 8, 48), m.titanium, HOLO.x, FLOOR_Y + 0.015, HOLO.z, { rx: Math.PI / 2 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.014, 6, 48), this.flowMat("cyan"));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(HOLO.x, FLOOR_Y + 0.018, HOLO.z);
    ring.geometry.attributes.uv.array.forEach((_, i, arr) => {
      if (i % 2 === 0) arr[i] *= 10;
    });
    this.scene.add(ring);
    this.disposables.push(ring.geometry);
  }

  wallSegment(a, b, windows, pillars) {
    const { m } = this;
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const ry = Math.atan2(-dz, dx);
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const inward = Math.sign(Math.sin(ry) * (0 - mid[0]) + Math.cos(ry) * (-0.5 - mid[1])) || 1;
    const g = new THREE.Group();
    g.position.set(mid[0], 0, mid[1]);
    g.rotation.y = ry;
    this.scene.add(g);

    const yBot = FLOOR_Y - 0.4;
    const yTop = CEIL_Y + 0.35;
    const piece = (s0, s1, ya, yb) => {
      if (s1 - s0 < 0.01 || yb - ya < 0.01) return;
      const split = (lo, hi, mat) => {
        if (hi - lo < 0.01) return;
        const mesh = this.add(
          new THREE.BoxGeometry(s1 - s0, hi - lo, WALL_T),
          mat,
          (s0 + s1) / 2 - len / 2,
          (lo + hi) / 2,
          -inward * WALL_T * 0.5,
          { parent: g, uv: false }
        );
        metreUV(mesh.geometry, (s0 + s1) / 2, (lo + hi) / 2, 0);
      };
      split(ya, Math.min(yb, WAINSCOT), m.wallDark);
      split(Math.max(ya, WAINSCOT), yb, m.wallLight);
    };

    // Brushed titanium belt rail separating dark structural wainscot from bright upper composite panels
    const railAt = (s0, s1) => {
      if (s1 - s0 < 0.05) return;
      this.box(s1 - s0, 0.055, 0.05, m.titanium, (s0 + s1) / 2 - len / 2, WAINSCOT, inward * 0.02, { parent: g, uv: false });
    };

    const wins = [...windows].sort((p, q) => p.s0 - q.s0);
    let cursor = 0;
    for (const w of wins) {
      piece(cursor, w.s0, yBot, yTop);
      railAt(cursor, w.s0);
      piece(w.s0, w.s1, yBot, w.y0);
      piece(w.s0, w.s1, w.y1, yTop);
      cursor = w.s1;

      const ww = w.s1 - w.s0;
      const hh = w.y1 - w.y0;
      const cx = (w.s0 + w.s1) / 2 - len / 2;
      const cy = (w.y0 + w.y1) / 2;

      // Deep armored viewport reveal surround (outer titanium trim + dark rubber pressure gasket)
      const frame = (fw, fh, fx, fy, fd, fz, mat) => this.box(fw, fh, fd, mat, fx, fy, fz, { parent: g, uv: false });
      frame(ww + 0.18, 0.09, cx, w.y0 - 0.03, 0.14, inward * 0.03, m.titanium);
      frame(ww + 0.18, 0.09, cx, w.y1 + 0.03, 0.14, inward * 0.03, m.titanium);
      frame(0.09, hh + 0.04, cx - ww / 2 - 0.03, cy, 0.14, inward * 0.03, m.titanium);
      frame(0.09, hh + 0.04, cx + ww / 2 + 0.03, cy, 0.14, inward * 0.03, m.titanium);

      // Deep inner window casing inside the 0.36m thick hull
      frame(ww + 0.02, 0.04, cx, w.y0 + 0.015, WALL_T, -inward * WALL_T * 0.5, m.graphite);
      frame(ww + 0.02, 0.04, cx, w.y1 - 0.015, WALL_T, -inward * WALL_T * 0.5, m.graphite);
      frame(0.04, hh, cx - ww / 2 + 0.015, cy, WALL_T, -inward * WALL_T * 0.5, m.graphite);
      frame(0.04, hh, cx + ww / 2 - 0.015, cy, WALL_T, -inward * WALL_T * 0.5, m.graphite);

      // Sleek low-profile windowsill shelf (compact for full-height observation windows)
      if (w.y0 > FLOOR_Y + 0.4) {
        frame(ww + 0.2, 0.045, cx, w.y0 - 0.075, 0.16, inward * 0.06, m.wallDark);
      }

      // Slim structural armored mullions
      const mulls = w.mull ?? Math.max(0, Math.round(ww / 2.2) - 1);
      for (let i = 1; i <= mulls; i++) {
        const mx = cx - ww / 2 + (ww * i) / (mulls + 1);
        frame(0.085, hh, mx, cy, 0.2, -inward * 0.06, m.graphite);
        frame(0.04, hh, mx, cy, 0.05, inward * 0.04, m.titanium);
      }

      // Subtle low-opacity reflective viewport glass
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), m.glass);
      pane.position.set(cx, cy, -inward * 0.14);
      g.add(pane);
      this.disposables.push(pane.geometry);
    }
    piece(cursor, len, yBot, yTop);
    railAt(cursor, len);

    // Structural wall stanchions / vertical ribs (with brushed titanium front cap, no loud neon)
    for (const s of pillars) {
      const px = s - len / 2;
      const midY = (CEIL_Y + FLOOR_Y) / 2;
      const fullH = CEIL_Y - FLOOR_Y;
      this.box(0.32, fullH, 0.16, m.wallDark, px, midY, inward * 0.08, { parent: g });
      this.box(0.1, fullH - 0.2, 0.04, m.titanium, px, midY, inward * 0.17, { parent: g, uv: false });
      // Subtle recessed warm accent pip near upper cap
      this.box(0.022, 0.26, 0.02, m.warmDiffuser, px, CEIL_Y - 0.55, inward * 0.19, { parent: g, uv: false });
    }
    return g;
  }

  // ------------------------------------------------------------ sculpted aerospace flight chairs

  chair(x, z, ry = 0) {
    const { m } = this;
    const g = new THREE.Group();
    g.position.set(x, FLOOR_Y, z);
    g.rotation.y = ry;
    this.scene.add(g);

    // Heavy bolted deck base + swivel collar + hydraulic column
    this.add(new THREE.CylinderGeometry(0.36, 0.4, 0.055, 24), m.graphite, 0, 0.028, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.24, 0.28, 0.04, 20), m.titanium, 0, 0.072, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.068, 0.082, 0.36, 14), m.titanium, 0, 0.26, 0, { parent: g });
    this.box(0.34, 0.07, 0.36, m.graphite, 0, 0.44, 0.02, { parent: g, uv: false });

    // Contoured seat pan with quilted upholstery + side thigh bolsters
    this.add(roundedBox(0.56, 0.52, 0.11, 0.1, 0.035), m.leather, 0, 0.52, -0.02, { parent: g, rx: -Math.PI / 2, uv: false });
    for (const s of [-1, 1]) {
      this.add(roundedBox(0.1, 0.48, 0.13, 0.04, 0.025), m.leather, s * 0.29, 0.56, 0, { parent: g, rx: -Math.PI / 2, rz: -s * 0.18, uv: false });
    }

    // Sculpted rear composite exo-shell + central titanium spine (hero back view!)
    this.add(roundedBox(0.58, 0.88, 0.08, 0.12, 0.03), m.graphite, 0, 1.02, 0.31, { parent: g, rx: -0.14, uv: false });
    this.box(0.11, 0.78, 0.055, m.titanium, 0, 1.01, 0.355, { parent: g, rx: -0.14, uv: false });
    // Lumbar vent recess & shoulder harness pass-through bezels on the backrest
    this.box(0.32, 0.14, 0.025, m.wallDark, 0, 0.82, 0.345, { parent: g, rx: -0.14, uv: false });
    for (const s of [-1, 1]) {
      this.box(0.11, 0.06, 0.09, m.titanium, s * 0.14, 1.32, 0.27, { parent: g, rx: -0.14, uv: false });
      this.box(0.07, 0.03, 0.1, m.graphite, s * 0.14, 1.32, 0.27, { parent: g, rx: -0.14, uv: false });
      // Angled ergonomic back side bolsters
      this.add(roundedBox(0.11, 0.72, 0.11, 0.04, 0.02), m.leather, s * 0.28, 1.02, 0.22, { parent: g, rx: -0.14, ry: -s * 0.32, uv: false });
    }
    // Front quilted backrest cushion
    this.add(roundedBox(0.46, 0.8, 0.09, 0.09, 0.03), m.leather, 0, 1.02, 0.25, { parent: g, rx: -0.14, uv: false });

    // Articulated headrest mounted on twin brushed-titanium rods
    for (const s of [-1, 1]) {
      this.add(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 8), m.titanium, s * 0.09, 1.48, 0.36, { parent: g, rx: -0.12 });
    }
    this.add(roundedBox(0.34, 0.22, 0.08, 0.06, 0.025), m.graphite, 0, 1.6, 0.38, { parent: g, rx: -0.1, uv: false });
    this.add(roundedBox(0.3, 0.19, 0.07, 0.05, 0.022), m.leather, 0, 1.6, 0.35, { parent: g, rx: -0.1, uv: false });

    // Integrated armrest control pods + sidestick / throttle grips
    for (const s of [-1, 1]) {
      this.box(0.065, 0.26, 0.06, m.titanium, s * 0.35, 0.62, 0.15, { parent: g, uv: false });
      this.add(roundedBox(0.095, 0.065, 0.48, 0.025, 0.012), m.graphite, s * 0.36, 0.74, 0.0, { parent: g, uv: false });
      this.box(0.07, 0.025, 0.32, m.leather, s * 0.36, 0.78, 0.05, { parent: g, uv: false });
      // Mini sidestick (starboard) / throttle grip (port)
      if (s > 0) {
        this.add(new THREE.CylinderGeometry(0.015, 0.02, 0.1, 10), m.graphite, s * 0.36, 0.82, -0.18, { parent: g, rx: 0.18 });
      } else {
        this.box(0.075, 0.032, 0.04, m.titanium, s * 0.36, 0.8, -0.17, { parent: g, uv: false });
      }
      this.box(0.024, 0.008, 0.06, m.cyanGlow, s * 0.36, 0.778, -0.12, { parent: g, uv: false });
    }
    return g;
  }

  // ------------------------------------------------------------ forward bridge console

  buildBridge() {
    const { m } = this;
    const z = -8.42;

    // Angled multi-tiered cockpit console hull + knee-well base
    this.box(5.04, 0.52, 0.72, m.graphite, 0, FLOOR_Y + 0.26, z - 0.1, { uv: false });
    this.add(roundedBox(5.16, 0.38, 0.94, 0.08, 0.03), m.wallDark, 0, FLOOR_Y + 0.68, z, { uv: false });
    // Brushed-titanium front crash-rail bumper + subtle recessed amber under-lip glow
    this.add(new THREE.CylinderGeometry(0.024, 0.024, 5.0, 12), m.titanium, 0, FLOOR_Y + 0.86, z + 0.48, { rz: Math.PI / 2 });
    this.box(4.85, 0.04, 0.74, m.graphite, 0, FLOOR_Y + 0.89, z + 0.02, { uv: false });
    this.strip(4.6, 0.022, "amber", 0, FLOOR_Y + 0.46, z + 0.468, { ry: 0 });

    // Low-profile angled instrument cowling / glareshield so the huge front windshield stays open
    this.box(4.96, 0.048, 0.42, m.graphite, 0, FLOOR_Y + 1.44, z - 0.15, { rx: 0.14, uv: false });
    this.box(4.96, 0.022, 0.042, m.titanium, 0, FLOOR_Y + 1.468, z + 0.05, { uv: false });
    for (const sx of [-2.42, -0.78, 0.78, 2.42]) {
      this.box(0.06, 0.56, 0.26, m.graphite, sx, FLOOR_Y + 1.17, z - 0.16, { uv: false });
      this.box(0.022, 0.52, 0.04, m.titanium, sx, FLOOR_Y + 1.17, z - 0.02, { uv: false });
    }

    // Recessed angled cockpit MFDs (Proximity Lidar & Orbital Telemetry)
    const radar = makeScreen(384, 384, drawRadarBg, drawRadarDyn);
    const wave = makeScreen(448, 256, drawWaveBg, drawWaveDyn);
    this.screens.push(radar, wave);
    for (const [sx, scr, w, h] of [
      [-1.5, radar, 0.64, 0.56],
      [1.5, wave, 1.12, 0.56]
    ]) {
      const cowling = new THREE.Group();
      cowling.position.set(sx, FLOOR_Y + 1.15, z - 0.04);
      cowling.rotation.x = -0.38;
      this.scene.add(cowling);
      this.add(roundedBox(w + 0.1, h + 0.09, 0.11, 0.04, 0.018), m.graphite, 0, 0, -0.04, { parent: cowling, uv: false });
      this.box(w + 0.05, 0.022, 0.07, m.titanium, 0, h / 2 + 0.036, 0.02, { parent: cowling, uv: false });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), scr.material);
      face.position.set(0, 0, 0.025);
      cowling.add(face);
      this.disposables.push(face.geometry);
    }

    // Center physical throttle quadrant & sloped tactile switch bank
    this.box(1.18, 0.1, 0.48, m.wallDark, 0, FLOOR_Y + 0.96, z + 0.06, { rx: 0.22, uv: false });
    for (let i = 0; i < 6; i++) {
      const bx = -0.44 + (i % 3) * 0.18;
      const bz = z - 0.04 + Math.floor(i / 3) * 0.14;
      this.box(0.09, 0.022, 0.06, m.graphite, bx, FLOOR_Y + 1.02, bz, { uv: false });
      this.box(0.065, 0.01, 0.016, i % 3 === 0 ? m.amberGlow : m.cyanGlow, bx, FLOOR_Y + 1.033, bz, { uv: false });
    }
    // Dual physical throttle levers
    for (const tx of [0.22, 0.36]) {
      this.box(0.022, 0.18, 0.032, m.titanium, tx, FLOOR_Y + 1.09, z + 0.05, { rx: -0.25, uv: false });
      this.add(new THREE.CylinderGeometry(0.02, 0.02, 0.08, 10), m.graphite, tx, FLOOR_Y + 1.18, z + 0.02, { rz: Math.PI / 2 });
    }

    this.chair(-1.45, -7.25, 0);
    this.chair(1.45, -7.25, 0);

    // Slim bulkhead header plaque tucked cleanly above the expanded forward viewport
    this.plaque(PLAQUE_SLOTS.bridge, 1.04, 0.19, 0, CEIL_Y - 0.075, Z_FRONT + 0.04);
  }

  // ------------------------------------------------------------ holographic command table

  buildHoloTable() {
    const { m } = this;
    const g = new THREE.Group();
    g.position.set(HOLO.x, FLOOR_Y, HOLO.z);
    this.scene.add(g);

    // Sculpted circular architectural pedestal
    const profile = [
      [0.001, 0],
      [1.06, 0],
      [1.06, 0.06],
      [0.74, 0.12],
      [0.52, 0.24],
      [0.44, 0.52],
      [0.58, 0.74],
      [1.24, 0.85],
      [1.52, 0.9],
      [1.56, 0.945],
      [1.49, 0.972],
      [1.44, 0.955],
      [0.001, 0.955]
    ];
    this.add(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 48), m.wallDark, 0, 0, 0, { parent: g });

    // 6 structural radial titanium buttress ribs around the pedestal
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const rib = new THREE.Group();
      rib.rotation.y = a;
      g.add(rib);
      this.box(0.08, 0.62, 0.24, m.titanium, 0, 0.44, 0.62, { parent: rib, rx: 0.45, uv: false });
      this.box(0.04, 0.12, 0.16, m.copper, 0, 0.14, 0.88, { parent: rib, uv: false });
    }

    // Machined brushed-titanium table collar & subtle recessed perimeter light
    this.add(new THREE.TorusGeometry(1.52, 0.036, 10, 64), m.titanium, 0, 0.96, 0, { parent: g, rx: Math.PI / 2 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.015, 6, 64), this.flowMat("cyan"));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.976;
    rim.geometry.attributes.uv.array.forEach((_, i, arr) => {
      if (i % 2 === 0) arr[i] *= 12;
    });
    g.add(rim);
    this.disposables.push(rim.geometry);

    // Crisp circular tabletop telemetry surface
    const table = makeScreen(512, 512, drawTableBg, drawTableDyn);
    this.screens.push(table);
    const top = new THREE.Mesh(new THREE.CircleGeometry(1.42, 48), table.material);
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.974;
    g.add(top);
    this.disposables.push(top.geometry);

    // Central optical projector emitter aperture
    this.add(new THREE.CylinderGeometry(0.24, 0.3, 0.05, 28), m.graphite, 0, 0.995, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.18, 0.2, 0.02, 24), m.titanium, 0, 1.022, 0, { parent: g });
    this.add(new THREE.TorusGeometry(0.2, 0.01, 6, 36), m.cyanGlow, 0, 1.032, 0, { parent: g, rx: Math.PI / 2 });

    // Subtle volumetric projection cone
    const coneMat = holoMaterial(0x45d6ff, 0.055);
    this.staticHoloMats.push(coneMat);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.22, 0.26, 40, 1, true), coneMat);
    cone.position.y = 1.13;
    g.add(cone);
    this.disposables.push(cone.geometry);

    // Holographic star-system orrery above the table
    this.holo = new THREE.Group();
    this.holo.position.set(HOLO.x, HOLO_Y, HOLO.z);
    this.holo.rotation.x = 0.26;
    this.holo.scale.setScalar(1.06);
    this.scene.add(this.holo);

    this.holoRings = new THREE.Group();
    this.holoBodies = new THREE.Group();
    this.holo.add(this.holoRings, this.holoBodies);

    const starMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.65, 0.72) });
    this.holoStar = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 14), starMat);
    this.holo.add(this.holoStar);
    this.disposables.push(this.holoStar.geometry, starMat);

    const haloMat = holoMaterial(0xffc970, 0.32);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), haloMat);
    this.staticHoloMats.push(haloMat);
    this.holo.add(halo);
    this.disposables.push(halo.geometry);

    // Ship directional marker
    this.holoShip = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.1, 4),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.48, 1.85, 2.2) })
    );
    this.holoShip.rotation.x = Math.PI / 2;
    this.holo.add(this.holoShip);
    this.disposables.push(this.holoShip.geometry, this.holoShip.material);

    // Crisp outer azimuth ring + clean radial bearing ticks (replaces ugly wireframe torus!)
    const outerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.32, 1.15, 1.45),
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const outer = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.005, 4, 72), outerMat);
    outer.rotation.x = Math.PI / 2;
    this.holo.add(outer);
    this.disposables.push(outer.geometry, outerMat);

    // Clean rotating azimuth compass ticks (merged LineSegments = 1 draw call, zero wireframe triangles!)
    const tickPts = [];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r0 = i % 3 === 0 ? 1.16 : 1.21;
      tickPts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * 1.27, 0, Math.sin(a) * 1.27);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPts, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(0.36, 1.25, 1.55),
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const compass = new THREE.LineSegments(tickGeo, tickMat);
    this.holo.add(compass);
    this.spinners.push({ obj: compass, axis: "y", rate: 0.18 });
    this.disposables.push(tickGeo, tickMat);

    const sweepMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.45, 1.55, 1.95),
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.holoSweep = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.007, 4, 64), sweepMat);
    this.holoSweep.rotation.x = Math.PI / 2;
    this.holo.add(this.holoSweep);
    this.disposables.push(this.holoSweep.geometry, sweepMat);

    // Captain's helm chair facing forward
    this.chair(0, -0.35, 0);
  }

  // Replace hologram bodies cleanly without leaking shader materials.
  rebuildHolo(data) {
    for (const group of [this.holoRings, this.holoBodies]) {
      for (const child of [...group.children]) {
        group.remove(child);
        child.traverse((o) => {
          o.geometry?.dispose?.();
          o.material?.dispose?.();
        });
      }
    }
    this.dynamicHoloMats.length = 0;
    this.holoDots.clear();

    for (const b of data.bodies) {
      const color = new THREE.Color(b.color).multiplyScalar(1.35);
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        pts.push(new THREE.Vector3(Math.cos((i / 64) * Math.PI * 2), 0, Math.sin((i / 64) * Math.PI * 2)));
      }
      const ring = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({
          color: new THREE.Color(0.24, 0.88, 1.15),
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      ring.layers.set(LAYER_TRANS);
      this.holoRings.add(ring);

      const size = b.category === "dwarf_planet" ? 0.022 : 0.03 + Math.min(0.028, b.radius / 6e5);
      const dotMat = holoMaterial(b.color, 0.88);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(size, 14, 10), dotMat);
      dot.layers.set(LAYER_TRANS);
      this.dynamicHoloMats.push(dotMat);
      this.holoBodies.add(dot);

      if (b.rings) {
        const ringTilt = new THREE.Mesh(
          new THREE.TorusGeometry(size * 1.8, 0.003, 4, 24),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        ringTilt.rotation.x = Math.PI / 2 + 0.4;
        ringTilt.layers.set(LAYER_TRANS);
        dot.add(ringTilt);
      }
      this.holoDots.set(b.id, { ring, dot });
    }
    this.holoSystemKey = data.key;
  }

  updateHolo(data) {
    if (!data) return;
    if (data.key !== this.holoSystemKey) this.rebuildHolo(data);
    const map = (d) => {
      const span = Math.max(1.01, data.maxDist / data.minDist);
      const f = Math.log(Math.max(d, data.minDist * 0.3) / data.minDist) / Math.log(span);
      return THREE.MathUtils.clamp(0.24 + 1.0 * f, 0.1, 1.28);
    };
    for (const b of data.bodies) {
      const h = this.holoDots.get(b.id);
      if (!h) continue;
      const r = map(Math.hypot(b.x, b.z));
      const a = Math.atan2(b.z, b.x);
      h.dot.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      h.ring.scale.set(r, 1, r);
      h.ring.material.opacity = b.id === data.targetId ? 0.9 : 0.28;
      h.dot.scale.setScalar(b.id === data.targetId ? 1.42 : 1);
    }
    const sr = map(Math.hypot(data.ship.x, data.ship.z));
    const sa = Math.atan2(data.ship.z, data.ship.x);
    this.holoShip.position.set(Math.cos(sa) * sr, 0.03, Math.sin(sa) * sr);
    this.holoShip.rotation.z = -sa + Math.PI / 2;
  }

  // ------------------------------------------------------------ fusion reactor & engineering bay

  buildReactor() {
    const { m } = this;
    const g = new THREE.Group();
    g.position.set(-3.08, FLOOR_Y, 1.0);
    this.scene.add(g);
    const h = CEIL_Y - FLOOR_Y;

    // Armored lower & upper containment housings + bolted pressure flanges
    this.add(new THREE.CylinderGeometry(0.76, 0.84, 0.36, 32), m.wallDark, 0, 0.18, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.62, 0.76, 0.12, 32), m.titanium, 0, 0.42, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.56, 0.6, 0.08, 28), m.copper, 0, 0.5, 0, { parent: g });

    this.add(new THREE.CylinderGeometry(0.82, 0.76, 0.34, 32), m.wallDark, 0, h - 0.17, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.76, 0.62, 0.12, 32), m.titanium, 0, h - 0.4, 0, { parent: g });
    this.add(new THREE.CylinderGeometry(0.6, 0.56, 0.08, 28), m.copper, 0, h - 0.48, 0, { parent: g });

    // 4 vertical structural containment pillars + copper busbars framing the quartz tube
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(a) * 0.58;
      const cz = Math.sin(a) * 0.58;
      this.add(new THREE.CylinderGeometry(0.038, 0.038, h - 0.88, 10), m.titanium, cx, h * 0.5, cz, { parent: g });
      this.add(new THREE.CylinderGeometry(0.056, 0.056, 0.09, 10), m.copper, cx, h * 0.34, cz, { parent: g });
      this.add(new THREE.CylinderGeometry(0.056, 0.056, 0.09, 10), m.copper, cx, h * 0.66, cz, { parent: g });
    }

    // Overhead coolant conduits connecting reactor crown cleanly into the port bulkhead
    for (const dz of [-0.22, 0.22]) {
      this.add(new THREE.CylinderGeometry(0.055, 0.055, 0.75, 10), m.titanium, -0.45, h - 0.22, dz, { parent: g, rz: Math.PI / 2 });
      this.add(new THREE.CylinderGeometry(0.072, 0.072, 0.06, 10), m.copper, -0.52, h - 0.22, dz, { parent: g, rz: Math.PI / 2 });
    }

    // Quartz containment cylinder + multi-layer plasma core
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, h - 0.96, 32, 1, true), m.tubeGlass);
    tube.position.y = h * 0.5;
    g.add(tube);
    this.disposables.push(tube.geometry);

    const coreMat = coreMaterial();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, h - 1.0, 20, 8, true), coreMat);
    core.position.y = h * 0.5;
    g.add(core);
    this.staticHoloMats.push(coreMat);
    this.disposables.push(core.geometry);

    const glowMat = holoMaterial(0x3ab6d8, 0.05);
    const coreGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, h - 1.0, 20, 1, true), glowMat);
    coreGlow.position.y = h * 0.5;
    g.add(coreGlow);
    this.staticHoloMats.push(glowMat);
    this.disposables.push(coreGlow.geometry);

    // 4 mechanical magnetic confinement rings (machined metal housings with thin inner glowing plasma ring)
    for (let i = 0; i < 4; i++) {
      const coil = new THREE.Group();
      coil.position.y = 0.85 + i * 0.48;
      g.add(coil);
      const outerCoil = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.024, 8, 32), m.graphite);
      outerCoil.rotation.x = Math.PI / 2;
      const innerCoil = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.01, 6, 32), i % 2 ? m.amberGlow : m.cyanGlow);
      innerCoil.rotation.x = Math.PI / 2;
      coil.add(outerCoil, innerCoil);
      this.spinners.push({ obj: coil, axis: "bob", rate: 0.55 + i * 0.2, base: 0.85 + i * 0.48, phase: i * 1.4 });
      this.disposables.push(outerCoil.geometry, innerCoil.geometry);
    }

    // Engineering terminal on port wall (z = 2.8)
    const cg = new THREE.Group();
    cg.position.set(-3.36, FLOOR_Y, 2.8);
    this.scene.add(cg);
    this.add(roundedBox(1.4, 0.88, 0.7, 0.08, 0.03), m.wallDark, 0, 0.44, 0, { parent: cg, ry: Math.PI / 2, uv: false });
    this.box(0.74, 0.05, 1.38, m.titanium, 0.04, 0.9, 0, { parent: cg, uv: false });
    // Angled bulkhead display housing with overhead glareshield
    const eng = makeScreen(448, 256, drawEngineeringBg, drawEngineeringDyn);
    this.screens.push(eng);
    const bezel = new THREE.Group();
    bezel.position.set(-0.1, 1.54, 0);
    bezel.rotation.y = Math.PI / 2;
    cg.add(bezel);
    this.add(roundedBox(1.56, 0.92, 0.12, 0.05, 0.02), m.graphite, 0, 0, -0.04, { parent: bezel, uv: false });
    this.box(1.56, 0.04, 0.22, m.wallDark, 0, 0.48, 0.06, { parent: bezel, uv: false });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.8), eng.material);
    face.position.z = 0.025;
    bezel.add(face);
    this.disposables.push(face.geometry);

    // Physical switch breaker bank on desk
    for (let i = 0; i < 6; i++) {
      const bz = -0.46 + i * 0.18;
      this.box(0.11, 0.025, 0.08, m.graphite, 0.08, 0.94, bz, { parent: cg, uv: false });
      this.box(0.03, 0.012, 0.05, i % 2 ? m.amberGlow : m.cyanGlow, 0.09, 0.956, bz, { parent: cg, uv: false });
    }
    this.strip(1.18, 0.024, "amber", 0.365, 0.56, 0, { parent: cg, ry: Math.PI / 2 });

    // Wall-mounted flush plaque cleanly above the engineering console (no clipping!)
    this.plaque(PLAQUE_SLOTS.engineering, 1.24, 0.28, -HALF_W + 0.03, CEIL_Y - 0.62, 2.8, { ry: Math.PI / 2 });
  }

  // ------------------------------------------------------------ starboard astrometrics terminal

  buildNavTerminal() {
    const { m } = this;
    const g = new THREE.Group();
    g.position.set(3.28, FLOOR_Y, 0.92);
    this.scene.add(g);

    // Recessed console desk + brushed titanium handrail (zero Z-fighting!)
    this.add(roundedBox(2.0, 0.94, 0.78, 0.08, 0.03), m.wallDark, 0.08, 0.47, 0, { parent: g, ry: -Math.PI / 2, uv: false });
    this.box(0.84, 0.05, 1.94, m.titanium, 0.04, 0.96, 0, { parent: g, uv: false });
    this.add(new THREE.CylinderGeometry(0.02, 0.02, 1.88, 10), m.titanium, -0.39, 0.96, 0, { parent: g, rx: Math.PI / 2 });
    this.strip(1.72, 0.022, "cyan", -0.34, 0.62, 0, { parent: g, ry: -Math.PI / 2 });

    // Wall-integrated tactical display with overhead light shield & twin titanium mount columns
    const nav = makeScreen(448, 352, drawNavBg, drawNavDyn);
    this.screens.push(nav);
    const bezel = new THREE.Group();
    bezel.position.set(0.36, 1.86, 0);
    bezel.rotation.y = -Math.PI / 2;
    g.add(bezel);
    this.add(roundedBox(2.16, 1.48, 0.12, 0.06, 0.02), m.graphite, 0, 0, -0.04, { parent: bezel, uv: false });
    this.box(2.18, 0.05, 0.24, m.wallDark, 0, 0.76, 0.08, { parent: bezel, uv: false });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 1.34), nav.material);
    face.position.z = 0.025;
    bezel.add(face);
    this.disposables.push(face.geometry);

    for (const sz of [-0.52, 0.52]) {
      this.box(0.06, 0.42, 0.06, m.titanium, 0.36, 1.15, sz, { parent: g, uv: false });
    }

    // Sloped tactile keyboard deck + miniature holo celestial globe on emitter pad
    this.box(0.32, 0.04, 0.68, m.graphite, -0.04, 1.0, -0.34, { parent: g, rz: 0.16, uv: false });
    this.add(new THREE.CylinderGeometry(0.11, 0.14, 0.045, 20), m.graphite, 0.0, 1.01, 0.48, { parent: g });
    this.add(new THREE.TorusGeometry(0.095, 0.008, 6, 24), m.cyanGlow, 0.0, 1.036, 0.48, { parent: g, rx: Math.PI / 2 });
    const globeMat = holoMaterial(0x5ec6ff, 0.65);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 12), globeMat);
    globe.position.set(0.0, 1.24, 0.48);
    g.add(globe);
    this.staticHoloMats.push(globeMat);
    this.spinners.push({ obj: globe, axis: "y", rate: 0.45 });
    this.disposables.push(globe.geometry);

    // Flush plaque mounted cleanly on the astrometrics display header (unobstructed by ceiling soffit)
    this.plaque(PLAQUE_SLOTS.nav, 1.18, 0.25, 3.55, FLOOR_Y + 2.78, 0.92, { ry: -Math.PI / 2 });
  }

  // ------------------------------------------------------------ recessed crew berthing module

  buildQuarters() {
    const { m } = this;
    // Cohesive floor-to-ceiling modular habitation housing on port aft bulkhead (z = 4.3..7.2)
    this.box(1.06, 2.38, 3.04, m.wallDark, -3.26, FLOOR_Y + 1.19, 5.75);
    this.box(1.1, 0.12, 3.1, m.titanium, -3.25, FLOOR_Y + 2.42, 5.75, { uv: false });
    this.box(1.08, 0.1, 3.08, m.graphite, -3.25, FLOOR_Y + 0.05, 5.75, { uv: false });

    for (let i = 0; i < 2; i++) {
      for (const level of [0, 1]) {
        const z = 5.0 + i * 1.5;
        const y = FLOOR_Y + 0.66 + level * 1.1;
        const g = new THREE.Group();
        g.position.set(-2.73, y, z);
        this.scene.add(g);

        // Recessed warm acoustic quilted interior visible behind tinted sliding glass shutter
        this.box(0.018, 0.72, 1.16, m.berthPad, 0.012, 0, 0, { parent: g, uv: false });
        // Warm overhead reading light strip tucked inside top of each berth
        this.box(0.024, 0.028, 0.88, m.warmDiffuser, 0.024, 0.32, 0, { parent: g, uv: false });
        // 4-sided chamfered anodized & titanium berth perimeter surround (leaves alcove open!)
        this.box(0.08, 0.08, 1.32, m.graphite, 0.01, 0.4, 0, { parent: g, uv: false });
        this.box(0.08, 0.08, 1.32, m.graphite, 0.01, -0.4, 0, { parent: g, uv: false });
        this.box(0.08, 0.88, 0.08, m.graphite, 0.01, 0, -0.62, { parent: g, uv: false });
        this.box(0.08, 0.88, 0.08, m.graphite, 0.01, 0, 0.62, { parent: g, uv: false });
        this.box(0.03, 0.035, 1.28, m.titanium, 0.045, 0.4, 0, { parent: g, uv: false });
        this.box(0.03, 0.035, 1.28, m.titanium, 0.045, -0.4, 0, { parent: g, uv: false });
        this.box(0.03, 0.84, 0.035, m.titanium, 0.045, 0, -0.62, { parent: g, uv: false });
        this.box(0.03, 0.84, 0.035, m.titanium, 0.045, 0, 0.62, { parent: g, uv: false });
        // Sliding shutter handle + discreet occupancy LED pip
        this.box(0.025, 0.22, 0.025, m.titanium, 0.06, -0.04, 0.44, { parent: g, uv: false });
        this.box(0.016, 0.026, 0.05, level ? m.cyanGlow : m.greenGlow, 0.06, 0.32, 0.52, { parent: g, uv: false });

        // Smoked privacy glass panel
        const hatch = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.72), m.podGlass);
        hatch.position.set(0.042, 0, 0);
        hatch.rotation.y = Math.PI / 2;
        g.add(hatch);
        this.disposables.push(hatch.geometry);
      }
    }

    // Vertical brushed-titanium bunk access ladder mounted cleanly between the two columns
    const ladX = -2.64;
    const ladZ = 5.75;
    for (const dz of [-0.14, 0.14]) {
      this.add(new THREE.CylinderGeometry(0.016, 0.016, 2.24, 8), m.titanium, ladX, FLOOR_Y + 1.18, ladZ + dz);
    }
    for (let r = 0; r < 6; r++) {
      this.add(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), m.titanium, ladX, FLOOR_Y + 0.34 + r * 0.34, ladZ, { rx: Math.PI / 2 });
    }

    // Mounted cleanly on the front top fascia of the crew berthing module
    this.plaque(PLAQUE_SLOTS.quarters, 1.24, 0.26, -2.69, FLOOR_Y + 2.48, 5.75, { ry: Math.PI / 2 });
  }

  // ------------------------------------------------------------ enclosed modular hydroponics bay

  buildGarden() {
    const { m } = this;
    let seed = 17;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const leafGeo = buildLeafGeometry();
    this.disposables.push(leafGeo);

    // Modular floor-to-ceiling satin-ceramic aerospace biopod cabinet (x = 3.24, z = 4.35..7.15)
    const cx = 3.24;
    const zMid = 5.75;
    const cabH = CEIL_Y - FLOOR_Y - 0.18;
    // Top & bottom cabinet headers bolted cleanly to deck and ceiling soffit
    this.box(1.06, 0.16, 2.94, m.wallDark, cx, FLOOR_Y + 0.08, zMid);
    this.box(1.02, 0.18, 2.94, m.ceramic, cx, FLOOR_Y + cabH - 0.09, zMid);
    // 3 structural vertical cabinet columns (front + back)
    for (const sz of [4.32, 5.75, 7.18]) {
      this.box(0.08, cabH, 0.08, m.titanium, cx - 0.48, FLOOR_Y + cabH * 0.5, sz, { uv: false });
      this.box(0.08, cabH, 0.08, m.graphite, cx + 0.46, FLOOR_Y + cabH * 0.5, sz, { uv: false });
    }
    // Vertical copper/titanium irrigation manifold pipes along center divider
    this.add(new THREE.CylinderGeometry(0.022, 0.022, cabH - 0.3, 8), m.copper, cx - 0.42, FLOOR_Y + cabH * 0.5, zMid - 0.06);
    this.add(new THREE.CylinderGeometry(0.022, 0.022, cabH - 0.3, 8), m.titanium, cx - 0.42, FLOOR_Y + cabH * 0.5, zMid + 0.06);

    // Two biopod bays, each with 2 illuminated hydroponic growth tiers
    for (let i = 0; i < 2; i++) {
      const z = 5.04 + i * 1.43;
      const g = new THREE.Group();
      g.position.set(cx, FLOOR_Y, z);
      this.scene.add(g);

      for (const tierY of [0.58, 1.62]) {
        // White ceramic hydroponic basin + dark volcanic growth substrate sitting cleanly above rim
        this.add(roundedBox(1.26, 0.22, 0.88, 0.04, 0.015), m.ceramic, 0, tierY, 0, { parent: g, ry: Math.PI / 2, uv: false });
        this.box(0.76, 0.04, 1.16, m.soil, 0, tierY + 0.122, 0, { parent: g, uv: false });
        // Recessed horticultural diffuser hood mounted under the shelf/header above
        const hoodY = tierY + 0.88;
        this.box(0.46, 0.05, 1.22, m.graphite, 0, hoodY, 0, { parent: g, uv: false });
        this.box(0.28, 0.016, 1.14, m.growDiffuser, 0, hoodY - 0.028, 0, { parent: g, uv: false });

        // Sculpted curved botanical foliage clusters (matte natural greens, zero neon glow)
        for (let k = 0; k < 4; k++) {
          const bush = new THREE.Group();
          bush.position.set((rand() - 0.5) * 0.34, tierY + 0.135, -0.44 + k * 0.29 + (rand() - 0.5) * 0.05);
          const scale = 0.88 + rand() * 0.52;
          const leafMat = (k + i) % 2 === 0 ? m.leaf : m.leaf2;
          for (let b = 0; b < 8; b++) {
            const blade = new THREE.Mesh(leafGeo, leafMat);
            const a = (b / 8) * Math.PI * 2 + rand() * 0.45;
            blade.rotation.set(0.22 + rand() * 0.45, a, 0, "YXZ");
            blade.scale.setScalar(scale * (0.76 + rand() * 0.46));
            bush.add(blade);
          }
          g.add(bush);
        }
      }

      // Protective front glass bay door with vertical titanium handle
      const door = new THREE.Mesh(new THREE.PlaneGeometry(1.32, cabH - 0.42), m.glass);
      door.position.set(-0.48, cabH * 0.5, 0);
      door.rotation.y = -Math.PI / 2;
      g.add(door);
      this.disposables.push(door.geometry);
      this.box(0.022, 0.34, 0.022, m.titanium, -0.51, 1.32, i === 0 ? 0.54 : -0.54, { parent: g, uv: false });
    }

    // Flush plaque mounted cleanly on the solid bulkhead just forward of the hydroponics cabinet
    this.plaque(PLAQUE_SLOTS.hydro, 1.2, 0.27, HALF_W - 0.03, CEIL_Y - 0.56, 3.62, { ry: -Math.PI / 2 });
  }

  // ------------------------------------------------------------ aft pressurized airlock & EVA lockers

  buildRear() {
    const { m } = this;
    const z = Z_REAR - 0.06;
    const g = new THREE.Group();
    g.position.set(0, FLOOR_Y + 1.18, z);
    this.scene.add(g);

    // Heavy recessed circular pressure bulkhead coaming + outer titanium collar
    this.add(new THREE.CylinderGeometry(1.12, 1.16, 0.24, 36), m.wallDark, 0, 0, -0.02, { parent: g, rx: Math.PI / 2 });
    this.add(new THREE.TorusGeometry(1.0, 0.12, 12, 40), m.titanium, 0, 0, -0.1, { parent: g });
    this.add(new THREE.CylinderGeometry(0.92, 0.92, 0.14, 32), m.graphite, 0, 0, -0.04, { parent: g, rx: Math.PI / 2 });
    // Inner recessed pressure door plate with structural radial ribs
    this.add(new THREE.CylinderGeometry(0.84, 0.84, 0.08, 32), m.wallDark, 0, 0, -0.08, { parent: g, rx: Math.PI / 2 });

    // 8 radial hydraulic locking dogs/clamps around the circular seal
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const dog = new THREE.Group();
      dog.rotation.z = a;
      g.add(dog);
      this.box(0.11, 0.24, 0.1, m.titanium, 0, 0.88, -0.12, { parent: dog, uv: false });
      this.box(0.06, 0.12, 0.08, m.copper, 0, 0.72, -0.12, { parent: dog, uv: false });
    }

    // Center manual override wheel + recessed armored inspection porthole
    this.add(new THREE.TorusGeometry(0.34, 0.032, 8, 28), m.titanium, 0, 0, -0.16, { parent: g });
    for (let i = 0; i < 3; i++) {
      const sp = this.box(0.045, 0.66, 0.03, m.titanium, 0, 0, -0.15, { parent: g, uv: false });
      sp.rotation.z = (i * Math.PI) / 3;
    }
    this.add(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 20), m.graphite, 0, 0, -0.15, { parent: g, rx: Math.PI / 2 });
    this.add(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 18), m.podGlass, 0, 0, -0.185, { parent: g, rx: Math.PI / 2 });
    // Subtle circular status ring recessed inside the hatch collar
    this.add(new THREE.TorusGeometry(0.84, 0.012, 6, 40), m.cyanGlow, 0, 0, -0.11, { parent: g });

    // Heavy vertical EVA assist grab handles flanking the hatch
    for (const sx of [-1, 1]) {
      this.add(new THREE.CylinderGeometry(0.02, 0.02, 0.92, 10), m.copper, sx * 1.18, 0.02, -0.18, { parent: g });
      for (const hy of [-0.42, 0.46]) {
        this.box(0.06, 0.05, 0.14, m.graphite, sx * 1.18, hy, -0.11, { parent: g, uv: false });
      }
    }

    // Armored wall-mounted airlock interlock status housing (replaces floating red ball!)
    this.box(0.24, 0.44, 0.08, m.graphite, 1.02, 0.92, -0.06, { parent: g, uv: false });
    this.box(0.18, 0.08, 0.04, m.titanium, 1.02, 0.78, -0.09, { parent: g, uv: false });
    this.airlockLamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.035), m.redGlow);
    this.airlockLamp.position.set(1.02, 0.98, -0.095);
    g.add(this.airlockLamp);
    this.disposables.push(this.airlockLamp.geometry);

    // Flush bulkhead plaque above airlock
    this.plaque(PLAQUE_SLOTS.airlock, 1.32, 0.3, 0, CEIL_Y - 0.36, Z_REAR - 0.04, { ry: Math.PI });

    // Realistic painted industrial caution chevron deck plate raised cleanly clear of spine rails in front of hatch
    this.box(2.1, 0.028, 0.42, m.hazardPlate, 0, FLOOR_Y + 0.012, 6.45, { uv: false });

    // Framed floor-to-ceiling EVA Suit & Equipment Lockers flanking the airlock
    for (const side of [-1, 1]) {
      const bankX = side * 2.26;
      this.box(2.18, 0.14, 0.56, m.graphite, bankX, FLOOR_Y + 0.07, Z_REAR - 0.3, { uv: false });
      this.box(2.18, 0.18, 0.56, m.wallDark, bankX, FLOOR_Y + 2.58, Z_REAR - 0.3, { uv: false });
      for (let k = 0; k < 4; k++) {
        const x = side * (1.48 + k * 0.52);
        this.box(0.49, 2.34, 0.52, m.wallDark, x, FLOOR_Y + 1.31, Z_REAR - 0.3);
        // Satin door panel with clean perimeter reveal
        this.box(0.44, 2.22, 0.03, m.wallLight, x, FLOOR_Y + 1.31, Z_REAR - 0.565, { uv: false });
        // Recessed ventilation louvers at top & bottom of each locker
        for (const ly of [FLOOR_Y + 2.24, FLOOR_Y + 2.18, FLOOR_Y + 0.42, FLOOR_Y + 0.36]) {
          this.box(0.32, 0.022, 0.02, m.graphite, x, ly, Z_REAR - 0.582, { uv: false });
        }
        // Vertical brushed-titanium handle + subtle amber clip & status pip
        this.box(0.024, 0.28, 0.04, m.titanium, x + side * 0.14, FLOOR_Y + 1.32, Z_REAR - 0.59, { uv: false });
        this.box(0.08, 0.032, 0.015, m.copper, x - side * 0.08, FLOOR_Y + 1.98, Z_REAR - 0.584, { uv: false });
        this.box(0.028, 0.014, 0.015, k === 0 ? m.amberGlow : m.cyanGlow, x + side * 0.14, FLOOR_Y + 1.54, Z_REAR - 0.584, { uv: false });
      }
    }
  }

  // ------------------------------------------------------------ architectural detailing

  buildDecor() {
    const { m } = this;
    // Vessel nameplate plaque cleanly mounted on solid port bulkhead between forward window & reactor
    this.plaque(PLAQUE_SLOTS.vessel, 1.12, 0.26, -HALF_W + 0.03, CEIL_Y - 0.62, -0.05, { ry: Math.PI / 2 });

    // Overhead recessed cable trays with restrained warm architectural cove strips
    for (const sx of [-1, 1]) {
      this.box(0.14, 0.1, 13.4, m.graphite, sx * 3.22, CEIL_Y - 0.05, 1.25, { uv: false });
      this.strip(13.0, 0.02, "warm", sx * 3.14, CEIL_Y - 0.105, 1.25, { rx: Math.PI / 2, ry: Math.PI / 2 });
    }
  }

  // ------------------------------------------------------------ simulation

  setStatus(st) {
    Object.assign(this.status, st);
  }

  look(dYaw, dPitch) {
    if (this.helm || this.helmT > 0.001) return;
    this.yaw -= dYaw;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dPitch, -1.35, 1.35);
  }

  placeAtStart() {
    this.pos.set(0, 3.2);
    this.vel.set(0, 0);
    this.yaw = 0;
    this.pitch = 0;
    this.helm = false;
    this.helmT = 0;
  }

  placeAtAirlock() {
    this.pos.set(0, 5.6);
    this.vel.set(0, 0);
    this.yaw = 0;
    this.pitch = 0;
    this.helm = false;
    this.helmT = 0;
  }

  enterHelm() {
    if (this.helm) return;
    this.helm = true;
    this.yaw = THREE.MathUtils.euclideanModulo(this.yaw + Math.PI, Math.PI * 2) - Math.PI;
    this.vel.set(0, 0);
  }

  leaveHelm() {
    if (!this.helm) return;
    this.helm = false;
    this.pos.set(0, 0.55);
    this.yaw = 0;
    this.pitch = HELM_PITCH;
  }

  resolveCollisions() {
    const r = PLAYER_RADIUS;
    let { x, y: z } = this.pos;
    z = Math.max(Z_FRONT + r, Math.min(Z_REAR - r, z));
    const hw = z > Z_SHOULDER ? HALF_W : FRONT_HALF + (HALF_W - FRONT_HALF) * ((z - Z_FRONT) / (Z_SHOULDER - Z_FRONT));
    x = Math.max(-hw + r, Math.min(hw - r, x));
    for (const c of COLLIDERS) {
      if (c.type === "circle") {
        const dx = x - c.x;
        const dz = z - c.z;
        const d = Math.hypot(dx, dz);
        const min = c.r + r;
        if (d < min) {
          const k = d > 1e-5 ? min / d : 1;
          x = d > 1e-5 ? c.x + dx * k : c.x + min;
          z = d > 1e-5 ? c.z + dz * k : c.z;
        }
      } else {
        const nx = Math.max(c.x0, Math.min(c.x1, x));
        const nz = Math.max(c.z0, Math.min(c.z1, z));
        const dx = x - nx;
        const dz = z - nz;
        const d = Math.hypot(dx, dz);
        if (d < r) {
          if (d > 1e-5) {
            x = nx + (dx / d) * r;
            z = nz + (dz / d) * r;
          } else {
            const push = [x - c.x0, c.x1 - x, z - c.z0, c.z1 - z];
            const i = push.indexOf(Math.min(...push));
            if (i === 0) x = c.x0 - r;
            else if (i === 1) x = c.x1 + r;
            else if (i === 2) z = c.z0 - r;
            else z = c.z1 + r;
          }
        }
      }
    }
    this.pos.set(x, z);
  }

  /** Nearest usable station in front of the player, or null. */
  getInteraction(ctx = {}) {
    if (this.helmT > 0.001 && this.helm) return { id: "stand", label: "Leave the helm", key: "F" };
    if (this.helmT > 0.001) return null;
    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    let best = null;
    let bestScore = Infinity;
    for (const it of INTERACTABLES) {
      const dx = it.x - this.pos.x;
      const dz = it.z - this.pos.y;
      const d = Math.hypot(dx, dz);
      if (d > it.range) continue;
      const facing = d < 0.9 ? 1 : (dx * fx + dz * fz) / d;
      if (facing < 0.25) continue;
      const score = d - facing * 0.8;
      if (score < bestScore) {
        bestScore = score;
        best = it;
      }
    }
    if (!best) return null;
    let label = best.label;
    if (best.id === "airlock") label = ctx.landed ? "Exit ship (EVA)" : "Airlock sealed — land on a world to go outside";
    return { id: best.id, label, key: best.id === "airlock" && !ctx.landed ? "" : "F" };
  }

  update(dt, moveFwd, moveRight, ctx = {}) {
    if (!ctx.active) return;
    this.time += dt;
    const target = this.helm ? 1 : 0;
    this.helmT = THREE.MathUtils.clamp(this.helmT + (target ? 1 : -1) * dt * 1.25, 0, 1);
    const blocked = this.helm || this.helmT > 0;
    if (!blocked) {
      const fx = -Math.sin(this.yaw);
      const fz = -Math.cos(this.yaw);
      const rx = Math.cos(this.yaw);
      const rz = -Math.sin(this.yaw);
      let tx = fx * moveFwd + rx * moveRight;
      let tz = fz * moveFwd + rz * moveRight;
      const l = Math.hypot(tx, tz);
      if (l > 1) {
        tx /= l;
        tz /= l;
      }
      const k = 1 - Math.exp(-11 * dt);
      this.vel.x += (tx * WALK_SPEED - this.vel.x) * k;
      this.vel.y += (tz * WALK_SPEED - this.vel.y) * k;
      this.pos.x += this.vel.x * dt;
      this.pos.y += this.vel.y * dt;
      this.resolveCollisions();
      this.speed = this.vel.length();
      this.bobPhase += this.speed * dt * 2.3;
    } else {
      this.speed = 0;
    }

    const t = this.time;
    this.flow.offset.x = -t * 0.24;
    for (const mat of this.staticHoloMats) mat.uniforms.uTime.value = t;
    for (const mat of this.dynamicHoloMats) mat.uniforms.uTime.value = t;
    for (const s of this.spinners) {
      if (s.axis === "y") s.obj.rotation.y = t * s.rate;
      else if (s.axis === "z") s.obj.rotation.z = t * s.rate;
      else if (s.axis === "bob") {
        s.obj.position.y = s.base + Math.sin(t * s.rate + s.phase) * 0.14;
      }
    }
    if (this.holoSweep) {
      const p = (t * 0.2) % 1;
      this.holoSweep.position.y = Math.sin(p * Math.PI) * 0.28 - 0.02;
      this.holoSweep.scale.setScalar(0.42 + Math.sin(p * Math.PI) * 0.58);
    }
    if (this.holoStar) this.holoStar.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
    if (this.airlockLamp) this.airlockLamp.material = ctx.landed ? this.m.greenGlow : this.m.redGlow;

    // Staggered round-robin HUD screen redraw: at most ONE canvas updated every 0.14s -> zero frame spikes!
    this.screenClock += dt;
    if (this.screenClock > 0.14 && this.screens.length) {
      this.screenClock = 0;
      this.screens[this.screenCursor].redraw(this.status, t);
      this.screenCursor = (this.screenCursor + 1) % this.screens.length;
    }
  }

  /** Dynamic starlight in ship-local space entering through the panoramic viewports & skylight. */
  setSun(localDir, color, intensity = 1) {
    if (!localDir || !this.sunLight) return;
    this.sunLight.position.copy(localDir).multiplyScalar(12);
    if (color) this.sunLight.color.copy(color);
    // Modulate starlight strength smoothly across forward, side, skylight, and floor observation windows
    const fwd = Math.max(0, -localDir.z);
    const side = Math.abs(localDir.x);
    const top = Math.max(0, localDir.y);
    const bottom = Math.max(0, -localDir.y);
    const aperture = THREE.MathUtils.clamp(fwd * 0.98 + side * 0.72 + top * 0.85 + bottom * 0.45, 0.08, 1.0);
    this.sunLight.intensity = THREE.MathUtils.clamp(intensity * 0.52, 0, 1.85) * aperture;
  }

  getEye(out) {
    const bob = Math.sin(this.bobPhase) * 0.028 * Math.min(1, this.speed / WALK_SPEED);
    out.set(this.pos.x, FLOOR_Y + EYE_HEIGHT + bob, this.pos.y);
    const s = THREE.MathUtils.smootherstep(this.helmT, 0, 1);
    if (s > 0) out.lerp(HELM_EYE, s);
    return out;
  }

  getQuat(out) {
    const s = THREE.MathUtils.smootherstep(this.helmT, 0, 1);
    const yaw = this.yaw * (1 - s);
    const pitch = THREE.MathUtils.lerp(this.pitch, HELM_PITCH, s);
    return out.setFromEuler(_euler.set(pitch, yaw, 0, "YXZ"));
  }

  get seated() {
    return this.helm && this.helmT > 0.98;
  }

  syncCamera(fovDeg, aspect, eye, quat) {
    const cam = this.camera;
    if (Math.abs(this._camFov - fovDeg) > 1e-4 || Math.abs(this._camAspect - aspect) > 1e-4) {
      this._camFov = fovDeg;
      this._camAspect = aspect;
      cam.fov = fovDeg;
      cam.aspect = aspect;
      cam.updateProjectionMatrix();
    }
    cam.position.copy(eye);
    cam.quaternion.copy(quat);
  }

  // Pass 1 (Hardware Early-Stencil Optimization): render opaque cabin writing stencil = 1.
  // Pixels inside window openings remain stencil = 0 so SpaceFlightEngine only shades outer space there.
  renderOpaque(fovDeg, aspect, eye, quat) {
    this.syncCamera(fovDeg, aspect, eye, quat);
    const r = this.renderer;
    const gl = r.getContext();
    const stencil = r.state.buffers.stencil;
    const autoClear = r.autoClear;

    r.autoClear = false;
    stencil.setLocked(false);
    stencil.setMask(0xff);
    r.clear(true, true, true);

    stencil.setTest(true);
    stencil.setFunc(gl.ALWAYS, 1, 0xff);
    stencil.setOp(gl.KEEP, gl.KEEP, gl.REPLACE);
    stencil.setMask(0xff);
    stencil.setLocked(true);

    this.camera.layers.set(LAYER_OPAQUE);
    r.render(this.scene, this.camera);

    stencil.setLocked(false);
    r.autoClear = autoClear;
  }

  // Pass 3: reset depth to 1.0 ONLY inside window pixels (stencil == 0) so transparent glass & holograms
  // depth-test cleanly against opaque cabin walls while alpha-blending over the space scene.
  renderTransparent() {
    const r = this.renderer;
    const gl = r.getContext();
    const stencil = r.state.buffers.stencil;
    const autoClear = r.autoClear;

    r.autoClear = false;
    stencil.setLocked(false);
    stencil.setTest(true);
    stencil.setFunc(gl.EQUAL, 0, 0xff);
    stencil.setOp(gl.KEEP, gl.KEEP, gl.KEEP);
    stencil.setMask(0x00);
    stencil.setLocked(true);

    r.render(this._depthResetScene, this._depthResetCam);

    stencil.setLocked(false);
    stencil.setTest(false);

    this.camera.layers.set(LAYER_TRANS);
    r.render(this.scene, this.camera);

    r.autoClear = autoClear;
  }

  // Standalone fallback render (if drawn directly over an existing space buffer without stencil pass).
  render(fovDeg, aspect, eye, quat) {
    this.syncCamera(fovDeg, aspect, eye, quat);
    const r = this.renderer;
    const autoClear = r.autoClear;
    r.autoClear = false;
    r.clearDepth();
    this.camera.layers.enableAll();
    r.render(this.scene, this.camera);
    r.autoClear = autoClear;
  }

  dispose() {
    this.tex.dispose();
    for (const s of this.screens) {
      s.texture.dispose();
      s.material.dispose();
    }
    const seen = new Set();
    this.scene.traverse((o) => {
      if (o.geometry && !seen.has(o.geometry)) {
        seen.add(o.geometry);
        o.geometry.dispose();
      }
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const mt of mats) {
        if (mt.map && mt.map.isCanvasTexture) mt.map.dispose();
        mt.dispose();
      }
    });
    for (const d of this.disposables) d.dispose?.();
  }
}

const _euler = new THREE.Euler();
