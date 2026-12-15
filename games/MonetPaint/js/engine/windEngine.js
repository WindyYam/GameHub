import * as THREE from "three";
const MAX_PULSES = 8;
class WindEngine {
  constructor(initial) {
    this.elapsedTime = 0;
    // Dynamic wind state for gameplay squalls and smooth transitions
    this.currentSpeed = 6.5;
    this.currentDirectionRad = THREE.MathUtils.degToRad(14);
    this.gustIntensity = 0;
    // 0..1 instantaneous gust crest at hero
    this.squallWarning = 0;
    // Reusable scratch vectors
    this._dirVec = new THREE.Vector3();
    this._windVec = new THREE.Vector3();
    // Internal squall scheduler for Play mode
    this.squallTimer = 4.5;
    this.squallDuration = 0;
    this.squallPeak = 0;
    this.squallShiftRad = 0;
    this._scratchSample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
    this.config = {
      baseSpeed: initial?.baseSpeed ?? 7.2,
      directionDeg: initial?.directionDeg ?? 14,
      turbulence: initial?.turbulence ?? 0.45
    };
    this.currentSpeed = this.config.baseSpeed;
    this.currentDirectionRad = THREE.MathUtils.degToRad(this.config.directionDeg);
    this.pulses = Array.from({ length: MAX_PULSES }, () => ({
      active: false,
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      strength: 0,
      radius: 4,
      age: 0,
      maxAge: 2.5
    }));
  }
  setConfig(next) {
    if (next.baseSpeed !== void 0) this.config.baseSpeed = THREE.MathUtils.clamp(next.baseSpeed, 0, 22);
    if (next.directionDeg !== void 0) this.config.directionDeg = (next.directionDeg % 360 + 360) % 360;
    if (next.turbulence !== void 0) this.config.turbulence = THREE.MathUtils.clamp(next.turbulence, 0, 1);
  }
  /**
   * Injects a traveling gust or swirling breeze impulse into the 3D wind field.
   */
  triggerGustPulse(x, z, dirX, dirZ, strength = 10.5, radius = 5.5) {
    let slot = this.pulses[0];
    for (let i = 0; i < MAX_PULSES; i++) {
      if (!this.pulses[i].active) {
        slot = this.pulses[i];
        break;
      }
      if (this.pulses[i].age > slot.age) {
        slot = this.pulses[i];
      }
    }
    const angle = this.currentDirectionRad;
    const dx = dirX !== void 0 ? dirX : Math.cos(angle);
    const dz = dirZ !== void 0 ? dirZ : Math.sin(angle);
    const len = Math.hypot(dx, dz) || 1;
    slot.active = true;
    slot.x = x;
    slot.z = z;
    slot.vx = dx / len * (7.5 + this.currentSpeed * 0.45);
    slot.vz = dz / len * (7.5 + this.currentSpeed * 0.45);
    slot.strength = strength;
    slot.radius = radius;
    slot.age = 0;
    slot.maxAge = 2.8;
  }
  /**
   * Advances wind simulation, traveling gust fronts, and optional Play-mode weather shifts.
   */
  update(dt, playModeActive, gameDifficulty = 0) {
    const clampedDt = Math.min(dt, 0.05);
    this.elapsedTime += clampedDt;
    let targetSpeed = this.config.baseSpeed;
    let targetDirRad = THREE.MathUtils.degToRad(this.config.directionDeg);
    if (playModeActive) {
      this.squallTimer -= clampedDt;
      if (this.squallTimer <= 1.8 && this.squallTimer > 0 && this.squallDuration <= 0) {
        this.squallWarning = THREE.MathUtils.clamp((1.8 - this.squallTimer) / 1.8, 0, 1);
      } else if (this.squallTimer <= 0 && this.squallDuration <= 0) {
        this.squallDuration = 2.6 + Math.random() * 1.4;
        this.squallPeak = 5.5 + gameDifficulty * 4.5 + Math.random() * 3;
        this.squallShiftRad = (Math.random() - 0.5) * 0.65;
        this.squallWarning = 1;
        const dir = targetDirRad + this.squallShiftRad;
        this.triggerGustPulse(
          -Math.cos(dir) * 8.5,
          -Math.sin(dir) * 8.5,
          Math.cos(dir),
          Math.sin(dir),
          this.squallPeak * 1.15,
          7.5
        );
      }
      if (this.squallDuration > 0) {
        this.squallDuration -= clampedDt;
        const env = Math.sin(THREE.MathUtils.clamp(this.squallDuration / 3, 0, 1) * Math.PI);
        targetSpeed += this.squallPeak * env;
        targetDirRad += this.squallShiftRad * env;
        if (this.squallDuration <= 0) {
          this.squallTimer = Math.max(3.5, 7.2 - gameDifficulty * 2.2) + Math.random() * 2.4;
          this.squallWarning = 0;
        }
      } else if (this.squallTimer > 1.8) {
        this.squallWarning = THREE.MathUtils.damp(this.squallWarning, 0, 4, clampedDt);
      }
      targetDirRad += Math.sin(this.elapsedTime * 0.27) * 0.28;
    } else {
      this.squallWarning = 0;
      this.squallDuration = 0;
    }
    const t = this.elapsedTime;
    const waveA = Math.sin(t * 0.65) * 0.5 + 0.5;
    const waveB = Math.sin(t * 1.43 + 1.9) * 0.5 + 0.5;
    const waveC = Math.sin(t * 2.71 + 4.1) * 0.5 + 0.5;
    const naturalGust = (waveA * 0.52 + waveB * 0.33 + waveC * 0.15) * this.config.turbulence;
    const instantaneousTarget = targetSpeed * (0.76 + naturalGust * 0.85);
    this.currentSpeed = THREE.MathUtils.damp(this.currentSpeed, instantaneousTarget, 3.2, clampedDt);
    const diff = Math.atan2(
      Math.sin(targetDirRad - this.currentDirectionRad),
      Math.cos(targetDirRad - this.currentDirectionRad)
    );
    this.currentDirectionRad += diff * (1 - Math.exp(-2.8 * clampedDt));
    for (let i = 0; i < MAX_PULSES; i++) {
      const p = this.pulses[i];
      if (!p.active) continue;
      p.age += clampedDt;
      if (p.age >= p.maxAge) {
        p.active = false;
        continue;
      }
      p.x += p.vx * clampedDt;
      p.z += p.vz * clampedDt;
      p.radius += clampedDt * 1.1;
    }
    const heroSample = this.sampleWind(0.55, 1.8, 0.2, this._scratchSample);
    this.gustIntensity = THREE.MathUtils.clamp((heroSample.speed - 4) / 16, 0, 1);
  }
  /**
   * Samples the continuous 3D wind vector field at world point (x, y, z).
   * Writes into `out` to avoid allocations in per-frame physics & particle loops.
   */
  sampleWind(x, y, z, out) {
    const t = this.elapsedTime;
    const cosD = Math.cos(this.currentDirectionRad);
    const sinD = Math.sin(this.currentDirectionRad);
    const along = x * cosD + z * sinD;
    const across = -x * sinD + z * cosD;
    const phaseSpeed = 2.6 + this.currentSpeed * 0.35;
    const front1 = Math.sin(along * 0.34 - t * phaseSpeed + Math.sin(across * 0.22) * 1.2);
    const front2 = Math.sin(along * 0.72 - t * (phaseSpeed * 1.35) + across * 0.38);
    const eddy = Math.cos(across * 0.55 + t * 1.9 + y * 0.4);
    const heightBoost = THREE.MathUtils.clamp(0.72 + y * 0.14, 0.65, 1.32);
    const turb = this.config.turbulence;
    const localSpeed = this.currentSpeed * heightBoost * (1 + (front1 * 0.28 + front2 * 0.16) * (0.35 + turb * 0.85));
    const lateralCurl = eddy * turb * this.currentSpeed * 0.22;
    const updraft = (0.14 + Math.sin(along * 0.45 - t * 2.1) * 0.18 * (0.4 + turb)) * Math.max(0.5, this.currentSpeed * 0.16);
    let vx = cosD * localSpeed - sinD * lateralCurl;
    let vy = updraft;
    let vz = sinD * localSpeed + cosD * lateralCurl;
    let pulseEnergy = 0;
    for (let i = 0; i < MAX_PULSES; i++) {
      const p = this.pulses[i];
      if (!p.active) continue;
      const dx = x - p.x;
      const dz = z - p.z;
      const distSq = dx * dx + dz * dz;
      const rSq = p.radius * p.radius;
      if (distSq < rSq * 2.2) {
        const life = 1 - p.age / p.maxAge;
        const envelope = Math.sin(Math.min(1, p.age / 0.28) * Math.PI * 0.5) * life * life;
        const falloff = Math.exp(-distSq / (rSq * 0.65)) * envelope;
        const pLen = Math.hypot(p.vx, p.vz) || 1;
        vx += p.vx / pLen * p.strength * falloff;
        vz += p.vz / pLen * p.strength * falloff;
        vy += p.strength * 0.18 * falloff;
        pulseEnergy += falloff;
      }
    }
    const speed = Math.hypot(vx, vy, vz);
    out.vx = vx;
    out.vy = vy;
    out.vz = vz;
    out.speed = speed;
    out.gustFactor = THREE.MathUtils.clamp((front1 * 0.5 + 0.5) * turb + pulseEnergy, 0, 1.5);
    return out;
  }
  /**
   * Returns a normalized 2D prevailing wind direction vector (x, z) for shader uniforms.
   */
  getPrevailingVector(target) {
    return target.set(Math.cos(this.currentDirectionRad), Math.sin(this.currentDirectionRad));
  }
  /**
   * Computes realistic aerodynamic forces on Camille's tilted parasol canopy.
   * `parasolAxis` is the unit vector pointing from handle through the top ferrule of the dome.
   */
  computeParasolForces(parasolWorldPos, parasolAxis, out) {
    const sample = this.sampleWind(
      parasolWorldPos.x,
      parasolWorldPos.y,
      parasolWorldPos.z,
      this._scratchSample
    );
    const windSpeed = sample.speed;
    if (windSpeed < 0.05) {
      out.load = 0;
      out.feathering = 1;
      out.scoopFactor = 0.2;
      out.torquePitch = 0;
      out.torqueRoll = 0;
      out.flutter = 0;
      return out;
    }
    this._windVec.set(sample.vx, sample.vy, sample.vz).divideScalar(windSpeed);
    this._dirVec.copy(parasolAxis).normalize();
    const dot = this._windVec.dot(this._dirVec);
    const feathering = THREE.MathUtils.clamp(0.55 - dot * 0.52, 0.08, 1);
    const scoopFactor = THREE.MathUtils.clamp(1 - Math.abs(dot - 0.15) * 1.15, 0.15, 1);
    const dynamicPressure = windSpeed * windSpeed / 210;
    const exposedSail = Math.max(0.18, 1.15 - feathering * 0.92);
    const load = dynamicPressure * exposedSail;
    const torqueScale = Math.min(1.6, dynamicPressure * (0.4 + (1 - feathering) * 0.9));
    const tx = (this._dirVec.y * this._windVec.z - this._dirVec.z * this._windVec.y) * torqueScale;
    const tz = (this._dirVec.x * this._windVec.y - this._dirVec.y * this._windVec.x) * torqueScale;
    out.load = load;
    out.feathering = feathering;
    out.scoopFactor = scoopFactor;
    out.torquePitch = THREE.MathUtils.clamp(tx, -1.2, 1.2);
    out.torqueRoll = THREE.MathUtils.clamp(tz, -1.2, 1.2);
    out.flutter = THREE.MathUtils.clamp(windSpeed / 16 * (0.45 + sample.gustFactor * 0.65), 0, 1.4);
    return out;
  }
  /**
   * Returns a human-readable Beaufort scale descriptor for the HUD.
   */
  static getBeaufortLabel(speedMs) {
    if (speedMs < 1.5) return "Calm";
    if (speedMs < 4.5) return "Light Breeze";
    if (speedMs < 8.5) return "Gentle Breeze";
    if (speedMs < 12.5) return "Fresh Breeze";
    if (speedMs < 16.5) return "Strong Wind";
    return "Hilltop Gale";
  }
  static getCompassLabel(deg) {
    const dirs = ["E", "SE", "S", "SW", "W", "NW", "N", "NE"];
    const idx = Math.round((deg % 360 + 360) % 360 / 45) % 8;
    return dirs[idx];
  }
}
export {
  WindEngine
};
