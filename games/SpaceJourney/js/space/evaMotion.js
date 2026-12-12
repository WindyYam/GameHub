import { vecAdd, vecCross, vecDot, vecLen, vecNorm, vecScale } from "./orbitalMechanics.js";

// Surface directions are planet-local. Speeds, body dimensions and steps are in metres.
const WALK_SPEED = 2.2;
const STRIDE = 1.52;
const LEG_SEGMENT = 0.43;
const ANKLE_HEIGHT = 0.12;
const HIP_OFFSET = 0.121;

function tangent(v, up) {
  return vecAdd(v, vecScale(up, -vecDot(v, up)));
}

export function createEva(localDir, forward) {
  return {
    localDir, forward: vecNorm(tangent(forward, localDir)), facingYaw: 0,
    velocity: [0, 0, 0], speed: 0, phase: 0, time: 0,
    height: 0, verticalSpeed: 0, landing: 0,
    pitch: 0.15, distance: 4.5
  };
}

export function lookEva(e, yaw, pitch) {
  const right = vecCross(e.forward, e.localDir);
  e.forward = vecNorm(vecAdd(vecScale(e.forward, Math.cos(yaw)), vecScale(right, Math.sin(yaw))));
  e.facingYaw -= yaw;
  e.pitch = Math.max(-0.65, Math.min(1.24, e.pitch + pitch));
}

export function jumpEva(e, gravity) {
  if (e.height === 0 && e.verticalSpeed === 0) {
    // Limit the height of a push-off on low-gravity moons and comets.
    e.verticalSpeed = Math.min(3.55, Math.sqrt(4 * gravity));
    e.landing = 0;
  }
}

export function stepEva(e, dt, forward, right, radiusKm, gravity) {
  if (dt === 0) return;
  e.time += dt;
  const lateral = vecCross(e.forward, e.localDir);
  const input = vecAdd(vecScale(e.forward, forward), vecScale(lateral, right));
  const target = vecScale(input, WALK_SPEED / Math.max(1, Math.hypot(forward, right)));
  const airborne = e.height > 0 || e.verticalSpeed > 0;
  const drag = Math.exp(-(airborne ? 2.6 : 15) * dt);
  e.velocity = vecAdd(vecScale(e.velocity, drag), vecScale(target, 1 - drag));
  e.speed = vecLen(e.velocity);
  if (e.speed > 0.01) {
    const yaw = Math.atan2(vecDot(e.velocity, lateral), vecDot(e.velocity, e.forward));
    const delta = yaw - e.facingYaw;
    e.facingYaw += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-16 * dt));
    e.localDir = vecNorm(vecAdd(e.localDir, vecScale(e.velocity, dt / (radiusKm * 1000))));
    e.forward = vecNorm(tangent(e.forward, e.localDir));
    e.velocity = tangent(e.velocity, e.localDir);
    if (!airborne) e.phase = (e.phase + e.speed * dt / STRIDE) % 1;
  }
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

export { LEG_SEGMENT, ANKLE_HEIGHT, HIP_OFFSET };

export function gaitPose(e, slopeForward = 0, slopeRight = 0) {
  const air = Math.min(1, e.height / 0.28);
  const walk = Math.min(1, e.speed / WALK_SPEED) * (1 - air);
  const beat = e.phase * 2 * Math.PI;
  const sway = Math.sin(beat) * walk;
  const swing = Math.cos(beat) * walk;
  const drop = Math.abs(HIP_OFFSET * slopeRight - STRIDE * 0.25 * swing * slopeForward);
  const hips = 0.96 - (0.052 + 0.04 * Math.cos(2 * beat)) * walk - 0.085 * e.landing - drop;
  return { hips, walk, air, sway, swing, slopeForward, slopeRight };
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
  return { hip, knee, ankle };
}
