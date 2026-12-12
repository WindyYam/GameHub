/** Synthetic stereo room impulse: exponentially decaying noise whose tail darkens over time. */
function createHyperImpulse(ctx, seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const ir = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      lp += ((Math.random() * 2 - 1) - lp) * (0.9 - 0.7 * t);
      data[i] = lp * Math.pow(1 - t, 3);
    }
  }
  return ir;
}
class SpaceAudioEngine {
  ctx = null;
  masterGain = null;
  noiseBuffer = null;
  hyperBus = null;
  hyperSub = null;
  hyperAirFilter = null;
  hyperAirGain = null;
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
      this.noiseBuffer = noiseBuffer;
      // Hyperdrive bus: light bus compression, plus a shared synthetic room that all warp sounds feed into.
      const hyperBus = ctx.createGain();
      hyperBus.gain.value = 0.9;
      const hyperComp = ctx.createDynamicsCompressor();
      hyperComp.threshold.value = -20;
      hyperComp.knee.value = 12;
      hyperComp.ratio.value = 4;
      hyperComp.attack.value = 0.01;
      hyperComp.release.value = 0.4;
      hyperBus.connect(hyperComp);
      hyperComp.connect(master);
      const hyperReverb = ctx.createConvolver();
      hyperReverb.buffer = createHyperImpulse(ctx, 2.6);
      const hyperReverbSend = ctx.createGain();
      hyperReverbSend.gain.value = 0.3;
      const hyperReverbReturn = ctx.createGain();
      hyperReverbReturn.gain.value = 0.7;
      hyperComp.connect(hyperReverbSend);
      hyperReverbSend.connect(hyperReverb);
      hyperReverb.connect(hyperReverbReturn);
      hyperReverbReturn.connect(master);
      this.hyperBus = hyperBus;
      // Ambient warp drone: detuned saw pair (a fifth apart) through a slowly wobbling lowpass,
      // with a sub layer and filtered noise "air" that opens up as the drive spools.
      const hyperGain = ctx.createGain();
      hyperGain.gain.value = 0;
      hyperGain.connect(hyperBus);
      const hyperFilter = ctx.createBiquadFilter();
      hyperFilter.type = "lowpass";
      hyperFilter.frequency.value = 220;
      hyperFilter.Q.value = 1.1;
      hyperFilter.connect(hyperGain);
      const hyperLfo = ctx.createOscillator();
      hyperLfo.type = "sine";
      hyperLfo.frequency.value = 0.31;
      const hyperLfoGain = ctx.createGain();
      hyperLfoGain.gain.value = 60;
      hyperLfo.connect(hyperLfoGain);
      hyperLfoGain.connect(hyperFilter.frequency);
      const hyperOscA = ctx.createOscillator();
      hyperOscA.type = "sawtooth";
      hyperOscA.frequency.value = 112;
      hyperOscA.detune.value = -6;
      const hyperOscB = ctx.createOscillator();
      hyperOscB.type = "sawtooth";
      hyperOscB.frequency.value = 168;
      hyperOscB.detune.value = 6;
      const hyperCoreGain = ctx.createGain();
      hyperCoreGain.gain.value = 0.45;
      hyperOscA.connect(hyperCoreGain);
      hyperOscB.connect(hyperCoreGain);
      hyperCoreGain.connect(hyperFilter);
      const hyperSub = ctx.createOscillator();
      hyperSub.type = "sine";
      hyperSub.frequency.value = 56;
      const hyperSubGain = ctx.createGain();
      hyperSubGain.gain.value = 0.5;
      hyperSub.connect(hyperSubGain);
      hyperSubGain.connect(hyperGain);
      const hyperAir = ctx.createBufferSource();
      hyperAir.buffer = noiseBuffer;
      hyperAir.loop = true;
      const hyperAirFilter = ctx.createBiquadFilter();
      hyperAirFilter.type = "bandpass";
      hyperAirFilter.frequency.value = 700;
      hyperAirFilter.Q.value = 0.9;
      const hyperAirGain = ctx.createGain();
      hyperAirGain.gain.value = 0;
      hyperAir.connect(hyperAirFilter);
      hyperAirFilter.connect(hyperAirGain);
      hyperAirGain.connect(hyperGain);
      hyperOscA.start();
      hyperOscB.start();
      hyperSub.start();
      hyperLfo.start();
      hyperAir.start();
      this.hyperAirFilter = hyperAirFilter;
      this.hyperAirGain = hyperAirGain;
      this.hyperSub = hyperSub;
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
    if (this.hyperGain && this.hyperOscA && this.hyperOscB && this.hyperFilter && this.hyperAirFilter && this.hyperAirGain) {
      const hf = Math.max(0, Math.min(1, hyperFactor));
      this.hyperGain.gain.setTargetAtTime(hf > 0.02 ? 0.08 + hf * 0.22 : 0, now, 0.09);
      const pitch = 84 + hf * 124;
      this.hyperOscA.frequency.setTargetAtTime(pitch, now, 0.12);
      this.hyperOscB.frequency.setTargetAtTime(pitch * 1.5, now, 0.12);
      if (this.hyperSub) this.hyperSub.frequency.setTargetAtTime(pitch * 0.5, now, 0.12);
      this.hyperFilter.frequency.setTargetAtTime(220 + hf * 980, now, 0.12);
      this.hyperAirFilter.frequency.setTargetAtTime(700 + hf * 2600, now, 0.15);
      this.hyperAirGain.gain.setTargetAtTime(hf * 0.5, now, 0.15);
    }
  }
  /**
   * Hyperdrive one-shots. engaging=true plays the spool-up (with an arrival boom when jump=true);
   * engaging=false plays the drop-out: pitch and filter fall away, followed by a deceleration clunk.
   */
  playHyperJump(engaging, { jump = false } = {}) {
    if (!this.initialized || !this.ctx || !this.hyperBus || this.muted) return;
    if (engaging) this.scheduleHyperSpoolUp(jump);
    else this.scheduleHyperDropOut();
  }
  scheduleHyperSpoolUp(jump) {
    const t0 = this.ctx.currentTime + 0.01;
    const dur = jump ? 2.2 : 1.5;
    this.scheduleToneSweep(t0, { type: "sawtooth", from: 58, to: 300, dur, lpFrom: 140, lpTo: 2600, q: 3.5, peak: 0.16, attack: 0.25, detune: -8 });
    this.scheduleToneSweep(t0, { type: "sawtooth", from: 87, to: 450, dur, lpFrom: 140, lpTo: 2600, q: 3.5, peak: 0.12, attack: 0.3, detune: 8 });
    this.scheduleNoiseSweep(t0, { type: "bandpass", from: 300, to: 4200, dur, q: 1.1, peak: 0.2, attack: dur * 0.8 });
    this.scheduleToneSweep(t0, { type: "sine", from: 96, to: 36, dur: 0.9, lpFrom: 400, lpTo: 200, q: 0.7, peak: 0.42, attack: 0.03 });
    if (jump) {
      const tb = t0 + dur - 0.05;
      this.scheduleToneSweep(tb, { type: "sine", from: 52, to: 26, dur: 1.8, lpFrom: 300, lpTo: 120, q: 0.7, peak: 0.55, attack: 0.02 });
      this.scheduleNoiseSweep(tb, { type: "lowpass", from: 2200, to: 300, dur: 0.9, q: 0.7, peak: 0.3, attack: 0.02 });
    }
  }
  scheduleHyperDropOut() {
    const t0 = this.ctx.currentTime + 0.01;
    this.scheduleToneSweep(t0, { type: "sawtooth", from: 240, to: 48, dur: 0.6, lpFrom: 1800, lpTo: 120, q: 3, peak: 0.2, attack: 0.02, detune: -6 });
    this.scheduleToneSweep(t0, { type: "sawtooth", from: 360, to: 72, dur: 0.6, lpFrom: 1800, lpTo: 120, q: 3, peak: 0.14, attack: 0.02, detune: 6 });
    this.scheduleNoiseSweep(t0, { type: "bandpass", from: 3600, to: 260, dur: 0.6, q: 1.0, peak: 0.16, attack: 0.04 });
    this.scheduleToneSweep(t0 + 0.14, { type: "sine", from: 78, to: 34, dur: 0.42, lpFrom: 260, lpTo: 120, q: 0.7, peak: 0.36, attack: 0.01 });
  }
  /** Oscillator sweep → lowpass sweep → amplitude envelope → hyperdrive bus. */
  scheduleToneSweep(t0, { type, from, to, dur, lpFrom, lpTo, q, peak, attack, detune = 0 }) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t0);
    osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    osc.detune.value = detune;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = q;
    filter.frequency.setValueAtTime(lpFrom, t0);
    filter.frequency.exponentialRampToValueAtTime(lpTo, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(1e-4, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.hyperBus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }
  /** Shared noise buffer → filter sweep (bandpass/lowpass) → amplitude envelope → hyperdrive bus. */
  scheduleNoiseSweep(t0, { type, from, to, dur, q, peak, attack }) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t0);
    filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(1e-4, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.hyperBus);
    src.start(t0, Math.random());
    src.stop(t0 + dur + 0.05);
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
