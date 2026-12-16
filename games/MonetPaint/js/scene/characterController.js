import * as THREE from "three";
import {
  WATER_LEVEL,
  walkableHeightAt,
  sampleSurfaceNormal,
} from "../world/worldGen.js";

/**
 * Believable third-person character physics & locomotion controller for Camille Monet.
 * Handles camera-relative walking, running, slope physics, jumping with coyote time
 * & jump buffering, parasol air-gliding, wind aerodynamic drift, river wading/buoyancy,
 * and smooth collision sliding against trees, cottages, and bridge railings.
 */
export class CamilleCharacterController {
  constructor(startX = 0.62, startZ = 0.14) {
    const startH = walkableHeightAt(startX, startZ).y;
    this.position = new THREE.Vector3(startX, startH, startZ);
    this.velocity = new THREE.Vector3();
    this.facingYaw = -0.38; // Iconic Monet painting starting angle
    this.isIdleInPaintingPose = true;

    this.grounded = true;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.jumpHeld = false;
    this.isRunning = false;
    this.isGliding = false;
    this.inWater = false;
    this.waterDepth = 0;
    this.onBridge = false;
    this.bridgeStyle = null;
    this.surfaceType = "meadow";

    // Procedural animation channels
    this.stridePhase = 0;
    this.strideAmp = 0;
    this.airborneBlend = 0;
    this.forwardLean = 0;
    this.bankRoll = 0;
    this.landingSquash = 0;
    this.speedXZ = 0;
    this.lastStepHalfCycle = 0;
    this.idleTime = 0;

    // Scratch vectors (zero GC in loop)
    this._moveDir = new THREE.Vector3();
    this._camFwd = new THREE.Vector3();
    this._camRight = new THREE.Vector3();
    this._normal = new THREE.Vector3(0, 1, 0);
    this._windSample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  }

  resetToPaintingPose() {
    const startX = 0.62;
    const startZ = 0.14;
    const h = walkableHeightAt(startX, startZ).y;
    this.position.set(startX, h, startZ);
    this.velocity.set(0, 0, 0);
    this.facingYaw = -0.38;
    this.isIdleInPaintingPose = true;
    this.grounded = true;
    this.isRunning = false;
    this.isGliding = false;
    this.strideAmp = 0;
    this.airborneBlend = 0;
    this.forwardLean = 0;
    this.bankRoll = 0;
    this.landingSquash = 0;
    this.speedXZ = 0;
    this.idleTime = 0;
  }

  queueJump() {
    this.jumpBufferTimer = 0.14;
    this.jumpHeld = true;
  }

  releaseJump() {
    this.jumpHeld = false;
  }

  /**
   * Advances Camille's physics by dt seconds.
   * @param {number} dt
   * @param {object} input - { forward, right, run, jumpHeld }
   * @param {number} cameraYaw - camera horizontal yaw (radians)
   * @param {WindEngine} wind
   * @param {object|null} worldColliders - object with resolveCollisions(pos, vel, radius)
   * @param {object} callbacks - { onFootstep, onJump, onLand, onWaterSplash }
   */
  update(dt, input, cameraYaw, wind, worldColliders, callbacks = {}) {
    const clampedDt = Math.min(dt, 0.05);

    // 1. Compute camera-relative desired horizontal direction
    const sinY = Math.sin(cameraYaw);
    const cosY = Math.cos(cameraYaw);
    // Forward is looking away from camera: (-sinY, 0, -cosY), right is (cosY, 0, -sinY)
    this._camFwd.set(-sinY, 0, -cosY);
    this._camRight.set(cosY, 0, -sinY);

    this._moveDir.set(0, 0, 0);
    this._moveDir.addScaledVector(this._camFwd, input.forward);
    this._moveDir.addScaledVector(this._camRight, input.right);
    const hasMoveInput = this._moveDir.lengthSq() > 0.001;
    if (hasMoveInput) {
      this._moveDir.normalize();
      this.isIdleInPaintingPose = false;
      this.idleTime = 0;
    } else {
      this.idleTime += clampedDt;
    }

    // 2. Sample ground / bridge / water state
    const surf = walkableHeightAt(this.position.x, this.position.z);
    sampleSurfaceNormal(this.position.x, this.position.z, this._normal);
    this.onBridge = surf.onBridge;
    this.bridgeStyle = surf.bridgeStyle;
    const rawWaterDepth = surf.onBridge ? 0 : surf.waterDepth;
    const prevInWater = this.inWater;
    this.waterDepth = rawWaterDepth;
    this.inWater = !surf.onBridge && rawWaterDepth > 0.08 && this.position.y <= WATER_LEVEL + 0.12;
    this.surfaceType = this.onBridge ? "bridge" : this.inWater ? "water" : "meadow";

    // Buoyant wading floor in deep river water so Camille floats gracefully rather than walking underwater
    const swimFloorY = WATER_LEVEL - 0.68;
    const effectiveFloorY =
      !surf.onBridge && rawWaterDepth > 0.68 ? Math.max(surf.y, swimFloorY) : surf.y;

    // 3. Wind aerodynamic coupling at Camille's torso/parasol
    wind.sampleWind(this.position.x, this.position.y + 1.9, this.position.z, this._windSample);
    const windSpeed = this._windSample.speed;

    // 4. Horizontal locomotion forces (walk / run / slope / water drag / wind)
    this.isRunning = hasMoveInput && input.run && (!this.inWater || rawWaterDepth < 0.45);
    const baseMaxSpeed = this.isRunning ? 5.65 : 1.65;
    const waterSlow = this.inWater ? THREE.MathUtils.lerp(0.88, 0.48, Math.min(1, rawWaterDepth / 0.85)) : 1.0;

    // Slope speed modulation: uphill is slightly harder, downhill gives natural cadence
    let slopeFactor = 1.0;
    if (this.grounded && hasMoveInput) {
      const slopeDot = -(this._moveDir.x * this._normal.x + this._moveDir.z * this._normal.z);
      // slopeDot > 0 means climbing uphill
      slopeFactor = THREE.MathUtils.clamp(1.0 - slopeDot * 0.48, 0.58, 1.18);
    }
    const targetSpeed = baseMaxSpeed * waterSlow * slopeFactor;

    const accel = this.grounded ? (this.inWater ? 9.5 : this.isRunning ? 18.5 : 13.0) : 6.2;
    const friction = this.grounded ? (this.inWater ? 9.0 : this.isRunning ? 13.5 : 10.5) : 1.45;

    if (hasMoveInput) {
      const targetVx = this._moveDir.x * targetSpeed;
      const targetVz = this._moveDir.z * targetSpeed;
      const blend = 1 - Math.exp(-accel * clampedDt);
      this.velocity.x += (targetVx - this.velocity.x) * blend;
      this.velocity.z += (targetVz - this.velocity.z) * blend;
    } else {
      const drag = Math.exp(-friction * clampedDt);
      this.velocity.x *= drag;
      this.velocity.z *= drag;
      if (Math.hypot(this.velocity.x, this.velocity.z) < 0.04) {
        this.velocity.x = 0;
        this.velocity.z = 0;
      }
    }

    // Steep slope slide if standing on cliff steeper than ~43 deg
    if (this.grounded && this._normal.y < 0.73) {
      const slideForce = (0.73 - this._normal.y) * 18.0;
      this.velocity.x += this._normal.x * slideForce * clampedDt;
      this.velocity.z += this._normal.z * slideForce * clampedDt;
    }

    // Real wind sail push on parasol (subtle on ground, exhilarating while jumping/gliding!)
    const sailScale = this.isGliding ? 0.28 : !this.grounded ? 0.14 : 0.022;
    const windPressure = Math.max(0, windSpeed - 3.5) * sailScale;
    const wLen = Math.hypot(this._windSample.vx, this._windSample.vz) || 1;
    this.velocity.x += (this._windSample.vx / wLen) * windPressure * clampedDt;
    this.velocity.z += (this._windSample.vz / wLen) * windPressure * clampedDt;

    // 5. Jump, Coyote Time, Gravity & Parasol Glide!
    if (this.grounded) {
      this.coyoteTimer = 0.14;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - clampedDt);
    }

    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - clampedDt);
      if (this.coyoteTimer > 0) {
        const jumpPower = this.inWater && rawWaterDepth > 0.35 ? 6.1 : this.isRunning ? 7.55 : 7.05;
        this.velocity.y = jumpPower;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.isIdleInPaintingPose = false;
        this.landingSquash = -0.35; // upward stretch on takeoff
        callbacks.onJump?.(this.position, this.surfaceType);
      }
    }

    this.jumpHeld = input.jumpHeld;
    this.isGliding = !this.grounded && this.jumpHeld && this.velocity.y < -0.35;

    if (!this.grounded) {
      let gravity = 17.6;
      if (this.isGliding) {
        // Parasol catches air & wind updraft!
        gravity = 4.5;
        const updraftBonus = Math.min(0.65, windSpeed * 0.045);
        const terminalVy = -2.15 + updraftBonus;
        this.velocity.y = Math.max(terminalVy, this.velocity.y - gravity * clampedDt);
      } else {
        if (this.velocity.y > 0 && !this.jumpHeld) {
          gravity *= 1.42; // short-hop responsiveness
        }
        this.velocity.y -= gravity * clampedDt;
      }
    }

    // 6. Integrate position & resolve solid world collisions
    const prevY = this.position.y;
    this.position.x += this.velocity.x * clampedDt;
    this.position.z += this.velocity.z * clampedDt;
    this.position.y += this.velocity.y * clampedDt;

    if (worldColliders) {
      worldColliders.resolveCollisions(this.position, this.velocity, 0.44);
    }

    // Re-evaluate floor at new (x, z) after movement & collision pushback
    const nextSurf = walkableHeightAt(this.position.x, this.position.z);
    const nextWaterDepth = nextSurf.onBridge ? 0 : nextSurf.waterDepth;
    const nextFloorY =
      !nextSurf.onBridge && nextWaterDepth > 0.68
        ? Math.max(nextSurf.y, swimFloorY)
        : nextSurf.y;

    const wasGrounded = this.grounded;
    const stepUpTolerance = this.grounded ? 0.48 : 0.08;

    if (this.velocity.y <= 0 && this.position.y <= nextFloorY + stepUpTolerance && prevY >= nextFloorY - 0.55) {
      const impactSpeed = -this.velocity.y;
      this.position.y = nextFloorY;
      this.velocity.y = 0;
      this.grounded = true;
      this.isGliding = false;

      if (!wasGrounded && impactSpeed > 1.8) {
        this.landingSquash = Math.min(1.0, impactSpeed / 9.5);
        const surfKind = nextSurf.onBridge ? "bridge" : nextWaterDepth > 0.08 ? "water" : "meadow";
        callbacks.onLand?.(this.position, impactSpeed, surfKind);
        if (surfKind === "water") {
          callbacks.onWaterSplash?.(this.position.x, this.position.z, Math.min(1.2, impactSpeed / 6.5));
        }
      }
    } else if (this.position.y < nextFloorY) {
      this.position.y = nextFloorY;
      this.velocity.y = Math.max(0, this.velocity.y);
      this.grounded = true;
    } else {
      this.grounded = false;
    }

    // Splash when first stepping into the river
    const nowInWater = !nextSurf.onBridge && nextWaterDepth > 0.1 && this.position.y <= WATER_LEVEL + 0.12;
    if (nowInWater && !prevInWater) {
      callbacks.onWaterSplash?.(this.position.x, this.position.z, 0.72);
    }

    // 7. Smooth Facing Yaw, Banking, Stride Rhythm & Footstep Beats
    this.speedXZ = Math.hypot(this.velocity.x, this.velocity.z);
    const prevYaw = this.facingYaw;

    if (hasMoveInput && this.speedXZ > 0.12) {
      const targetYaw = Math.atan2(this.velocity.x, this.velocity.z);
      const diff = Math.atan2(Math.sin(targetYaw - this.facingYaw), Math.cos(targetYaw - this.facingYaw));
      const turnRate = this.grounded ? (this.isRunning ? 9.5 : 6.5) : 4.2;
      this.facingYaw += diff * (1 - Math.exp(-turnRate * clampedDt));
    }

    const yawRate = Math.atan2(Math.sin(this.facingYaw - prevYaw), Math.cos(this.facingYaw - prevYaw)) / Math.max(clampedDt, 0.001);
    const targetBank = THREE.MathUtils.clamp(-yawRate * this.speedXZ * 0.012, -0.14, 0.14);
    this.bankRoll = THREE.MathUtils.damp(this.bankRoll, targetBank, 8.5, clampedDt);

    // Forward lean proportional to running speed + headwind + uphill (upright, poised when walking)
    const speedFrac = THREE.MathUtils.clamp(this.speedXZ / 5.65, 0, 1);
    const targetForwardLean = this.grounded
      ? speedFrac * (this.isRunning ? 0.15 : 0.032)
      : this.isGliding
        ? -0.05
        : 0.08;
    this.forwardLean = THREE.MathUtils.damp(this.forwardLean, targetForwardLean, 7.5, clampedDt);

    // Landing squash recovery
    this.landingSquash = THREE.MathUtils.damp(this.landingSquash, 0, 9.5, clampedDt);
    this.airborneBlend = THREE.MathUtils.damp(this.airborneBlend, this.grounded ? 0 : 1, 8.0, clampedDt);

    // Stride cadence: slow, unhurried promenade step when walking; brisk when running
    const targetStrideAmp = this.grounded ? THREE.MathUtils.clamp(this.speedXZ / 2.9, 0, 1.25) : 0.12;
    this.strideAmp = THREE.MathUtils.damp(this.strideAmp, targetStrideAmp, 7.5, clampedDt);

    if (this.grounded && this.speedXZ > 0.14) {
      const freq = this.isRunning ? 10.2 : 4.2 + speedFrac * 1.8;
      this.stridePhase += clampedDt * freq;
      const halfCycle = Math.floor(this.stridePhase / Math.PI);
      if (halfCycle !== this.lastStepHalfCycle) {
        this.lastStepHalfCycle = halfCycle;
        callbacks.onFootstep?.(this.position, this.surfaceType, this.isRunning);
      }
    } else if (!this.grounded) {
      this.stridePhase += clampedDt * 2.2;
    }
  }

  getLocomotionState() {
    return {
      speed: this.speedXZ,
      vx: this.velocity.x,
      vy: this.velocity.y,
      vz: this.velocity.z,
      stridePhase: this.stridePhase,
      strideAmp: this.strideAmp,
      grounded: this.grounded,
      airborne: this.airborneBlend,
      isRunning: this.isRunning,
      isGliding: this.isGliding,
      inWater: this.inWater,
      waterDepth: this.waterDepth,
      forwardLean: this.forwardLean,
      bankRoll: this.bankRoll,
      landingSquash: this.landingSquash,
      isIdleInPaintingPose: this.isIdleInPaintingPose,
    };
  }
}
