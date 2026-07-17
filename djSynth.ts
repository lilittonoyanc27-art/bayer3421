/**
 * Web Audio API Synth Engine for the DJ Theme.
 * Generates an upbeat, light, 100% instrumental electronic track
 * and responsive DJ sound effects dynamically in the browser.
 */

class DJSynthEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private isPlaying: boolean = false;
  private schedulerTimerId: any = null;
  private bpm: number = 115;
  private currentBeat: number = 0;
  private nextBeatTime: number = 0;
  private beatDuration: number = 60 / 115 / 2; // Eighth notes
  private scheduleAheadTime: number = 0.1;
  private gainNode: GainNode | null = null;

  // Track parts toggles to simulate DJ mixing as user progresses!
  private isKickEnabled: boolean = true;
  private isHatEnabled: boolean = true;
  private isSnareEnabled: boolean = false;
  private isSynthEnabled: boolean = true;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.15; // Moderate volume for instrumental background
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (!mute) {
      this.initContext();
      if (!this.isPlaying) {
        this.startLoop();
      }
    } else {
      this.stopLoop();
    }
  }

  public toggleMute(): boolean {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public setIntensity(level: number) {
    // As player gains levels or stars, the DJ beat fills out!
    this.isSnareEnabled = level >= 2;
    this.isHatEnabled = level >= 1;
    this.isSynthEnabled = level >= 3 || level === 0; // level 0 is preview/warmup
    this.bpm = 115 + Math.min(level * 3, 15);
    this.beatDuration = 60 / this.bpm / 2;
  }

  private startLoop() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.currentBeat = 0;
    this.nextBeatTime = this.ctx!.currentTime;
    this.scheduler();
  }

  private stopLoop() {
    this.isPlaying = false;
    if (this.schedulerTimerId) {
      clearTimeout(this.schedulerTimerId);
      this.schedulerTimerId = null;
    }
  }

  private scheduler = () => {
    if (!this.isPlaying || !this.ctx) return;
    while (this.nextBeatTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.scheduleBeat(this.currentBeat, this.nextBeatTime);
      this.nextBeatTime += this.beatDuration;
      this.currentBeat = (this.currentBeat + 1) % 16; // 16-step loop
    }
    this.schedulerTimerId = setTimeout(this.scheduler, 25);
  };

  private scheduleBeat(beat: number, time: number) {
    if (!this.ctx || !this.gainNode) return;

    // 1. Kick Drum on beats 0, 4, 8, 12 (4/4 rhythm)
    if (this.isKickEnabled && beat % 4 === 0) {
      this.playKick(time);
    }

    // 2. Snare on 4 and 12
    if (this.isSnareEnabled && (beat === 4 || beat === 12)) {
      this.playSnare(time);
    }

    // 3. Hi-Hat on offbeats (2, 6, 10, 14) and sometimes others
    if (this.isHatEnabled) {
      if (beat % 2 === 1) {
        this.playHihat(time, 0.03); // Softer hat on off-beats
      } else if (beat % 4 === 2) {
        this.playHihat(time, 0.06); // Accent hat
      }
    }

    // 4. Synth Melody notes on a loop (House-chord vibes)
    if (this.isSynthEnabled && beat % 2 === 0) {
      const melody = [
        130.81, 130.81, 155.56, 155.56,
        196.00, 196.00, 174.61, 174.61,
        146.83, 146.83, 164.81, 164.81,
        220.00, 196.00, 174.61, 130.81
      ];
      const freq = melody[beat];
      // Play rhythmic bass/synth note
      this.playSynthNote(freq, time, this.beatDuration * 0.8);
    }
  }

  private playKick(time: number) {
    if (!this.ctx || !this.gainNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.frequency.setValueAtTime(120, time);
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.18);

    gain.gain.setValueAtTime(0.5, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);

    osc.start(time);
    osc.stop(time + 0.19);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.gainNode) return;

    // Synthesize white-noise-like sound using high frequency sine/triangle modulated rapidly
    const osc = this.ctx.createOscillator();
    const noiseGain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, time);
    osc.frequency.exponentialRampToValueAtTime(80, time + 0.15);

    noiseGain.connect(this.gainNode);
    osc.connect(noiseGain);

    noiseGain.gain.setValueAtTime(0.25, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    osc.start(time);
    osc.stop(time + 0.16);

    // Add high frequency snap
    const noiseOsc = this.ctx.createOscillator();
    const noiseOscGain = this.ctx.createGain();
    noiseOsc.type = "sawtooth";
    noiseOsc.frequency.setValueAtTime(1200, time);
    noiseOsc.frequency.exponentialRampToValueAtTime(400, time + 0.08);

    noiseOsc.connect(noiseOscGain);
    noiseOscGain.connect(this.gainNode);

    noiseOscGain.gain.setValueAtTime(0.12, time);
    noiseOscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.08);

    noiseOsc.start(time);
    noiseOsc.stop(time + 0.09);
  }

  private playHihat(time: number, vol: number) {
    if (!this.ctx || !this.gainNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(10000, time);

    const bpf = this.ctx.createBiquadFilter();
    bpf.type = "highpass";
    bpf.frequency.value = 7000;

    osc.connect(bpf);
    bpf.connect(gain);
    gain.connect(this.gainNode);

    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

    osc.start(time);
    osc.stop(time + 0.06);
  }

  private playSynthNote(freq: number, time: number, duration: number) {
    if (!this.ctx || !this.gainNode) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = "triangle";
    // Slightly detuned for a wider sound
    osc2.frequency.setValueAtTime(freq * 1.005, time);

    // Apply lowpass filter for a warm house bass vibe
    const lpf = this.ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.setValueAtTime(350, time);
    lpf.frequency.exponentialRampToValueAtTime(700, time + 0.05);
    lpf.frequency.exponentialRampToValueAtTime(250, time + duration);

    osc1.connect(lpf);
    osc2.connect(lpf);
    lpf.connect(gain);
    gain.connect(this.gainNode);

    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  // --- SOUND EFFECTS (Sfx) ---

  public playCorrect() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    // Sweet major arpeggio
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
    osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  public playIncorrect() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, now); // A3
    osc.frequency.linearRampToValueAtTime(110, now + 0.25); // Slur down to A2

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 300;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  public playLevelUp() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const duration = 0.8;

    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Ascending C Major
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = "triangle";
      osc.frequency.value = freq;

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      const noteTime = now + idx * 0.08;
      gain.gain.setValueAtTime(0.12, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.3);

      osc.start(noteTime);
      osc.stop(noteTime + 0.35);
    });
  }

  public playGameOver() {
    this.initContext();
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.linearRampToValueAtTime(50, now + 0.6);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 250;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

    osc.start(now);
    osc.stop(now + 0.75);
  }

  // Speak spanish text using Web Speech synthesis with natural Spain voice (es-ES)
  public speakSpanish(text: string) {
    if (!window.speechSynthesis) return;

    // Cancel any active utterance
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";

    // Try to find a Spain voice
    const voices = window.speechSynthesis.getVoices();
    const esVoice = voices.find(v => v.lang.startsWith("es-ES") || v.lang.startsWith("es_ES")) ||
                    voices.find(v => v.lang.startsWith("es"));
    if (esVoice) {
      utterance.voice = esVoice;
    }

    utterance.rate = 0.85; // slightly slower for educational clarity
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}

export const djSynth = new DJSynthEngine();
