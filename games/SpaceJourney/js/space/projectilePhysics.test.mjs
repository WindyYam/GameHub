import test from "node:test";
import assert from "node:assert/strict";
import {
  CONVERGENCE_DIST_KM,
  LASER_SPEED_KMS,
  PISTOL_PLASMA_COOLDOWN_S,
  PISTOL_PLASMA_SPEED_KMS,
  PLASMA_SPEED_KMS,
  advanceProjectilePosition,
  computeConvergentAimDirection,
  computeProjectileVelocity,
  findSweptTerrainHit,
  rotateProjectileWithBody
} from "./projectilePhysics.js";

test("projectile speeds are substantially faster than original 0.52/0.31 km/s while remaining trackable", () => {
  assert.ok(LASER_SPEED_KMS >= 6 && LASER_SPEED_KMS <= 12, `expected balanced fast laser speed, got ${LASER_SPEED_KMS}`);
  assert.ok(PLASMA_SPEED_KMS >= 3 && PLASMA_SPEED_KMS < LASER_SPEED_KMS, `expected plasma speed slower than laser, got ${PLASMA_SPEED_KMS}`);
  assert.ok(PISTOL_PLASMA_SPEED_KMS >= 0.1 && PISTOL_PLASMA_SPEED_KMS < 1.0, `expected handheld pistol speed, got ${PISTOL_PLASMA_SPEED_KMS}`);
  assert.ok(PISTOL_PLASMA_COOLDOWN_S > 0 && PISTOL_PLASMA_COOLDOWN_S < 0.5);
});

test("default aim targets infinitely far away so wing cannons fire parallel along ship forward", () => {
  assert.equal(CONVERGENCE_DIST_KM, Number.POSITIVE_INFINITY);

  const shipForward = [0, 0, -1];
  const leftMuzzle = [-0.01, 0.002, -0.008];
  const rightMuzzle = [0.01, -0.002, -0.008];

  const aimLeft = computeConvergentAimDirection(leftMuzzle, shipForward);
  const aimRight = computeConvergentAimDirection(rightMuzzle, shipForward);

  assert.deepEqual(aimLeft, [0, 0, -1]);
  assert.deepEqual(aimRight, [0, 0, -1]);

  // Verify non-unit shipForward is normalized cleanly when targeting infinity
  const diagAim = computeConvergentAimDirection(leftMuzzle, [0, 3, -4]);
  assert.ok(Math.abs(diagAim[0] - 0) < 1e-12);
  assert.ok(Math.abs(diagAim[1] - 0.6) < 1e-12);
  assert.ok(Math.abs(diagAim[2] - -0.8) < 1e-12);

  // Explicit finite convergence distance still converges at that distance
  const finiteAim = computeConvergentAimDirection([-1, 0, 0], [0, 0, -1], 1);
  assert.ok(finiteAim[0] > 0.7 && finiteAim[2] < -0.7);
});

test("projectile velocity adds the spaceship's own velocity to the muzzle velocity", () => {
  const aim = [0, 0, -1];

  // Stationary ship
  assert.deepEqual(computeProjectileVelocity([0, 0, 0], aim, LASER_SPEED_KMS), [0, 0, -LASER_SPEED_KMS]);

  // Forward-moving ship adds forward speed
  const forwardShipVel = [0, 0, -9.5];
  const forwardShotVel = computeProjectileVelocity(forwardShipVel, aim, LASER_SPEED_KMS);
  assert.deepEqual(forwardShotVel, [0, 0, -(9.5 + LASER_SPEED_KMS)]);

  // Strafing / drifting ship preserves lateral velocity
  const lateralShipVel = [4.2, -1.5, 3.0];
  const lateralShotVel = computeProjectileVelocity(lateralShipVel, aim, PLASMA_SPEED_KMS);
  assert.ok(Math.abs(lateralShotVel[0] - 4.2) < 1e-12);
  assert.ok(Math.abs(lateralShotVel[1] - -1.5) < 1e-12);
  assert.ok(Math.abs(lateralShotVel[2] - (3.0 - PLASMA_SPEED_KMS)) < 1e-12);

  // Relative displacement over dt equals muzzle speed * dt regardless of ship velocity
  const dt = 0.25;
  const shipPos = [100, 200, 300];
  const projPos = [100, 200, 300];
  const frameShift = [1.2, -0.4, 0.8];

  advanceProjectilePosition(projPos, lateralShotVel, frameShift, dt);
  const shipNextPos = [
    shipPos[0] + frameShift[0] + lateralShipVel[0] * dt,
    shipPos[1] + frameShift[1] + lateralShipVel[1] * dt,
    shipPos[2] + frameShift[2] + lateralShipVel[2] * dt
  ];

  assert.ok(Math.abs(projPos[0] - shipNextPos[0]) < 1e-12);
  assert.ok(Math.abs(projPos[1] - shipNextPos[1]) < 1e-12);
  assert.ok(Math.abs(projPos[2] - shipNextPos[2] - -PLASMA_SPEED_KMS * dt) < 1e-12);
});

test("projectiles fired on a spinning planet co-rotate with the planet surface and ship aim", () => {
  const planetCenter = [5000, 0, 0];
  const shipPos = [5000, 0, 1500]; // On planet equator (+Z from planet center)
  const aim = [1, 0, 0]; // Aiming east along the surface
  const projPos = [...shipPos];
  const projVel = computeProjectileVelocity([0, 0, 0], aim, LASER_SPEED_KMS);

  // Spin 90 degrees around Y axis over dt
  const angle = Math.PI / 2;
  const spinQuatY = [0, Math.sin(angle / 2), 0, Math.cos(angle / 2)];
  const dt = 0.1;

  advanceProjectilePosition(projPos, projVel, [0, 0, 0], dt);
  rotateProjectileWithBody(projPos, projVel, planetCenter, spinQuatY);

  // After 90 deg Y-rotation: ship at +Z moved to +X relative to planet center,
  // and +X aim rotated to -Z. Projectile must sit exactly along rotated forward (-Z) from rotated ship!
  const rotatedShipPos = [5000 + 1500, 0, 0];
  const rotatedAim = [0, 0, -1];
  const relToShip = [
    projPos[0] - rotatedShipPos[0],
    projPos[1] - rotatedShipPos[1],
    projPos[2] - rotatedShipPos[2]
  ];

  assert.ok(Math.abs(relToShip[0] - rotatedAim[0] * LASER_SPEED_KMS * dt) < 1e-9);
  assert.ok(Math.abs(relToShip[1] - rotatedAim[1] * LASER_SPEED_KMS * dt) < 1e-9);
  assert.ok(Math.abs(relToShip[2] - rotatedAim[2] * LASER_SPEED_KMS * dt) < 1e-9);
  assert.ok(Math.abs(projVel[0]) < 1e-9);
  assert.ok(Math.abs(projVel[2] - -LASER_SPEED_KMS) < 1e-9);
});

test("findSweptTerrainHit accurately catches ridge crossings and sloped hills on the surface", () => {
  const center = [0, 0, 0];
  // A planet with radius 100 km plus a sharp ridge centered at x = 0.05 (dir[0] ~ 0.0005)
  const sampleSurface = (dir) => {
    const ridge = Math.exp(-Math.pow((dir[0] - 0.0005) / 0.00012, 2)) * 0.5;
    return 100 + ridge;
  };

  // Projectile flies horizontally at altitude 100.2 km across the ridge from x = 0 to x = 0.14 km:
  // Both endpoints are above the base terrain (100.2 > 100), so endpoint-only checks would miss the ridge!
  const startPos = [0, 100.2, 0];
  const endPos = [0.14, 100.2, 0];
  const hit = findSweptTerrainHit(startPos, endPos, center, sampleSurface, 12);

  assert.ok(hit !== null, "swept collision must catch narrow ridge between start and end");
  assert.ok(hit.hitPos[0] > 0.02 && hit.hitPos[0] < 0.06, `expected hit on front slope of ridge, got x=${hit.hitPos[0]}`);
  const hitR = Math.hypot(hit.hitPos[0], hit.hitPos[1], hit.hitPos[2]);
  assert.ok(Math.abs(hitR - hit.surfaceRadiusKm) < 1e-6, "impact point must sit directly on surface radius");
});
