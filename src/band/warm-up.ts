import type { BandReading } from './band';

/** The racer must have run this long without a stop, so that one stray step does not start the race. */
const STEADY_MS = 3000;
/** After this long at a steady speed, a pulse that does not come no longer holds up the race. */
const NO_HEART_MS = 15_000;

/** Before the countdown: whether speed and heart rate are coming in, so that the runner does not stand still at GO. */
export class WarmUp {
  private movingAt: number | null = null;
  speed = false;
  heart = false;
  /** Speed is there, and the pulse is taking too long. */
  heartIsLate = false;

  get ready(): boolean {
    return this.speed && this.heart;
  }

  check({ speed, heartRate }: Pick<BandReading, 'speed' | 'heartRate'>, connected: boolean, now: number): void {
    if (connected && speed > 0) this.movingAt ??= now;
    else this.movingAt = null;
    const moving = this.movingAt === null ? 0 : now - this.movingAt;
    this.speed = moving >= STEADY_MS;
    this.heart = connected && heartRate !== null;
    this.heartIsLate = !this.heart && moving >= NO_HEART_MS;
  }
}
