import test from "node:test";
import assert from "node:assert/strict";
import { vecDot, vecLen, vecSub } from "./orbitalMechanics.js";
import {
  ANKLE_HEIGHT, LEG_SEGMENT, RUN_SPEED, WALK_SPEED, createEva, gaitPose, jumpEva, legPose, lookEva, stepEva
} from "./evaMotion.js";

const start = () => createEva([0, 1, 0], [0, 0, -1]);

test("WASD follows camera yaw without faster diagonals or radial drift", () => {
  function walk(fwd, right) {
    const e = start();
    lookEva(e, Math.PI / 2, 1);
    for (let i = 0; i < 120; i++) stepEva(e, 1 / 60, fwd, right, 100, 9.81);
    assert.ok(Math.abs(vecLen(e.localDir) - 1) < 1e-12);
    assert.ok(Math.abs(vecDot(e.localDir, e.forward)) < 1e-12);
    return vecSub(e.localDir, [0, 1, 0]);
  }
  const forward = walk(1, 0);
  assert.ok(forward[0] > 0 && walk(-1, 0)[0] < 0);
  assert.ok(walk(0, 1)[2] > 0 && walk(0, -1)[2] < 0);
  assert.ok(Math.abs(vecLen(forward) - vecLen(walk(1, 1))) < 1e-12);
});

test("jump respects local gravity, rejects midair jumps and settles at the surface", () => {
  function jump(gravity) {
    const e = start();
    jumpEva(e, gravity);
    let peak = 0;
    for (let i = 0; i < 500; i++) {
      stepEva(e, 0.01, 1, 0, 1500, gravity);
      peak = Math.max(peak, e.height);
      if (e.height === 0) break;
      const speed = e.verticalSpeed;
      jumpEva(e, gravity);
      assert.equal(e.verticalSpeed, speed);
      assert.equal(e.phase, 0);
    }
    assert.equal(e.height, 0);
    assert.equal(e.verticalSpeed, 0);
    jumpEva(e, gravity);
    assert.ok(e.verticalSpeed > 0);
    return peak;
  }
  const earth = jump(9.81);
  assert.ok(earth > 0.5 && earth < 0.8);
  assert.ok(jump(2.2) > earth);
  assert.ok(jump(0.72) <= 2.001);
});

test("boots plant without sliding and clear the floor throughout the swing", () => {
  const e = start();
  for (let i = 0; i < 60; i++) stepEva(e, 1 / 60, 1, 0, 1500, 9.81);
  e.phase = 0;
  let distance = 0;
  const contacts = new Map();
  const lifts = new Set();
  for (let i = 0; i < 500 && e.phase < 0.995; i++) {
    const pose = gaitPose(e);
    for (const side of [-1, 1]) {
      const { hip, knee, ankle } = legPose(e.phase, side, pose);
      const down = LEG_SEGMENT * (Math.cos(hip) + Math.cos(hip + knee));
      const height = pose.hips - down - ANKLE_HEIGHT;
      const toe = height + 0.217 * Math.sin(hip + knee + ankle);
      assert.ok(toe > -1e-6);
      if ((side < 0) === (e.phase < 0.5)) {
        const x = distance + LEG_SEGMENT * (Math.sin(hip) + Math.sin(hip + knee));
        if (!contacts.has(side)) contacts.set(side, x);
        assert.ok(Math.abs(x - contacts.get(side)) < 1e-5);
        assert.ok(Math.abs(height) < 1e-6);
      } else if (toe > 0.07) lifts.add(side);
    }
    stepEva(e, 0.002, 1, 0, 1500, 9.81);
    distance += 0.002 * e.speed;
  }
  assert.equal(lifts.size, 2);
});

test("running accelerates to RUN_SPEED while keeping gait and crosshair alignment", () => {
  const e = start();
  lookEva(e, 0.4, -0.2);
  for (let i = 0; i < 60; i++) stepEva(e, 1 / 60, 1, 0, 1500, 9.81, true);
  assert.equal(e.running, true);
  assert.ok(e.speed > WALK_SPEED + 1.5 && e.speed <= RUN_SPEED + 1e-6);
  assert.ok(Math.abs(e.facingYaw) < 1e-3, "astronaut body stays aligned with crosshair yaw");
  const pose = gaitPose(e);
  assert.ok(pose.run > 0.7 && pose.walk === 1);

  // Strafing right turns pelvis right (~-pi/2) while keeping facingYaw aligned with crosshair
  for (let i = 0; i < 40; i++) stepEva(e, 1 / 60, 0, 1, 1500, 9.81, false);
  assert.ok(Math.abs(e.facingYaw) < 1e-3);
  assert.ok(e.pelvisYaw < -1.1 && e.pelvisYaw > -1.65, `expected right pelvis turn, got ${e.pelvisYaw}`);

  // Strafing left turns pelvis left (~+pi/2)
  for (let i = 0; i < 60; i++) stepEva(e, 1 / 60, 0, -1, 1500, 9.81, false);
  assert.ok(e.pelvisYaw > 1.1 && e.pelvisYaw < 1.65, `expected left pelvis turn, got ${e.pelvisYaw}`);

  // Backpedaling with right input keeps pelvis forward-angled and reverses stride
  for (let i = 0; i < 40; i++) stepEva(e, 1 / 60, -1, 1, 1500, 9.81, true);
  assert.ok(Math.abs(e.facingYaw) < 1e-3);
  assert.ok(e.moveForward < -0.5 && e.moveRight > 0.5);
});

test("unarmed mode lets camera orbit 360 degrees around astronaut without snapping body yaw", () => {
  const e = start();
  e.armed = false;
  lookEva(e, Math.PI, 0.1);
  for (let i = 0; i < 60; i++) stepEva(e, 1 / 60, 0, 0, 1500, 9.81, false);
  assert.ok(Math.abs(Math.abs(e.facingYaw) - Math.PI) < 1e-6, `expected 180-deg front-view orbit angle, got ${e.facingYaw}`);
  assert.equal(e.pelvisYaw, 0);

  // Walking while unarmed turns the astronaut into the velocity direction
  for (let i = 0; i < 60; i++) stepEva(e, 1 / 60, 1, 0, 1500, 9.81, false);
  assert.ok(Math.abs(e.facingYaw) < 1e-3);
});
