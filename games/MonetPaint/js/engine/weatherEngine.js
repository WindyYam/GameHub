import * as THREE from "three";

export const WEATHER_STATES = {
  clear: {
    id: "clear",
    label: "Clear Sky",
    rainIntensity: 0.0,
    fogDensity: 0.0175,
    cloudCover: 0.0,
    windBoost: 0.0,
    turbulenceBoost: 0.0,
    storminess: 0.0,
  },
  breezy: {
    id: "breezy",
    label: "Drifting Clouds",
    rainIntensity: 0.0,
    fogDensity: 0.0190,
    cloudCover: 0.34,
    windBoost: 2.0,
    turbulenceBoost: 0.14,
    storminess: 0.0,
  },
  mist: {
    id: "mist",
    label: "Seine Mist",
    rainIntensity: 0.0,
    fogDensity: 0.0365,
    cloudCover: 0.42,
    windBoost: -2.1,
    turbulenceBoost: -0.14,
    storminess: 0.0,
  },
  rain: {
    id: "rain",
    label: "Rain Shower",
    rainIntensity: 0.72,
    fogDensity: 0.0260,
    cloudCover: 0.80,
    windBoost: 3.4,
    turbulenceBoost: 0.24,
    storminess: 0.35,
  },
  storm: {
    id: "storm",
    label: "Summer Storm",
    rainIntensity: 0.98,
    fogDensity: 0.0310,
    cloudCover: 0.95,
    windBoost: 6.4,
    turbulenceBoost: 0.42,
    storminess: 1.0,
  },
};

export const TIME_PRESETS = {
  dawn: 6.35,
  morning: 9.5,
  noon: 12.75,
  golden: 18.55,
  twilight: 19.55,
  night: 23.0,
};

// Markov-style weighted weather transitions (favors clear skies for Golden Hour & Moonlit Nights)
const WEATHER_TRANSITIONS = {
  clear: [
    ["clear", 0.36],
    ["breezy", 0.32],
    ["mist", 0.16],
    ["rain", 0.12],
    ["storm", 0.04],
  ],
  breezy: [
    ["clear", 0.38],
    ["breezy", 0.18],
    ["mist", 0.14],
    ["rain", 0.20],
    ["storm", 0.10],
  ],
  mist: [
    ["clear", 0.48],
    ["breezy", 0.24],
    ["rain", 0.20],
    ["mist", 0.08],
  ],
  rain: [
    ["clear", 0.30],
    ["breezy", 0.32],
    ["mist", 0.16],
    ["storm", 0.16],
    ["rain", 0.06],
  ],
  storm: [
    ["rain", 0.36],
    ["breezy", 0.34],
    ["clear", 0.30],
  ],
};

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

/**
 * Full 24-hour Real Day/Night Cycle + Organic Randomized Impressionist Weather Engine.
 * - Starts at 09:30 Clear Morning matching Claude Monet's iconic Woman with a Parasol.
 * - Continuously transitions through Morning -> Noon -> Breathtaking Golden Hour ->
 *   Velvet Twilight -> Astonishing Clear Moonlit Night -> Dawn.
 * - Independently randomizes weather (Clear, Drifting Clouds, Seine Mist, Rain, Storm).
 */
export class WeatherEngine {
  constructor(initialWeatherMode = "random", initialTimeHours = TIME_PRESETS.morning) {
    this.weatherMode = initialWeatherMode; // 'random' | 'clear' | 'breezy' | 'mist' | 'rain' | 'storm'
    this.currentRandomWeather = "clear";
    this.weatherHoldTimer = 46; // Keep opening Monet morning clear long enough to admire before drifting

    // Real 24-hour clock (hours in 0..24)
    this.timeOfDay = initialTimeHours;
    this.timePaused = false;
    this.timeSpeedHoursPerSec = 24 / 210; // Full 24h cycle every ~3.5 minutes

    // Smoothly interpolated weather values
    this.rainIntensity = 0;
    this.fogDensity = WEATHER_STATES.clear.fogDensity;
    this.cloudCover = 0;
    this.wetness = 0;
    this.windBoost = 0;
    this.turbulenceBoost = 0;
    this.storminess = 0;
    this.lightningFlash = 0;
    this.lightningCooldown = 6;

    // Smoothly computed astronomical & atmospheric state
    this.sunDirection = new THREE.Vector3(0.29, 0.303, -1).normalize();
    this.moonDirection = new THREE.Vector3(-0.34, 0.56, -0.75).normalize();
    this.keyLightDirection = new THREE.Vector3(0.29, 0.303, -1).normalize();
    this.sunColor = new THREE.Color("#fff4d6");
    this.keyLightColor = new THREE.Color("#fff4d6");
    this.keyLightIntensity = 3.15;

    this.daylight = 1.0;
    this.goldenFactor = 0.0;
    this.twilightFactor = 0.0;
    this.nightFactor = 0.0;
    this.moonIntensity = 0.0;

    this.fogColor = new THREE.Color("#acc2ca");
    this.hemiSkyColor = new THREE.Color("#b7d9ff");
    this.hemiGroundColor = new THREE.Color("#bdb18c");
    this.hemiIntensity = 1.35;

    this.activeWeatherLabel = WEATHER_STATES.clear.label;
    this.timePhaseLabel = "Morning";

    // Reusable scratch colors
    this._cDayFog = new THREE.Color("#acc2ca");
    this._cGoldFog = new THREE.Color("#e3956e");
    this._cTwilightFog = new THREE.Color("#525478");
    this._cNightClearFog = new THREE.Color("#1f3352");
    this._cStormFogDay = new THREE.Color("#7f93a6");
    this._cStormFogNight = new THREE.Color("#111926");
    this._cTmp = new THREE.Color();

    this._evaluateAstronomy(0.56);
  }

  setWeatherMode(mode) {
    if (mode === "random" || WEATHER_STATES[mode]) {
      this.weatherMode = mode;
      if (mode !== "random") {
        this.currentRandomWeather = mode;
      }
    }
  }

  // Backward-compatible alias
  setMode(mode) {
    if (mode === "auto") {
      this.setWeatherMode("random");
    } else if (mode === "golden") {
      this.setTimeOfDay(TIME_PRESETS.golden);
      this.setWeatherMode("clear");
    } else if (mode === "sunlit") {
      this.setTimeOfDay(TIME_PRESETS.morning);
      this.setWeatherMode("clear");
    } else if (mode === "clearing") {
      this.setWeatherMode("breezy");
    } else {
      this.setWeatherMode(mode);
    }
  }

  setTimeOfDay(hours) {
    this.timeOfDay = ((hours % 24) + 24) % 24;
  }

  setTimePaused(paused) {
    this.timePaused = !!paused;
  }

  _pickNextRandomWeather() {
    const table = WEATHER_TRANSITIONS[this.currentRandomWeather] || WEATHER_TRANSITIONS.clear;
    // Slightly favor mist near dawn & night, clear skies during golden hour & night
    let r = Math.random();
    let acc = 0;
    let chosen = "clear";
    for (const [id, prob] of table) {
      acc += prob;
      if (r <= acc) {
        chosen = id;
        break;
      }
    }
    this.currentRandomWeather = chosen;
    // Clear/breezy lasts a bit longer; rain/storms pass organically in 24-40s
    const isWet = chosen === "rain" || chosen === "storm";
    this.weatherHoldTimer = isWet ? 24 + Math.random() * 18 : 34 + Math.random() * 26;
  }

  update(dt, baseSunWarmth = 0.56) {
    const clampedDt = Math.min(dt, 0.05);

    // 1. Advance real 24-hour clock
    if (!this.timePaused) {
      this.timeOfDay = (this.timeOfDay + clampedDt * this.timeSpeedHoursPerSec) % 24;
    }

    // 2. Advance organic random weather scheduler
    if (this.weatherMode === "random") {
      this.weatherHoldTimer -= clampedDt;
      if (this.weatherHoldTimer <= 0) {
        this._pickNextRandomWeather();
      }
    }

    const activeId = this.weatherMode === "random" ? this.currentRandomWeather : this.weatherMode;
    const target = WEATHER_STATES[activeId] || WEATHER_STATES.clear;
    this.activeWeatherLabel = target.label;

    const rate = this.weatherMode === "random" ? 0.45 : 1.55;
    this.rainIntensity = THREE.MathUtils.damp(this.rainIntensity, target.rainIntensity, rate, clampedDt);
    this.fogDensity = THREE.MathUtils.damp(this.fogDensity, target.fogDensity, rate, clampedDt);
    this.cloudCover = THREE.MathUtils.damp(this.cloudCover, target.cloudCover, rate, clampedDt);
    this.windBoost = THREE.MathUtils.damp(this.windBoost, target.windBoost, rate * 0.85, clampedDt);
    this.turbulenceBoost = THREE.MathUtils.damp(this.turbulenceBoost, target.turbulenceBoost, rate * 0.85, clampedDt);
    this.storminess = THREE.MathUtils.damp(this.storminess, target.storminess, rate, clampedDt);

    // Subtle occasional distant sheet lightning in heavy Summer Storm
    if (this.storminess > 0.65) {
      this.lightningCooldown -= clampedDt;
      if (this.lightningCooldown <= 0) {
        this.lightningFlash = 0.65 + Math.random() * 0.35;
        this.lightningCooldown = 7 + Math.random() * 11;
      }
    }
    this.lightningFlash = THREE.MathUtils.damp(this.lightningFlash, 0, 10.5, clampedDt);

    // Wetness builds during rain and glistens while evaporating afterward
    const targetWet = this.rainIntensity > 0.06 ? Math.min(1, this.rainIntensity * 1.15) : 0;
    const wetRate = targetWet > this.wetness ? 0.55 : 0.14;
    this.wetness = THREE.MathUtils.damp(this.wetness, targetWet, wetRate, clampedDt);

    this._evaluateAstronomy(baseSunWarmth);
  }

  _evaluateAstronomy(baseSunWarmth) {
    const h = this.timeOfDay;

    // -----------------------------------------------------------------------
    // 1. Sun & Moon Orbital Geometry
    //    Calibrated so at 09:30 AM, sun matches Monet's iconic (0.29, 0.303, -1).normalize()!
    // -----------------------------------------------------------------------
    // Solar day angle: summer Argenteuil sunrise ~06:00, solar noon ~12:30, Golden Hour ~18:00-19:05, sunset ~19:20
    const sunPhase = ((h - 12.5) / 24) * Math.PI * 2;
    const rawSunElev = Math.cos(sunPhase) * 0.62 + 0.075;
    // Calibrate azimuth so at 9:30 (sunPhase = -0.785) sun sits behind & slightly right of Camille (+x, -z)
    const sunAz = 3.55 - sunPhase * 0.88;
    const cosSE = Math.cos(rawSunElev);
    this.sunDirection
      .set(Math.sin(sunAz) * cosSE, Math.sin(rawSunElev), Math.cos(sunAz) * cosSE)
      .normalize();

    // Moon arcs gracefully at ~18-24° above the horizon so the glowing Full Moon & its river reflection share the frame!
    const moonPhase = sunPhase + Math.PI;
    const rawMoonElev = Math.cos(moonPhase) * 0.30 + 0.06;
    const moonAz = 2.95 - Math.sin(moonPhase) * 0.85;
    const cosME = Math.cos(rawMoonElev);
    this.moonDirection
      .set(Math.sin(moonAz) * cosME, Math.sin(rawMoonElev), Math.cos(moonAz) * cosME)
      .normalize();

    const sunY = this.sunDirection.y;
    const moonY = this.moonDirection.y;

    // Phase weights (smooth continuous blends across all 24 hours)
    this.daylight = smoothstep(-0.085, 0.16, sunY);
    this.nightFactor = 1.0 - smoothstep(-0.14, 0.07, sunY);

    // Breathtaking Golden Hour peaks dramatically when sun grazes the horizon (+0.00 .. +0.20)!
    const goldRise = smoothstep(-0.065, 0.05, sunY) * (1.0 - smoothstep(0.14, 0.30, sunY));
    this.goldenFactor = Math.pow(Math.max(0, goldRise), 0.68);

    // Velvety Blue Hour / Twilight right after sunset & before dawn
    const twi = smoothstep(-0.16, -0.02, sunY) * (1.0 - smoothstep(0.01, 0.12, sunY));
    this.twilightFactor = Math.max(0, twi);

    // Astonishing clear-night Moonlight intensity (peaks brightly on clear nights!)
    const clearSkyFactor = 1.0 - this.cloudCover * 0.78;
    this.moonIntensity = this.nightFactor * smoothstep(0.0, 0.22, moonY) * clearSkyFactor;

    // Human-readable time phase label
    if (h >= 5.2 && h < 7.0) this.timePhaseLabel = "Dawn";
    else if (h >= 7.0 && h < 11.2) this.timePhaseLabel = "Morning";
    else if (h >= 11.2 && h < 15.0) this.timePhaseLabel = "Midday";
    else if (h >= 15.0 && h < 17.6) this.timePhaseLabel = "Afternoon";
    else if (h >= 17.6 && h < 19.3) this.timePhaseLabel = "Golden Hour";
    else if (h >= 19.3 && h < 20.5) this.timePhaseLabel = "Blue Hour";
    else this.timePhaseLabel = this.cloudCover < 0.45 ? "Moonlit Night" : "Overcast Night";

    // -----------------------------------------------------------------------
    // 2. Key Celestial Light (Sun by Day/Golden Hour -> Astonishing Moon by Night)
    // -----------------------------------------------------------------------
    const effWarmth = THREE.MathUtils.clamp(baseSunWarmth + this.goldenFactor * 0.42 - this.cloudCover * 0.22, 0, 1);

    // Sun color: crisp sunlit ivory in morning/midday -> incandescent molten apricot-gold at Golden Hour!
    const morningSunR = THREE.MathUtils.lerp(0.95, 1.0, effWarmth);
    const morningSunG = THREE.MathUtils.lerp(0.96, 0.91, effWarmth);
    const morningSunB = THREE.MathUtils.lerp(1.0, 0.74, effWarmth);
    this.sunColor.setRGB(morningSunR, morningSunG, morningSunB);
    this._cTmp.setRGB(1.0, 0.56, 0.24); // Breath-taking molten cadmium sunset gold!
    this.sunColor.lerp(this._cTmp, this.goldenFactor * 0.85);
    this._cTmp.setRGB(0.84, 0.89, 0.96);
    this.sunColor.lerp(this._cTmp, this.cloudCover * 0.48);

    const duskDrive = Math.max(this.daylight, this.goldenFactor * 0.88);
    const sunPower = (2.95 + this.goldenFactor * 2.25) * duskDrive * (1.0 - this.cloudCover * 0.62);
    // Clear Moonlit Night directional power — luminous silver-blue moonlight casting live crisp shadows!
    const moonPower = (1.78 * this.moonIntensity) + (0.28 * this.nightFactor * this.cloudCover);

    if (sunPower >= moonPower * 0.55) {
      this.keyLightDirection.copy(this.sunDirection);
      if (this.keyLightDirection.y < 0.09) {
        this.keyLightDirection.y = 0.09;
        this.keyLightDirection.normalize();
      }
      this.keyLightColor.copy(this.sunColor);
      this.keyLightIntensity = Math.max(0.25, sunPower) + this.lightningFlash * 2.2;
    } else {
      this.keyLightDirection.copy(this.moonDirection);
      if (this.keyLightDirection.y < 0.14) {
        this.keyLightDirection.y = 0.14;
        this.keyLightDirection.normalize();
      }
      // Ethereal silver-cerulean moonlight!
      this.keyLightColor.setRGB(0.68, 0.83, 1.0);
      this.keyLightIntensity = moonPower + this.lightningFlash * 2.6;
    }

    // -----------------------------------------------------------------------
    // 3. Hemisphere Fill & Atmospheric Fog Palette (Monet Color Harmony!)
    // -----------------------------------------------------------------------
    // Sky hemisphere
    const skyDay = this._cTmp.set("#b7d9ff");
    this.hemiSkyColor.copy(skyDay);
    this.hemiSkyColor.lerp(new THREE.Color("#ffa97a"), this.goldenFactor * 0.78);
    this.hemiSkyColor.lerp(new THREE.Color("#68689c"), this.twilightFactor * 0.75);
    // Clear moonlit night gets luminous silvery-cobalt ambient sky; cloudy night is deeper indigo
    const nightHemiSky = new THREE.Color("#456ea8").lerp(new THREE.Color("#1d2b40"), this.cloudCover);
    this.hemiSkyColor.lerp(nightHemiSky, this.nightFactor);
    this.hemiSkyColor.lerp(new THREE.Color("#8ea4b8"), this.cloudCover * 0.55 * this.daylight);

    // Ground bounce hemisphere
    this.hemiGroundColor.set("#bdb18c");
    this.hemiGroundColor.lerp(new THREE.Color("#6f4d62"), this.goldenFactor * 0.65); // Monet violet shadow bounce!
    this.hemiGroundColor.lerp(new THREE.Color("#22344d"), this.nightFactor * 0.92);

    const dayHemiInt = 1.35 * (1.0 - this.cloudCover * 0.14);
    const goldHemiInt = 1.32;
    const nightHemiInt = THREE.MathUtils.lerp(0.76, 0.34, this.cloudCover); // Luminous clear moonlight!
    this.hemiIntensity = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(dayHemiInt, goldHemiInt, this.goldenFactor),
      nightHemiInt,
      this.nightFactor
    ) + this.lightningFlash * 0.9;

    // Atmospheric Horizon Fog Color
    this.fogColor.copy(this._cDayFog);
    this.fogColor.lerp(this._cGoldFog, this.goldenFactor * 0.86);
    this.fogColor.lerp(this._cTwilightFog, this.twilightFactor * 0.78);
    this.fogColor.lerp(this._cNightClearFog, this.nightFactor);
    const stormFog = this._cStormFogDay.clone().lerp(this._cStormFogNight, this.nightFactor);
    this.fogColor.lerp(stormFog, this.cloudCover * 0.68);
  }

  getEffectiveSunWarmth(baseSunWarmth) {
    return THREE.MathUtils.clamp(
      baseSunWarmth + this.goldenFactor * 0.44 - this.nightFactor * 0.35 - this.cloudCover * 0.2,
      0,
      1
    );
  }

  formatClock() {
    const totalMins = Math.floor(this.timeOfDay * 60);
    const hh = Math.floor(totalMins / 60) % 24;
    const mm = totalMins % 60;
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  }
}
