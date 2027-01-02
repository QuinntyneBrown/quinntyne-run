import type { Motion } from './band';

/** The length of one step, in centimetres. It is longer when running. */
export interface Stride {
  walkCm: number;
  runCm: number;
}

/** Telo Run's default, for a runner of 175 cm. */
export const DEFAULT_STRIDE: Stride = { walkCm: 75, runCm: 105 };
export const DEFAULT_HEIGHT_CM = 175;

/** Steps are as long as the runner is tall, in proportion. Without a height, the default. */
export function strideFor(heightCm: number | null): Stride {
  const scale = (heightCm ?? DEFAULT_HEIGHT_CM) / DEFAULT_HEIGHT_CM;
  return { walkCm: DEFAULT_STRIDE.walkCm * scale, runCm: DEFAULT_STRIDE.runCm * scale };
}

/** The length of a step at this many steps a minute, in metres. */
export const stepMetres = (cadence: number, { walkCm, runCm }: Stride): number =>
  (cadence >= RUNNING_STEPS ? runCm : walkCm) / 100;

interface Sample {
  at: number;
  steps: number;
}

/** From this many steps a minute, a step is a running one. */
const RUNNING_STEPS = 140;
/** A band reports every few seconds, and not evenly, so a shorter look would jump about. */
const LOOK_BACK_MS = 20_000;
const STILL_AFTER_MS = 12_000;
/** While the signal is away nothing is known, so the last pace holds, but for no longer than this. */
const HOLD_MS = 30_000;
/** What the first steps after standing are taken as, in steps a millisecond: 115 a minute. */
const FIRST_STEPS = 115 / 60_000;
/** No legs take more: 5 steps a second, with room for a late report. */
const MOST_STEPS = 5 / 1000;
const LATE_MS = 4000;

/** Turns the running step count of a band into speed and distance. Both are estimates: a band measures no distance. */
export class StepTracker implements Motion {
  private walked = 0;
  private samples: Sample[] = [];
  private movedAt = Number.NEGATIVE_INFINITY;
  /** Since when the signal is away, or null. */
  private awayAt: number | null = null;
  /** How long it was away since the last step, in gaps that are over. */
  private away = 0;

  constructor(public stride: Stride = DEFAULT_STRIDE) {}

  /** The signal is gone. Silence from now on is not the runner standing still. */
  signalLost(at: number): void {
    this.awayAt ??= at;
  }

  signalBack(at: number): void {
    if (this.awayAt !== null) this.away += at - this.awayAt;
    this.awayAt = null;
  }

  /** The band's count at this moment. It may be the same as the last one. */
  add(at: number, steps: number): void {
    const last = this.samples.at(-1);
    const taken = last ? steps - last.steps : 0;
    // A lower count is a new day or a restarted band, and a leap is no runner. Count on from there.
    if (!last || taken < 0 || taken > (at - last.at + LATE_MS) * MOST_STEPS) {
      this.samples = [{ at, steps }];
      return;
    }
    if (taken === 0) return;
    // The time spent standing is not part of the pace of the first steps.
    if (this.listened(at) > STILL_AFTER_MS)
      this.samples = [{ at: Math.max(last.at, at - taken / FIRST_STEPS), steps: last.steps }];
    this.movedAt = at;
    this.away = 0;
    if (this.awayAt !== null) this.awayAt = at;
    this.samples.push({ at, steps });
    while ((this.samples[1]?.at ?? at) <= at - LOOK_BACK_MS) this.samples.shift();
    this.walked += taken * this.stepMetres();
  }

  /** Distance of every step so far. */
  metres(): number {
    return this.walked;
  }

  /** Metres a second. 0 when the runner stands still. */
  speed(now: number): number {
    return (this.stepRate(now) * this.stepMetres()) / 60;
  }

  /** Steps a minute. 0 when the runner stands still. */
  stepRate(now: number): number {
    const still = this.listened(now) >= STILL_AFTER_MS || this.awayFor(now) >= HOLD_MS;
    return still ? 0 : this.cadence();
  }

  /** How long the band was away since the last step. */
  private awayFor(now: number): number {
    return this.away + (this.awayAt === null ? 0 : now - this.awayAt);
  }

  /** How long the band was there to tell of a step, and told of none. */
  private listened(now: number): number {
    return now - this.movedAt - this.awayFor(now);
  }

  private cadence(): number {
    const [first] = this.samples;
    const last = this.samples.at(-1);
    if (!first || !last || last.at <= first.at) return 0;
    return ((last.steps - first.steps) * 60_000) / (last.at - first.at);
  }

  private stepMetres(): number {
    return stepMetres(this.cadence(), this.stride);
  }
}
