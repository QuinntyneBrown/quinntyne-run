import { speedForCadence } from './gait';

const LONG_MS = 10_000;
const SHORT_MS = 3_200;
/** A change this big, in steps a second, is the runner changing gear and not counting noise. */
const GEAR_CHANGE = 0.5;
const SILENT_MS = 5_000;

interface Sample {
  at: number;
  steps: number;
}

/** Turns a band's growing step count into a step rate, and the step rate into speed. */
export class SpeedFromSteps {
  private samples: Sample[] = [];

  add(at: number, steps: number): void {
    const last = this.samples.at(-1);
    if (last && steps < last.steps) this.samples = []; // the band started a new day
    this.samples.push({ at, steps });
    this.samples = this.samples.filter((s) => at - s.at <= LONG_MS);
    const recent = this.samples.filter((s) => at - s.at <= SHORT_MS);
    // Steady running is averaged over ten seconds. A start, surge or stop is followed at once.
    if (Math.abs(slope(recent) - slope(this.samples)) > GEAR_CHANGE) this.samples = recent;
  }

  /** Steps a minute. Zero once the band has gone silent. */
  cadence(now: number): number {
    const last = this.samples.at(-1);
    if (!last || now - last.at > SILENT_MS) return 0;
    return Math.max(slope(this.samples) * 60, 0);
  }

  speedFor(cadence: number): number {
    return speedForCadence(cadence);
  }
}

/** Steps a second: the slope of the best straight line through the samples. */
function slope(samples: Sample[]): number {
  const n = samples.length;
  if (n < 2) return 0;
  const t0 = samples[0].at;
  const s0 = samples[0].steps;
  let st = 0, ss = 0, stt = 0, sts = 0;
  for (const { at, steps } of samples) {
    const t = (at - t0) / 1000;
    const s = steps - s0;
    st += t;
    ss += s;
    stt += t * t;
    sts += t * s;
  }
  const spread = n * stt - st * st;
  return spread > 0 ? (n * sts - st * ss) / spread : 0;
}
