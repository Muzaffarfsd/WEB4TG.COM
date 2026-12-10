'use client';

// Procedural studio foley & airy glass chime synthesizer (Web Audio API — zero audio file downloads)

class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private ambientGain: GainNode | null = null;
  private ambientOscs: OscillatorNode[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      const ctx = this.ensureContext();
      if (ctx) {
        this.startAmbient(ctx);
        this.playGlassChime(1.0);
      }
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  private startAmbient(ctx: AudioContext) {
    this.stopAmbient();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(640, ctx.currentTime);

    master.connect(filter);
    filter.connect(ctx.destination);

    // Warm airy major-9 glass pad chord (C4, G4, D5)
    const freqs = [261.63, 392.0, 587.33];
    this.ambientOscs = freqs.map((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(i === 0 ? 0.5 : 0.2, ctx.currentTime);
      osc.connect(g);
      g.connect(master);
      osc.start();
      return osc;
    });
    this.ambientGain = master;
  }

  private stopAmbient() {
    if (this.ambientGain && this.ctx) {
      try {
        this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
      } catch {}
    }
    const oscs = this.ambientOscs;
    this.ambientOscs = [];
    setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {}
      });
    }, 380);
  }

  /** Crystalline glass harmonic clink when spawning physics stickers */
  public playGlassChime(pitchScale = 1) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [880, 1046.5, 1174.66, 1318.5, 1567.98];
    const base = notes[Math.floor(Math.random() * notes.length)] * pitchScale;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(base * 2.756, now); // blown glass modal ratio

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.5);
    overtone.stop(now + 0.5);
  }

  /** Tactile Swiss mechanical micro-tick on hover / theme / toggle */
  public playTick(high = false) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(high ? 1420 : 960, now);
    osc.frequency.exponentialRampToValueAtTime(high ? 520 : 320, now + 0.03);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** Thermal receipt micro-print burst when toggling configurator modules */
  public playReceiptPrint() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.028;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(680 + i * 160, t);
      gain.gain.setValueAtTime(0.015, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.025);
    }
  }
}

export const soundEngine = new StudioSoundEngine();
