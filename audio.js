// audio.js - Implements premium low-latency Web Audio API Toddler Synthesizer Engine

class ToddlerSynthEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientOsc = null;
    this.ambientGain = null;
    this.ambientChimeTimer = null;
    this.muted = false;
    this.activeVacuum = null;
    this.voiceActiveNotes = 0;
    this.maxActiveNotes = 12; // Polyphony ceiling to prevent clipping and CPU overload

    // Rhythmic major pentatonic frequencies for beautiful musical key-smash harmonics
    this.xylophoneScale = [
      261.63, // C4
      293.66, // D4
      329.63, // E4
      392.00, // G4
      440.00, // A4
      523.25, // C5
      587.33, // D5
      659.25, // E5
      783.99, // G5
      880.00, // A5
      1046.50, // C6
      1174.66, // D6
      1318.51  // E6
    ];
  }

  init() {
    if (this.ctx) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Master volume limiter/compressor
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-20, this.ctx.currentTime);
    compressor.knee.setValueAtTime(30, this.ctx.currentTime);
    compressor.ratio.setValueAtTime(12, this.ctx.currentTime);
    compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
    compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.6, this.ctx.currentTime);

    compressor.connect(this.ctx.destination);
    this.masterGain.connect(compressor);

    // Warmth filter (low-pass to eliminate harsh high-end squeaks, keeping sounds soft and child-friendly)
    this.warmFilter = this.ctx.createBiquadFilter();
    this.warmFilter.type = 'lowpass';
    this.warmFilter.frequency.setValueAtTime(4500, this.ctx.currentTime);
    this.warmFilter.connect(this.masterGain);

    // Dedicated ambient synth channel
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.ambientGain.connect(this.masterGain);

    this.startAmbientLoop('underwater');
  }

  // Pentatonic dynamic note trigger
  playXylophone(index) {
    if (!this.ctx || this.muted || this.voiceActiveNotes >= this.maxActiveNotes) return;
    this.voiceActiveNotes++;

    const now = this.ctx.currentTime;
    const freq = this.xylophoneScale[index % this.xylophoneScale.length];
    
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    // Toddler toy xylophones are clean triangles
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Envelope: Quick strike, rapid sweet decay, ringing release
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.8, now + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.2, now + 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(gainNode);
    gainNode.connect(this.warmFilter);

    osc.start(now);
    osc.stop(now + 1.3);

    setTimeout(() => {
      this.voiceActiveNotes = Math.max(0, this.voiceActiveNotes - 1);
    }, 1300);
  }

  // Cartoon bubble pops for spacebar or general chaos
  playBubblePop() {
    if (!this.ctx || this.muted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, now);
    // Instant sweep upwards triggers pop feel
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.06);

    gainNode.gain.setValueAtTime(0.7, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gainNode);
    gainNode.connect(this.warmFilter);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  // Slide whistles for vertical movements
  playSlideWhistle() {
    if (!this.ctx || this.muted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, now);
    // Smooth wavy slide upwards
    osc.frequency.linearRampToValueAtTime(800, now + 0.35);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gainNode);
    gainNode.connect(this.warmFilter);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  // Cosmic laser sweep for shift / custom triggers
  playLaserSweep() {
    if (!this.ctx || this.muted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.4);

    gainNode.gain.setValueAtTime(0.5, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    osc.connect(gainNode);
    gainNode.connect(this.warmFilter);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  // Bass kicks or drums for rhythmic synchronization
  playDrumHit(isSnare = false) {
    if (!this.ctx || this.muted) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    if (!isSnare) {
      // Kick drum
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

      gainNode.gain.setValueAtTime(0.9, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gainNode);
      gainNode.connect(this.warmFilter);
      osc.start(now);
      osc.stop(now + 0.16);
    } else {
      // Snare drum using noise sweep
      const bufferSize = this.ctx.sampleRate * 0.2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;

      const snareFilter = this.ctx.createBiquadFilter();
      snareFilter.type = 'highpass';
      snareFilter.frequency.setValueAtTime(1000, now);

      gainNode.gain.setValueAtTime(0.6, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      noiseSource.connect(snareFilter);
      snareFilter.connect(gainNode);
      gainNode.connect(this.masterGain);

      noiseSource.start(now);
      noiseSource.stop(now + 0.2);
    }
  }

  // Fireworks white-noise synthesis with warm filter sweep
  playFireworksBoom() {
    if (!this.ctx || this.muted) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 1.0;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = buffer;

    const fireworkFilter = this.ctx.createBiquadFilter();
    fireworkFilter.type = 'lowpass';
    fireworkFilter.frequency.setValueAtTime(1000, now);
    fireworkFilter.frequency.exponentialRampToValueAtTime(30, now + 0.45);

    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(0.9, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.95);

    noiseSource.connect(fireworkFilter);
    fireworkFilter.connect(gainNode);
    gainNode.connect(this.masterGain);

    noiseSource.start(now);
    noiseSource.stop(now + 1.0);
  }

  // Deep vacuum hum sound for Backspace/Delete vortex
  startVacuumHum() {
    if (!this.ctx || this.muted || this.activeVacuum) return;

    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(65, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(130, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(160, now);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);

    this.activeVacuum = {
      osc1,
      osc2,
      gainNode,
      stop: () => {
        const stopTime = this.ctx.currentTime;
        gainNode.gain.cancelScheduledValues(stopTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, stopTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, stopTime + 0.15);
        setTimeout(() => {
          try { osc1.stop(); osc2.stop(); } catch(e) {}
        }, 200);
      }
    };
  }

  stopVacuumHum() {
    if (this.activeVacuum) {
      this.activeVacuum.stop();
      this.activeVacuum = null;
    }
  }

  // Ambient chime backing track loop
  startAmbientLoop(theme) {
    if (!this.ctx) return;
    this.stopAmbientLoop();

    const now = this.ctx.currentTime;
    
    // Ambient breathing pad oscillator - kept silent (gain 0) to avoid continuous hum
    this.ambientOsc = this.ctx.createOscillator();
    this.ambientOsc.type = 'sine';

    let baseFreq = 164.81; // E3
    this.ambientOsc.frequency.setValueAtTime(baseFreq, now);

    // Keep low hum gain completely at 0
    this.ambientGain.gain.setValueAtTime(0, now);
    
    this.ambientOsc.connect(this.ambientGain);
    this.ambientOsc.start(now);

    // Peaceful lullaby scale: C major -> F major -> G major twinkle arpeggios
    const lullabyScale = [
      261.63, 329.63, 392.00, 523.25, // C Major chord notes
      349.23, 440.00, 523.25, 698.46, // F Major chord notes
      392.00, 493.88, 587.33, 783.99, // G Major chord notes
      523.25, 392.00, 329.63, 261.63  // Resolution arpeggio
    ];
    let noteIndex = 0;

    // Set up a dynamic lullaby chime arpeggiator to play beautiful peaceful music-box notes
    const playLullabyMelody = () => {
      if (this.muted || !this.ctx) return;
      const chimeNow = this.ctx.currentTime;
      
      const chimeOsc = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();

      // Triangle osc for soft, warm, child-friendly music box chimes
      chimeOsc.type = 'triangle';
      
      const freq = lullabyScale[noteIndex % lullabyScale.length];
      noteIndex++;

      chimeOsc.frequency.setValueAtTime(freq, chimeNow);

      // Soft envelope: slow gentle attack, long soothing decay
      chimeGain.gain.setValueAtTime(0, chimeNow);
      chimeGain.gain.linearRampToValueAtTime(0.06, chimeNow + 0.3); // Warm attack
      chimeGain.gain.exponentialRampToValueAtTime(0.001, chimeNow + 2.5);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(this.warmFilter);

      chimeOsc.start(chimeNow);
      chimeOsc.stop(chimeNow + 2.6);

      // Calm toddler rhythm (1.8 seconds per note arpeggiation)
      this.ambientChimeTimer = setTimeout(playLullabyMelody, 1800);
    };

    this.ambientChimeTimer = setTimeout(playLullabyMelody, 1000);
  }

  stopAmbientLoop() {
    if (this.ambientOsc) {
      const now = this.ctx ? this.ctx.currentTime : 0;
      if (this.ambientGain) {
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
        this.ambientGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      }
      const oscToStop = this.ambientOsc;
      setTimeout(() => {
        try { oscToStop.stop(); } catch(e) {}
      }, 300);
      this.ambientOsc = null;
    }
    if (this.ambientChimeTimer) {
      clearTimeout(this.ambientChimeTimer);
      this.ambientChimeTimer = null;
    }
  }

  playCompanionHappy() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    
    osc.connect(gain);
    gain.connect(this.warmFilter);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playCompanionSleep() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    
    osc.connect(gain);
    gain.connect(this.warmFilter);
    osc.start(now);
    osc.stop(now + 1.3);
  }

  playRiserEffect() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.linearRampToValueAtTime(800, now + 0.8);
    
    const riserFilter = this.ctx.createBiquadFilter();
    riserFilter.type = 'lowpass';
    riserFilter.frequency.setValueAtTime(800, now);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
    
    osc.connect(riserFilter);
    riserFilter.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + 0.85);
  }

  setVolume(volume) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.05);
    }
  }
}

// Global hook
window.Sound = new ToddlerSynthEngine();
