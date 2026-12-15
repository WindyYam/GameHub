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

  // ---- Master bus: soft compressor + short echo for warmth ----
  getBus() {
    if (this.bus) return this.bus;
    const c = this.ctx;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.2;
    const master = c.createGain(); master.gain.value = 0.9;
    comp.connect(master); master.connect(c.destination);
    const echo = c.createDelay(1.0); echo.delayTime.value = 0.28;
    const fb = c.createGain(); fb.gain.value = 0.28;
    const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 2600;
    const ew = c.createGain(); ew.gain.value = 0.22;
    echo.connect(ef); ef.connect(fb); fb.connect(echo); ef.connect(ew); ew.connect(comp);
    this.bus = comp; this.echo = echo;
    return comp;
  }

  // Which track plays for the current stage
  currentTrack() {
    if (S.currentScene === 'bossRoom') return 'boss';
    if (S.currentScene === 'office') return (S.currentWave >= 3 && S.waveActive) ? 'boss' : 'office';
    if (S.currentScene === 'officeEntrance') return 'office';
    if (S.currentScene === 'grandElevator') return 'skyLift';
    if (S.currentScene === 'towerHall') return (S.towerWave >= 2 && S.towerWaveActive) ? 'boss' : 'lobby';
    if (S.currentScene === 'cityPlaza') return 'street';
    if (S.currentScene === 'train') return (S.trainWave >= 6 && S.trainWaveActive) ? 'boss' : 'street';
    if (S.currentScene === 'street') return 'street';
    if (S.currentScene === 'lobby') return 'lobby';
    return 'apartment';
  }

  // Schedule a single synth note at an exact audio time
  note(t, midi, dur, type, vol, opts = {}) {
    const c = this.ctx;
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = c.createOscillator();
    osc.type = type; osc.frequency.setValueAtTime(f, t);
    if (opts.detune) osc.detune.value = opts.detune;
    const flt = c.createBiquadFilter();
    flt.type = 'lowpass';
    const fc = opts.cutoff || 2400;
    flt.frequency.setValueAtTime(fc * (opts.env || 1), t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(120, fc * 0.4), t + dur);
    const g = c.createGain();
    const atk = opts.atk || 0.008;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(flt); flt.connect(g); g.connect(this.getBus());
    if (opts.echo) g.connect(this.echo);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  kick(t, v = 0.55) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g); g.connect(this.getBus()); o.start(t); o.stop(t + 0.25);
  }

  noiseHit(t, dur, freq, type, vol) {
    const c = this.ctx, n = Math.floor(c.sampleRate * dur);
    const b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.3));
    const s = c.createBufferSource(); s.buffer = b;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.getBus()); s.start(t);
  }

  // Track definitions: 16 steps per bar, 4-bar chord loop, 8-bar lead (A phrase + B phrase)
  getTracks() {
    if (this._tracks) return this._tracks;
    const N = null;
    this._tracks = {
      // Sleepy-morning funk: warm e-piano, slap bass, light groove
      apartment: {
        bpm: 104, swing: 0.08, root: 57,
        chords: [[0, 3, 7, 10], [-4, 0, 3, 7], [3, 7, 10, 14], [-2, 2, 5, 9]], // Am7 Fmaj7 Cmaj9 G6 (relative to root with offsets)
        chordRoots: [0, -4, 3, -2],
        bass: [0, N, 0, 12, N, 0, N, 7, 0, N, 12, N, 7, N, 5, N],
        kick: '1..0..1...1.0...', snare: '....1.......1..1', hat: '1.1.1.1.1.1.1.1.', openhat: '..............1.',
        lead: [
          [12, N, N, 15, N, 14, 12, N, N, 10, N, 12, N, N, N, N,
           12, N, 15, N, 17, N, 15, 14, N, N, 12, N, N, N, N, N,
           15, N, N, 17, N, 19, N, 17, N, 15, N, 14, N, 12, N, N,
           14, N, 12, N, 10, N, 7, N, 10, N, 12, N, N, N, N, N]
        ],
        leadType: 'triangle', leadVol: 0.07, padType: 'sine', padVol: 0.04, chompType: 'triangle'
      },
      // Smooth lobby jazz-funk: jazzy 9th chords, vibes lead, laid-back swing
      lobby: {
        bpm: 92, swing: 0.2, root: 62,
        chords: [[0, 3, 7, 10, 14], [-5, -1, 2, 5, 9], [-2, 2, 5, 9, 12], [-7, -3, 0, 4, 7]], // Dm9 G13 C^9 A7
        chordRoots: [0, -5, -2, -7],
        bass: [0, N, N, 0, N, 7, N, 12, 0, N, N, 5, N, 7, 10, N],
        kick: '1.....1...1.....', snare: '....1.......1...', hat: '1.1.1.1.1.1.1.1.', openhat: '......1.......1.',
        lead: [
          [N, N, 14, N, 17, N, 21, N, 19, N, 17, N, 14, N, N, N,
           N, N, 12, N, 16, N, 19, N, 17, N, 16, N, 12, N, N, N,
           N, N, 14, N, 17, N, 19, N, 21, N, 24, N, 21, N, 19, N,
           17, N, 16, N, 14, N, 12, N, 14, N, N, N, N, N, N, N]
        ],
        leadType: 'sine', leadVol: 0.09, padType: 'triangle', padVol: 0.035, chompType: 'sine'
      },
      // City Street arcade funk-rock: upbeat strutting bass & bright brassy lead
      street: {
        bpm: 116, swing: 0.06, root: 55,
        chords: [[0, 3, 7, 10], [-2, 2, 5, 9], [-4, 0, 3, 7], [-5, -1, 2, 7]], // Gm7 F6 Eb^7 D7sus
        chordRoots: [0, -2, -4, -5],
        bass: [0, N, 0, 12, N, 7, 10, N, 0, N, 7, N, 12, 10, 7, N],
        kick: '1..0..1...1.0.1.', snare: '....1.......1...', hat: '1.1.1.1.1.1.1.1.', openhat: '..1.......1...1.',
        lead: [
          [19, N, 22, N, 24, 22, 19, N, 17, N, 19, N, 14, N, N, N,
           19, N, 22, N, 26, N, 24, N, 22, N, 19, N, 17, N, N, N,
           24, N, 24, 22, 19, N, 22, N, 17, N, 19, N, 15, N, 14, N,
           12, N, 14, N, 15, N, 17, N, 19, N, N, N, N, N, N, N]
        ],
        leadType: 'triangle', leadVol: 0.075, padType: 'triangle', padVol: 0.038, chompType: 'sawtooth'
      },
      // Corporate crunch: driving minor 8ths, punchy synth stabs
      office: {
        bpm: 126, swing: 0, root: 52,
        chords: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]], // Em C G D-ish via offsets (i VI VII v)
        chordRoots: [0, -4, -2, -5],
        bass: [0, 0, 12, 0, 0, 0, 12, 0, 0, 0, 12, 0, 7, 0, 5, 3],
        kick: '1..01..01..01.0.', snare: '....1.......1...', hat: '1.1.1.1.1.1.1.11', openhat: '..1...1...1...1.',
        lead: [
          [24, N, 24, N, 27, N, 26, N, 24, N, N, N, 22, N, 24, N,
           24, N, 24, N, 27, N, 29, N, 27, N, N, N, 26, N, N, N,
           31, N, 31, N, 29, N, 27, N, 26, N, 24, N, 22, N, N, N,
           24, N, 26, N, 27, N, 29, N, 31, N, N, N, 34, N, N, N]
        ],
        leadType: 'square', leadVol: 0.04, padType: 'sawtooth', padVol: 0.022, chompType: 'sawtooth'
      },
      // Sky-Lift: high-energy 136 BPM rising synth arpeggio
      skyLift: {
        bpm: 136, swing: 0, root: 57,
        chords: [[0, 4, 7, 11], [2, 5, 9, 12], [4, 7, 11, 14], [7, 11, 14, 17]],
        chordRoots: [0, 2, 4, 7],
        bass: [0, 12, 0, 12, 7, 12, 0, 12, 0, 12, 7, 12, 10, 12, 7, 5],
        kick: '1..01..01..01.1.', snare: '....1.......1...', hat: '1111111111111111', openhat: '..1...1...1...1.',
        lead: [
          [12, 16, 19, 24, 19, 16, 12, 16, 14, 17, 21, 26, 21, 17, 14, 17,
           16, 19, 23, 28, 23, 19, 16, 19, 19, 23, 26, 31, 26, 23, 19, 23,
           24, 28, 31, 36, 31, 28, 24, 28, 26, 29, 33, 38, 33, 29, 26, 29,
           28, 31, 35, 40, 35, 31, 28, 31, 36, N, 36, N, 31, N, 24, N]
        ],
        leadType: 'triangle', leadVol: 0.055, padType: 'sine', padVol: 0.028, chompType: 'sawtooth'
      },
      // Boss: fast, dark, relentless arpeggios + heavy kick
      boss: {
        bpm: 144, swing: 0, root: 45,
        chords: [[0, 3, 7], [1, 4, 8], [-2, 2, 5], [-4, 0, 3]],
        chordRoots: [0, 1, -2, -4],
        bass: [0, 0, 0, 12, 0, 0, 12, 0, 0, 0, 0, 12, 0, 13, 12, 0],
        kick: '1.01.01.1.01.0.1', snare: '....1..1....1.1.', hat: '1111111111111111', openhat: '..1...1...1...1.',
        lead: [
          [24, 27, 31, 36, 31, 27, 24, 27, 25, 28, 32, 37, 32, 28, 25, 28,
           22, 26, 29, 34, 29, 26, 22, 26, 20, 24, 27, 32, 27, 24, 20, 24,
           24, 27, 31, 36, 39, 36, 31, 27, 25, 28, 32, 37, 40, 37, 32, 28,
           22, 26, 29, 34, 38, 34, 29, 26, 24, 27, 31, 36, 31, 27, 24, N]
        ],
        leadType: 'sawtooth', leadVol: 0.035, padType: 'sawtooth', padVol: 0.02, chompType: 'square'
      }
    };
    return this._tracks;
  }

  scheduleStep(tr, step, t, secPerStep) {
    const bar = Math.floor(step / 16) % 4, s16 = step % 16;
    const cr = tr.chordRoots[bar];
    const root = tr.root;
    // Drums
    if (tr.kick[s16] === '1') this.kick(t);
    if (tr.snare[s16] === '1') { this.noiseHit(t, 0.14, 1800, 'bandpass', 0.22); this.note(t, 54, 0.1, 'triangle', 0.1, { cutoff: 1500 }); }
    if (tr.hat[s16] === '1') this.noiseHit(t, 0.04, 7000, 'highpass', s16 % 4 === 0 ? 0.075 : 0.045);
    if (tr.openhat[s16] === '1') this.noiseHit(t, 0.16, 6000, 'highpass', 0.05);
    // Bass
    const b = tr.bass[s16];
    if (b !== null) this.note(t, root - 12 + cr + b, secPerStep * 1.7, tr.chompType, 0.2, { cutoff: 900, env: 2.6 });
    // Pad / chord stabs on beats
    if (s16 === 0 || s16 === 6 || s16 === 10) {
      const dur = s16 === 0 ? secPerStep * 6 : secPerStep * 3;
      tr.chords[bar].forEach((iv) => this.note(t, root + iv, dur, tr.padType, tr.padVol, { cutoff: 1800, atk: 0.02, detune: 4 }));
    }
    // Lead melody (8-bar form: second pass an octave-up echo)
    const phrase = tr.lead[0];
    const li = step % phrase.length;
    const lm = phrase[li];
    if (lm !== null && lm !== undefined) {
      this.note(t, root + lm, secPerStep * 1.8, tr.leadType, tr.leadVol, { cutoff: 3200, echo: true, atk: 0.012 });
    }
  }

  startBGM() {
    if (this.bgmTimer || !this.ctx) return;
    this.getBus();
    this.nextTime = 0; this.bgmStep = 0; this.curTrack = null;
    this.bgmTimer = setInterval(() => {
      if (!this.ctx) return;
      if (this.bgmMuted || S.gameState !== 'playing') { this.nextTime = 0; return; }
      const name = this.currentTrack();
      if (name !== this.curTrack) { this.curTrack = name; this.bgmStep = 0; this.nextTime = 0; }
      const tr = this.getTracks()[name];
      const spStep = 60 / tr.bpm / 4;
      const now = this.ctx.currentTime;
      if (this.nextTime < now) this.nextTime = now + 0.06;
      while (this.nextTime < now + 0.35) {
        const s16 = this.bgmStep % 16;
        const swingOff = (s16 % 2 === 1) ? tr.swing * spStep : 0;
        this.scheduleStep(tr, this.bgmStep, this.nextTime + swingOff, spStep);
        this.nextTime += spStep;
        this.bgmStep++;
      }
    }, 90);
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
  siren() {
    this.playTone(680, 960, 0.14, 'triangle', 0.11, 0);
    this.playTone(960, 620, 0.16, 'triangle', 0.11, 0.14);
  }
  carHorn() {
    this.playTone(392, 386, 0.11, 'sawtooth', 0.09, 0);
    this.playTone(494, 488, 0.11, 'sawtooth', 0.08, 0);
    this.playTone(392, 386, 0.16, 'sawtooth', 0.09, 0.16);
    this.playTone(494, 488, 0.16, 'sawtooth', 0.08, 0.16);
  }
  explosion() {
    this.playNoise(0.55, 340, 0.55, 'lowpass');
    this.playNoise(0.32, 900, 0.35, 'bandpass');
    this.playTone(140, 28, 0.45, 'sawtooth', 0.32, 0);
    this.playTone(95, 24, 0.52, 'sine', 0.34, 0.02);
  }
  geyser() {
    this.playNoise(0.42, 1100, 0.32, 'bandpass');
    this.playTone(180, 620, 0.28, 'sine', 0.16, 0);
    this.playTone(320, 880, 0.22, 'triangle', 0.12, 0.08);
  }
  laserZap() {
    this.playNoise(0.16, 2400, 0.22, 'highpass');
    this.playTone(1400, 180, 0.20, 'sawtooth', 0.18, 0);
    this.playTone(880, 120, 0.18, 'square', 0.12, 0.04);
  }
  bellDing() {
    this.playTone(1568, 1560, 0.36, 'triangle', 0.18, 0);
    this.playTone(2349, 2340, 0.28, 'sine', 0.14, 0);
  }
  vendingPop() {
    this.playNoise(0.08, 950, 0.22, 'bandpass');
    this.playTone(260, 110, 0.08, 'square', 0.15, 0);
    this.playTone(620, 1180, 0.14, 'triangle', 0.14, 0.07);
  }
  chairSpin() {
    this.playNoise(0.22, 1500, 0.18, 'bandpass');
    this.playTone(240, 420, 0.11, 'triangle', 0.12, 0);
    this.playTone(420, 220, 0.12, 'triangle', 0.10, 0.10);
  }
  zeroG() {
    this.playTone(220, 960, 0.35, 'sine', 0.16, 0);
    this.playTone(330, 1320, 0.35, 'triangle', 0.12, 0.06);
  }
  cashRegister() {
    this.playTone(988, 988, 0.08, 'square', 0.14, 0);
    this.playTone(1318, 1318, 0.28, 'triangle', 0.18, 0.08);
    this.playTone(2093, 2093, 0.36, 'sine', 0.15, 0.12);
  }
  boing() {
    this.playTone(150, 560, 0.14, 'sine', 0.18, 0);
    this.playTone(560, 290, 0.14, 'triangle', 0.14, 0.12);
    this.playTone(290, 440, 0.14, 'sine', 0.10, 0.22);
  }
  partyHorn() {
    this.playTone(392, 523, 0.12, 'sawtooth', 0.13, 0);
    this.playTone(523, 659, 0.14, 'square', 0.14, 0.09);
    this.playTone(784, 784, 0.24, 'sawtooth', 0.14, 0.18);
  }
  victory()   { [523, 659, 784, 1046, 784, 1046].forEach((n, i) => this.playTone(n, n * 1.01, i === 5 ? 0.38 : 0.11, 'square', 0.15, i * 0.13)); }
}
const sfx = new ArcadeAudio();

  DB.sfx = sfx;
})(window.DailyBrawl);
