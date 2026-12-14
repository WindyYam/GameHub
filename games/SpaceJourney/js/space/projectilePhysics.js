export const LASER_SPEED_KMS = 8.0;
export const LASER_LIFETIME_S = 3.5;
export const LASER_COOLDOWN_S = 0.13;

export const PLASMA_SPEED_KMS = 4.5;
export const PLASMA_LIFETIME_S = 4.5;
export const PLASMA_COOLDOWN_S = 0.44;

export const PISTOL_PLASMA_SPEED_KMS = 0.24;
export const PISTOL_PLASMA_LIFETIME_S = 2.2;
export const PISTOL_PLASMA_COOLDOWN_S = 0.24;

export const CONVERGENCE_DIST_KM = Number.POSITIVE_INFINITY;

/**
 * Computes a normalized world aim direction from a ship-relative muzzle offset (km).
 * Defaults to infinite convergence distance (parallel to shipForward) so projectiles
 * target infinitely far ahead without crossing and diverging past a near focal point.
 */
export function computeConvergentAimDirection(muzzleOffsetKm, shipForward, convergenceDistKm = CONVERGENCE_DIST_KM) {
  const fLen = Math.hypot(shipForward[0], shipForward[1], shipForward[2]);
  const fx = fLen > 1e-9 ? shipForward[0] / fLen : 0;
  const fy = fLen > 1e-9 ? shipForward[1] / fLen : 0;
  const fz = fLen > 1e-9 ? shipForward[2] / fLen : -1;

  if (!Number.isFinite(convergenceDistKm)) {
    return [fx, fy, fz];
  }

  const tx = fx * convergenceDistKm - muzzleOffsetKm[0];
  const ty = fy * convergenceDistKm - muzzleOffsetKm[1];
  const tz = fz * convergenceDistKm - muzzleOffsetKm[2];
  const len = Math.hypot(tx, ty, tz);
  if (len < 1e-9) return [fx, fy, fz];
  return [tx / len, ty / len, tz / len];
}

/**
 * Computes a projectile's world-space velocity (km/s) by adding the spaceship's
 * own velocity to the muzzle exit velocity along the aim direction.
 */
export function computeProjectileVelocity(shipVel, aimDir, muzzleSpeedKmS) {
  const vx = Number.isFinite(shipVel?.[0]) ? shipVel[0] : 0;
  const vy = Number.isFinite(shipVel?.[1]) ? shipVel[1] : 0;
  const vz = Number.isFinite(shipVel?.[2]) ? shipVel[2] : 0;
  return [
    vx + aimDir[0] * muzzleSpeedKmS,
    vy + aimDir[1] * muzzleSpeedKmS,
    vz + aimDir[2] * muzzleSpeedKmS
  ];
}

/**
 * Advances a world-space double-precision projectile position (km) with planetary frame shift.
 */
export function advanceProjectilePosition(posKm, velKmS, frameShiftKm, dt) {
  posKm[0] += frameShiftKm[0] + velKmS[0] * dt;
  posKm[1] += frameShiftKm[1] + velKmS[1] * dt;
  posKm[2] += frameShiftKm[2] + velKmS[2] * dt;
}

function rotateVecByQuatXYZW(q, x, y, z) {
  const qx = q[0];
  const qy = q[1];
  const qz = q[2];
  const qw = q[3];
  const tx = 2 * (qy * z - qz * y);
  const ty = 2 * (qz * x - qx * z);
  const tz = 2 * (qx * y - qy * x);
  return [
    x + qw * tx + (qy * tz - qz * ty),
    y + qw * ty + (qz * tx - qx * tz),
    z + qw * tz + (qx * ty - qy * tx)
  ];
}

/**
 * Co-rotates a projectile's position (around centerKm) and velocity vector with
 * a spinning planet's atmospheric co-rotation delta quaternion [x, y, z, w].
 */
export function rotateProjectileWithBody(posKm, velKmS, centerKm, spinQuatXYZW) {
  const rx = posKm[0] - centerKm[0];
  const ry = posKm[1] - centerKm[1];
  const rz = posKm[2] - centerKm[2];
  const rotPos = rotateVecByQuatXYZW(spinQuatXYZW, rx, ry, rz);
  posKm[0] = centerKm[0] + rotPos[0];
  posKm[1] = centerKm[1] + rotPos[1];
  posKm[2] = centerKm[2] + rotPos[2];
  if (velKmS) {
    const rotVel = rotateVecByQuatXYZW(spinQuatXYZW, velKmS[0], velKmS[1], velKmS[2]);
    velKmS[0] = rotVel[0];
    velKmS[1] = rotVel[1];
    velKmS[2] = rotVel[2];
  }
}

/**
 * Sweeps the segment [startPos, endPos] against a planetary surface defined by
 * sampleSurfaceRadiusKm(worldDir), refining the first crossing via bisection so
 * fast projectiles detonate accurately on sloped hills and ridges rather than
 * underground or tunneling past them.
 */
export function findSweptTerrainHit(startPos, endPos, bodyCenter, sampleSurfaceRadiusKm, steps = 8) {
  const dx = endPos[0] - startPos[0];
  const dy = endPos[1] - startPos[1];
  const dz = endPos[2] - startPos[2];

  const evalClearance = (t) => {
    const px = startPos[0] + dx * t;
    const py = startPos[1] + dy * t;
    const pz = startPos[2] + dz * t;
    const rx = px - bodyCenter[0];
    const ry = py - bodyCenter[1];
    const rz = pz - bodyCenter[2];
    const dist = Math.hypot(rx, ry, rz);
    if (dist < 1e-9) return { clearance: -1, dist: 0, dir: [0, 1, 0], pos: [px, py, pz], surfaceRadiusKm: 0 };
    const dir = [rx / dist, ry / dist, rz / dist];
    const surfaceRadiusKm = sampleSurfaceRadiusKm(dir);
    return { clearance: dist - surfaceRadiusKm, dist, dir, pos: [px, py, pz], surfaceRadiusKm };
  };

  let prevT = 0;
  let sample = evalClearance(0);
  if (sample.clearance <= 0) {
    return {
      hitPos: [
        bodyCenter[0] + sample.dir[0] * sample.surfaceRadiusKm,
        bodyCenter[1] + sample.dir[1] * sample.surfaceRadiusKm,
        bodyCenter[2] + sample.dir[2] * sample.surfaceRadiusKm
      ],
      dir: sample.dir,
      surfaceRadiusKm: sample.surfaceRadiusKm
    };
  }

  for (let i = 1; i <= steps; i++) {
    const curT = i / steps;
    sample = evalClearance(curT);
    if (sample.clearance <= 0) {
      let lo = prevT;
      let hi = curT;
      let best = sample;
      for (let iter = 0; iter < 6; iter++) {
        const mid = 0.5 * (lo + hi);
        const midSample = evalClearance(mid);
        if (midSample.clearance <= 0) {
          hi = mid;
          best = midSample;
        } else {
          lo = mid;
        }
      }
      return {
        hitPos: [
          bodyCenter[0] + best.dir[0] * best.surfaceRadiusKm,
          bodyCenter[1] + best.dir[1] * best.surfaceRadiusKm,
          bodyCenter[2] + best.dir[2] * best.surfaceRadiusKm
        ],
        dir: best.dir,
        surfaceRadiusKm: best.surfaceRadiusKm
      };
    }
    prevT = curT;
  }

  return null;
}
