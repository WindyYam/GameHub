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
   * engaging=false plays the drop-out: a continuous engine wind-down as pitch and filter glide smoothly down.
   */
  playHyperJump(engaging, { jump = false, factor = 1 } = {}) {
    if (!this.initialized || !this.ctx || !this.hyperBus || this.muted) return;
    if (engaging) this.scheduleHyperSpoolUp(jump);
    else this.scheduleHyperDropOut(factor);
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
  scheduleHyperDropOut(factor = 1) {
    const t0 = this.ctx.currentTime + 0.01;
    const hf = Math.max(0.25, Math.min(1, factor));
    const dur = 0.8 + hf * 0.65;
    const startPitch = 84 + hf * 124;
    const endPitch = 42;
    this.scheduleToneSweep(t0, {
      type: "sawtooth", from: startPitch, to: endPitch, dur,
      lpFrom: 320 + hf * 1100, lpTo: 110, q: 2.2,
      peak: 0.16, attack: 0.08, sustain: 0.62, sustainLevel: 0.58, detune: -6
    });
    this.scheduleToneSweep(t0, {
      type: "sawtooth", from: startPitch * 1.5, to: endPitch * 1.5, dur: dur * 0.96,
      lpFrom: 400 + hf * 1300, lpTo: 130, q: 2.2,
      peak: 0.11, attack: 0.08, sustain: 0.62, sustainLevel: 0.55, detune: 6
    });
    this.scheduleToneSweep(t0, {
      type: "triangle", from: startPitch * 2, to: endPitch * 2, dur: dur * 0.91,
      lpFrom: 500 + hf * 1600, lpTo: 160, q: 2.6,
      peak: 0.085, attack: 0.09, sustain: 0.58, sustainLevel: 0.5
    });
    this.scheduleToneSweep(t0, {
      type: "sine", from: startPitch * 0.5, to: 32, dur,
      lpFrom: 280, lpTo: 75, q: 0.7,
      peak: 0.17, attack: 0.12, sustain: 0.62, sustainLevel: 0.5
    });
    this.scheduleNoiseSweep(t0, {
      type: "bandpass", from: 700 + hf * 2600, to: 210, dur: dur * 0.93,
      q: 0.9, peak: 0.11, attack: 0.08, sustain: 0.55, sustainLevel: 0.45
    });
  }
  /** Amplitude envelope connected to hyperBus; optional sustain holds energy during continuous sweeps. */
  createSweepGain(t0, dur, { peak, attack, sustain = 0, sustainLevel = 0.55 }) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(1e-4, t0);
    if (sustain > 0 && dur * sustain > attack) {
      g.gain.linearRampToValueAtTime(peak, t0 + attack);
      g.gain.linearRampToValueAtTime(peak * sustainLevel, t0 + dur * sustain);
    } else {
      g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    }
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
    g.connect(this.hyperBus);
    return g;
  }
  /** Oscillator sweep → lowpass sweep → amplitude envelope → hyperdrive bus. */
  scheduleToneSweep(t0, { type, from, to, dur, lpFrom, lpTo, q, peak, attack, sustain = 0, sustainLevel = 0.55, detune = 0 }) {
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
    const g = this.createSweepGain(t0, dur, { peak, attack, sustain, sustainLevel });
    osc.connect(filter);
    filter.connect(g);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }
  /** Shared noise buffer → filter sweep (bandpass/lowpass) → amplitude envelope → hyperdrive bus. */
  scheduleNoiseSweep(t0, { type, from, to, dur, q, peak, attack, sustain = 0, sustainLevel = 0.55 }) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, t0);
    filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    const g = this.createSweepGain(t0, dur, { peak, attack, sustain, sustainLevel });
    src.connect(filter);
    filter.connect(g);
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
  playLaserShot() {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12;

    // Iconic Star Wars metallic spring-twang laser chirp (fast high-Q resonant downward sweep)
    const oscA = ctx.createOscillator();
    oscA.type = "sawtooth";
    oscA.frequency.setValueAtTime(2250 * jitter, now);
    oscA.frequency.exponentialRampToValueAtTime(185 * jitter, now + 0.16);

    const oscB = ctx.createOscillator();
    oscB.type = "triangle";
    oscB.frequency.setValueAtTime(1480 * jitter, now);
    oscB.frequency.exponentialRampToValueAtTime(130 * jitter, now + 0.15);

    const filt = ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.Q.value = 4.8;
    filt.frequency.setValueAtTime(3100 * jitter, now);
    filt.frequency.exponentialRampToValueAtTime(340 * jitter, now + 0.16);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    oscA.connect(filt);
    oscB.connect(filt);
    filt.connect(g);
    g.connect(this.masterGain);
    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + 0.19);
    oscB.stop(now + 0.19);

    // Crisp transient muzzle snap
    if (this.noiseBuffer) {
      const snap = ctx.createBufferSource();
      snap.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 1800;
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.18, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      snap.connect(hp);
      hp.connect(sg);
      sg.connect(this.masterGain);
      snap.start(now, Math.random());
      snap.stop(now + 0.04);
    }
  }
  playPlasmaShot() {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const jitter = 0.96 + Math.random() * 0.08;

    // Deep sub-bass plasma discharge punch
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(180 * jitter, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.42);
    const subG = ctx.createGain();
    subG.gain.setValueAtTime(0.001, now);
    subG.gain.linearRampToValueAtTime(0.42, now + 0.012);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.46);

    // Dual detuned ionized plasma scream sweep
    const oscA = ctx.createOscillator();
    oscA.type = "sawtooth";
    oscA.frequency.setValueAtTime(680 * jitter, now);
    oscA.frequency.exponentialRampToValueAtTime(115 * jitter, now + 0.34);
    const oscB = ctx.createOscillator();
    oscB.type = "sawtooth";
    oscB.frequency.setValueAtTime(680 * jitter * 1.015, now);
    oscB.frequency.exponentialRampToValueAtTime(112 * jitter, now + 0.34);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 3.8;
    bp.frequency.setValueAtTime(1600 * jitter, now);
    bp.frequency.exponentialRampToValueAtTime(220, now + 0.36);

    const pg = ctx.createGain();
    pg.gain.setValueAtTime(0.001, now);
    pg.gain.linearRampToValueAtTime(0.24, now + 0.015);
    pg.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    oscA.connect(bp);
    oscB.connect(bp);
    bp.connect(pg);
    pg.connect(this.masterGain);
    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + 0.4);
    oscB.stop(now + 0.4);

    // Crackling ionized plasma discharge tail
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const nf = ctx.createBiquadFilter();
      nf.type = "bandpass";
      nf.Q.value = 1.6;
      nf.frequency.setValueAtTime(2200, now);
      nf.frequency.exponentialRampToValueAtTime(320, now + 0.34);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.22, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      src.connect(nf);
      nf.connect(ng);
      ng.connect(this.masterGain);
      src.start(now, Math.random());
      src.stop(now + 0.38);
    }
  }
  playPlasmaPistolShot() {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const jitter = 0.95 + Math.random() * 0.1;

    // Punchy handheld plasma pulse
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(1180 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(175 * jitter, now + 0.14);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 2.6;
    bp.frequency.setValueAtTime(2100 * jitter, now);
    bp.frequency.exponentialRampToValueAtTime(360, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(bp);
    bp.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);

    // Compact low-end kick
    const thump = ctx.createOscillator();
    thump.type = "sine";
    thump.frequency.setValueAtTime(240 * jitter, now);
    thump.frequency.exponentialRampToValueAtTime(62, now + 0.12);
    const thumpG = ctx.createGain();
    thumpG.gain.setValueAtTime(0.001, now);
    thumpG.gain.linearRampToValueAtTime(0.22, now + 0.006);
    thumpG.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    thump.connect(thumpG);
    thumpG.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.14);
  }
  playWeaponImpact(kind, distKm = 0.2) {
    if (!this.initialized || !this.ctx || !this.masterGain || this.muted || !this.noiseBuffer) return;
    const atten = Math.max(0.06, Math.min(1, 1 / (1 + distKm * 1.4)));
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const isPlasma = kind === "plasma";
    const dur = isPlasma ? 0.55 : 0.28;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(isPlasma ? 980 : 1400, now);
    lp.frequency.exponentialRampToValueAtTime(110, now + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime((isPlasma ? 0.34 : 0.2) * atten, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(now, Math.random());
    src.stop(now + dur + 0.02);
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
