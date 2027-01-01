import type { BandReading } from './band';

/** Distance still owed by the runner's steps is caught up over this long, and never in a jump. */
const CATCH_UP_S = 30;
const MOST_CATCH_UP = 0.25;

/**
 * Moves a runner through one race as their steps do. The speed of the steps shows a few seconds late,
 * so it is nudged until the distance run matches the distance that the steps made.
 */
export class StepFollower {
  private seen: { speed: number; metres: number } | null = null;
  /** What the steps had made at GO. Steps before it count for nothing. */
  private atGo: number | null = null;
  private answer = 0;

  /** Speed in metres a second. `covered` is the distance run since GO, or null before it. */
  speed({ speed, metres }: Pick<BandReading, 'speed' | 'metres'>, covered: number | null): number {
    if (covered !== null) this.atGo ??= metres - covered;
    // Between two counts nothing new is known, so the runner keeps their speed.
    if (this.seen?.speed === speed && this.seen.metres === metres) return this.answer;
    this.seen = { speed, metres };
    this.answer = speed;
    if (covered !== null && this.atGo !== null) {
      const owed = (metres - this.atGo - covered) / CATCH_UP_S;
      const most = speed * MOST_CATCH_UP;
      this.answer += Math.min(Math.max(owed, -most), most);
    }
    return this.answer;
  }
}
