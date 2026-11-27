/**
 * Minimal Workspace Web Audio Haptics
 *
 * Calibrated for calm, precision developer workspaces (GitHub Primer Dark/Light).
 * Features matte tactile taps, soft damped transitions, dynamic limiting,
 * and automatic audio unlock on early page interaction.
 */

class WorkspaceAudioEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  public enabled: boolean = true;
  private lastHoverTime: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('alipmirzaei_audio_enabled');
        if (saved !== null) {
          this.enabled = saved === 'true';
        }
      } catch {
        // LocalStorage fallback
      }

      const unlock = () => {
        this.initContext();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      };

      const earlyEvents = [
        'mousemove',
        'pointermove',
        'scroll',
        'focus',
        'click',
        'pointerdown',
        'keydown',
        'touchstart',
      ];
      earlyEvents.forEach((evt) => {
        window.addEventListener(evt, unlock, { capture: true, passive: true });
      });

      if (document.readyState === 'complete' || document.readyState === 'interactive') {
        unlock();
      } else {
        window.addEventListener('DOMContentLoaded', unlock, { once: true });
      }
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-22, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(10, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.002, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.1, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.75, this.ctx.currentTime);

        this.compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
    try {
      localStorage.setItem('alipmirzaei_audio_enabled', String(val));
    } catch {
      // Ignored
    }
    if (val) {
      this.playToggle(true);
    }
  }

  /**
   * Whisper-quiet matte micro-haptic hover tick (low-mid sine, 70ms rate limit)
   */
  public playHover() {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverTime < 70) return;
    this.lastHoverTime = nowMs;

    try {
      this.initContext();
      if (!this.ctx || !this.compressor || this.ctx.state === 'suspended') return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(850, now);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.012);

      gain.gain.setValueAtTime(0.005, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + 0.012);
    } catch {
      // Ignore
    }
  }

  /**
   * Crisp matte tactile tap for buttons and links
   */
  public playClick() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;

      // Soft damped transient
      const oscTap = this.ctx.createOscillator();
      const gainTap = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);

      oscTap.type = 'sine';
      oscTap.frequency.setValueAtTime(640, now);
      oscTap.frequency.exponentialRampToValueAtTime(280, now + 0.016);

      gainTap.gain.setValueAtTime(0.014, now);
      gainTap.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

      oscTap.connect(filter);
      filter.connect(gainTap);
      gainTap.connect(this.compressor);

      oscTap.start(now);
      oscTap.stop(now + 0.016);

      // Warm matte thock body
      const oscBody = this.ctx.createOscillator();
      const gainBody = this.ctx.createGain();

      oscBody.type = 'sine';
      oscBody.frequency.setValueAtTime(220, now);
      oscBody.frequency.exponentialRampToValueAtTime(95, now + 0.02);

      gainBody.gain.setValueAtTime(0.02, now);
      gainBody.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

      oscBody.connect(gainBody);
      gainBody.connect(this.compressor);

      oscBody.start(now);
      oscBody.stop(now + 0.02);
    } catch {
      // Ignore
    }
  }

  /**
   * Calm two-tone interval for filters, stack rows, and inspector panels
   */
  public playSelect() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.045); // E5

      gain.gain.setValueAtTime(0.015, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Ignore
    }
  }

  /**
   * Subtle matte keystroke for search palette & form inputs
   */
  public playKeypress() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(360 + (Math.random() * 40 - 20), now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.011);

      gain.gain.setValueAtTime(0.008, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.011);

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + 0.011);
    } catch {
      // Ignore
    }
  }

  /**
   * Calm harmonic confirmation for verified message delivery
   */
  public playSuccess() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      [523.25, 783.99].forEach((freq, idx) => {
        if (!this.ctx || !this.compressor) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = now + idx * 0.055;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.02, startTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

        osc.connect(gain);
        gain.connect(this.compressor);

        osc.start(startTime);
        osc.stop(startTime + 0.16);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Subtle crisp confirmation tick for clipboard copy
   */
  public playCopy() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(987.77, now + 0.03);

      gain.gain.setValueAtTime(0.016, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + 0.032);
    } catch {
      // Ignore
    }
  }

  /**
   * Gentle bi-tonal switch for theme and audio toggles
   */
  public playToggle(isOn: boolean = true) {
    if (!this.enabled && !isOn) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      if (isOn) {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(587.33, now + 0.022);
      } else {
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(440, now + 0.022);
      }

      gain.gain.setValueAtTime(0.016, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + 0.052);
    } catch {
      // Ignore
    }
  }

  /**
   * Subdued low-frequency double thud for errors
   */
  public playError() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      [0, 0.048].forEach((delay) => {
        if (!this.ctx || !this.compressor) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = now + delay;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, startTime);
        osc.frequency.exponentialRampToValueAtTime(75, startTime + 0.03);

        gain.gain.setValueAtTime(0.018, startTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.03);

        osc.connect(gain);
        gain.connect(this.compressor);

        osc.start(startTime);
        osc.stop(startTime + 0.03);
      });
    } catch {
      // Ignore
    }
  }
}

export const uiAudio = new WorkspaceAudioEngine();
