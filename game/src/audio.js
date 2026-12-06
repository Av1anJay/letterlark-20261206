// Synthesized WebAudio blips: no audio files needed.
export class Sfx {
  constructor() { this.ctx = null; }
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  tone(freq, dur = 0.12, type = 'sine', gain = 0.08, when = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur);
  }
  pick() { this.ensure(); this.tone(520, 0.06, 'triangle', 0.05); }
  good(streak) { this.ensure(); const base = 440 + Math.min(streak, 8) * 40; this.tone(base, 0.1, 'sine', 0.09); this.tone(base * 1.5, 0.14, 'sine', 0.07, 0.06); }
  bad() { this.ensure(); this.tone(160, 0.18, 'sawtooth', 0.05); }
  win() { this.ensure(); [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.16, 'triangle', 0.09, i * 0.09)); }
  tick() { this.ensure(); this.tone(880, 0.05, 'square', 0.03); }
}
