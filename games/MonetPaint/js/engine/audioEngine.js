class ProceduralAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.grassFilter = null;
    this.grassGain = null;
    this.rainFilter = null;
    this.rainGain = null;
    this.riverFilter = null;
    this.riverGain = null;
    this.noiseBuffer = null;
    this.enabled = false;
    this.initialized = false;
    // Debussy / Impressionist whole-tone & Lydian bell notes (Hz)
    this.chimeNotes = [523.25, 587.33, 659.25, 739.99, 880, 987.77, 1174.66];
    this.noteIndex = 0;
  }

  isEnabled() {
    return this.enabled;
  }

  toggle() {
    if (!this.initialized) {
      this.init();
    }
    this.enabled = !this.enabled;
    if (this.ctx && this.masterGain) {
      if (this.enabled && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.42 : 1e-4, now, 0.14);
    }
    return this.enabled;
  }

  setEnabled(state) {
    if (state === this.enabled) return;
    this.toggle();
  }

  init() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 1e-4;
      master.connect(ctx.destination);
      this.masterGain = master;

      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }
      this.noiseBuffer = noiseBuffer;

      const makeLayer = (type, freq, q, gainVal) => {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = freq;
        filter.Q.value = q;
        const gain = ctx.createGain();
        gain.gain.value = gainVal;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        src.start();
        return { filter, gain };
      };

      const windLayer = makeLayer("bandpass", 320, 2.4, 0.18);
      this.windFilter = windLayer.filter;
      this.windGain = windLayer.gain;

      const grassLayer = makeLayer("highpass", 1850, 0.7, 0.05);
      this.grassFilter = grassLayer.filter;
      this.grassGain = grassLayer.gain;

      // Soft rain shower + taut parasol canopy patter
      const rainLayer = makeLayer("bandpass", 2600, 0.55, 0.0001);
      this.rainFilter = rainLayer.filter;
      this.rainGain = rainLayer.gain;

      // Gentle Seine river babble when strolling near water
      const riverLayer = makeLayer("bandpass", 640, 0.9, 0.0001);
      this.riverFilter = riverLayer.filter;
      this.riverGain = riverLayer.gain;

      this.initialized = true;
    } catch {
      // Audio unavailable
    }
  }

  /**
   * Modulates wind, meadow rustle, rain patter, and river babble continuously.
   */
  updateAtmosphere(speedMs, gustIntensity, rainIntensity = 0, riverProximity = 0) {
    if (!this.enabled || !this.ctx || !this.windFilter) return;
    const now = this.ctx.currentTime;
    const norm = Math.min(1, speedMs / 18);
    const targetWindFreq = 210 + norm * 540 + gustIntensity * 280;
    const targetWindGain = 0.08 + norm * 0.34 + gustIntensity * 0.2;
    const targetGrassFreq = 2200 - norm * 650;
    const targetGrassGain = 0.02 + norm * 0.14 + gustIntensity * 0.11;

    this.windFilter.frequency.setTargetAtTime(targetWindFreq, now, 0.12);
    this.windGain.gain.setTargetAtTime(targetWindGain, now, 0.12);
    this.grassFilter.frequency.setTargetAtTime(targetGrassFreq, now, 0.15);
    this.grassGain.gain.setTargetAtTime(targetGrassGain, now, 0.12);

    if (this.rainGain && this.rainFilter) {
      this.rainGain.gain.setTargetAtTime(rainIntensity * 0.32, now, 0.2);
      this.rainFilter.frequency.setTargetAtTime(2100 + rainIntensity * 1400, now, 0.2);
    }
    if (this.riverGain && this.riverFilter) {
      this.riverGain.gain.setTargetAtTime(riverProximity * 0.22, now, 0.2);
      this.riverFilter.frequency.setTargetAtTime(520 + riverProximity * 340, now, 0.2);
    }
  }

  // Backward-compatible alias
  updateWind(speedMs, gustIntensity) {
    this.updateAtmosphere(speedMs, gustIntensity, 0, 0);
  }

  /**
   * Plays a soft surface-aware footstep (grass swish, timber bridge thud, or water splash).
   */
  playFootstep(surfaceType = "meadow", isRunning = false) {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const startOffset = Math.random() * 2.5;
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    const amp = isRunning ? 0.18 : 0.11;
    if (surfaceType === "water") {
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1150 + Math.random() * 350, now);
      filter.Q.value = 1.4;
      env.gain.setValueAtTime(1e-4, now);
      env.gain.linearRampToValueAtTime(amp * 1.4, now + 0.015);
      env.gain.exponentialRampToValueAtTime(1e-4, now + 0.18);
    } else if (surfaceType === "bridge") {
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(340 + Math.random() * 110, now);
      env.gain.setValueAtTime(1e-4, now);
      env.gain.linearRampToValueAtTime(amp * 1.35, now + 0.008);
      env.gain.exponentialRampToValueAtTime(1e-4, now + 0.09);
    } else {
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1600 + Math.random() * 500, now);
      filter.Q.value = 1.1;
      env.gain.setValueAtTime(1e-4, now);
      env.gain.linearRampToValueAtTime(amp * 0.85, now + 0.015);
      env.gain.exponentialRampToValueAtTime(1e-4, now + 0.11);
    }

    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(now, startOffset, 0.24);
  }

  /**
   * Plays a delicate Impressionist bell/harp chime when capturing a sunlit breeze petal.
   */
  playPetalChime(streak = 1) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freq = this.chimeNotes[(this.noteIndex + Math.min(streak, 6)) % this.chimeNotes.length];
    this.noteIndex = (this.noteIndex + 1) % this.chimeNotes.length;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);
    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.12, now);
    env.gain.setValueAtTime(1e-4, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.018);
    env.gain.exponentialRampToValueAtTime(1e-4, now + 0.95);
    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1);
    harmonic.stop(now + 1);
  }

  /**
   * Plays a soft fabric whoosh when triggering a manual wind gust or jump.
   */
  playGustSwell() {
    if (!this.enabled || !this.ctx || !this.windFilter || !this.windGain) return;
    const now = this.ctx.currentTime;
    this.windFilter.frequency.cancelScheduledValues(now);
    this.windFilter.frequency.setTargetAtTime(760, now, 0.08);
    this.windFilter.frequency.setTargetAtTime(340, now + 0.35, 0.45);
  }

  dispose() {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.initialized = false;
    this.enabled = false;
  }
}

export { ProceduralAudioEngine };
