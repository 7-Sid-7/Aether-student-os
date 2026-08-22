// Ambient Sound Synthesizer using Web Audio API (Zero external assets required)

export type AmbientSoundType = 'none' | 'rain' | 'whitenoise' | 'cafe' | 'binaural_40hz' | 'binaural_theta';

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private currentType: AmbientSoundType = 'none';
  private masterGain: GainNode | null = null;
  private activeNodes: (AudioNode | number)[] = [];
  private isPlaying: boolean = false;

  private initContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(volume: number): void {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, volume));
      this.masterGain.gain.setValueAtTime(clamped * 0.4, this.ctx.currentTime);
    }
  }

  public stop(): void {
    this.cleanupNodes();
    this.currentType = 'none';
    this.isPlaying = false;
  }

  private cleanupNodes(): void {
    this.activeNodes.forEach((node) => {
      try {
        if (typeof node === 'number') {
          clearInterval(node);
        } else if ('stop' in node && typeof (node as any).stop === 'function') {
          (node as any).stop();
          node.disconnect();
        } else {
          node.disconnect();
        }
      } catch (e) {
        // ignore disconnect errors
      }
    });
    this.activeNodes = [];
  }

  public play(type: AmbientSoundType, volume: number = 0.5): void {
    if (type === 'none') {
      this.stop();
      return;
    }

    const ctx = this.initContext();
    this.cleanupNodes();
    this.currentType = type;
    this.isPlaying = true;

    // Master Gain
    this.masterGain = ctx.createGain();
    this.setVolume(volume);
    this.masterGain.connect(ctx.destination);
    this.activeNodes.push(this.masterGain);

    switch (type) {
      case 'rain':
        this.synthesizeRain(ctx, this.masterGain);
        break;
      case 'whitenoise':
        this.synthesizeWhiteNoise(ctx, this.masterGain);
        break;
      case 'binaural_40hz':
        this.synthesizeBinaural(ctx, this.masterGain, 220, 260); // 40Hz difference for Gamma focus
        break;
      case 'binaural_theta':
        this.synthesizeBinaural(ctx, this.masterGain, 200, 206); // 6Hz difference for Theta calm
        break;
      case 'cafe':
        this.synthesizeCafe(ctx, this.masterGain);
        break;
      default:
        break;
    }
  }

  private synthesizeWhiteNoise(ctx: AudioContext, destination: GainNode): void {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    // Lowpass filter for smooth pink/brownish warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1200;

    noise.connect(filter);
    filter.connect(destination);
    noise.start();

    this.activeNodes.push(noise, filter);
  }

  private synthesizeRain(ctx: AudioContext, destination: GainNode): void {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      left[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = left[i];
      right[i] = (Math.random() * 2 - 1) * 0.1 + left[i] * 0.9;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 800;
    filter.Q.value = 0.8;

    noise.connect(filter);
    filter.connect(destination);
    noise.start();

    this.activeNodes.push(noise, filter);
  }

  private synthesizeBinaural(ctx: AudioContext, destination: GainNode, freqLeft: number, freqRight: number): void {
    const merger = ctx.createChannelMerger(2);

    const oscL = ctx.createOscillator();
    oscL.type = 'sine';
    oscL.frequency.value = freqLeft;

    const oscR = ctx.createOscillator();
    oscR.type = 'sine';
    oscR.frequency.value = freqRight;

    oscL.connect(merger, 0, 0); // Left channel
    oscR.connect(merger, 0, 1); // Right channel

    merger.connect(destination);
    oscL.start();
    oscR.start();

    this.activeNodes.push(oscL, oscR, merger);
  }

  private synthesizeCafe(ctx: AudioContext, destination: GainNode): void {
    // Layer 1: Warm ambient noise
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 450;

    noise.connect(filter);
    filter.connect(destination);
    noise.start();

    this.activeNodes.push(noise, filter);
  }

  public getStatus() {
    return {
      isPlaying: this.isPlaying,
      currentType: this.currentType,
    };
  }
}

export const ambientAudio = new AmbientAudioEngine();
