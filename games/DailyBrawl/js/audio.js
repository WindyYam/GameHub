// ===========================================================================
// WEB AUDIO API FUNK-ARCADE SYNTH BGM & PUNCHY SFX
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;

class ArcadeAudio {
  constructor() {
    this.ctx = null;
    this.sfxMuted = false;
    this.bgmMuted = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    this.startBGM();
  }

  startBGM() {
    if (this.bgmTimer || !this.ctx) return;
    const bass = [110, 110, 130.8, 146.8, 110, 164.8, 146.8, 130.8, 98, 98, 110, 130.8, 146.8, 164.8, 146.8, 123.5];
    const lead = [0, 440, 0, 523.2, 587.3, 0, 523.2, 440, 0, 392, 440, 0, 523.2, 587.3, 659.2, 0];
    this.bgmTimer = setInterval(() => {
      if (this.bgmMuted || !this.ctx || S.gameState !== 'playing') return;
      const step = this.bgmStep++ % bass.length;
      this.playTone(bass[step], bass[step] * 0.99, 0.12, 'sawtooth', 0.048, 0, true);
      if (lead[step] > 0) this.playTone(lead[step], lead[step], 0.09, 'square', 0.022, 0, true);
      if (step % 4 === 0) this.playTone(125, 42, 0.09, 'sine', 0.085, 0, true);
      if (step % 4 === 2) this.playNoise(0.06, 2000, 0.045, 'highpass', true);
    }, 155);
  }

  playNoise(duration, freq = 900, vol = 0.25, type = 'bandpass', isBgm = false) {
    if ((isBgm ? this.bgmMuted : this.sfxMuted) || !this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.38));
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter); filter.connect(gain); gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playTone(f0, f1, dur, type = 'square', vol = 0.16, delay = 0, isBgm = false) {
    if ((isBgm ? this.bgmMuted : this.sfxMuted) || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + dur);
  }

  whoosh()   { this.playNoise(0.1, 1600, 0.14); this.playTone(350, 140, 0.08, 'triangle', 0.08); }
  hitLight() { this.playNoise(0.09, 720, 0.28, 'lowpass'); this.playTone(210, 62, 0.1, 'square', 0.18); }
  hitHeavy() { this.playNoise(0.18, 480, 0.42, 'lowpass'); this.playTone(165, 36, 0.18, 'sawtooth', 0.24); this.playTone(540, 130, 0.08, 'square', 0.12); }
  jump()     { this.playTone(190, 480, 0.12, 'triangle', 0.14); }
  special()  { this.playNoise(0.28, 1300, 0.24); this.playTone(220, 880, 0.18, 'sawtooth', 0.16); this.playTone(660, 260, 0.2, 'square', 0.14, 0.12); }
  pickup()   { this.playTone(523, 523, 0.07, 'square', 0.14, 0); this.playTone(659, 659, 0.07, 'square', 0.14, 0.07); this.playTone(784, 1046, 0.15, 'square', 0.15, 0.14); }
  ko()       { this.playNoise(0.24, 340, 0.3, 'lowpass'); this.playTone(240, 52, 0.32, 'sawtooth', 0.22); }
  goChime()   { this.playTone(587, 587, 0.09, 'square', 0.12, 0); this.playTone(880, 880, 0.14, 'square', 0.14, 0.1); }
  alarmRing() {
    for (let i = 0; i < 4; i++) {
      this.playTone(1380, 1460, 0.045, 'square', 0.11, i * 0.075);
      this.playTone(1760, 1680, 0.04, 'triangle', 0.08, i * 0.075 + 0.03);
    }
  }
  doorBreak() {
    this.playNoise(0.28, 360, 0.45, 'lowpass');
    this.playTone(150, 42, 0.24, 'sawtooth', 0.26);
    this.playTone(420, 90, 0.14, 'square', 0.14, 0.03);
  }
  weaponDrop() {
    this.playNoise(0.08, 1200, 0.18, 'bandpass');
    this.playTone(320, 140, 0.08, 'triangle', 0.12);
  }
  elevatorDing() {
    this.playTone(988, 988, 0.18, 'triangle', 0.16, 0);
    this.playTone(1318, 1318, 0.34, 'sine', 0.18, 0.12);
  }
  victory()   { [523, 659, 784, 1046, 784, 1046].forEach((n, i) => this.playTone(n, n * 1.01, i === 5 ? 0.38 : 0.11, 'square', 0.15, i * 0.13)); }
}
const sfx = new ArcadeAudio();

  DB.sfx = sfx;
})(window.DailyBrawl);
