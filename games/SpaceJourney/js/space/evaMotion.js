import { vecAdd, vecCross, vecDot, vecLen, vecNorm, vecScale } from "./orbitalMechanics.js";

// Surface directions are planet-local. Speeds, body dimensions and steps are in metres.
const WALK_SPEED = 2.2;
const RUN_SPEED = 5.0;
const STRIDE = 1.52;
const LEG_SEGMENT = 0.43;
const ANKLE_HEIGHT = 0.12;
const HIP_OFFSET = 0.121;

function tangent(v, up) {
  return vecAdd(v, vecScale(up, -vecDot(v, up)));
}

function wrapAngle(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

export function createEva(localDir, forward) {
  return {
    localDir, forward: vecNorm(tangent(forward, localDir)), facingYaw: 0, pelvisYaw: 0,
    armed: true,
    velocity: [0, 0, 0], speed: 0, phase: 0, time: 0,
    running: false, runBlend: 0, moveForward: 1, moveRight: 0,
    height: 0, verticalSpeed: 0, landing: 0,
    pitch: 0.08, distance: 3.4
  };
}

export function lookEva(e, yaw, pitch) {
  const right = vecCross(e.forward, e.localDir);
  e.forward = vecNorm(vecAdd(vecScale(e.forward, Math.cos(yaw)), vecScale(right, Math.sin(yaw))));
  const nextYaw = wrapAngle(e.facingYaw - yaw);
  // Armed: bound lag so upper body tracks crosshair; Unarmed: allow full 360 orbit around astronaut.
  e.facingYaw = e.armed !== false ? Math.max(-0.75, Math.min(0.75, nextYaw)) : nextYaw;
  e.pitch = Math.max(-0.85, Math.min(1.24, e.pitch + pitch));
}

export function jumpEva(e, gravity) {
  if (e.height === 0 && e.verticalSpeed === 0) {
    // Limit the height of a push-off on low-gravity moons and comets.
    e.verticalSpeed = Math.min(3.55, Math.sqrt(4 * gravity));
    e.landing = 0;
  }
}

export function stepEva(e, dt, forward, right, radiusKm, gravity, running = false) {
  if (dt === 0) return;
  e.time += dt;
  const lateral = vecCross(e.forward, e.localDir);
  const input = vecAdd(vecScale(e.forward, forward), vecScale(lateral, right));
  const wantsMove = forward !== 0 || right !== 0;
  e.running = !!running && wantsMove;
  const maxSpeed = e.running ? RUN_SPEED : WALK_SPEED;
  const target = vecScale(input, maxSpeed / Math.max(1, Math.hypot(forward, right)));
  const airborne = e.height > 0 || e.verticalSpeed > 0;
  const drag = Math.exp(-(airborne ? 2.6 : 15) * dt);
  e.velocity = vecAdd(vecScale(e.velocity, drag), vecScale(target, 1 - drag));
  e.speed = vecLen(e.velocity);
  const targetRun = e.speed > WALK_SPEED
    ? Math.min(1, (e.speed - WALK_SPEED) / (RUN_SPEED - WALK_SPEED))
    : 0;
  e.runBlend += (targetRun - (e.runBlend ?? 0)) * (1 - Math.exp(-12 * dt));

  const armed = e.armed !== false;
  if (armed) {
    // Armed: align facingYaw toward crosshair forward (e.forward) so he aims while idle, walking, or running.
    const turnRate = e.speed > 0.01 ? 16 : 12;
    e.facingYaw *= Math.exp(-turnRate * dt);
  }

  let targetPelvisYaw = 0;
  if (e.speed > 0.01) {
    const vFwd = vecDot(e.velocity, e.forward) / e.speed;
    const vRight = vecDot(e.velocity, lateral) / e.speed;
    const blend = 1 - Math.exp(-14 * dt);
    e.moveForward = (e.moveForward ?? 1) + (vFwd - (e.moveForward ?? 1)) * blend;
    e.moveRight = (e.moveRight ?? 0) + (vRight - (e.moveRight ?? 0)) * blend;
    let phaseDir = 1;
    if (armed) {
      phaseDir = vFwd < -0.15 ? -1 : 1;
      // Turn lower body into left/right travel direction; when backpedaling, angle slightly while stepping back.
      targetPelvisYaw = vFwd < -0.15
        ? Math.atan2(vRight, Math.max(0.25, -vFwd))
        : Math.atan2(-vRight, Math.max(0, vFwd));
    } else {
      // Unarmed: full body turns to face velocity direction; idle keeps current orbit angle.
      const yaw = Math.atan2(vRight, vFwd);
      const delta = yaw - e.facingYaw;
      e.facingYaw = wrapAngle(e.facingYaw + Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-16 * dt)));
    }
    e.localDir = vecNorm(vecAdd(e.localDir, vecScale(e.velocity, dt / (radiusKm * 1000))));
    e.forward = vecNorm(tangent(e.forward, e.localDir));
    e.velocity = tangent(e.velocity, e.localDir);
    if (!airborne) e.phase = (e.phase + phaseDir * e.speed * dt / STRIDE + 1) % 1;
  } else {
    const blend = 1 - Math.exp(-10 * dt);
    e.moveForward = (e.moveForward ?? 1) + (1 - (e.moveForward ?? 1)) * blend;
    e.moveRight = (e.moveRight ?? 0) * Math.exp(-10 * dt);
  }
  e.pelvisYaw = (e.pelvisYaw ?? 0) + (targetPelvisYaw - (e.pelvisYaw ?? 0)) * (1 - Math.exp(-12 * dt));
  e.landing *= Math.exp(-10 * dt);
  if (airborne) {
    e.height += (e.verticalSpeed - gravity * dt * 0.5) * dt;
    e.verticalSpeed -= gravity * dt;
    if (e.height <= 0) {
      e.height = 0;
      e.verticalSpeed = 0;
      e.landing = 1;
    }
  }
}

export { WALK_SPEED, RUN_SPEED, LEG_SEGMENT, ANKLE_HEIGHT, HIP_OFFSET };

export function gaitPose(e, slopeForward = 0, slopeRight = 0) {
  const air = Math.min(1, e.height / 0.28);
  const walk = Math.min(1, e.speed / WALK_SPEED) * (1 - air);
  const run = Math.max(0, Math.min(1, (e.speed - WALK_SPEED) / (RUN_SPEED - WALK_SPEED))) * (1 - air);
  const beat = e.phase * 2 * Math.PI;
  const sway = Math.sin(beat) * walk;
  const swing = Math.cos(beat) * walk;
  const drop = Math.abs(HIP_OFFSET * slopeRight - STRIDE * 0.25 * swing * slopeForward);
  const hips = 0.96 - (0.052 + 0.04 * Math.cos(2 * beat)) * walk - 0.025 * run - 0.085 * e.landing - drop;
  return {
    hips, walk, run, air, sway, swing, slopeForward, slopeRight,
    moveForward: e.moveForward ?? 1,
    moveRight: e.moveRight ?? 0
  };
}

// Keep the planted boot stationary as the hip passes over it. Solve the two
// equal-length links to an ankle target rather than swinging a rigid leg.
export function legPose(phase, side, { hips, walk, air, slopeForward, slopeRight }) {
  const t = (phase + (side === 1 ? 0.5 : 0)) % 1;
  const swing = Math.max(0, 2 * t - 1);
  const lift = Math.sin(Math.PI * swing);
  const reach = 0.25 - t + swing * swing * (3 - 2 * swing);
  const z = reach * STRIDE * walk - side * 0.18 * air;
  const ground = z * slopeForward + side * HIP_OFFSET * slopeRight;
  const y = hips - ANKLE_HEIGHT - ground - 0.16 * lift * lift * walk - (0.17 - side * 0.07) * air;
  const bend = Math.acos(Math.min(1, Math.hypot(y, z) / (2 * LEG_SEGMENT)));
  const hip = Math.atan2(z, y) + bend;
  const knee = -2 * bend;
  const ankle = Math.atan(slopeForward) - hip - knee - 0.34 * lift * lift * walk - 0.3 * air;
  return { hip, knee, ankle, hipRoll: 0 };
}
