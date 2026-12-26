// Multi-mood synthesized Web Audio engine for Học Viện Thư Cổ (Harry Potter vibe)
// 6 distinct BGM moods:
// - 'hogwarts'    (Stage I): Mystical celesta waltz
// - 'library'     (Stage II): Curious playful harp & woodwind pulse
// - 'training'    (Stage III): Energetic upbeat rhythm with soft drums & bass
// - 'reflect'     (Stage IV): Slow, peaceful ambient pads & gentle chimes
// - 'boss'        (Stage V): Epic orchestral brass, timpani war drums & ostinato
// - 'celebration' (Result): Warm triumphant fanfare & celebratory melody

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmTimer = null;
    this.currentMode = null;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopBgm();
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    } else if (this.currentMode) {
      const mode = this.currentMode;
      this.currentMode = null;
      this.startBgm(mode);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  startBgm(mode = 'hogwarts') {
    // Support legacy numeric stage IDs just in case
    const modeMap = {
      1: 'hogwarts',
      2: 'library',
      3: 'training',
      4: 'reflect',
      5: 'boss',
      6: 'celebration',
    };
    const resolved = modeMap[mode] || mode;

    if (this.currentMode === resolved && this.bgmTimer) return;
    this.currentMode = resolved;
    this.stepIndex = 0;

    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopBgm();

    const configs = {
      // Stage I: Mystical Hogwarts Celesta Waltz
      hogwarts: {
        tempoMs: 420,
        tick: (step) => {
          const melody = [329.63, 440.0, 523.25, 493.88, 440.0, 659.25, 587.33, 493.88, 440.0, 523.25, 493.88, 392.0];
          const bass = [164.81, 146.83, 130.81, 123.47];
          this._playCelesta(melody[step % melody.length], 0.055, 0.9);
          if (step % 3 === 0) {
            this._playPad(bass[Math.floor(step / 3) % bass.length], 0.04, 1.4);
          }
        },
      },

      // Stage II: Curious Library Exploration
      library: {
        tempoMs: 360,
        tick: (step) => {
          const notes = [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63];
          const bass = [146.83, 174.61, 130.81, 196.0];
          this._playPluck(notes[step % notes.length], 0.05, 0.55);
          if (step % 4 === 0) {
            this._playPad(bass[Math.floor(step / 4) % bass.length], 0.038, 1.5);
          }
        },
      },

      // Stage III: Energetic Upbeat Training!
      training: {
        tempoMs: 240,
        tick: (step) => {
          const lead = [392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0];
          const bass = [196.0, 196.0, 220.0, 174.61];
          // Driving kick + hi-hat pulse
          if (step % 2 === 0) this._playDrum(115, 0.09, 0.12);
          if (step % 4 === 2) this._playNoiseTick(0.025, 0.05);
          // Energetic bouncy synth pluck
          if (step % 2 === 0 || step % 4 === 3) {
            this._playPluck(lead[step % lead.length], 0.06, 0.32);
          }
          if (step % 4 === 0) {
            this._playBrass(bass[Math.floor(step / 4) % bass.length], 0.045, 0.45);
          }
        },
      },

      // Stage IV: Slow, Peaceful Reflection
      reflect: {
        tempoMs: 920,
        tick: (step) => {
          const chords = [
            [261.63, 329.63, 392.0], // Cmaj
            [220.0, 261.63, 329.63], // Am
            [174.61, 220.0, 261.63], // Fmaj
            [196.0, 246.94, 293.66], // Gmaj
          ];
          const chime = [523.25, 659.25, 587.33, 493.88];
          const c = chords[Math.floor(step / 2) % chords.length];
          if (step % 2 === 0) {
            c.forEach((f) => this._playPad(f, 0.026, 2.2));
          }
          this._playCelesta(chime[step % chime.length], 0.038, 1.8);
        },
      },

      // Stage V: Epic Orchestral Boss Battle!
      boss: {
        tempoMs: 210,
        tick: (step) => {
          // Dramatic D minor / Phrygian epic ostinato
          const ostinato = [293.66, 293.66, 349.23, 329.63, 293.66, 440.0, 415.3, 349.23];
          const brassRoots = [146.83, 116.54, 130.81, 110.0]; // D2, Bb1, C2, A1
          const highHero = [587.33, 0, 698.46, 0, 659.25, 0, 587.33, 523.25];

          // War timpani drums
          if (step % 4 === 0) this._playDrum(92, 0.14, 0.22);
          if (step % 4 === 2 || step % 8 === 7) this._playDrum(130, 0.09, 0.14);

          // Fast tense strings ostinato
          this._playStrings(ostinato[step % ostinato.length], 0.042, 0.2);

          // Epic brass power chords every bar
          if (step % 8 === 0) {
            const root = brassRoots[Math.floor(step / 8) % brassRoots.length];
            this._playBrass(root, 0.085, 1.35);
            this._playBrass(root * 1.5, 0.055, 1.35); // Fifth harmony
          }

          // Heroic high motif
          const heroNote = highHero[step % highHero.length];
          if (heroNote > 0 && step >= 8) {
            this._playBrass(heroNote, 0.04, 0.35);
          }
        },
      },

      // Stage VI / Result: Celebratory Magical Victory!
      celebration: {
        tempoMs: 420,
        tick: (step) => {
          const joy = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 783.99];
          const bass = [261.63, 196.0, 220.0, 174.61];
          this._playCelesta(joy[step % joy.length], 0.06, 0.85);
          if (step % 4 === 0) {
            const r = bass[Math.floor(step / 4) % bass.length];
            this._playPad(r, 0.04, 1.6);
            this._playPad(r * 1.25, 0.025, 1.6);
          }
        },
      },
    };

    const active = configs[resolved] || configs.hogwarts;
    this.bgmTimer = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      active.tick(this.stepIndex);
      this.stepIndex += 1;
    }, active.tempoMs);
  }

  _playCelesta(freq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    overtone.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.22, now);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  _playPluck(freq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  _playPad(freq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  _playBrass(freq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, now);
    filter.frequency.linearRampToValueAtTime(1100, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(450, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  _playStrings(freq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  _playDrum(startFreq, volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  _playNoiseTick(volume, duration) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1600, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCardFlip() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.09);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playPoints() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      setTimeout(() => {
        if (!this.muted) this._playCelesta(f, 0.075, 0.45);
      }, i * 65);
    });
  }

  playAttack() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.22);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
    setTimeout(() => this.playPoints(), 110);
  }

  playStep() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this._playDrum(145, 0.05, 0.07);
  }

  playHurt() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.28);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  // Cast & speak a Harry Potter spell aloud using Web Speech API + wand shimmer SFX
  speakSpell(spellText) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (ctx) {
      // Magical wand swish + crystalline sparkle
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(spellText);
        utter.lang = 'en-GB';
        utter.rate = 1.02;
        utter.pitch = 1.08;
        utter.volume = 0.95;
        const voices = window.speechSynthesis.getVoices();
        const british =
          voices.find((v) => v.lang === 'en-GB') ||
          voices.find((v) => v.lang && v.lang.startsWith('en'));
        if (british) utter.voice = british;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore speech synthesis errors on restricted devices
      }
    }
  }

  // Grand Celebratory Fanfare for revealing the Wizard Card & Victory!
  playVictory() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const fanfare = [
      { f: 523.25, t: 0, d: 0.22 },
      { f: 659.25, t: 130, d: 0.22 },
      { f: 783.99, t: 260, d: 0.25 },
      { f: 1046.5, t: 420, d: 0.95 },
    ];
    fanfare.forEach((n) => {
      setTimeout(() => {
        if (this.muted) return;
        this._playBrass(n.f / 2, 0.07, n.d + 0.2);
        this._playCelesta(n.f, 0.085, n.d + 0.45);
      }, n.t);
    });
  }
}

export const soundEngine = new SoundEngine();
