/**
 * Instruments Module - Audio Synthesis
 * Handles audio synthesis and sound effects for the virtual museum
 */

class AudioSynthesizer {
  constructor() {
    this.audioContext = null;
    this.masterVolume = 0.3;
    this.isInitialized = false;
    this.sounds = {};
  }

  init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.isInitialized = true;
      console.log('Audio synthesizer initialized');
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }
  }

  createTone(frequency = 440, duration = 0.5, type = 'sine') {
    if (!this.isInitialized) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.masterVolume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  playHoverSound() {
    this.createTone(800, 0.1, 'sine');
  }

  playClickSound() {
    this.createTone(600, 0.2, 'square');
  }

  playAmbientSound() {
    // Create a subtle ambient tone
    if (!this.isInitialized) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();

    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
    oscillator.type = 'sine';

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, this.audioContext.currentTime);

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.1, this.audioContext.currentTime + 2);

    oscillator.start();
    // Let it play continuously for ambient effect
  }

  setMasterVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }
}

// Initialize audio synthesizer
document.addEventListener('DOMContentLoaded', () => {
  window.audioSynth = new AudioSynthesizer();
  window.audioSynth.init();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AudioSynthesizer;
}