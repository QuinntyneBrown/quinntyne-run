/** How many laps a race can have. */
export const LAPS = [1, 3, 5, 8, 10];
const KEY = 'quinntyne-run.laps';

/** The number of laps kept on this device. */
export function keptLaps(): number {
  try {
    const kept = Number(localStorage.getItem(KEY));
    return LAPS.includes(kept) ? kept : LAPS[0];
  } catch {
    return LAPS[0];
  }
}

export function keepLaps(laps: number): void {
  try {
    localStorage.setItem(KEY, String(laps));
  } catch {
    // Storage is full or blocked.
  }
}

export const lapsWords = (laps: number): string => (laps === 1 ? '1 lap' : `${laps} laps`);
