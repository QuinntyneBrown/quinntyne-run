/** How hard the field runs, from 0 to 10. */
export const TOP_LEVEL = 10;
const FASTER_PER_LEVEL = 0.05;
const KEY = 'quinntyne-run.level';

/** What every rival's speed is multiplied by. Level 0 is the field as it is listed in `rivals.ts`. */
export const boost = (level: number): number => 1 + level * FASTER_PER_LEVEL;

const valid = (level: number): number => (Number.isFinite(level) ? Math.min(Math.max(Math.round(level), 0), TOP_LEVEL) : 0);

/** The level kept on this device. */
export function keptLevel(): number {
  try {
    return valid(Number(localStorage.getItem(KEY)));
  } catch {
    return 0;
  }
}

export function keepLevel(level: number): boolean {
  try {
    localStorage.setItem(KEY, String(valid(level)));
    return true;
  } catch {
    return false;
  }
}
