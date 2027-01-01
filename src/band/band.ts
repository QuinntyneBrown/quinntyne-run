import { SpeedFromSteps } from './speed-from-steps';

/** What the band says right now. Speeds are in metres a second. */
export interface BandReading {
  speed: number;
  /** Steps a minute. */
  cadence: number;
  heartRate: number | null;
  /** The band's own running totals. */
  steps: number;
  calories: number;
  battery: number | null;
}

/**
 * A smart band. A band reports a step count, heart rate and a few extras; the racer's speed is
 * always derived here, from the steps. A real band only has to call the `got…` methods.
 */
export abstract class Band {
  abstract readonly name: string;
  abstract readonly simulated: boolean;
  connected = false;

  private readonly speed = new SpeedFromSteps();
  private readonly listeners = new Set<() => void>();
  private heartRate: number | null = null;
  private steps = 0;
  private calories = 0;
  private battery: number | null = null;

  abstract connect(): Promise<void>;
  abstract disconnect(): void;

  read(now = performance.now()): BandReading {
    const cadence = this.connected ? this.speed.cadence(now) : 0;
    return {
      cadence,
      speed: this.speed.speedFor(cadence),
      heartRate: this.connected ? this.heartRate : null,
      steps: this.steps,
      calories: this.calories,
      battery: this.battery,
    };
  }

  /** Calls back after each message from the band. Returns a function that stops it. */
  onMessage(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  protected gotTotals(steps: number, calories: number, at = performance.now()): void {
    this.steps = steps;
    this.calories = calories;
    this.speed.add(at, steps);
  }

  protected gotHeartRate(bpm: number): void {
    if (bpm >= 30 && bpm <= 240) this.heartRate = bpm;
  }

  protected gotBattery(percent: number): void {
    this.battery = percent;
  }

  protected announce(): void {
    for (const listener of this.listeners) listener();
  }
}
