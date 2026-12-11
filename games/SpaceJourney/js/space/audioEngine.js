class SpaceAudioEngine {
  ctx = null;
  masterGain = null;
  engineGain = null;
  engineFilter = null;
  engineOsc = null;
  aeroGain = null;
  aeroFilter = null;
  hyperGain = null;
  hyperOscA = null;
  hyperOscB = null;
  hyperFilter = null;
  muted = false;
  initialized = false;
  unlock() {
    if (this.initialized || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.42;
      master.connect(ctx.destination);
      this.masterGain = master;
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.06) * 1.4;
      }
      const engineNoise = ctx.createBufferSource();
      engineNoise.buffer = noiseBuffer;
      engineNoise.loop = true;
      const engineFilter = ctx.createBiquadFilter();
      engineFilter.type = "lowpass";
      engineFilter.frequency.value = 120;
      engineFilter.Q.value = 1.4;
      const engineGain = ctx.createGain();
      engineGain.gain.value = 0;
      const engineOsc = ctx.createOscillator();
      engineOsc.type = "sawtooth";
      engineOsc.frequency.value = 46;
      const oscGain = ctx.createGain();
      oscGain.gain.value = 0.16;
      engineNoise.connect(engineFilter);
      engineOsc.connect(oscGain);
      oscGain.connect(engineFilter);
      engineFilter.connect(engineGain);
      engineGain.connect(master);
      engineNoise.start();
      engineOsc.start();
      const aeroNoise = ctx.createBufferSource();
      aeroNoise.buffer = noiseBuffer;
      aeroNoise.loop = true;
      const aeroFilter = ctx.createBiquadFilter();
      aeroFilter.type = "bandpass";
      aeroFilter.frequency.value = 320;
      aeroFilter.Q.value = 1.2;
      const aeroGain = ctx.createGain();
      aeroGain.gain.value = 0;
      aeroNoise.connect(aeroFilter);
      aeroFilter.connect(aeroGain);
      aeroGain.connect(master);
      aeroNoise.start();
      const hyperOscA = ctx.createOscillator();
      hyperOscA.type = "sine";
      hyperOscA.frequency.value = 112;
      const hyperOscB = ctx.createOscillator();
      hyperOscB.type = "triangle";
      hyperOscB.frequency.value = 168.5;
      const hyperFilter = ctx.createBiquadFilter();
      hyperFilter.type = "bandpass";
      hyperFilter.frequency.value = 260;
      hyperFilter.Q.value = 1.8;
      const hyperGain = ctx.createGain();
      hyperGain.gain.value = 0;
      hyperOscA.connect(hyperFilter);
      hyperOscB.connect(hyperFilter);
      hyperFilter.connect(hyperGain);
      hyperGain.connect(master);
      hyperOscA.start();
      hyperOscB.start();
      this.engineGain = engineGain;
      this.engineFilter = engineFilter;
      this.engineOsc = engineOsc;
      this.aeroGain = aeroGain;
      this.aeroFilter = aeroFilter;
      this.hyperGain = hyperGain;
      this.hyperOscA = hyperOscA;
      this.hyperOscB = hyperOscB;
      this.hyperFilter = hyperFilter;
      this.initialized = true;
    } catch {
    }
  }
  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.42, this.ctx.currentTime, 0.05);
    }
  }
  isMuted() {
    return this.muted;
  }
  silenceLoops() {
    if (!this.ctx || !this.engineGain || !this.aeroGain) return;
    const now = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(0, now, 0.06);
    this.aeroGain.gain.setTargetAtTime(0, now, 0.06);
    if (this.hyperGain) this.hyperGain.gain.setTargetAtTime(0, now, 0.06);
  }
  updateFlightLoops(throttle, atmPressure, speedMs, active, hyperFactor = 0) {
    if (!this.initialized || !this.ctx || !this.engineGain || !this.engineFilter || !this.engineOsc || !this.aeroGain || !this.aeroFilter) {
      return;
    }
    if (this.ctx.state === "suspended" && active && !this.muted) {
      this.ctx.resume().catch(() => {
      });
    }
    const now = this.ctx.currentTime;
    if (!active || this.muted) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
      this.aeroGain.gain.setTargetAtTime(0, now, 0.08);
      if (this.hyperGain) this.hyperGain.gain.setTargetAtTime(0, now, 0.08);
      return;
    }
    const atmFactor = Math.min(1, atmPressure);
    const targetEngineGain = throttle > 0.01 ? (0.14 + 0.34 * throttle) * (0.52 + 0.48 * atmFactor) : 0;
    const cutoff = 95 + throttle * (160 + atmFactor * 920);
    this.engineGain.gain.setTargetAtTime(targetEngineGain, now, 0.07);
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.07);
    this.engineOsc.frequency.setTargetAtTime(40 + throttle * 34, now, 0.07);
    const dynamicQ = atmPressure * Math.min(1, speedMs / 800);
    const targetAeroGain = Math.min(0.32, dynamicQ * 0.45);
    this.aeroGain.gain.setTargetAtTime(targetAeroGain, now, 0.1);
    this.aeroFilter.frequency.setTargetAtTime(180 + Math.min(1400, speedMs * 0.9), now, 0.1);
    if (this.hyperGain && this.hyperOscA && this.hyperOscB && this.hyperFilter) {
      const hf = Math.max(0, Math.min(1, hyperFactor));
      this.hyperGain.gain.setTargetAtTime(hf > 0.02 ? 0.08 + hf * 0.24 : 0, now, 0.09);
      this.hyperOscA.frequency.setTargetAtTime(84 + hf * 124, now, 0.12);
      this.hyperOscB.frequency.setTargetAtTime(126 + hf * 188, now, 0.12);
      this.hyperFilter.frequency.setTargetAtTime(220 + hf * 980, now, 0.12);
    }
  }
  playHyperJump(engaging) {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 3.2;
    if (engaging) {
      osc.frequency.setValueAtTime(70, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.42);
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.42);
      g.gain.setValueAtTime(0.01, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.16);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.52);
    } else {
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.36);
      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + 0.36);
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(1e-3, now + 0.4);
    }
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.55);
  }
  playTouchdown() {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.28);
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.32);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.34);
  }
  playChime(freq = 660) {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 0.08);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(1e-3, now + 0.12);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }
  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {
      });
      this.ctx = null;
    }
    this.initialized = false;
  }
}
export {
  SpaceAudioEngine
};
