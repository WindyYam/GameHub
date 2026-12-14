import * as THREE from "three";
import { createSuitFabric } from "./proceduralTextures.js";
import { ANKLE_HEIGHT, HIP_OFFSET, LEG_SEGMENT, gaitPose, legPose } from "./evaMotion.js";

// Round the edges of hard-shell parts without loading Three's optional addons.
function shellGeometry(w, h, d, radius) {
  const geo = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
  const { position, normal } = geo.attributes;
  const inner = new THREE.Vector3(w / 2 - radius, h / 2 - radius, d / 2 - radius);
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    const x = Math.sign(v.x), y = Math.sign(v.y), z = Math.sign(v.z);
    v.set(v.x - x * 0.1, v.y - y * 0.1, v.z - z * 0.1).normalize();
    normal.setXYZ(i, v.x, v.y, v.z);
    position.setXYZ(i, inner.x * x + radius * v.x, inner.y * y + radius * v.y, inner.z * z + radius * v.z);
  }
  return geo;
}

function packLabel() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#e4e8e9";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#202e40";
  ctx.font = "bold 32px monospace";
  ctx.fillText("APHELION", 10, 36);
  ctx.font = "bold 122px monospace";
  ctx.fillText("01", 4, 148);
  ctx.fillStyle = "#f36018";
  ctx.fillRect(176, 0, 66, 158);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.moveTo(209, 34);
  ctx.lineTo(237, 114);
  ctx.lineTo(209, 94);
  ctx.lineTo(181, 114);
  ctx.fill();
  ctx.fillStyle = "#344251";
  for (let i = 0; i < 5; i++) ctx.fillRect(12, 174 + 16 * i, 230, 9);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

// Metres, feet at y=0, facing -Z. The engine's floating origin is in km.
export function buildAstronautModel(textures) {
  const root = new THREE.Group();
  root.scale.setScalar(0.001);
  root.name = "astronaut";
  const fabric = createSuitFabric();
  const label = packLabel();
  const material = (color, roughness, metalness, options) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...options });
  const suit = material(0xfffcf2, 0.84, 0, { ...fabric, normalScale: new THREE.Vector2(0.68, 0.68) });
  const shell = material(0xf5f7fa, 0.32, 0.22);
  const accent = material(0xff621e, 0.42, 0.16);
  const joint = material(0x283344, 0.76, 0.06, fabric);
  const trim = material(0x768698, 0.34, 0.68);
  const rubber = material(0x151c29, 0.64, 0.04);
  const visor = new THREE.MeshPhysicalMaterial({
    color: 0xffae42, roughness: 0.13, metalness: 0.78,
    clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 2.1
  });
  const light = material(0xa9faff, 0.2, 0.22, { emissive: 0x29daff, emissiveIntensity: 1.6 });
  const plasmaCore = material(0xbffcff, 0.15, 0.1, { emissive: 0x22d3ee, emissiveIntensity: 2.4 });

  function add(parent, obj, x, y, z) {
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  const pivot = (parent, x, y, z) => add(parent, new THREE.Group(), x, y, z);
  function mesh(parent, mat, geo, x, y, z) {
    const part = new THREE.Mesh(geo, mat);
    part.castShadow = true;
    part.receiveShadow = true;
    return add(parent, part, x, y, z);
  }
  const box = (parent, mat, x, y, z, w, h, d, r) =>
    mesh(parent, mat, shellGeometry(w, h, d, r), x, y, z);
  function oval(parent, mat, x, y, z, rx, ry, rz) {
    const part = mesh(parent, mat, new THREE.SphereGeometry(1, 24, 16), x, y, z);
    part.scale.set(rx, ry, rz);
    return part;
  }
  const band = (parent, mat, y, radius, height) =>
    mesh(parent, mat, new THREE.CylinderGeometry(radius, radius, height, 24), 0, y, 0);
  function sleeve(parent, length, radius) {
    const points = [
      [0.65, 0], [0.91, 0.1], [1, 0.26], [0.94, 0.38], [1, 0.44],
      [0.89, 0.56], [0.95, 0.62], [0.83, 0.79], [0.87, 0.85], [0.72, 1]
    ].reverse().map(([r, t]) => new THREE.Vector2(r * radius, -t * length));
    mesh(parent, suit, new THREE.LatheGeometry(points, 20), 0, 0, 0);
  }

  const shadow = add(root, new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.9),
    new THREE.MeshBasicMaterial({ map: textures.softShadowDisc, transparent: true, depthWrite: false })), 0, 0.026, 0);
  shadow.rotation.x = -Math.PI / 2;
  const pelvis = pivot(root, 0, 0, 0);
  box(pelvis, joint, 0, 0.015, 0, 0.43, 0.25, 0.32, 0.11);
  const torso = pivot(pelvis, 0, 0.055, 0);
  box(torso, suit, 0, 0.25, 0, 0.466, 0.55, 0.36, 0.134);
  box(torso, rubber, 0, 0.033, 0, 0.47, 0.09, 0.37, 0.04);
  box(torso, trim, 0, 0.033, -0.181, 0.14, 0.074, 0.04, 0.016);
  box(torso, shell, 0, 0.387, -0.014, 0.51, 0.264, 0.37, 0.102);
  box(torso, joint, 0, 0.32, -0.202, 0.287, 0.19, 0.081, 0.032);
  box(torso, accent, 0, 0.357, -0.244, 0.237, 0.065, 0.02, 0.009);
  box(torso, light, 0.05, 0.29, -0.244, 0.117, 0.021, 0.014, 0.006);
  band(torso, joint, 0.523, 0.184, 0.067);
  band(torso, trim, 0.561, 0.193, 0.033);
  const head = pivot(torso, 0, 0.716, -0.015);
  oval(head, shell, 0, 0, 0, 0.203, 0.206, 0.21);
  for (const [mat, radius, width, height] of [[rubber, 0.217, 1.25, 0.84], [visor, 0.224, 1.15, 0.73]]) {
    mesh(head, mat, new THREE.SphereGeometry(radius, 36, 22,
      1.5 * Math.PI - width, 2 * width, Math.PI / 2 - height, 2 * height), 0, 0, 0);
  }
  box(head, trim, 0, -0.024, 0.198, 0.14, 0.065, 0.028, 0.012);
  box(head, light, 0, -0.024, 0.214, 0.091, 0.016, 0.008, 0.003);

  const pack = pivot(torso, 0, 0.284, 0.237);
  box(pack, joint, 0, 0, -0.03, 0.42, 0.55, 0.17, 0.057);
  box(pack, shell, 0, 0.013, 0.054, 0.36, 0.51, 0.181, 0.048);
  box(pack, trim, 0, 0.056, 0.145, 0.302, 0.325, 0.021, 0.01);
  mesh(pack, material(0xffffff, 0.49, 0.13, { map: label }), new THREE.PlaneGeometry(0.28, 0.3), 0, 0.056, 0.157);
  box(pack, rubber, 0, -0.163, 0.144, 0.29, 0.07, 0.028, 0.012);
  box(pack, light, 0.055, -0.163, 0.16, 0.124, 0.018, 0.008, 0.003);

  const limbs = [];
  for (const side of [-1, 1]) {
    const ear = pivot(head, side * 0.192, -0.012, 0);
    ear.rotation.z = -side * Math.PI / 2;
    band(ear, rubber, 0, 0.082, 0.045);
    band(ear, shell, 0.027, 0.066, 0.032);
    band(ear, accent, 0.045, 0.039, 0.009);
    const tank = pivot(pack, side * 0.198, 0, 0.014);
    mesh(tank, trim, new THREE.CapsuleGeometry(0.053, 0.302, 6, 16), 0, 0, 0);
    band(tank, accent, 0.088, 0.055, 0.065);
    band(tank, rubber, -0.103, 0.056, 0.037);
    const hose = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.193, 0.14, 0.25),
      new THREE.Vector3(side * 0.245, 0.015, 0.21),
      new THREE.Vector3(side * 0.244, 0.003, -0.054),
      new THREE.Vector3(side * 0.133, 0.18, -0.173)
    ]);
    mesh(torso, trim, new THREE.TubeGeometry(hose, 18, 0.022, 8), 0, 0, 0);
    oval(torso, accent, side * 0.133, 0.18, -0.173, 0.041, 0.041, 0.036);

    const hip = pivot(pelvis, side * HIP_OFFSET, 0, 0);
    sleeve(hip, LEG_SEGMENT, 0.12);
    box(hip, shell, side * 0.101, -0.21, 0.008, 0.058, 0.167, 0.153, 0.024);
    band(hip, accent, -0.3, 0.11, 0.044);
    const knee = pivot(hip, 0, -LEG_SEGMENT, 0);
    oval(knee, joint, 0, 0, 0, 0.104, 0.124, 0.106);
    box(knee, trim, 0, 0, -0.086, 0.172, 0.161, 0.084, 0.04);
    sleeve(knee, LEG_SEGMENT, 0.108);
    band(knee, trim, -0.294, 0.101, 0.049);
    const ankle = pivot(knee, 0, -LEG_SEGMENT, 0);
    band(ankle, joint, 0.035, 0.098, 0.16);
    box(ankle, rubber, 0, -ANKLE_HEIGHT + 0.032, -0.046, 0.213, 0.064, 0.343, 0.025);
    box(ankle, shell, 0, -0.014, -0.042, 0.205, 0.132, 0.31, 0.061);
    box(ankle, trim, 0, -0.034, -0.165, 0.204, 0.077, 0.104, 0.035);

    const shoulder = pivot(torso, side * 0.288, 0.424, 0);
    if (side === 1) shoulder.rotation.order = "YXZ";
    sleeve(shoulder, 0.312, 0.095);
    oval(shoulder, shell, 0, 0, 0, 0.109, 0.112, 0.12);
    band(shoulder, accent, -0.097, 0.099, 0.055);
    const elbow = pivot(shoulder, 0, -0.312, 0);
    oval(elbow, joint, 0, 0, 0, 0.081, 0.091, 0.084);
    sleeve(elbow, 0.25, 0.089);
    band(elbow, trim, -0.21, 0.082, 0.054);
    band(elbow, accent, -0.25, 0.076, 0.033);
    const wrist = pivot(elbow, 0, -0.272, 0);
    oval(wrist, rubber, 0, -0.069, 0, 0.065, 0.102, 0.077);
    oval(wrist, shell, side * 0.027, -0.04, 0, 0.052, 0.073, 0.071);
    oval(wrist, joint, -side * 0.042, -0.058, -0.057, 0.031, 0.056, 0.033);
    limbs.push({ side, hip, knee, ankle, shoulder, elbow, wrist });
  }

  // Right-hand plasma pistol (wrist local: -Y = barrel forward, -Z = top, +Z = grip down)
  const rightWrist = limbs.find(l => l.side === 1).wrist;
  const pistol = pivot(rightWrist, 0, -0.075, -0.01);
  pistol.name = "plasma-pistol";
  const grip = pivot(pistol, 0, 0.008, 0.046);
  grip.rotation.x = 0.2;
  box(grip, rubber, 0, 0, 0, 0.042, 0.056, 0.125, 0.014);
  box(grip, trim, 0, 0, 0.066, 0.046, 0.062, 0.02, 0.008);
  box(pistol, trim, 0, -0.046, 0.024, 0.022, 0.046, 0.034, 0.007);
  box(pistol, joint, 0, -0.078, -0.024, 0.05, 0.215, 0.054, 0.015);
  box(pistol, shell, 0, -0.095, -0.056, 0.054, 0.228, 0.044, 0.013);
  box(pistol, accent, 0, -0.026, -0.064, 0.058, 0.066, 0.024, 0.008);
  box(pistol, plasmaCore, 0, -0.145, -0.052, 0.06, 0.115, 0.018, 0.006);
  box(pistol, plasmaCore, 0, -0.138, -0.074, 0.02, 0.118, 0.014, 0.005);
  mesh(pistol, trim, new THREE.CylinderGeometry(0.023, 0.027, 0.048, 16), 0, -0.224, -0.048);
  mesh(pistol, plasmaCore, new THREE.CylinderGeometry(0.014, 0.014, 0.016, 14), 0, -0.248, -0.048);
  const muzzle = pivot(pistol, 0, -0.26, -0.048);
  muzzle.name = "plasma-pistol-muzzle";

  const _aimLocal = new THREE.Vector3();
  const _aimTorso = new THREE.Vector3();
  const _invTorsoQ = new THREE.Quaternion();
  const _pelvisTorsoQ = new THREE.Quaternion();
  const _shoulderLocal = new THREE.Vector3();
  const _pelvisNormal = new THREE.Vector3();
  const _shadowUp = new THREE.Vector3(0, 0, 1);

  function animate(e, normal, aim) {
    const armed = aim?.armed ?? (e.armed !== false);
    pistol.visible = armed;
    const pelvisYaw = e.pelvisYaw ?? 0;
    _pelvisNormal.copy(normal).applyAxisAngle(_shadowUp.set(0, 1, 0), -pelvisYaw);
    _shadowUp.set(0, 0, 1);
    const groundWeight = 1 - Math.min(1, e.height / 0.28);
    const slope = groundWeight / Math.max(0.94, _pelvisNormal.y);
    const pose = gaitPose(e, THREE.MathUtils.clamp(_pelvisNormal.z * slope, -0.35, 0.35),
      THREE.MathUtils.clamp(-_pelvisNormal.x * slope, -0.35, 0.35));
    const { hips, walk, run, air, sway, swing } = pose;
    const breath = Math.sin(e.time * 2.3) * (1 - walk);
    const recoil = armed ? (aim?.recoil ?? 0) : 0;

    shadow.material.opacity = 1 / (1 + 2 * e.height);
    shadow.quaternion.setFromUnitVectors(_shadowUp, normal);
    pelvis.position.set(0.027 * sway * Math.cos(pelvisYaw), hips + e.height, -0.027 * sway * Math.sin(pelvisYaw));
    pelvis.rotation.set(0, pelvisYaw, 0);
    torso.position.y = 0.055 + 0.006 * breath;

    let pitchT = 0;
    let yawT = 0;
    if (armed) {
      if (aim?.targetLocal) {
        _aimLocal.copy(aim.targetLocal).sub(_shoulderLocal.set(0, 1.44 + e.height, 0));
      } else if (aim?.dirLocal) {
        _aimLocal.copy(aim.dirLocal);
      } else {
        _aimLocal.set(0, -Math.sin(e.pitch), -Math.cos(e.pitch));
      }
      if (_aimLocal.lengthSq() < 1e-8) _aimLocal.set(0, 0, -1);
      _aimLocal.normalize();
      const aimYawHint = Math.atan2(-_aimLocal.x, -_aimLocal.z);
      const aimPitchHint = Math.asin(THREE.MathUtils.clamp(_aimLocal.y, -0.95, 0.95));

      // Lower body turns into left/right travel direction; upper body stays half-turned toward crosshair.
      const desiredTorsoWorldYaw = pelvisYaw * 0.45 + THREE.MathUtils.clamp(aimYawHint, -0.75, 0.75) * 0.55;
      const torsoRelYaw = desiredTorsoWorldYaw - pelvisYaw;
      torso.rotation.set(
        -0.045 - 0.08 * walk - 0.12 * run - 0.15 * e.landing,
        torsoRelYaw + 0.05 * swing * (1 - 0.4 * run),
        0.035 * sway
      );
      head.rotation.set(
        -torso.rotation.x * 0.74 + aimPitchHint * 0.58 + 0.02 * breath,
        THREE.MathUtils.clamp(aimYawHint - desiredTorsoWorldYaw, -0.75, 0.75) * 0.9 - 0.03 * swing,
        -0.03 * sway
      );

      _pelvisTorsoQ.multiplyQuaternions(pelvis.quaternion, torso.quaternion);
      if (aim?.targetLocal) {
        _shoulderLocal.set(0.288, 0.424, 0).applyQuaternion(torso.quaternion).add(torso.position);
        _shoulderLocal.applyQuaternion(pelvis.quaternion).add(pelvis.position);
        _aimLocal.copy(aim.targetLocal).sub(_shoulderLocal);
        if (_aimLocal.lengthSq() < 1e-8) _aimLocal.set(0, 0, -1);
        _aimLocal.normalize();
      }
      _aimTorso.copy(_aimLocal).applyQuaternion(_invTorsoQ.copy(_pelvisTorsoQ).invert()).normalize();
      pitchT = Math.asin(THREE.MathUtils.clamp(_aimTorso.y, -0.95, 0.95));
      yawT = Math.atan2(-_aimTorso.x, -_aimTorso.z);
      plasmaCore.emissiveIntensity = 2.4 + 3.6 * recoil;
    } else {
      torso.rotation.set(-0.045 - 0.104 * walk - 0.12 * run - 0.15 * e.landing, 0.14 * swing, 0.047 * sway);
      head.rotation.set(-torso.rotation.x * 0.74 + 0.023 * breath, -0.1 * swing, -0.035 * sway);
    }

    for (const { side, hip, knee, ankle, shoulder, elbow, wrist } of limbs) {
      const angles = legPose(e.phase, side, pose);
      hip.rotation.x = angles.hip;
      hip.rotation.z = angles.hipRoll ?? 0;
      knee.rotation.x = angles.knee;
      ankle.rotation.x = angles.ankle;
      ankle.rotation.z = Math.atan(pose.slopeRight);
      if (armed && side === 1) {
        const armBob = 0.018 * Math.sin(e.phase * 2 * Math.PI) * run;
        shoulder.rotation.set(Math.PI / 2 + pitchT + armBob - 0.06 * recoil, yawT, 0);
        elbow.rotation.set(0.2 + 0.14 * recoil, 0, 0);
        wrist.rotation.set(-0.2 + 0.22 * recoil, 0, 0);
      } else {
        shoulder.rotation.set(
          -0.14 + side * (0.47 * swing * (1 + 0.55 * run) + 0.38 * air),
          0,
          side * (0.1 + 0.4 * air + 0.065 * walk + 0.05 * run + 0.015 * breath)
        );
        elbow.rotation.x = 0.33 + 0.28 * walk + 0.42 * run + 0.17 * side * swing + 0.32 * air;
        wrist.rotation.x = -0.14 + 0.09 * side * sway;
      }
    }
  }
  function dispose() {
    const materials = new Set();
    root.traverse(obj => {
      if (!obj.isMesh) return;
      obj.geometry.dispose();
      materials.add(obj.material);
    });
    for (const mat of materials) mat.dispose();
    fabric.map.dispose();
    fabric.normalMap.dispose();
    label.dispose();
  }
  return { group: root, muzzle, animate, dispose };
}
