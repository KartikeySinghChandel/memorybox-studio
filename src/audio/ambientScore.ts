/**
 * Delicate Web Audio API ambient soundtrack + landing chime
 * Inspired by Maison MG's warm string score, synthesized cleanly
 * with zero external audio dependencies so it works instantly anywhere.
 */
class AmbientScoreEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscNodes: OscillatorNode[] = [];
  private lfoNodes: OscillatorNode[] = [];
  private chordTimer: number | null = null;
  private isPlaying = false;
  private volume = 0.28;
  private chordIndex = 0;

  // Warm romantic major 9 / suspended voicings (Hz)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [146.83, 220.0, 261.63, 329.63, 440.0], // Dm9
    [196.0, 246.94, 293.66, 392.0, 493.88], // G6
    [130.81, 196.0, 246.94, 293.66, 392.0], // Cmaj9
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public playLandingChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    // Gentle harp-like warm arpeggio on enter
    const notes = [329.63, 392.0, 493.88, 659.25];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now + i * 0.14);

      gain.gain.setValueAtTime(0.0001, now + i * 0.14);
      gain.gain.linearRampToValueAtTime(0.06, now + i * 0.14 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 2.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 2.6);
    });
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 2.2);

    this.playChord(this.chords[this.chordIndex]);
    this.chordTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      this.playChord(this.chords[this.chordIndex]);
    }, 6400);

    return true;
  }

  private playChord(freqs: number[]): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const dur = 7.4;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscDetune = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      oscDetune.type = 'sine';
      oscDetune.frequency.setValueAtTime(freq * 1.003, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 0 ? 320 : 620, now);
      filter.frequency.exponentialRampToValueAtTime(idx === 0 ? 460 : 980, now + dur * 0.45);
      filter.frequency.exponentialRampToValueAtTime(idx === 0 ? 300 : 520, now + dur);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.18 + idx * 0.04, now);
      lfoGain.gain.setValueAtTime(1.2, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      const peak = idx === 0 ? 0.14 : 0.045;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 2.4);
      gain.gain.setValueAtTime(peak * 0.85, now + dur - 2.6);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      oscDetune.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now);
      oscDetune.start(now);
      lfo.start(now);

      osc.stop(now + dur + 0.1);
      oscDetune.stop(now + dur + 0.1);
      lfo.stop(now + dur + 0.1);

      this.oscNodes.push(osc, oscDetune);
      this.lfoNodes.push(lfo);
    });
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }
    this.isPlaying = false;
    if (this.chordTimer !== null) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 1.0);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.ctx && this.masterGain && this.isPlaying) {
      this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.25);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientScore = new AmbientScoreEngine();
