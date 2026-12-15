/**
 * 100% Procedural Web Audio API Wind & Meadow Soundscape Synthesizer.
 * Generates layered hillside breeze, grass rustle, gust swells, and soft harp-like
 * Impressionist pentatonic chimes when collecting sunlit petals in Play mode.
 */
export class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private grassFilter: BiquadFilterNode | null = null;
  private grassGain: GainNode | null = null;
  private enabled = false;
  private initialized = false;

  // Debussy / Impressionist whole-tone & Lydian bell notes (Hz)
  private readonly chimeNotes = [523.25, 587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
  private noteIndex = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.initialized) {
      this.init();
    }
    this.enabled = !this.enabled;
    if (this.ctx && this.masterGain) {
      if (this.enabled && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.42 : 0.0001, now, 0.14);
    }
    return this.enabled;
  }

  public setEnabled(state: boolean): void {
    if (state === this.enabled) return;
    this.toggle();
  }

  private init(): void {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      this.masterGain = master;

      // Create seamless 4-second pink-ish noise buffer
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }

      // Layer 1: Deep open-air hillside wind whistle (resonant bandpass)
      const windSource = ctx.createBufferSource();
      windSource.buffer = noiseBuffer;
      windSource.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 320;
      windFilter.Q.value = 2.4;

      const windGain = ctx.createGain();
      windGain.gain.value = 0.18;

      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSource.start();

      this.windFilter = windFilter;
      this.windGain = windGain;

      // Layer 2: High-frequency sunlit meadow grass rustle
      const grassSource = ctx.createBufferSource();
      grassSource.buffer = noiseBuffer;
      grassSource.loop = true;

      const grassFilter = ctx.createBiquadFilter();
      grassFilter.type = 'highpass';
      grassFilter.frequency.value = 1850;
      grassFilter.Q.value = 0.7;

      const grassGain = ctx.createGain();
      grassGain.gain.value = 0.06;

      grassSource.connect(grassFilter);
      grassFilter.connect(grassGain);
      grassGain.connect(master);
      grassSource.start();

      this.grassFilter = grassFilter;
      this.grassGain = grassGain;

      this.initialized = true;
    } catch {
      // Audio unavailable in restricted sandbox
    }
  }

  /**
   * Modulates wind timbre and grass rustle continuously from live wind engine telemetry.
   */
  public updateWind(speedMs: number, gustIntensity: number): void {
    if (!this.enabled || !this.ctx || !this.windFilter || !this.windGain || !this.grassFilter || !this.grassGain) {
      return;
    }

    const now = this.ctx.currentTime;
    const norm = Math.min(1, speedMs / 18);

    const targetWindFreq = 210 + norm * 540 + gustIntensity * 280;
    const targetWindGain = 0.08 + norm * 0.36 + gustIntensity * 0.2;
    const targetGrassFreq = 2200 - norm * 650;
    const targetGrassGain = 0.02 + norm * 0.15 + gustIntensity * 0.12;

    this.windFilter.frequency.setTargetAtTime(targetWindFreq, now, 0.12);
    this.windGain.gain.setTargetAtTime(targetWindGain, now, 0.12);
    this.grassFilter.frequency.setTargetAtTime(targetGrassFreq, now, 0.15);
    this.grassGain.gain.setTargetAtTime(targetGrassGain, now, 0.12);
  }

  /**
   * Plays a delicate Impressionist bell/harp chime when capturing a sunlit breeze petal.
   */
  public playPetalChime(streak = 1): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const freq = this.chimeNotes[(this.noteIndex + Math.min(streak, 6)) % this.chimeNotes.length];
    this.noteIndex = (this.noteIndex + 1) % this.chimeNotes.length;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.12, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.0);
    harmonic.stop(now + 1.0);
  }

  /**
   * Plays a soft fabric whoosh when triggering a manual wind gust.
   */
  public playGustSwell(): void {
    if (!this.enabled || !this.ctx || !this.windFilter || !this.windGain) return;
    const now = this.ctx.currentTime;
    this.windFilter.frequency.cancelScheduledValues(now);
    this.windFilter.frequency.setTargetAtTime(760, now, 0.08);
    this.windFilter.frequency.setTargetAtTime(340, now + 0.35, 0.45);
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.initialized = false;
    this.enabled = false;
  }
}
