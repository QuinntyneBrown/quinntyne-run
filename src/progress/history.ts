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
  /** Missing in results from before there was a choice, which is 1. */
  laps?: number;
}

const KEY = 'quinntyne-run.results';
const MOST_KEPT = 1000;
/** How many times a leaderboard has. */
const PLACES = 10;

/** Races of the same course and number of laps, the oldest first. */
export function results(courseId: string, laps: number, simulated: boolean): Result[] {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Result[];
    return all.filter((r) => r.courseId === courseId && (r.laps ?? 1) === laps && r.simulated === simulated);
  } catch {
    return [];
  }
}

/** Every race with the real band, the oldest first. */
export function realResults(): Result[] {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? '[]') as Result[]).filter((r) => !r.simulated);
  } catch {
    return [];
  }
}

export function best(courseId: string, laps: number, simulated: boolean): Result | null {
  return fastest(courseId, laps, simulated)[0] ?? null;
}

/** The leaderboard of one course and number of laps: the fastest times, the best first. */
export function fastest(courseId: string, laps: number, simulated: boolean): Result[] {
  return quickest(results(courseId, laps, simulated));
}

const quickest = (races: Result[]): Result[] => [...races].sort((a, b) => a.time - b.time).slice(0, PLACES);

/** The latest races, and every one that is on a leaderboard, however old. */
function worthKeeping(all: Result[]): Result[] {
  if (all.length <= MOST_KEPT) return all;
  const board = (r: Result) => `${r.courseId} ${r.laps ?? 1} ${r.simulated}`;
  const boards = [...new Set(all.map(board))];
  const top = new Set(boards.flatMap((name) => quickest(all.filter((r) => board(r) === name))));
  return all.filter((r, i) => i >= all.length - MOST_KEPT || top.has(r));
}

export function save(result: Result): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Result[];
    localStorage.setItem(KEY, JSON.stringify(worthKeeping([...all, result])));
  } catch {
    // Storage is full or blocked. The race still counts on screen.
  }
}
