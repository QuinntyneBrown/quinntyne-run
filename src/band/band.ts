import { StepTracker, type Stride } from './step-tracker';

/** What the band or the watch says right now. Speed is in metres a second. */
export interface BandReading {
  speed: number;
  /** Distance since it was connected. */
  metres: number;
  /** Steps a minute. */
  cadence: number;
  heartRate: number | null;
  /** Running totals: the band's own for today, or a watch's since it was connected. */
  steps: number;
  calories: number;
  battery: number | null;
}

/** `reconnecting` is a lost signal that the band is trying to get back by itself. */
export type BandState = 'off' | 'connecting' | 'connected' | 'reconnecting' | 'failed';
/** `noSpeed` is a device that answers, but does not tell how fast the racer runs. */
export type ConnectResult = 'connected' | 'cancelled' | 'noAnswer' | 'noSpeed';

/** Where the racer's speed comes from: the steps that a band counts, or the speed that a watch tells. */
export interface Motion {
  /** Metres a second. */
  speed(now: number): number;
  metres(now: number): number;
  /** Steps a minute. */
  stepRate(now: number): number;
  signalLost(at: number): void;
  signalBack(at: number): void;
}

const HEART_STALE_MS = 30_000;

/**
 * What the racer wears: a smart band, or a watch in its place. A band reports a step count, heart rate and a few
 * extras, and the racer's speed is derived here, from the steps. A watch brings its own `Motion`.
 */
export abstract class Band {
  abstract readonly name: string;
  abstract readonly simulated: boolean;
  /** What to call it on screen. */
  abstract readonly kind: 'band' | 'watch';
  /** Set during a race: a lost band is then looked for until the race is left. */
  racing = false;

  private now: BandState = 'off';
  protected tracker = new StepTracker();
  private readonly listeners = new Set<() => void>();
  private pulse = { bpm: 0, at: Number.NEGATIVE_INFINITY };
  protected steps = 0;
  protected calories = 0;
  private battery: number | null = null;

  /** Call it from the racer's own press: the browser may ask them to choose the band. */
  abstract connect(): Promise<ConnectResult>;
  abstract disconnect(): void;

  get state(): BandState {
    return this.now;
  }

  /** The length of the wearer's steps. */
  set stride(stride: Stride) {
    this.tracker.stride = stride;
  }

  protected get motion(): Motion {
    return this.tracker;
  }

  get connected(): boolean {
    return this.now === 'connected';
  }

  read(now = performance.now()): BandReading {
    return {
      speed: this.motion.speed(now),
      metres: this.motion.metres(now),
      cadence: this.motion.stepRate(now),
      heartRate: this.connected && now - this.pulse.at <= HEART_STALE_MS ? this.pulse.bpm : null,
      steps: this.steps,
      calories: this.calories,
      battery: this.battery,
    };
  }

  /** Calls back once a second while in use, and when the state changes. Returns a function that stops it. */
  onMessage(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  protected become(state: BandState): void {
    this.now = state;
    this.announce();
  }

  /** Forgets everything the last wearer did. */
  protected reset(): void {
    this.tracker = new StepTracker(this.tracker.stride);
    this.pulse = { bpm: 0, at: Number.NEGATIVE_INFINITY };
    this.steps = this.calories = 0;
    this.battery = null;
  }

  /** The signal dropped. The runner keeps their pace for a while, since nobody knows that they stopped. */
  protected signalLost(): void {
    this.motion.signalLost(performance.now());
  }

  protected signalBack(): void {
    this.motion.signalBack(performance.now());
  }

  protected gotTotals(steps: number, calories: number, at = performance.now()): void {
    this.steps = steps;
    this.calories = calories;
    this.tracker.add(at, steps);
  }

  protected gotHeartRate(bpm: number): void {
    this.pulse = { bpm, at: performance.now() };
  }

  protected gotBattery(percent: number | null): void {
    this.battery = percent;
  }

  protected announce(): void {
    for (const listener of this.listeners) listener();
  }
}
