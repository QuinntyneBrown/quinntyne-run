import { StepTracker, type Stride } from './step-tracker';

/** What the band says right now. Speed is in metres a second. */
export interface BandReading {
  speed: number;
  /** Distance of every step since the band was connected. */
  metres: number;
  /** Steps a minute. */
  cadence: number;
  heartRate: number | null;
  /** The band's own running totals. */
  steps: number;
  calories: number;
  battery: number | null;
}

/** `reconnecting` is a lost signal that the band is trying to get back by itself. */
export type BandState = 'off' | 'connecting' | 'connected' | 'reconnecting' | 'failed';
export type ConnectResult = 'connected' | 'cancelled' | 'noAnswer';

const HEART_STALE_MS = 30_000;

/**
 * A smart band. A band reports a step count, heart rate and a few extras; the racer's speed is
 * always derived here, from the steps.
 */
export abstract class Band {
  abstract readonly name: string;
  abstract readonly simulated: boolean;
  /** Set during a race: a lost band is then looked for until the race is left. */
  racing = false;

  private now: BandState = 'off';
  private tracker = new StepTracker();
  private readonly listeners = new Set<() => void>();
  private pulse = { bpm: 0, at: Number.NEGATIVE_INFINITY };
  private steps = 0;
  private calories = 0;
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

  get connected(): boolean {
    return this.now === 'connected';
  }

  read(now = performance.now()): BandReading {
    return {
      speed: this.tracker.speed(now),
      metres: this.tracker.metres,
      cadence: this.tracker.stepRate(now),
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
    this.tracker.signalLost(performance.now());
  }

  protected signalBack(): void {
    this.tracker.signalBack(performance.now());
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
