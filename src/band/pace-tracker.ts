import type { Motion } from './band';

/** A watch tells its speed about once a second. After this long without a word, it tells of no running. */
const SILENT_MS = 10_000;
/** While the signal is away nothing is known, so the last speed holds, but for no longer than this. */
const HOLD_MS = 30_000;
/** Metres a second. Nobody runs faster, so a higher speed is a broken message. */
const MOST_SPEED = 12.5;
/** Energy to run or walk: about 1 kcal for each kilogram and kilometre. */
const KCAL_PER_KG_KM = 1;

/** Takes speed and step rate as a watch gives them, and adds up the distance and the steps. */
export class PaceTracker implements Motion {
  private last = { at: 0, speed: 0, cadence: 0 };
  /** Up to the last message. */
  private walked = 0;
  private stepped = 0;
  /** The signal went away since the last message. */
  private away = false;

  add(at: number, speed: number, cadence: number): void {
    if (speed > MOST_SPEED) return;
    this.walked = this.metres(at);
    this.stepped = this.steps(at);
    this.last = { at, speed, cadence };
    this.away = false;
  }

  signalLost(at: number): void {
    // A watch that had already gone silent does not set the runner going again.
    if (at - this.last.at < SILENT_MS) this.away = true;
  }

  /** Nothing is known until the next message, so the speed goes on holding. */
  signalBack(): void {}

  speed(now: number): number {
    return now - this.last.at < this.holds() ? this.last.speed : 0;
  }

  stepRate(now: number): number {
    return now - this.last.at < this.holds() ? this.last.cadence : 0;
  }

  /** Always what the speed adds up to, so that a held speed is not taken back later. */
  metres(now: number): number {
    return this.walked + this.last.speed * this.ran(now);
  }

  steps(now: number): number {
    return this.stepped + (this.last.cadence / 60) * this.ran(now);
  }

  kcal(now: number, weightKg: number): number {
    return (this.metres(now) / 1000) * weightKg * KCAL_PER_KG_KM;
  }

  private holds(): number {
    return this.away ? HOLD_MS : SILENT_MS;
  }

  /** Seconds at the last speed. */
  private ran(now: number): number {
    return Math.min(Math.max(now - this.last.at, 0), this.holds()) / 1000;
  }
}
