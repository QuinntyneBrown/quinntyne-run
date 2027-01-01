import type { Course } from '../course/course';
import { boost } from './difficulty';
import { RIVALS, YOU_COLOR, type Rival } from './rivals';

export type Phase = 'line' | 'countdown' | 'racing' | 'over';

export interface Runner {
  name: string;
  color: string;
  you: boolean;
  /** Sideways place on the road in metres from its centre, to the right. */
  lane: number;
  /** Metres from the start line. Runs on past the finish while the runner slows down. */
  distance: number;
  speed: number;
  /** Seconds from GO to the finish line, once crossed. */
  time: number | null;
}

/** The time of each whole lap, from the splits. */
export function lapTimes(splits: number[], lapMetres: number): number[] {
  const each = lapMetres / SPLIT_METRES;
  const ends = splits.filter((_, i) => (i + 1) % each === 0);
  return ends.map((end, i) => end - (ends[i - 1] ?? 0));
}

interface RivalRunner extends Runner {
  rival: Rival;
  form: number;
  wave: number;
}

const COUNTDOWN_MS = 3000;
const LANE_WIDTH = 1.15;
export const SPLIT_METRES = 100;

/**
 * One race, from the start line to the finish. It owns the clock, every runner's place on the
 * course and the ranking. It knows nothing about screens, the band or 3D.
 */
export class Race {
  phase: Phase = 'line';
  /** Seconds since GO. Stops when you finish. */
  clock = 0;
  readonly you: Runner;
  readonly runners: Runner[];
  /** Your time at each 100 metres. */
  readonly splits: number[] = [];

  private readonly rivals: RivalRunner[];
  private goAt = 0;
  private last = 0;
  /** Seconds since GO, which run on after you finish so that the others can come home. */
  private time = 0;

  /** Metres from GO to the finish. */
  readonly length: number;

  /** `level` is the difficulty, which makes every rival faster and never changes during a race. */
  constructor(readonly course: Course, readonly level = 0, readonly laps = 1) {
    this.length = course.length * laps;
    const total = RIVALS.length + 1;
    const lanes = Array.from({ length: total }, (_, i) => (i - (total - 1) / 2) * LANE_WIDTH);
    const [yours] = lanes.splice(Math.floor(total / 2), 1);
    lanes.sort(() => Math.random() - 0.5);

    this.you = { name: 'You', color: YOU_COLOR, you: true, lane: yours, distance: 0, speed: 0, time: null };
    this.rivals = RIVALS.map((rival, i) => ({
      name: rival.name,
      color: rival.color,
      you: false,
      lane: lanes[i],
      distance: 0,
      speed: 0,
      time: null,
      rival,
      form: 0.99 + Math.random() * 0.02,
      wave: Math.random() * Math.PI * 2,
    }));
    this.runners = [this.you, ...this.rivals];
  }

  startCountdown(now: number): void {
    if (this.phase !== 'line') return;
    this.phase = 'countdown';
    this.goAt = now + COUNTDOWN_MS;
  }

  /** The lap you are on, from 1. */
  get lap(): number {
    return Math.min(Math.floor(this.you.distance / this.course.length) + 1, this.laps);
  }

  /** 3, 2 or 1 during the countdown. */
  count(now: number): number {
    return Math.min(Math.max(Math.ceil((this.goAt - now) / 1000), 1), 3);
  }

  /** Moves everyone up to `now`. Your speed is the band's; nobody moves before GO. */
  advance(now: number, yourSpeed: number): void {
    if (this.phase === 'line') return;
    if (this.phase === 'countdown') {
      if (now < this.goAt) return;
      this.phase = 'racing';
      this.last = this.goAt;
    }
    let left = (now - this.last) / 1000;
    this.last = now;
    while (left > 0) {
      const step = Math.min(left, 0.1);
      left -= step;
      this.step(step, yourSpeed);
    }
  }

  /** Everyone from first to last: finishers by time, then the rest by distance. */
  standings(): Runner[] {
    return [...this.runners].sort((a, b) => {
      if (a.time !== null && b.time !== null) return a.time - b.time;
      if (a.time !== null) return -1;
      if (b.time !== null) return 1;
      return b.distance - a.distance;
    });
  }

  rank(): number {
    return this.standings().indexOf(this.you) + 1;
  }

  /** The race is over: run the rest of the field home so that everybody has a time. */
  finishField(): Runner[] {
    for (let i = 0; i < 500_000 && this.rivals.some((r) => r.time === null); i++) this.step(0.1, 0);
    return this.standings();
  }

  private step(seconds: number, yourSpeed: number): void {
    this.time += seconds;
    this.move(this.you, yourSpeed, seconds, 0.6);
    for (const rival of this.rivals) this.move(rival, this.rivalSpeed(rival), seconds, 1);
    if (this.phase === 'racing') this.clock = this.you.time ?? this.time;
    if (this.you.time !== null) this.phase = 'over';
  }

  private move(runner: Runner, target: number, seconds: number, ease: number): void {
    const finish = this.length;
    const done = runner.time !== null;
    runner.speed += ((done ? 0 : target) - runner.speed) * (1 - Math.exp(-seconds / (done ? 2 : ease)));
    const from = runner.distance;
    runner.distance += runner.speed * seconds;
    if (done) return;

    const when = (mark: number) => this.time - seconds * (1 - (mark - from) / (runner.distance - from));
    if (runner.you)
      for (
        let mark = (this.splits.length + 1) * SPLIT_METRES;
        mark <= finish && runner.distance >= mark;
        mark += SPLIT_METRES
      )
        this.splits.push(when(mark));
    if (runner.distance >= finish) runner.time = when(finish);
  }

  /** Quick away from the line, a wave of stronger and weaker spells, and a kick at the end. */
  private rivalSpeed({ rival, form, wave, distance }: RivalRunner): number {
    const start = 0.08 * Math.exp(-distance / 60);
    const spell = 0.04 * Math.sin(distance / 45 + wave);
    const kick = distance > this.length - 150 ? rival.kick : 0;
    return rival.pace * boost(this.level) * form * (1 + start + spell + kick);
  }
}
