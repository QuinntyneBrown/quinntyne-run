/** One finished race, kept in this browser. */
export interface Result {
  courseId: string;
  date: string;
  time: number;
  rank: number;
  field: number;
  splits: number[];
  averageHeart: number | null;
  topHeart: number | null;
  topSpeed: number;
  steps: number;
  calories: number;
  /** Simulated and real races are never compared with each other. */
  simulated: boolean;
  /** The difficulty. Missing in results from before there was one, which is level 0. */
  level?: number;
}

const KEY = 'quinntyne-run.results';

export function results(courseId: string, simulated: boolean): Result[] {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Result[];
    return all.filter((r) => r.courseId === courseId && r.simulated === simulated);
  } catch {
    return [];
  }
}

export function best(courseId: string, simulated: boolean): Result | null {
  return results(courseId, simulated).reduce<Result | null>(
    (top, r) => (!top || r.time < top.time ? r : top),
    null,
  );
}

export function save(result: Result): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Result[];
    localStorage.setItem(KEY, JSON.stringify([...all, result].slice(-200)));
  } catch {
    // Storage is full or blocked. The race still counts on screen.
  }
}
