/**
 * FOUR DAYS — Procedural Web Audio Soundscape Engine
 *
 * Generates gentle indie acoustic-marimba/pad background music, subtle scene
 * ambience (morning breeze, classroom murmur hush, washroom water drip, dusk
 * crickets shimmer), and warm tactile UI sound effects.
 * Zero external audio files to break or fail to load!
 */

const MOOD_CHORDS = {
  title: [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0],  // G6
  ],
  morning: [
    [293.66, 369.99, 440.0, 554.37], // Dmaj7
    [246.94, 293.66, 369.99, 440.0], // Bm7
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [220.0, 277.18, 329.63, 440.0],  // A
  ],
  day: [
    [261.63, 329.63, 392.0, 440.0],  // C6
    [196.0, 246.94, 293.66, 392.0],  // G
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 349.23], // F
  ],
  cool: [
    [220.0, 261.63, 329.63],         // Am (sparse)
    [174.61, 220.0, 261.63],         // F (quiet)
    [196.0, 246.94, 293.66],         // G
    [220.0, 261.63, 329.63],         // Am
  ],
  dusk: [
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
    [146.83, 185.0, 220.0, 293.66],  // D
  ],
  ending: [
    [261.63, 329.63, 392.0, 523.25], // Cmaj
    [174.61, 220.0, 261.63, 392.0],  // Fadd9
    [220.0, 261.63, 329.63, 493.88], // Am9
    [196.0, 246.94, 293.66, 440.0],  // G9
  ],
};

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.mood = 'title';
    this.chordIndex = 0;
    this.musicTimer = null;
    this.ambienceTimer = null;
    this.musicVolume = 0.42;
    this.sfxVolume = 0.62;
    this.musicMuted = false;
    this.sfxMuted = false;
    this.started = false;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  applyVolumes() {
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.setTargetAtTime(this.musicMuted ? 0 : this.musicVolume * 0.24, now, 0.14);
    this.sfxGain.gain.setTargetAtTime(this.sfxMuted ? 0 : this.sfxVolume * 0.32, now, 0.08);
  }

  configure({ musicVolume, sfxVolume, musicMuted, sfxMuted }) {
    if (typeof musicVolume === 'number') this.musicVolume = musicVolume;
    if (typeof sfxVolume === 'number') this.sfxVolume = sfxVolume;
    if (typeof musicMuted === 'boolean') this.musicMuted = musicMuted;
    if (typeof sfxMuted === 'boolean') this.sfxMuted = sfxMuted;
    this.applyVolumes();
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx || this.started) return;
    this.started = true;
    this.scheduleNextChord();
    this.scheduleAmbience();
  }

  setMood(mood = 'morning') {
    if (!MOOD_CHORDS[mood]) mood = 'morning';
    if (this.mood === mood) return;
    this.mood = mood;
    this.chordIndex = 0;
  }

  scheduleNextChord() {
    if (this.musicTimer) clearTimeout(this.musicTimer);
    if (!this.ctx) return;

    const chords = MOOD_CHORDS[this.mood] || MOOD_CHORDS.morning;
    const chord = chords[this.chordIndex % chords.length];
    this.chordIndex += 1;

    const now = this.ctx.currentTime;
    const isSparse = this.mood === 'cool';
    const chordDuration = isSparse ? 5.6 : 4.2;

    if (!this.musicMuted && this.musicVolume > 0.01) {
      // Soft warm electric-piano pad chord
      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(idx === 0 ? freq / 2 : freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(isSparse ? 580 : 980, now);

        const stagger = idx * 0.14;
        const peak = (isSparse ? 0.16 : 0.22) / (idx === 0 ? 1 : 1.35);
        env.gain.setValueAtTime(0.0001, now + stagger);
        env.gain.exponentialRampToValueAtTime(peak, now + stagger + 0.45);
        env.gain.exponentialRampToValueAtTime(0.0001, now + chordDuration);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.musicGain);

        osc.start(now + stagger);
        osc.stop(now + chordDuration + 0.2);
      });

      // Two four-bar phrases. The second answers the first in a lower register.
      const phrases = [
        [[0,1],[1,2],[2.5,3],[4,2],[6,1]],
        [[0,0],[2,1],[3,2],[5,1]],
        [[0,1],[1.5,2],[3,3],[4.5,2],[6,1]],
        [[0,2],[2,1],[4,0]],
        [[0,1],[2,2],[3,1],[4,0],[6,2]],
        [[0,2],[1.5,1],[3,0],[5,1]],
        [[0,0],[2,1],[3.5,2],[5,3],[6,2]],
        [[0,1],[2,0],[4,1]]
      ];
      const bar = (this.chordIndex - 1) % phrases.length;
      const beat = (chordDuration - 0.35) / 8;
      const notes = isSparse ? [[1,1],[5,0]] : phrases[bar];
      for (const [offset, degree] of notes) {
        const at = now + offset * beat;
        const pitch = chord[degree] * (bar < 4 && !isSparse ? 2 : 1);
        const strength = (offset === 0 ? 0.15 : 0.105) * (isSparse ? 0.56 : 1);
        // Rounded felt-piano attack, short overtone and a quiet delayed reflection.
        for (const [ratio, level, length, delay] of [[1,1,2.4,0],[2,0.16,0.62,0],[1,0.14,1.8,beat*0.75]]) {
          const key = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const start = at + delay;
          key.frequency.value = pitch * ratio;
          gain.gain.setValueAtTime(0.0001,start);
          gain.gain.linearRampToValueAtTime(strength * level,start+0.028);
          gain.gain.exponentialRampToValueAtTime(0.0001,start+length);
          key.connect(gain);
          gain.connect(this.musicGain);
          key.start(start);
          key.stop(start+length+0.02);
        }
      }
    }

    this.musicTimer = setTimeout(() => this.scheduleNextChord(), (chordDuration - 0.35) * 1000);
  }

  scheduleAmbience() {
    if (this.ambienceTimer) clearTimeout(this.ambienceTimer);
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    if (!this.sfxMuted && this.sfxVolume > 0.02) {
      if (this.mood === 'cool') {
        // Subtle water drop in the quiet washroom
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1180, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.09);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.09, now + 0.01);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (this.mood === 'dusk') {
        // Faint soft evening cricket shimmer
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(4200, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.015, now + 0.08);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (this.mood === 'morning' || this.mood === 'title') {
        // Soft distant bird chirp harmonic
        if (Math.random() > 0.45) {
          const osc = this.ctx.createOscillator();
          const env = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(2150, now);
          osc.frequency.exponentialRampToValueAtTime(2680, now + 0.07);
          osc.frequency.exponentialRampToValueAtTime(2380, now + 0.15);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.028, now + 0.03);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
          osc.connect(env);
          env.connect(this.sfxGain);
          osc.start(now);
          osc.stop(now + 0.22);
        }
      }
    }

    const delay = this.mood === 'cool' ? 3200 + Math.random() * 1800 : 3800 + Math.random() * 2800;
    this.ambienceTimer = setTimeout(() => this.scheduleAmbience(), delay);
  }

  /* Tactile UI & Story SFX */
  playTone({ freq = 520, endFreq = null, duration = 0.14, type = 'sine', vol = 0.35 }) {
    const ctx = this.ensureContext();
    if (!ctx || this.sfxMuted || this.sfxVolume <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playClick() {
    this.playTone({ freq: 560, endFreq: 690, duration: 0.08, type: 'triangle', vol: 0.25 });
  }

  playInspect() {
    this.playTone({ freq: 587.33, endFreq: 880, duration: 0.18, type: 'sine', vol: 0.28 });
    setTimeout(() => this.playTone({ freq: 880, duration: 0.22, type: 'triangle', vol: 0.18 }), 70);
  }

  playChoice() {
    this.playTone({ freq: 440, endFreq: 554.37, duration: 0.14, type: 'triangle', vol: 0.26 });
    setTimeout(() => this.playTone({ freq: 659.25, duration: 0.24, type: 'sine', vol: 0.22 }), 75);
  }

  playTransition() {
    this.playTone({ freq: 293.66, endFreq: 440, duration: 0.42, type: 'sine', vol: 0.2 });
  }

  playCoin() {
    this.playTone({ freq: 987.77, duration: 0.12, type: 'sine', vol: 0.22 });
    setTimeout(() => this.playTone({ freq: 1318.51, duration: 0.28, type: 'sine', vol: 0.24 }), 80);
  }

  playBell() {
    this.playTone({ freq: 784, duration: 0.7, type: 'triangle', vol: 0.22 });
    this.playTone({ freq: 1568, duration: 0.45, type: 'sine', vol: 0.1 });
  }

  stopAll() {
    if (this.musicTimer) clearTimeout(this.musicTimer);
    if (this.ambienceTimer) clearTimeout(this.ambienceTimer);
    this.musicTimer = null;
    this.ambienceTimer = null;
    this.started = false;
  }
}

export const audioEngine = new AudioEngine();
